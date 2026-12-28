(() => {
  const GATE_STORAGE_KEY = "zzee:index-gate:v1";
  const STORAGE_KEY = "zzee:index-studio:v6-unlocked-full";
  const SECTIONS = ["projects", "information", "travel", "entertainment"];
  const DARK_THEMES = new Set(["slate", "obsidian", "deepblue", "charcoal"]);
  const SIZE_CYCLE = ["normal", "wide", "compact"];
  const SIZE_LABEL = { normal: "1×1", wide: "2×1", compact: "미니" };
  const TAG_COLORS = ["", "neutral", "neutral"];
  const PIN_ICON_SVG =
    '<svg viewBox="0 0 16 16" width="10" height="10" fill="currentColor" aria-hidden="true"><path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1 0 .707c-.48.48-1.072.588-1.503.588-.177 0-.335-.018-.46-.039l-3.134 3.134a6 6 0 0 1 .16 1.013c.046.702-.032 1.687-.72 2.375a.5.5 0 0 1-.707 0l-2.829-2.828-3.182 3.182c-.195.195-1.219.902-1.414.707s.512-1.22.707-1.414l3.182-3.182-2.828-2.829a.5.5 0 0 1 0-.707c.688-.688 1.673-.767 2.375-.72a6 6 0 0 1 1.013.16l3.134-3.133a3 3 0 0 1-.04-.461c0-.43.108-1.022.589-1.503a.5.5 0 0 1 .353-.146"/></svg>';

  const appRoot = document.getElementById("zzee-app");
  const vaultScript = document.getElementById("zzee-vault");
  const initialGateHtml = appRoot ? appRoot.innerHTML : "";

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  };

  // Base64 <-> Uint8Array helpers
  const b64ToBytes = (b64) => {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    return bytes;
  };

  const bytesToB64 = (bytes) => {
    let bin = "";
    for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  };

  // WebCrypto AES-256-GCM + PBKDF2 unlock helpers
  const deriveKeyFromPasscode = async (passcode, saltBytes, iterations) => {
    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(passcode),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return window.crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: saltBytes, iterations, hash: "SHA-256" },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      true,
      ["decrypt"]
    );
  };

  const decryptVaultWithKey = async (vault, aesKey) => {
    const iv = b64ToBytes(vault.iv);
    const ct = b64ToBytes(vault.ct);
    const plainBuf = await window.crypto.subtle.decrypt({ name: "AES-GCM", iv }, aesKey, ct);
    return JSON.parse(new TextDecoder().decode(plainBuf));
  };

  const decryptVaultWithPasscode = async (vault, passcode) => {
    if (!window.crypto?.subtle) throw new Error("WebCrypto unavailable");
    const salt = b64ToBytes(vault.salt);
    const aesKey = await deriveKeyFromPasscode(passcode, salt, vault.iter || 200000);
    const payload = await decryptVaultWithKey(vault, aesKey);
    const rawKey = new Uint8Array(await window.crypto.subtle.exportKey("raw", aesKey));
    return { payload, rawKeyB64: bytesToB64(rawKey) };
  };

  const saveGateSession = (saltB64, rawKeyB64, passcode) => {
    try {
      localStorage.setItem(GATE_STORAGE_KEY, JSON.stringify({ s: saltB64, k: rawKeyB64, p: passcode }));
    } catch {
      // Ignore storage quota / private-mode restrictions
    }
  };

  const clearGateSession = () => {
    try {
      localStorage.removeItem(GATE_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  // Full ZZEE Index Studio (mounted only after successful decryption)
  const initIndexStudio = (vaultPayload, onLockRequested) => {
    const PRESET_THUMBS = Array.isArray(vaultPayload.presetThumbs) ? vaultPayload.presetThumbs : [];
    const OLD_INVENTORY_TITLES = new Set(Array.isArray(vaultPayload.oldInventoryTitles) ? vaultPayload.oldInventoryTitles : []);

    // Protected shortcut (zoney)
    const verifyInformationPasscode = async (passcode) => {
      if (!window.crypto?.subtle || !passcode) return false;
      const data = new TextEncoder().encode(passcode);
      const digest = await window.crypto.subtle.digest("SHA-256", data);
      const hash = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
      return hash === "9b5673b6a4d40df0a597b3510f433da22b8af6fb898fbfb559da2d70a4aa24f9";
    };

    document.querySelectorAll("[data-protected-href]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const target = btn.dataset.protectedHref;
        if (!target) return;
        const passcode = window.prompt("zoney 비밀번호를 입력하세요.");
        if (!(await verifyInformationPasscode(passcode))) {
          window.alert("비밀번호가 맞지 않습니다.");
          return;
        }
        window.open(target, "_blank", "noopener,noreferrer");
      });
    });

    // Re-lock button
    document.getElementById("lock-index-btn")?.addEventListener("click", () => {
      onLockRequested();
    });

    // Extract default catalog from decrypted semantic HTML DOM (all 24 cards visible by default)
    const readDefaultStateFromDom = () => {
      const cards = [];
      document.querySelectorAll("[data-grid-section]").forEach((grid) => {
        const section = grid.dataset.gridSection;
        grid.querySelectorAll("a.project").forEach((el, idx) => {
          const img = el.querySelector(".project-thumb img");
          const timeEl = el.querySelector("time.updated-date");
          const tags = Array.from(el.querySelectorAll(".meta .tag")).map((t) => ({
            label: t.textContent.trim(),
            tone: t.classList.contains("yellow") ? "yellow" : t.classList.contains("neutral") ? "neutral" : "",
          }));
          cards.push({
            id: el.dataset.id || `${section}-${idx}`,
            section,
            title: el.querySelector("strong")?.textContent.trim() || "Untitled",
            description: el.querySelector("p")?.textContent.trim() || "",
            href: el.getAttribute("href") || "#",
            date: timeEl?.getAttribute("datetime") || (timeEl?.textContent || "").replace(/^Updated\s+/i, "").trim(),
            thumb: img?.getAttribute("src") || PRESET_THUMBS[0] || "",
            tags,
            size: el.dataset.size || "normal",
            featured: el.classList.contains("featured"),
            pinned: el.classList.contains("pinned") || el.dataset.pinned === "true",
            hidden: false,
          });
        });
      });

      return {
        siteTitle: document.getElementById("site-title")?.textContent.trim() || "ZZEE",
        siteLead: document.getElementById("site-lead")?.textContent.trim() || "",
        theme: "slate",
        accent: "#d4b46a",
        cols: "4",
        radius: "md",
        showThumbs: true,
        showDesc: true,
        showDates: true,
        showTags: true,
        cards,
      };
    };

    const defaultState = readDefaultStateFromDom();

    const loadState = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(defaultState);
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.cards)) return structuredClone(defaultState);
        const existingIds = new Set(parsed.cards.map((c) => c.id));
        const deletedIds = new Set(Array.isArray(parsed.deletedIds) ? parsed.deletedIds : []);
        const newDomCards = defaultState.cards.filter((c) => !existingIds.has(c.id) && !deletedIds.has(c.id));
        const defaultById = new Map(defaultState.cards.map((c) => [c.id, c]));
        const merged = newDomCards.length ? [...newDomCards, ...parsed.cards] : parsed.cards;
        const cards = merged.map((c) => {
          const def = defaultById.get(c.id);
          if (!def || !def.pinned || typeof c.pinned === "boolean") return c;
          const next = { ...c, pinned: true };
          if (OLD_INVENTORY_TITLES.has(c.title)) {
            next.title = def.title;
            next.description = def.description;
            next.href = def.href;
            next.date = def.date;
            next.tags = def.tags;
          }
          return next;
        });
        return { ...structuredClone(defaultState), ...parsed, cards, deletedIds: [...deletedIds] };
      } catch {
        return structuredClone(defaultState);
      }
    };

    let state = loadState();
    let editMode = false;
    let activeFilter = "all";
    let searchQuery = "";
    let draggedCardId = null;

    const saveState = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        showToast("브라우저 저장 공간이 부족해 일부 이미지가 저장되지 않을 수 있습니다.");
      }
    };

    const applyThemeSettings = () => {
      const html = document.documentElement;
      if (!DARK_THEMES.has(state.theme)) state.theme = "slate";
      html.dataset.theme = state.theme;
      html.dataset.radius = state.radius || "md";
      html.dataset.cols = String(state.cols || "4");
      html.style.setProperty("--accent", state.accent || "#d4b46a");

      document.body.classList.toggle("hide-thumbs", !state.showThumbs);
      document.body.classList.toggle("hide-desc", !state.showDesc);
      document.body.classList.toggle("hide-dates", !state.showDates);
      document.body.classList.toggle("hide-tags", !state.showTags);

      const titleEl = document.getElementById("site-title");
      const leadEl = document.getElementById("site-lead");
      if (titleEl && titleEl.textContent !== state.siteTitle) titleEl.textContent = state.siteTitle;
      if (leadEl && leadEl.textContent !== state.siteLead) leadEl.textContent = state.siteLead;

      document.querySelectorAll("[data-set-theme]").forEach((b) => b.classList.toggle("active", b.dataset.setTheme === state.theme));
      document.querySelectorAll("[data-set-cols]").forEach((b) => b.classList.toggle("active", b.dataset.setCols === String(state.cols)));
      document.querySelectorAll("[data-set-radius]").forEach((b) => b.classList.toggle("active", b.dataset.setRadius === state.radius));
      document.querySelectorAll("[data-set-accent]").forEach((b) => b.classList.toggle("is-active", b.dataset.setAccent.toLowerCase() === (state.accent || "").toLowerCase()));

      const picker = document.getElementById("custom-accent-picker");
      if (picker && /^#[0-9a-f]{6}$/i.test(state.accent || "")) picker.value = state.accent;

      const bindCheck = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.checked = Boolean(val);
      };
      bindCheck("opt-thumbs", state.showThumbs);
      bindCheck("opt-desc", state.showDesc);
      bindCheck("opt-dates", state.showDates);
      bindCheck("opt-tags", state.showTags);
    };

    const escapeHtml = (str) =>
      String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const createCardElement = (card) => {
      const a = document.createElement("a");
      a.className =
        "project" +
        (card.featured ? " featured" : "") +
        (card.pinned ? " pinned" : "") +
        (card.hidden ? " is-hidden-card" : "");
      a.dataset.id = card.id;
      if (card.pinned) a.dataset.pinned = "true";
      a.dataset.size = card.size || "normal";
      a.href = card.href || "#";
      if (/^https?:\/\//i.test(card.href || "")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.draggable = editMode;

      const tagsHtml = (card.tags || [])
        .map((t) => `<span class="tag${t.tone ? " " + escapeHtml(t.tone) : ""}">${escapeHtml(t.label)}</span>`)
        .join("");

      const dateHtml = card.date ? `<time class="updated-date" datetime="${escapeHtml(card.date)}">Updated ${escapeHtml(card.date)}</time>` : "";
      const pinBadgeHtml = card.pinned ? `<span class="pin-badge" aria-label="상단 고정">${PIN_ICON_SVG}PINNED</span>` : "";
      const thumbSrc = card.thumb || PRESET_THUMBS[0] || "";

      a.innerHTML = `
        <div class="card-controls" aria-label="위젯 편집 도구">
          <button class="card-ctrl-btn" type="button" data-action="size" title="크기 전환">${SIZE_LABEL[card.size || "normal"] || "1×1"}</button>
          <button class="card-ctrl-btn" type="button" data-action="prev" title="앞으로">←</button>
          <button class="card-ctrl-btn" type="button" data-action="next" title="뒤로">→</button>
          <button class="card-ctrl-btn" type="button" data-action="edit" title="정보 수정">수정</button>
          <button class="card-ctrl-btn" type="button" data-action="hide" title="숨김 전환">${card.hidden ? "보임" : "숨김"}</button>
        </div>
        <div class="project-thumb">
          <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(card.title)} 썸네일" width="450" height="450" loading="lazy" decoding="async" />
        </div>
        <div class="project-body">
          <div class="title-row"><strong>${escapeHtml(card.title)}</strong>${pinBadgeHtml}</div>
          ${dateHtml}
          <p>${escapeHtml(card.description)}</p>
          <div class="meta">${tagsHtml}</div>
        </div>
      `;

      a.addEventListener("click", (e) => {
        const ctrl = e.target.closest("[data-action]");
        if (ctrl) {
          e.preventDefault();
          e.stopPropagation();
          handleCardAction(card.id, ctrl.dataset.action);
          return;
        }
        if (editMode) {
          e.preventDefault();
          openCardModal(card.id);
        }
      });

      a.addEventListener("dragstart", (e) => {
        if (!editMode) return;
        draggedCardId = card.id;
        a.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", card.id);
      });

      a.addEventListener("dragend", () => {
        draggedCardId = null;
        a.classList.remove("dragging");
        document.querySelectorAll(".drop-target, .drag-over").forEach((el) => el.classList.remove("drop-target", "drag-over"));
      });

      a.addEventListener("dragover", (e) => {
        if (!editMode || !draggedCardId || draggedCardId === card.id) return;
        e.preventDefault();
        a.classList.add("drop-target");
      });

      a.addEventListener("dragleave", () => {
        a.classList.remove("drop-target");
      });

      a.addEventListener("drop", (e) => {
        if (!editMode || !draggedCardId || draggedCardId === card.id) return;
        e.preventDefault();
        e.stopPropagation();
        a.classList.remove("drop-target");
        moveCardBefore(draggedCardId, card.id, card.section);
      });

      return a;
    };

    const renderCards = () => {
      const q = searchQuery.trim().toLowerCase();
      let totalVisible = 0;

      SECTIONS.forEach((sec) => {
        const sectionEl = document.querySelector(`section[data-section-id="${sec}"]`);
        const grid = document.querySelector(`[data-grid-section="${sec}"]`);
        if (!sectionEl || !grid) return;

        const secCards = state.cards.filter((c) => {
          if (c.section !== sec) return false;
          if (!editMode && c.hidden) return false;
          if (!q) return true;
          const hay = [c.title, c.description, ...(c.tags || []).map((t) => t.label)].join(" ").toLowerCase();
          return hay.includes(q);
        });

        const orderedCards = [
          ...secCards.filter((c) => c.pinned),
          ...secCards.filter((c) => !c.pinned),
        ];

        grid.innerHTML = "";
        orderedCards.forEach((c) => grid.appendChild(createCardElement(c)));

        const shouldShowSection = (activeFilter === "all" || activeFilter === sec) && (editMode || secCards.length > 0);
        sectionEl.classList.toggle("is-hidden", !shouldShowSection);

        const countEl = sectionEl.querySelector(".section-count");
        if (countEl) countEl.textContent = `${secCards.length}개`;
        if (shouldShowSection) totalVisible += secCards.length;
      });

      const visibleLabel = document.getElementById("visible-count-label");
      if (visibleLabel) {
        visibleLabel.textContent = q ? `검색 결과 ${totalVisible}개` : `총 ${totalVisible}개 위젯`;
      }
    };

    const moveCardBefore = (sourceId, targetId, targetSection) => {
      const srcIdx = state.cards.findIndex((c) => c.id === sourceId);
      if (srcIdx === -1) return;
      const [moved] = state.cards.splice(srcIdx, 1);
      moved.section = targetSection;
      if (targetId) {
        const dstIdx = state.cards.findIndex((c) => c.id === targetId);
        state.cards.splice(dstIdx === -1 ? state.cards.length : dstIdx, 0, moved);
      } else {
        state.cards.push(moved);
      }
      saveState();
      renderCards();
      showToast("위젯 순서를 변경했습니다.");
    };

    const handleCardAction = (cardId, action) => {
      const idx = state.cards.findIndex((c) => c.id === cardId);
      if (idx === -1) return;
      const card = state.cards[idx];

      if (action === "size") {
        const next = SIZE_CYCLE[(SIZE_CYCLE.indexOf(card.size || "normal") + 1) % SIZE_CYCLE.length];
        card.size = next;
        saveState();
        renderCards();
        showToast(`위젯 크기: ${SIZE_LABEL[next]}`);
      } else if (action === "prev" || action === "next") {
        const sameSecIndices = state.cards.map((c, i) => (c.section === card.section ? i : -1)).filter((i) => i !== -1);
        const pos = sameSecIndices.indexOf(idx);
        const swapPos = action === "prev" ? pos - 1 : pos + 1;
        if (swapPos >= 0 && swapPos < sameSecIndices.length) {
          const otherIdx = sameSecIndices[swapPos];
          [state.cards[idx], state.cards[otherIdx]] = [state.cards[otherIdx], state.cards[idx]];
          saveState();
          renderCards();
        }
      } else if (action === "hide") {
        card.hidden = !card.hidden;
        saveState();
        renderCards();
        showToast(card.hidden ? "위젯을 숨겼습니다." : "위젯을 다시 표시합니다.");
      } else if (action === "edit") {
        openCardModal(cardId);
      }
    };

    document.querySelectorAll("[data-grid-section]").forEach((grid) => {
      grid.addEventListener("dragover", (e) => {
        if (!editMode || !draggedCardId) return;
        e.preventDefault();
        grid.classList.add("drag-over");
      });
      grid.addEventListener("dragleave", () => grid.classList.remove("drag-over"));
      grid.addEventListener("drop", (e) => {
        if (!editMode || !draggedCardId) return;
        e.preventDefault();
        grid.classList.remove("drag-over");
        moveCardBefore(draggedCardId, null, grid.dataset.gridSection);
      });
    });

    // Modal logic
    const modal = document.getElementById("card-editor-modal");
    const form = document.getElementById("card-editor-form");
    const presetGrid = document.getElementById("preset-thumbs-grid");
    const thumbInput = document.getElementById("edit-thumb");
    const thumbPreview = document.getElementById("edit-thumb-preview");

    const renderPresetThumbPicker = (selectedUrl) => {
      if (!presetGrid) return;
      presetGrid.innerHTML = "";
      PRESET_THUMBS.forEach((url) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "preset-thumb-btn" + (url === selectedUrl ? " is-selected" : "");
        btn.innerHTML = `<img src="${escapeHtml(url)}" alt="" loading="lazy" />`;
        btn.addEventListener("click", () => {
          thumbInput.value = url;
          thumbPreview.src = url;
          presetGrid.querySelectorAll(".preset-thumb-btn").forEach((b) => b.classList.remove("is-selected"));
          btn.classList.add("is-selected");
        });
        presetGrid.appendChild(btn);
      });
    };

    const openCardModal = (cardId) => {
      const isNew = !cardId;
      const card = isNew
        ? {
            id: `custom-${Date.now()}`,
            section: activeFilter === "all" ? "projects" : activeFilter,
            title: "",
            description: "",
            href: "./",
            date: new Date().toISOString().slice(0, 10),
            thumb: PRESET_THUMBS[0] || "",
            tags: [{ label: "Custom", tone: "" }],
            size: "normal",
            featured: false,
            hidden: false,
          }
        : state.cards.find((c) => c.id === cardId);

      if (!card || !modal) return;

      document.getElementById("modal-title").textContent = isNew ? "새 위젯 추가" : "위젯 편집";
      document.getElementById("edit-card-id").value = isNew ? "" : card.id;
      document.getElementById("edit-title").value = card.title;
      document.getElementById("edit-desc").value = card.description;
      document.getElementById("edit-href").value = card.href;
      document.getElementById("edit-date").value = card.date || "";
      document.getElementById("edit-section").value = card.section;
      document.getElementById("edit-size").value = card.size || "normal";
      document.getElementById("edit-tags").value = (card.tags || []).map((t) => t.label).join(", ");
      thumbInput.value = card.thumb || PRESET_THUMBS[0] || "";
      thumbPreview.src = card.thumb || PRESET_THUMBS[0] || "";
      document.getElementById("edit-featured").checked = Boolean(card.featured);
      document.getElementById("edit-hidden").checked = Boolean(card.hidden);
      document.getElementById("modal-delete-btn").style.visibility = isNew ? "hidden" : "visible";

      renderPresetThumbPicker(card.thumb || PRESET_THUMBS[0] || "");
      modal.showModal();
    };

    thumbInput?.addEventListener("input", () => {
      if (thumbInput.value.trim()) thumbPreview.src = thumbInput.value.trim();
    });

    const uploadBtn = document.getElementById("btn-upload-thumb");
    const uploadInput = document.getElementById("upload-thumb-input");
    uploadBtn?.addEventListener("click", () => uploadInput?.click());
    uploadInput?.addEventListener("change", () => {
      const file = uploadInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const side = 600;
          canvas.width = side;
          canvas.height = side;
          const ctx = canvas.getContext("2d");
          const scale = Math.max(side / img.width, side / img.height);
          const sw = img.width * scale;
          const sh = img.height * scale;
          ctx.drawImage(img, (side - sw) / 2, (side - sh) / 2, sw, sh);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
          thumbInput.value = dataUrl;
          thumbPreview.src = dataUrl;
          showToast("이미지를 600×600 정사각 썸네일로 최적화했습니다.");
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
      uploadInput.value = "";
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const existingId = document.getElementById("edit-card-id").value;
      const rawTags = document
        .getElementById("edit-tags")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const prevCard = existingId ? state.cards.find((c) => c.id === existingId) : null;
      const updated = {
        id: existingId || `custom-${Date.now()}`,
        title: document.getElementById("edit-title").value.trim() || "Untitled",
        description: document.getElementById("edit-desc").value.trim(),
        href: document.getElementById("edit-href").value.trim() || "#",
        date: document.getElementById("edit-date").value.trim(),
        section: document.getElementById("edit-section").value,
        size: document.getElementById("edit-size").value,
        thumb: thumbInput.value.trim() || PRESET_THUMBS[0] || "",
        tags: rawTags.map((label, i) => ({ label, tone: TAG_COLORS[i % TAG_COLORS.length] })),
        featured: document.getElementById("edit-featured").checked,
        pinned: Boolean(prevCard?.pinned),
        hidden: document.getElementById("edit-hidden").checked,
      };

      if (existingId) {
        const idx = state.cards.findIndex((c) => c.id === existingId);
        if (idx !== -1) state.cards[idx] = updated;
      } else {
        state.cards.unshift(updated);
      }

      saveState();
      renderCards();
      modal.close();
      showToast(existingId ? "위젯을 수정했습니다." : "새 위젯을 추가했습니다.");
    });

    document.getElementById("modal-delete-btn")?.addEventListener("click", () => {
      const id = document.getElementById("edit-card-id").value;
      if (!id || !window.confirm("이 위젯을 목록에서 삭제할까요? (초기화 버튼으로 언제든 기본 목록을 복원할 수 있습니다.)")) return;
      state.cards = state.cards.filter((c) => c.id !== id);
      const deleted = new Set(Array.isArray(state.deletedIds) ? state.deletedIds : []);
      deleted.add(id);
      state.deletedIds = [...deleted];
      saveState();
      renderCards();
      modal.close();
      showToast("위젯을 삭제했습니다.");
    });

    document.getElementById("modal-close-btn")?.addEventListener("click", () => modal.close());
    document.getElementById("modal-cancel-btn")?.addEventListener("click", () => modal.close());

    const toggleBtn = document.getElementById("toggle-edit-btn");
    const titleEl = document.getElementById("site-title");
    const leadEl = document.getElementById("site-lead");

    const setEditMode = (on) => {
      editMode = on;
      document.body.classList.toggle("edit-mode", on);
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", String(on));
        toggleBtn.classList.toggle("active", on);
        toggleBtn.textContent = on ? "✓ 꾸미기 완료" : "✦ 꾸미기";
      }
      if (titleEl) titleEl.contentEditable = String(on);
      if (leadEl) leadEl.contentEditable = String(on);
      renderCards();
    };

    toggleBtn?.addEventListener("click", () => setEditMode(!editMode));

    titleEl?.addEventListener("blur", () => {
      if (!editMode) return;
      state.siteTitle = titleEl.textContent.trim() || "ZZEE";
      saveState();
    });

    leadEl?.addEventListener("blur", () => {
      if (!editMode) return;
      state.siteLead = leadEl.textContent.trim();
      saveState();
    });

    document.getElementById("index-search")?.addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      renderCards();
    });

    document.querySelectorAll("#section-filters [data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll("#section-filters [data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderCards();
      });
    });

    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.dataset.setTheme;
        applyThemeSettings();
        saveState();
      });
    });

    document.querySelectorAll("[data-set-accent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.accent = btn.dataset.setAccent;
        applyThemeSettings();
        saveState();
      });
    });

    document.getElementById("custom-accent-picker")?.addEventListener("input", (e) => {
      state.accent = e.target.value;
      applyThemeSettings();
      saveState();
    });

    document.querySelectorAll("[data-set-cols]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cols = btn.dataset.setCols;
        applyThemeSettings();
        saveState();
      });
    });

    document.querySelectorAll("[data-set-radius]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.radius = btn.dataset.setRadius;
        applyThemeSettings();
        saveState();
      });
    });

    [
      ["opt-thumbs", "showThumbs"],
      ["opt-desc", "showDesc"],
      ["opt-dates", "showDates"],
      ["opt-tags", "showTags"],
    ].forEach(([id, key]) => {
      document.getElementById(id)?.addEventListener("change", (e) => {
        state[key] = e.target.checked;
        applyThemeSettings();
        saveState();
      });
    });

    document.getElementById("btn-add-widget")?.addEventListener("click", () => openCardModal(null));

    document.getElementById("btn-export-json")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `zzee-index-config-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("인덱스 설정 JSON을 저장했습니다.");
    });

    const importInput = document.getElementById("import-json-input");
    document.getElementById("btn-import-json")?.addEventListener("click", () => importInput?.click());
    importInput?.addEventListener("change", () => {
      const file = importInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.cards)) throw new Error("invalid");
          state = { ...structuredClone(defaultState), ...parsed };
          saveState();
          applyThemeSettings();
          renderCards();
          showToast("JSON 설정을 불러왔습니다.");
        } catch {
          window.alert("올바른 ZZEE 인덱스 설정 JSON 파일이 아닙니다.");
        }
      };
      reader.readAsText(file);
      importInput.value = "";
    });

    document.getElementById("btn-export-html")?.addEventListener("click", () => {
      const prevEdit = editMode;
      if (prevEdit) setEditMode(false);

      const clone = document.documentElement.cloneNode(true);
      clone.querySelector("#toast")?.classList.remove("show");
      clone.querySelectorAll(".card-controls").forEach((el) => el.remove());
      clone.querySelectorAll("a.project").forEach((el) => {
        el.removeAttribute("draggable");
        if (el.classList.contains("is-hidden-card")) el.remove();
      });
      const htmlOut = "<!doctype html>\n" + clone.outerHTML;
      const blob = new Blob([htmlOut], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "index.html";
      a.click();
      URL.revokeObjectURL(url);

      if (prevEdit) setEditMode(true);
      showToast("현재 꾸민 상태가 반영된 index.html을 저장했습니다.");
    });

    document.getElementById("btn-reset-all")?.addEventListener("click", () => {
      if (!window.confirm("모든 커스텀 꾸미기·순서·편집 내용을 기본값으로 되돌릴까요?")) return;
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(defaultState);
      applyThemeSettings();
      renderCards();
      showToast("기본 인덱스 상태로 복원했습니다.");
    });

    applyThemeSettings();
    renderCards();
  };

  // Mount & lock lifecycle
  const vault = vaultScript ? JSON.parse(vaultScript.textContent || "null") : null;
  if (!appRoot || !vault) {
    document.documentElement.classList.remove("is-unlocking");
    return;
  }

  const mountUnlocked = (payload, toastMsg) => {
    document.documentElement.classList.remove("is-unlocking");
    document.body.classList.remove("edit-mode");
    document.title = "ZZEE Project Index";
    appRoot.innerHTML = `${payload.mainHtml || ""}\n${payload.dialogHtml || ""}`;
    initIndexStudio(payload, () => {
      clearGateSession();
      document.body.classList.remove("edit-mode", "hide-thumbs", "hide-desc", "hide-dates", "hide-tags");
      document.title = "ZZEE · Private Index";
      appRoot.innerHTML = initialGateHtml;
      bindGateForm();
      showToast("인덱스를 잠갔습니다.");
    });
    if (toastMsg) showToast(toastMsg);
  };

  const bindGateForm = (initialError = "") => {
    document.documentElement.classList.remove("is-unlocking");
    const gateForm = document.getElementById("gate-form");
    const passInput = document.getElementById("gate-passcode");
    const eyeBtn = document.getElementById("gate-eye-btn");
    const submitBtn = document.getElementById("gate-submit-btn");
    const errEl = document.getElementById("gate-error");

    if (errEl) errEl.textContent = initialError;

    eyeBtn?.addEventListener("click", () => {
      if (!passInput) return;
      const reveal = passInput.type === "password";
      passInput.type = reveal ? "text" : "password";
      eyeBtn.setAttribute("aria-pressed", String(reveal));
      eyeBtn.textContent = reveal ? "🙈" : "👁";
    });

    gateForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const code = (passInput?.value || "").trim();
      if (!code) return;
      if (errEl) errEl.textContent = "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "확인 중...";
      }
      try {
        const { payload, rawKeyB64 } = await decryptVaultWithPasscode(vault, code);
        saveGateSession(vault.salt, rawKeyB64, code);
        mountUnlocked(payload, "잠금이 해제되었습니다.");
      } catch {
        if (errEl) errEl.textContent = "패스코드가 올바르지 않습니다.";
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "잠금 해제";
        }
        passInput?.focus();
        passInput?.select();
      }
    });

    passInput?.focus();
  };

  const tryHashUnlock = async () => {
    const hashMatch = window.location.hash.match(/^#unlock=(.+)$/);
    if (!hashMatch) return false;
    const hashCode = decodeURIComponent(hashMatch[1]).trim();
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {
      // Ignore if history API restricted
    }
    try {
      const { payload, rawKeyB64 } = await decryptVaultWithPasscode(vault, hashCode);
      saveGateSession(vault.salt, rawKeyB64, hashCode);
      mountUnlocked(payload, "잠금이 해제되었습니다.");
      return true;
    } catch {
      clearGateSession();
      bindGateForm("링크의 잠금 해제 키가 올바르지 않습니다.");
      return true;
    }
  };

  window.addEventListener("hashchange", () => {
    if (window.location.hash.startsWith("#unlock=")) {
      tryHashUnlock();
    }
  });

  const bootstrap = async () => {
    // 1. Check one-click bookmark fragment: #unlock=<passcode> (strip from URL immediately)
    if (await tryHashUnlock()) return;

    // 2. Check saved browser session in localStorage (instant raw key if salt matches, else re-derive)
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(GATE_STORAGE_KEY) || "null");
    } catch {
      saved = null;
    }

    if (saved && window.crypto?.subtle) {
      try {
        if (saved.s === vault.salt && saved.k) {
          const aesKey = await window.crypto.subtle.importKey(
            "raw",
            b64ToBytes(saved.k),
            { name: "AES-GCM" },
            false,
            ["decrypt"]
          );
          const payload = await decryptVaultWithKey(vault, aesKey);
          mountUnlocked(payload);
          return;
        }
        if (saved.p) {
          const { payload, rawKeyB64 } = await decryptVaultWithPasscode(vault, saved.p);
          saveGateSession(vault.salt, rawKeyB64, saved.p);
          mountUnlocked(payload);
          return;
        }
      } catch {
        clearGateSession();
      }
    }

    // 3. Default locked state
    bindGateForm();
  };

  bootstrap();
})();
