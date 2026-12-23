(function () {
  "use strict";

  const DATA = window.ZZEE_WELLNESS_DATA;
  if (!DATA) return;

  const { SUPPLEMENTS, SUPPLEMENT_META, PREP_DATA } = DATA;
  const { products: prepProducts, recipes: prepRecipes, nutritionPer100, categories: prepCategories } = PREP_DATA;

  const SUPP_STORAGE_KEY = "zzee-wellness-supplements-v1";
  const PREP_STORAGE_KEY = "prep-note-html-v3";
  const PREP_FALLBACK_KEY = "prep-note-html-v2";
  const PREP_COMMENTS_KEY = "zzee-prep-comments-v1";
  const CART_V2_CHECKED_KEY = "zzee-prep-cart-v2-checked-v1";
  const HIVE_COMMENT_ENDPOINT = "http://127.0.0.1:41941/api/tasks/memo-20261223-009f2b/comments";
  const COMMENT_QUICK_CHIPS = ["더 저칼로리", "간 조절", "재료 교체", "조리 단순화"];

  const supplementMap = new Map(SUPPLEMENTS.map((item) => [item.id, item]));
  const productMap = new Map(prepProducts.map((item) => [item.id, item]));
  const recipeMap = new Map(prepRecipes.map((item) => [item.id, item]));

  const TIER_STYLE = {
    essential: { color: "var(--owned)", ink: "var(--owned)", label: "필수" },
    optional: { color: "var(--wishlist)", ink: "var(--wishlist-ink)", label: "선택" },
    exclude: { color: "var(--dream)", ink: "var(--dream)", label: "제외" },
  };

  const RECIPE_ACCENT = {
    curry: { color: "#d69820", ink: "#825800" },
    pork: { color: "#c4472d", ink: "#8f2c18" },
    miso: { color: "#8c6a36", ink: "#5f451d" },
    kimchi: { color: "#b53b27", ink: "#7f2314" },
    ragu: { color: "#c23b2b", ink: "#861f14" },
    oil: { color: "#4e7c3e", ink: "#294d1e" },
    gomtang: { color: "#4d7c8a", ink: "#244d59" },
    thai: { color: "#3d7a52", ink: "#1b4a2b" },
  };

  const TIMELINE_SLOTS = [
    { key: "morning", label: "아침" },
    { key: "lunch", label: "점심" },
    { key: "evening", label: "저녁·운동전" },
    { key: "bedtime", label: "취침전" },
  ];

  const $ = (selector) => document.querySelector(selector);

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);

  const safeURL = (value) => {
    const url = String(value || "").trim();
    return /^https?:\/\//i.test(url) ? url : "";
  };

  const money = (value) => Math.round(value).toLocaleString("ko-KR");
  const rounded = (value) => money(Math.round(value / 100) * 100);

  const quantity = (value, unit) => {
    if (unit === "g" && value >= 1000) return `${(value / 1000).toFixed(value % 1000 ? 1 : 0)}kg`;
    if (unit === "ml" && value >= 1000) return `${(value / 1000).toFixed(value % 1000 ? 1 : 0)}L`;
    return `${Number.isInteger(value) ? value : Number(value.toFixed(1))}${unit}`;
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  };

  // --- Persistent State: Supplements ---
  const defaultSupplementIds = () => SUPPLEMENTS.filter((item) => item.tier === "essential").map((item) => item.id);

  const loadSupplementState = () => {
    try {
      const raw = localStorage.getItem(SUPP_STORAGE_KEY);
      if (raw === null) return { selectedIds: defaultSupplementIds() };
      const parsed = JSON.parse(raw);
      const ids = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.selectedIds)
          ? parsed.selectedIds
          : defaultSupplementIds();
      return { selectedIds: ids.filter((id) => supplementMap.has(id)) };
    } catch {
      return { selectedIds: defaultSupplementIds() };
    }
  };

  let suppState = loadSupplementState();

  const saveSupplementState = () => {
    try {
      localStorage.setItem(SUPP_STORAGE_KEY, JSON.stringify(suppState));
    } catch {
      // Ignore storage quota / private mode failures
    }
  };

  // --- Persistent State: Prep-Note (100% compatible with prep-note-html-v3 & v2 fallback) ---
  const buildPrepDefaults = () => ({
    plans: Object.fromEntries(prepRecipes.map((r) => [r.id, { included: true, batches: 1 }])),
    buy: prepProducts.filter((p) => p.category !== "양념·건식").map((p) => p.id),
    prices: Object.fromEntries(prepProducts.map((p) => [p.id, p.price])),
    selections: Object.fromEntries(
      prepRecipes
        .flatMap((r) => r.ingredients)
        .filter((i) => i.productOptions && i.productOptions.length && i.productId)
        .map((i) => [i.id, i.productId])
    ),
  });

  const loadPrepState = () => {
    const defaults = buildPrepDefaults();
    try {
      const saved = JSON.parse(
        localStorage.getItem(PREP_STORAGE_KEY) || localStorage.getItem(PREP_FALLBACK_KEY) || "null"
      );
      if (!saved) return defaults;
      const mergedPlans = {};
      prepRecipes.forEach((r) => {
        const sp = saved.plans?.[r.id];
        mergedPlans[r.id] = {
          included: typeof sp?.included === "boolean" ? sp.included : true,
          batches: Math.min(10, Math.max(1, Number(sp?.batches) || 1)),
        };
      });
      const savedBuy = Array.isArray(saved.buy) ? saved.buy.filter((id) => productMap.has(id)) : defaults.buy;
      const savedKnown = new Set(Object.keys(saved.prices || {}));
      const newDefaultBuy = defaults.buy.filter((id) => !savedKnown.has(id) && !savedBuy.includes(id));
      return {
        plans: mergedPlans,
        buy: [...savedBuy, ...newDefaultBuy],
        prices: Object.assign({}, defaults.prices, saved.prices || {}),
        selections: Object.assign({}, defaults.selections, saved.selections || {}),
      };
    } catch {
      return defaults;
    }
  };

  let prepState = loadPrepState();

  const savePrepState = () => {
    try {
      localStorage.setItem(PREP_STORAGE_KEY, JSON.stringify(prepState));
    } catch {
      // Ignore storage errors
    }
  };

  // In-memory cooking checklist & UI states (ephemeral per session)
  const completedSteps = new Map();
  const openCommentCards = new Set();
  const commentDrafts = new Map();
  const commentFeedback = new Map(); // recipeId -> { kind: "hive" | "copied", text: string }
  let activeTab = "supplements"; // "supplements" | "prep" | "cart"
  let activeModal = null; // { type: "supplement" | "recipe" | "comments", id?: string }
  let activeCartChannel = "all"; // "all" | "coupang" | "naver" | "offline" (used in #cart Tab 03)
  let sideCartChannel = "coupang"; // "coupang" | "naver" | "offline" (used in #prep right sidebar)

  // --- Persistent State: 3-Channel Prep Cart V2 Checked Items ---
  const cartV2AllItems = () => (Array.isArray(PREP_DATA.cartV2?.items) ? PREP_DATA.cartV2.items : []);
  const cartV2ItemIdSet = new Set(cartV2AllItems().map((i) => i.id));

  const loadCartV2Checked = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_V2_CHECKED_KEY) || "[]");
      if (!Array.isArray(raw)) return new Set();
      return new Set(raw.filter((id) => cartV2ItemIdSet.has(id)));
    } catch {
      return new Set();
    }
  };

  let cartV2Checked = loadCartV2Checked();

  const saveCartV2Checked = () => {
    try {
      localStorage.setItem(CART_V2_CHECKED_KEY, JSON.stringify(Array.from(cartV2Checked)));
    } catch {
      // Ignore storage errors
    }
  };

  const setCartV2ItemChecked = (id, checked) => {
    if (!cartV2ItemIdSet.has(id)) return;
    if (checked) cartV2Checked.add(id);
    else cartV2Checked.delete(id);
    saveCartV2Checked();
  };

  // --- Persistent State: Per-Recipe Comments / HIVE Sync ---
  const loadPrepComments = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(PREP_COMMENTS_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  };

  let prepComments = loadPrepComments();

  const savePrepComments = () => {
    try {
      localStorage.setItem(PREP_COMMENTS_KEY, JSON.stringify(prepComments));
    } catch {
      // Ignore storage errors
    }
  };

  const commentsForRecipe = (recipeId) => prepComments.filter((c) => c.recipeId === recipeId);

  const formatCommentTime = (iso) => {
    try {
      const d = new Date(iso);
      const pad = (n) => String(n).padStart(2, "0");
      return `${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    } catch {
      return "";
    }
  };

  const postCommentToHive = async (recipeName, text) => {
    const payloadText = `[프렙노트 · ${recipeName}] ${text}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(HIVE_COMMENT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: payloadText }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      return Boolean(res && res.ok);
    } catch {
      clearTimeout(timer);
      return false;
    }
  };

  const submitRecipeComment = async (recipeId, rawText, submitBtn) => {
    const recipe = recipeMap.get(recipeId);
    const cleanText = String(rawText || "").trim();
    if (!recipe || !cleanText) return;
    if (submitBtn) submitBtn.disabled = true;

    const entry = {
      id: `rc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      recipeId,
      recipeName: recipe.name,
      text: cleanText,
      createdAt: new Date().toISOString(),
      synced: "pending",
    };

    prepComments = [entry, ...prepComments];
    commentDrafts.set(recipeId, "");
    savePrepComments();

    const sent = await postCommentToHive(recipe.name, cleanText);
    if (sent) {
      entry.synced = "hive";
      commentFeedback.set(recipeId, {
        kind: "hive",
        text: "✓ HIVE 대시보드에 바로 전달됨 · 자동 수정 대기",
      });
    } else {
      entry.synced = "copied";
      try {
        await copyText(`[프렙노트 · ${recipe.name}] ${cleanText}`);
      } catch {
        // Ignore clipboard errors in non-interactive contexts
      }
      commentFeedback.set(recipeId, {
        kind: "copied",
        text: "📋 로컬 저장 + 클립보드 복사됨 (채팅/대시보드에 붙여넣기)",
      });
    }

    savePrepComments();
    openCommentCards.add(recipeId);
    render();
  };

  const buildAllCommentsCopyText = () => {
    if (!prepComments.length) return "저장된 레시피 코멘트가 없습니다.";
    const lines = ["[ZZEE 프렙노트 · 내 레시피 수정 요청 모음]", ""];
    prepRecipes.forEach((recipe) => {
      const list = commentsForRecipe(recipe.id);
      if (!list.length) return;
      lines.push(`■ ${recipe.no}. ${recipe.name}`);
      list.forEach((c) => {
        lines.push(`  - [프렙노트 · ${recipe.name}] ${c.text} (${formatCommentTime(c.createdAt)})`);
      });
      lines.push("");
    });
    return lines.join("\n").trim();
  };

  // --- Prep Calculations ---
  const chosenProductId = (item) => prepState.selections[item.id] || item.productId;

  const recipeCost = (recipe) =>
    recipe.ingredients.reduce((sum, item) => {
      const pid = chosenProductId(item);
      if (!pid) return sum;
      const product = productMap.get(pid);
      if (!product) return sum;
      const unitPrice = prepState.prices[product.id] ?? product.price;
      return sum + (item.amount / product.packAmount) * unitPrice;
    }, 0);

  const recipeNutrition = (recipe) =>
    recipe.ingredients.reduce(
      (total, item) => {
        if (item.group === "선택 킥" || (item.unit !== "g" && item.unit !== "ml")) return total;
        const basis = nutritionPer100[chosenProductId(item)];
        if (!basis) return total;
        const scale = item.amount / 100;
        return {
          kcal: total.kcal + basis.kcal * scale,
          protein: total.protein + basis.protein * scale,
          carbs: total.carbs + basis.carbs * scale,
          fat: total.fat + basis.fat * scale,
        };
      },
      { kcal: 0, protein: 0, carbs: 0, fat: 0 }
    );

  const recipeMeatSummary = (recipe) => {
    const optionItem = recipe.ingredients.find((item) => item.productOptions && item.productOptions.length);
    if (optionItem) {
      const pid = chosenProductId(optionItem);
      const opt = optionItem.productOptions.find((o) => o.productId === pid) || optionItem.productOptions[0];
      return { label: opt.label, switchable: true };
    }
    const primary = recipe.ingredients[0];
    return { label: primary ? primary.name : "", switchable: false };
  };

  const buildPrepShoppingList = () => {
    const merged = new Map();
    prepRecipes.forEach((recipe) => {
      const plan = prepState.plans[recipe.id];
      if (!plan || !plan.included) return;
      recipe.ingredients.forEach((item) => {
        const pid = chosenProductId(item);
        if (!pid) return;
        const product = productMap.get(pid);
        if (!product) return;
        const needed = item.amount * plan.batches;
        const current = merged.get(product.id);
        if (current) {
          current.needed += needed;
          if (!current.sources.includes(recipe.name)) current.sources.push(recipe.name);
        } else {
          merged.set(product.id, Object.assign({}, product, { needed, sources: [recipe.name] }));
        }
      });
    });
    return Array.from(merged.values()).map((item) => {
      item.purchasePacks = Math.ceil(item.needed / item.packAmount);
      return item;
    });
  };

  // --- Tab 1 Render: Supplements ---
  const filteredSupplements = () => {
    const query = $("#suppSearch").value.trim().toLowerCase();
    const tier = $("#suppTierFilter").value;
    const time = $("#suppTimeFilter").value;
    return SUPPLEMENTS.filter((item) => {
      const haystack = [
        item.name,
        item.shortName,
        item.tierLabel,
        item.timeLabel,
        item.dose,
        item.evidenceSummary,
        item.labelCriteria,
        ...item.products.map((p) => p.name),
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!query || haystack.includes(query)) &&
        (tier === "all" || item.tier === tier) &&
        (time === "all" || item.timeSlot === time)
      );
    });
  };

  const renderSupplementCard = (item) => {
    const picked = suppState.selectedIds.includes(item.id);
    const tier = TIER_STYLE[item.tier];
    return `
      <article class="item-card ${picked ? "is-selected" : ""} ${item.tier === "exclude" && !picked ? "is-muted" : ""}"
        style="--card-accent: ${tier.color}; --card-accent-ink: ${tier.ink}; --status-color: ${tier.color}; --status-ink: ${tier.ink};">
        <div class="card-banner">
          <span class="card-code">${escapeHTML(item.code)}</span>
          <span class="card-tag">${escapeHTML(item.storeLabel)}</span>
        </div>
        <div class="card-body">
          <div class="card-head">
            <div class="item-title">
              <span>${escapeHTML(item.shortTime)}</span>
              <strong>${escapeHTML(item.name)}</strong>
            </div>
            <div class="status-row">
              <span class="status">${escapeHTML(tier.label)}</span>
            </div>
          </div>
          <div class="card-meta">
            <div class="meta-box">
              <span>1회 용량</span>
              <strong title="${escapeHTML(item.dose)}">${escapeHTML(item.doseShort)}</strong>
            </div>
            <div class="meta-box">
              <span>1일 비용</span>
              <strong>${escapeHTML(item.dailyCostLabel)}</strong>
            </div>
          </div>
          <div class="card-actions">
            <button class="card-action pick ${picked ? "is-picked" : ""}" type="button" data-supp-toggle="${escapeHTML(item.id)}">
              ${picked ? "담김 ✓" : "담기"}
            </button>
            <button class="card-action detail" type="button" data-supp-detail="${escapeHTML(item.id)}">상세</button>
          </div>
        </div>
      </article>
    `;
  };

  const renderSupplementsMain = () => {
    const items = filteredSupplements();
    $("#mainCol").innerHTML = `
      <div class="section-head">
        <div>
          <h2>영양제 루틴 (${items.length}/${SUPPLEMENTS.length})</h2>
          <p>임상 근거(NIH ODS·ISSN·USPSTF) 기준으로 필수 4 · 선택 1 · 제외 3 분류 · 카드 클릭으로 상세 확인</p>
        </div>
      </div>
      ${
        items.length
          ? `<div class="card-grid">${items.map(renderSupplementCard).join("")}</div>`
          : `<div class="empty-state">조건에 맞는 영양제가 없습니다. 필터를 초기화해보세요.</div>`
      }
    `;
  };

  const renderSupplementsAside = () => {
    const selected = SUPPLEMENTS.filter((item) => suppState.selectedIds.includes(item.id));
    const dailyTotal = selected.reduce((sum, item) => sum + item.dailyCost, 0);
    const monthlyTotal = dailyTotal * 30;
    const bottleTotal = selected.reduce((sum, item) => sum + item.bottlePrice, 0);
    const customsBottles = selected.filter((item) => item.countsForCustoms).length;
    const customsOver = customsBottles > SUPPLEMENT_META.customsLimitBottles;

    const iherbItems = selected.filter((item) => item.store === "iherb");
    const coupangItems = selected.filter((item) => item.store === "coupang");
    const iherbTotal = iherbItems.reduce((sum, item) => sum + item.bottlePrice, 0);
    const coupangTotal = coupangItems.reduce((sum, item) => sum + item.bottlePrice, 0);

    const timelineHtml = TIMELINE_SLOTS.map((slot) => {
      const slotItems = selected.filter((item) => item.timeSlot === slot.key);
      // Put 공복 before 식후 in morning
      slotItems.sort((a, b) => (a.timeSub === "공복" ? -1 : b.timeSub === "공복" ? 1 : 0));
      return `
        <div class="timeline-row">
          <span class="timeline-slot">${escapeHTML(slot.label)}</span>
          <div class="timeline-chips">
            ${
              slotItems.length
                ? slotItems
                    .map((item) => {
                      const tier = TIER_STYLE[item.tier];
                      const sub = slot.key === "morning" ? `<small>${escapeHTML(item.timeSub)}</small>` : "";
                      return `<button class="timeline-chip" type="button" data-supp-detail="${escapeHTML(item.id)}" style="--chip-color: ${tier.color}">${escapeHTML(item.shortName)}${sub}</button>`;
                    })
                    .join("")
                : `<span class="timeline-empty">—</span>`
            }
          </div>
        </div>
      `;
    }).join("");

    const storeParts = [];
    if (iherbItems.length) storeParts.push(`아이허브 ${iherbItems.length}병 (${money(iherbTotal)}원)`);
    if (coupangItems.length) storeParts.push(`쿠팡직구 ${coupangItems.length}병 (${money(coupangTotal)}원)`);

    $("#sideCol").innerHTML = `
      <section class="panel">
        <div class="panel-head">
          <h2>복용 타임라인</h2>
          <span class="panel-sub">${selected.length}종 선택</span>
        </div>
        <div class="timeline">${timelineHtml}</div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2>장바구니 · 통관 한도</h2>
          <span class="panel-sub">일 약 ${money(dailyTotal)}원</span>
        </div>
        <div class="stat-grid">
          <div class="stat-box is-accent">
            <span>월 환산 (30일)</span>
            <strong>약 ${money(monthlyTotal)}원</strong>
          </div>
          <div class="stat-box">
            <span>1회 구매 (${selected.length}병)</span>
            <strong>${money(bottleTotal)}원</strong>
          </div>
        </div>
        <div class="customs-badge ${customsOver ? "is-warn" : "is-safe"}">
          <span>${customsOver ? "⚠ 6병 통관 한도 초과 · 분할 주문" : "✓ 해외직구 6병 통관 안전"}</span>
          <strong>${customsBottles} / ${SUPPLEMENT_META.customsLimitBottles}병</strong>
        </div>
        ${storeParts.length ? `<div class="store-split">${escapeHTML(storeParts.join(" · "))}</div>` : ""}
        ${
          selected.length
            ? `<div class="cart-mini-list">
                ${selected
                  .map(
                    (item) => `
                    <div class="cart-mini-row">
                      <span class="cart-mini-name" data-supp-detail="${escapeHTML(item.id)}">${escapeHTML(item.shortName)}<small>${escapeHTML(item.storeLabel)}</small></span>
                      <span class="cart-mini-price">${money(item.bottlePrice)}원</span>
                      <button class="icon-btn" type="button" aria-label="${escapeHTML(item.name)} 제거" data-supp-toggle="${escapeHTML(item.id)}">×</button>
                    </div>
                  `
                  )
                  .join("")}
              </div>`
            : `<p class="panel-footnote">카드에서 [담기]를 눌러 루틴과 장바구니를 구성하세요.</p>`
        }
        <div class="panel-actions">
          <button class="primary" type="button" id="copySuppList">목록 복사</button>
          <button type="button" id="resetSuppList">필수 4종 기본</button>
        </div>
        <p class="panel-footnote">${escapeHTML(SUPPLEMENT_META.priceBasis)}</p>
      </section>

      <details class="common-checks">
        <summary>복용·구매 공통 체크 & 출처 (${SUPPLEMENT_META.sources.length})</summary>
        <div class="common-checks-body">
          <div>
            <h3>복용 전 체크</h3>
            <ul>
              ${SUPPLEMENT_META.beforeChecklist
                .map((c) => `<li><strong>${escapeHTML(c.title)}</strong>: ${escapeHTML(c.body)}</li>`)
                .join("")}
            </ul>
            <p class="panel-footnote">${escapeHTML(SUPPLEMENT_META.restCycleNote)}</p>
          </div>
          <div>
            <h3>구매 공통 체크</h3>
            <ul>
              ${SUPPLEMENT_META.buyChecklist
                .map((c) => `<li><strong>${escapeHTML(c.title)}</strong>: ${escapeHTML(c.body)}</li>`)
                .join("")}
            </ul>
            <p class="panel-footnote">${escapeHTML(SUPPLEMENT_META.recommendedBundleNote)}</p>
          </div>
          <div>
            <h3>임상 근거 출처</h3>
            <div class="source-links">
              ${SUPPLEMENT_META.sources
                .map(
                  (src) =>
                    `<a href="${escapeHTML(safeURL(src.url))}" target="_blank" rel="noopener noreferrer">${escapeHTML(src.label)} ↗</a>`
                )
                .join("")}
            </div>
            <p class="panel-footnote">${escapeHTML(SUPPLEMENT_META.sourceFootnote)}</p>
          </div>
        </div>
      </details>
    `;
  };

  // --- Tab 2 Render: Prep-Note ---
  const filteredRecipes = () => {
    const query = $("#prepSearch").value.trim().toLowerCase();
    const protein = $("#prepProteinFilter").value;
    const include = $("#prepIncludeFilter").value;
    return prepRecipes.filter((recipe) => {
      const plan = prepState.plans[recipe.id];
      const haystack = [
        recipe.name,
        recipe.label,
        recipe.description,
        ...recipe.ingredients.map((i) => i.name),
        ...recipe.ingredients.flatMap((i) => (i.productOptions || []).map((o) => o.label)),
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!query || haystack.includes(query)) &&
        (protein === "all" || recipe.proteinType === protein) &&
        (include === "all" || (include === "included" ? plan.included : !plan.included))
      );
    });
  };

  const renderCommentComposerInner = (recipe, scope) => {
    const list = commentsForRecipe(recipe.id);
    const draft = commentDrafts.get(recipe.id) || "";
    const fb = commentFeedback.get(recipe.id);
    return `
      <div class="comment-chips" aria-label="빠른 태그">
        ${COMMENT_QUICK_CHIPS.map(
          (chip) =>
            `<button type="button" class="comment-chip" data-comment-chip="${escapeHTML(recipe.id)}" data-chip-text="${escapeHTML(chip)}">+ ${escapeHTML(chip)}</button>`
        ).join("")}
      </div>
      <div class="comment-form-row">
        <textarea class="comment-input" rows="2"
          data-comment-input="${escapeHTML(recipe.id)}"
          data-comment-scope="${escapeHTML(scope)}"
          placeholder="예: 간 조금 덜 짜게 / 단백질 다른 걸로 바꿔줘">${escapeHTML(draft)}</textarea>
        <div class="comment-submit-row">
          <span style="font-size:10px; color:var(--muted); font-weight:700;">로컬 저장 + HIVE 자동 전송</span>
          <button type="button" class="comment-submit-btn" data-comment-submit="${escapeHTML(recipe.id)}" data-comment-scope="${escapeHTML(scope)}">저장 · HIVE에 바로 전송</button>
        </div>
      </div>
      ${
        fb
          ? `<div class="comment-status ${fb.kind === "hive" ? "is-hive" : "is-copied"}">${escapeHTML(fb.text)}</div>`
          : ""
      }
      ${
        list.length
          ? `<div class="comment-history">
              ${list
                .map(
                  (c) => `
                  <div class="comment-item">
                    <div class="comment-item-body">
                      <p>${escapeHTML(c.text)}</p>
                      <div class="comment-item-meta">
                        <span>${escapeHTML(formatCommentTime(c.createdAt))}</span>
                        <span class="comment-sync-pill ${c.synced === "hive" ? "is-hive" : "is-copied"}">${c.synced === "hive" ? "HIVE 전달됨" : "로컬·복사됨"}</span>
                      </div>
                    </div>
                    <button type="button" class="comment-del-btn" data-comment-delete="${escapeHTML(c.id)}" aria-label="코멘트 삭제" title="삭제">×</button>
                  </div>
                `
                )
                .join("")}
            </div>`
          : ""
      }
    `;
  };

  const renderRecipeCard = (recipe) => {
    const plan = prepState.plans[recipe.id];
    const accent = RECIPE_ACCENT[recipe.accent] || { color: "var(--owned)", ink: "var(--ink)" };
    const cost = recipeCost(recipe);
    const nut = recipeNutrition(recipe);
    const per = recipe.mealsPerBatch;
    const kcalPerPack = Math.round(nut.kcal / per);
    const proteinPerPack = Math.round(nut.protein / per);
    const meat = recipeMeatSummary(recipe);
    const mealsLabel = plan.included
      ? `${plan.batches}×${per}끼 (${plan.batches * per}끼)`
      : `1×${per}끼 · 미포함`;
    const cmtList = commentsForRecipe(recipe.id);
    const isCommentOpen = openCommentCards.has(recipe.id);

    return `
      <article class="item-card ${plan.included ? "is-selected" : "is-muted"}"
        style="--card-accent: ${accent.color}; --card-accent-ink: ${accent.ink};">
        <div class="card-banner">
          <span class="card-code">${escapeHTML(recipe.no)} · ${escapeHTML(recipe.shortTag)}</span>
          <label class="include-toggle ${plan.included ? "is-on" : ""}">
            <input type="checkbox" data-prep-include="${escapeHTML(recipe.id)}" ${plan.included ? "checked" : ""} />
            ${plan.included ? "✓ 포함" : "제외"}
          </label>
        </div>
        <div class="card-body">
          <div class="card-head">
            <div class="item-title">
              <span>${escapeHTML(mealsLabel)}</span>
              <strong>${escapeHTML(recipe.name)}</strong>
            </div>
            <div class="status-row">
              <button class="option-pill" type="button" data-prep-detail="${escapeHTML(recipe.id)}" title="클릭해 재료 옵션·조리법 보기">
                ${escapeHTML(meat.label)}${meat.switchable ? " <small>⇄</small>" : ""}
              </button>
              ${
                recipe.containerRule
                  ? `<span class="container-pill is-${escapeHTML(recipe.containerRule.kind)}" title="${escapeHTML(recipe.containerRule.detail)}">${escapeHTML(recipe.containerRule.badge)}</span>`
                  : ""
              }
            </div>
          </div>
          <div class="card-meta is-prep">
            <div class="meta-box">
              <span>1팩 단백질·kcal</span>
              <strong title="단백질 ${proteinPerPack}g · ${kcalPerPack}kcal · 탄 ${Math.round(nut.carbs / per)}g · 지 ${Math.round(nut.fat / per)}g">${proteinPerPack}g · ${kcalPerPack}kcal</strong>
            </div>
            <div class="meta-box">
              <span>1팩 가격</span>
              <strong title="1회(${per}끼) 약 ${rounded(cost)}원">약 ${rounded(cost / per)}원</strong>
            </div>
          </div>
          <div class="recipe-actions">
            <div class="stepper" aria-label="${escapeHTML(recipe.name)} 조리 횟수">
              <button type="button" data-prep-minus="${escapeHTML(recipe.id)}" ${!plan.included ? "disabled" : ""} aria-label="조리 횟수 줄이기">−</button>
              <span>${plan.included ? `${plan.batches}회` : "0회"}</span>
              <button type="button" data-prep-plus="${escapeHTML(recipe.id)}" ${plan.included && plan.batches >= 10 ? "disabled" : ""} aria-label="조리 횟수 늘리기">+</button>
            </div>
            <button class="card-action detail" type="button" data-prep-detail="${escapeHTML(recipe.id)}">조리법·옵션</button>
          </div>
          <div class="card-comment-wrap">
            <button type="button" class="card-comment-toggle" data-comment-toggle="${escapeHTML(recipe.id)}" aria-expanded="${isCommentOpen ? "true" : "false"}">
              <span>💬 내 코멘트 · 수정 요청</span>
              ${cmtList.length ? `<span class="cmt-badge">${cmtList.length}건</span>` : `<span style="color:var(--muted);font-size:10px;">${isCommentOpen ? "접기 ▲" : "쓰기 ▾"}</span>`}
            </button>
            ${
              isCommentOpen
                ? `<div class="card-comment-drawer">${renderCommentComposerInner(recipe, "card")}</div>`
                : ""
            }
          </div>
        </div>
      </article>
    `;
  };

  const renderPastaGuide = () => {
    const g = PREP_DATA.pastaGuide;
    if (!g) return "";
    return `
      <section class="pasta-guide-panel" aria-label="숏파스타 밀프렙 핵심 규칙">
        <div class="pasta-guide-head">
          <div>
            <h3>🍝 ${escapeHTML(g.title)}</h3>
            <p>${escapeHTML(g.subtitle)}</p>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="option-pill" data-prep-detail="oil-pasta">05 알리오·오일 닭안심 푸실리 보기 ↗</button>
            <button type="button" class="option-pill" data-prep-detail="ragu-pasta">04 라구 토마토 펜네 보기 ↗</button>
          </div>
        </div>
        <div class="pasta-tips-strip">
          ${g.tips
            .map(
              (t) => `
              <div class="pasta-tip-cell">
                <span>${escapeHTML(t.label)}</span>
                <p>${escapeHTML(t.text)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  };

  const renderChickenScienceStrip = () => {
    const sg = PREP_DATA.chickenScienceGuide;
    if (!sg) return "";
    return `
      <section class="science-strip-panel" aria-label="닭안심 닭곰탕 및 저칼로리 카레 과학 핵심">
        <div class="pasta-guide-head">
          <div>
            <h3>🔬 ${escapeHTML(sg.title)}</h3>
            <p>${escapeHTML(sg.subtitle)}</p>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="option-pill" data-prep-detail="chicken-gomtang">06 닭곰탕 보기 ↗</button>
            <button type="button" class="option-pill" data-prep-detail="curry">01 저칼로리 카레 보기 ↗</button>
            <button type="button" class="option-pill" data-prep-detail="thai-kaprao">07 팟카파오 보기 ↗</button>
          </div>
        </div>
        <div class="science-strip-grid">
          ${sg.cards
            .map(
              (c) => `
              <div class="science-card">
                <span>${escapeHTML(c.tag)}</span>
                <strong>${escapeHTML(c.title)}</strong>
                <p>${escapeHTML(c.body)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  };

  const renderContainerRuleBar = () => {
    const rules = PREP_DATA.containerRules;
    if (!rules || !rules.length) return "";
    return `
      <div class="container-rule-bar" aria-label="용기 및 재가열 조리 규칙">
        ${rules
          .map(
            (r) => `
            <div class="container-rule-card is-${escapeHTML(r.kind)}">
              <span class="container-rule-tag">${r.kind === "glass" ? "🫙" : "🥡"} ${escapeHTML(r.tag)}</span>
              <strong>${escapeHTML(r.title)}</strong>
              <p>${escapeHTML(r.desc)}</p>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  };

  const CART_RECIPE_LABELS = {
    "01": "01 카레",
    "02": "02 제육",
    "03": "03 김치제육",
    "04": "04 라구",
    "05": "05 오일",
    "06": "06 닭곰탕",
    "07": "07 팟카파오",
  };

  const OFFLINE_ICONS = {
    "offline-staple-cheongyang": "🌶️",
    "offline-staple-green-onion": "🧅",
    "offline-staple-garlic": "🧄",
    "offline-staple-cabbage": "🥬",
  };

  const CART_GROUP_ORDER = [
    "돼지 다짐육",
    "생 닭안심",
    "신규 단백질 · 음료",
    "프렙 특화 재료",
    "레몬즙 대체 · 채소 보충",
    "집앞 마트 구매",
    "집 상비 채소",
  ];

  const CART_GROUP_SUBTITLES = {
    "돼지 다짐육": "네이버 쇼핑 A/B안 비교 · 1kg × 2팩 (2kg 반반 프렙)",
    "생 닭안심": "네이버 쇼핑 A/B안 비교 · 냉장 2kg 즉시 프렙 vs 5kg 최저단가",
    "신규 단백질 · 음료": "고등어 · 훈제오리 · 구이용 돼지고기 · 탄산수 · 고단백 두유",
    "프렙 특화 재료": "7종 레시피 전용 파스타·소스·마늘쫑·묵은지 (기본소스 7종 제외)",
    "레몬즙 대체 · 채소 보충": "레몬즙 20ml 과학 판정 제외 → 실효 식이섬유·채소 선택 대체",
    "집앞 마트 구매": "택배 해동·재냉동 뭉침 방지를 위해 집앞 마트에서 직접 구매",
    "집 상비 채소": "온라인 장바구니 제외 · 집에서 항상 구비하는 기본 채소 4종",
  };

  const sortCartGroups = (items) => {
    const groups = Array.from(new Set(items.map((i) => i.group)));
    groups.sort((a, b) => {
      const ia = CART_GROUP_ORDER.indexOf(a);
      const ib = CART_GROUP_ORDER.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    return groups;
  };

  const renderCartMain = () => {
    const cart = PREP_DATA.cartV2;
    const allItems = cartV2AllItems();
    const coupangCount = allItems.filter((i) => i.channel === "coupang").length;
    const naverCount = allItems.filter((i) => i.channel === "naver").length;
    const offlineCount = allItems.filter((i) => i.channel === "offline").length;

    const query = ($("#cartSearch")?.value || "").trim().toLowerCase();
    const doneFilter = $("#cartDoneFilter")?.value || "all";

    const filtered = allItems.filter((item) => {
      if (activeCartChannel !== "all" && item.channel !== activeCartChannel) return false;
      const isDone = cartV2Checked.has(item.id);
      if (doneFilter === "todo" && isDone) return false;
      if (doneFilter === "done" && !isDone) return false;
      if (query) {
        const hay = [
          item.name,
          item.spec,
          item.group,
          item.optionTag,
          item.optionLabel,
          item.note,
          ...(item.recipes || []).map((r) => CART_RECIPE_LABELS[r] || r),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const tabs = [
      { id: "all", label: "전체", count: allItems.length },
      { id: "coupang", label: "쿠팡", count: coupangCount },
      { id: "naver", label: "네이버", count: naverCount },
      { id: "offline", label: "기타", count: offlineCount },
    ];

    const presentGroups = sortCartGroups(filtered);
    const policy = cart?.excludedItemsPolicy || {};
    const verdict = policy.lemonJuiceVerdict;

    const renderItemCard = (item) => {
      const checked = cartV2Checked.has(item.id);
      const thumbHtml = item.thumbFile
        ? `<div class="cart-v2-thumb"><img src="./thumbs/${escapeHTML(item.thumbFile)}" alt="${escapeHTML(item.name)}" width="80" height="80" loading="lazy" /></div>`
        : `<div class="cart-v2-thumb is-icon" aria-hidden="true">${OFFLINE_ICONS[item.id] || "🥬"}</div>`;

      const channelPill =
        item.channel === "naver"
          ? `<span class="cart-v2-pill is-nv">네이버</span>`
          : item.channel === "coupang"
            ? `<span class="cart-v2-pill is-cp">쿠팡</span>`
            : `<span class="cart-v2-pill is-off">기타</span>`;

      let optionPill = "";
      if (item.optionTag === "A안") {
        optionPill = `<span class="cart-v2-pill is-a">A안${item.optionLabel ? ` · ${escapeHTML(item.optionLabel)}` : ""}</span>`;
      } else if (item.optionTag === "B안") {
        optionPill = `<span class="cart-v2-pill is-b">B안${item.optionLabel ? ` · ${escapeHTML(item.optionLabel)}` : ""}</span>`;
      } else if (item.optionTag) {
        optionPill = `<span class="cart-v2-pill is-tag">${escapeHTML(item.optionTag)}</span>`;
      }

      const recipePills = (item.recipes || [])
        .map((r) => `<span class="cart-v2-pill is-recipe">${escapeHTML(CART_RECIPE_LABELS[r] || r)}</span>`)
        .join("");

      const reviewMeta = [
        item.rating ? `★${item.rating}` : "",
        item.reviewCount ? `리뷰 ${money(item.reviewCount)}${item.reviewCount === 999 ? "+" : ""}` : "",
      ]
        .filter(Boolean)
        .join(" · ");

      const mainUrl = safeURL(item.url);
      const refUrl = safeURL(item.referenceUrl);

      const actionsHtml = mainUrl
        ? `
          <a class="cart-v2-btn ${item.channel === "naver" ? "is-naver" : ""} ${checked ? "is-done" : ""}"
            href="${escapeHTML(mainUrl)}" target="_blank" rel="noopener noreferrer" data-cart-v2-go="${escapeHTML(item.id)}">
            ${checked ? "담음 ✓ 다시열기 ↗" : item.channel === "naver" ? "네이버 바로가기 ↗" : "쿠팡 바로가기 ↗"}
          </a>
          ${refUrl ? `<a class="cart-v2-btn is-sub" href="${escapeHTML(refUrl)}" target="_blank" rel="noopener noreferrer">다나와 ↗</a>` : ""}
        `
        : `<span class="cart-v2-offline-tag">🏪 집앞 마트 구매</span>`;

      return `
        <article class="cart-v2-card ${checked ? "is-checked" : ""}" data-cart-v2-channel="${escapeHTML(item.channel)}">
          ${thumbHtml}
          <div class="cart-v2-body">
            <div class="cart-v2-badges">
              <label class="cart-v2-check-label ${checked ? "is-checked" : ""}">
                <input type="checkbox" data-cart-v2-check="${escapeHTML(item.id)}" ${checked ? "checked" : ""} aria-label="${escapeHTML(item.name)} 담음 체크" />
                <span>${checked ? "담음" : "체크"}</span>
              </label>
              ${channelPill}
              ${optionPill}
              ${recipePills}
            </div>
            <div class="cart-v2-title">${escapeHTML(item.name)}</div>
            <div class="cart-v2-spec">${escapeHTML(item.spec)}${reviewMeta ? ` · ${escapeHTML(reviewMeta)}` : ""}</div>
            <div class="cart-v2-price-row">
              <span class="cart-v2-price">${item.price != null ? `${money(item.price)}원` : "마트 시세"}</span>
              <span class="cart-v2-unit">${escapeHTML(item.unitPrice || "")}</span>
            </div>
            ${item.note ? `<p class="cart-v2-note">${escapeHTML(item.note)}</p>` : ""}
            <div class="cart-v2-actions">${actionsHtml}</div>
          </div>
        </article>
      `;
    };

    $("#mainCol").innerHTML = `
      <section class="cart-v2-section" id="prepCartV2" style="margin-top:0;" aria-label="프렙 장바구니 3채널 카탈로그">
        <div class="cart-v2-head">
          <div>
            <h3>🛒 장바구니 (${filtered.length}/${allItems.length}종 · 쿠팡 · 네이버 · 기타)</h3>
            <p>바로가기 ↗ 클릭 시 새 탭 열림 + 자동 담음 체크 · 프렙노트 우측 사이드바와 체크 상태 실시간 동기화</p>
          </div>
          <div class="section-head-actions">
            <button type="button" class="comment-hub-btn" data-open-prep-tab>🍳 프렙 레시피 보기 ↗</button>
          </div>
        </div>

        <div class="cart-v2-tabs" role="tablist" aria-label="구매 채널 필터">
          ${tabs
            .map(
              (t) => `
              <button type="button" role="tab" aria-selected="${activeCartChannel === t.id ? "true" : "false"}"
                class="cart-v2-tab ${activeCartChannel === t.id ? "is-active" : ""}"
                data-cart-v2-tab="${escapeHTML(t.id)}">
                <span>${escapeHTML(t.label)}</span>
                <span class="tab-cnt">${t.count}</span>
              </button>
            `
            )
            .join("")}
        </div>

        ${
          verdict
            ? `
          <div class="cart-v2-verdict" role="note">
            <div class="cart-v2-verdict-top">
              <span class="cart-v2-verdict-badge">🚫 레몬즙 20ml 제외 확정</span>
              <strong style="font-size:12px; color:#5a2117;">과학 판정: 채소 대체 0점 · NOW 종합비타민/마그네슘시트레이트 중복 → 냉동 브로콜리·차전자피 선택 대체</strong>
            </div>
            <p>${escapeHTML(verdict.reason)}</p>
          </div>
        `
            : ""
        }

        <div class="cart-v2-policy">
          ${
            policy.basicSaucesExcluded?.length
              ? `<span>기본 소스 ${policy.basicSaucesExcluded.length}종 제외:</span><span class="cart-v2-policy-chip">${escapeHTML(policy.basicSaucesExcluded.join(" · "))}</span>`
              : ""
          }
          ${
            policy.movedToOfflineStaples?.length
              ? `<span>상비 채소 4종 기타 이동:</span><span class="cart-v2-policy-chip">${escapeHTML(policy.movedToOfflineStaples.join(" · "))}</span>`
              : ""
          }
        </div>

        ${
          presentGroups.length
            ? presentGroups
                .map((group) => {
                  const rows = filtered.filter((i) => i.group === group);
                  return `
                    <div class="cart-v2-group">
                      <div class="cart-v2-group-head">
                        <h4>${escapeHTML(group)} (${rows.length})</h4>
                        <span>${escapeHTML(CART_GROUP_SUBTITLES[group] || "")}</span>
                      </div>
                      <div class="cart-v2-grid">
                        ${rows.map(renderItemCard).join("")}
                      </div>
                    </div>
                  `;
                })
                .join("")
            : `<div class="empty-state">조건에 맞는 장바구니 품목이 없습니다.</div>`
        }
      </section>
    `;
  };

  const renderCartAside = () => {
    const allItems = cartV2AllItems();
    const checkedItems = allItems.filter((i) => cartV2Checked.has(i.id));
    const checkedTotal = checkedItems.reduce((sum, i) => sum + (Number(i.price) || 0), 0);
    const remainCount = allItems.length - checkedItems.length;

    const chStats = [
      { id: "coupang", label: "쿠팡", items: allItems.filter((i) => i.channel === "coupang") },
      { id: "naver", label: "네이버 (육류 A/B안)", items: allItems.filter((i) => i.channel === "naver") },
      { id: "offline", label: "기타 (집앞 마트·상비)", items: allItems.filter((i) => i.channel === "offline") },
    ];

    $("#sideCol").innerHTML = `
      <section class="side-cart-panel">
        <div class="side-cart-head">
          <h2>🛒 담기 진행 현황</h2>
          <span class="panel-sub">${checkedItems.length}/${allItems.length} 담음</span>
        </div>
        <div class="stat-grid cols-3" style="margin-bottom:0;">
          <div class="stat-box is-accent">
            <span>담은 품목</span>
            <strong>${checkedItems.length}/${allItems.length}</strong>
          </div>
          <div class="stat-box">
            <span>남은 품목</span>
            <strong>${remainCount}개</strong>
          </div>
          <div class="stat-box">
            <span>담은 합계</span>
            <strong>${money(checkedTotal)}원</strong>
          </div>
        </div>
        <div class="cart-aside-ch-list">
          ${chStats
            .map((ch) => {
              const done = ch.items.filter((i) => cartV2Checked.has(i.id)).length;
              return `
                <button type="button" class="cart-aside-ch-btn ${activeCartChannel === ch.id ? "is-active" : ""}" data-cart-v2-tab="${escapeHTML(ch.id)}">
                  <span>${escapeHTML(ch.label)}</span>
                  <span>${done}/${ch.items.length} 담음</span>
                </button>
              `;
            })
            .join("")}
        </div>
        <div class="panel-actions" style="margin-top:0;">
          <button class="primary" type="button" id="copyCartV2List">목록 복사</button>
          <button type="button" id="resetCartV2Checks">체크 초기화</button>
        </div>
        <p class="panel-footnote" style="margin-top:2px;">
          Tip: 각 상품의 <strong>바로가기 ↗</strong>를 누르면 구매 페이지가 새 탭으로 열리면서 자동으로 <strong>담음 ✓</strong> 체크됩니다.
        </p>
      </section>
    `;
  };

  const isPresetActive = (preset) => {
    const includedIds = prepRecipes.filter((r) => prepState.plans[r.id]?.included).map((r) => r.id);
    if (!preset.recipes) return includedIds.length === prepRecipes.length;
    return (
      includedIds.length === preset.recipes.length &&
      preset.recipes.every((id) => includedIds.includes(id))
    );
  };

  const renderPresetBar = () => {
    const presets = PREP_DATA.presets;
    if (!presets || !presets.length) return "";
    return `
      <div class="preset-bar" role="group" aria-label="2kg 반반 장보기 프리셋">
        <span class="preset-label">🛒 2kg 반반 프리셋 (10끼):</span>
        ${presets
          .map((p) => {
            const active = isPresetActive(p);
            const isAll = !p.recipes;
            return `<button type="button" class="preset-pill ${isAll ? "is-reset" : ""} ${active ? "is-active" : ""}" data-prep-preset="${escapeHTML(p.id)}">${escapeHTML(p.label)}</button>`;
          })
          .join("")}
      </div>
    `;
  };

  const renderPrepMain = () => {
    const items = filteredRecipes();
    const cartCount = cartV2AllItems().length;
    $("#mainCol").innerHTML = `
      <div class="section-head">
        <div>
          <h2>프렙 레시피 (${items.length}/${prepRecipes.length})</h2>
          <p>핵심 레시피 1회 = 고기 1kg (5끼 · 1끼 200g) · 밥 반찬 5종 말랑핏 팬 조리 / 파스타 2종 유리용기 렌지 데우기</p>
        </div>
        <div class="section-head-actions">
          ${
            cartCount
              ? `<button type="button" class="comment-hub-btn" data-open-cart-tab><span>🛒 장바구니 크게 보기</span><span class="hub-count">${cartCount}</span></button>`
              : ""
          }
          <button type="button" class="comment-hub-btn" id="openCommentHub">
            <span>💬 내 레시피 코멘트 모아보기</span>
            <span class="hub-count">${prepComments.length}</span>
          </button>
        </div>
      </div>
      ${
        PREP_DATA.measureStandard
          ? `<div class="measure-bar"><span>📏</span><strong>${escapeHTML(PREP_DATA.measureStandard)}</strong></div>`
          : ""
      }
      ${renderContainerRuleBar()}
      ${renderPresetBar()}
      ${
        items.length
          ? `<div class="card-grid is-prep-grid">${items.map(renderRecipeCard).join("")}</div>`
          : `<div class="empty-state">조건에 맞는 레시피가 없습니다.</div>`
      }
      ${renderChickenScienceStrip()}
      ${renderPastaGuide()}
    `;
  };

  const renderPrepAside = () => {
    const selectedRecipes = prepRecipes.filter((r) => prepState.plans[r.id]?.included);
    const totalMeals = selectedRecipes.reduce((sum, r) => sum + prepState.plans[r.id].batches * r.mealsPerBatch, 0);
    const totalUsed = selectedRecipes.reduce((sum, r) => sum + recipeCost(r) * prepState.plans[r.id].batches, 0);

    const allItems = cartV2AllItems();
    const coupangCount = allItems.filter((i) => i.channel === "coupang").length;
    const naverCount = allItems.filter((i) => i.channel === "naver").length;
    const offlineCount = allItems.filter((i) => i.channel === "offline").length;
    const doneTotal = allItems.filter((i) => cartV2Checked.has(i.id)).length;

    const sideTabs = [
      { id: "coupang", label: "쿠팡", count: coupangCount },
      { id: "naver", label: "네이버", count: naverCount },
      { id: "offline", label: "기타", count: offlineCount },
    ];

    const visibleItems = allItems.filter((i) => i.channel === sideCartChannel);
    const groups = sortCartGroups(visibleItems);

    const groupsHtml = groups
      .map((group) => {
        const rows = visibleItems.filter((i) => i.group === group);
        return `
          <div class="side-cart-group">
            <div class="side-cart-group-label">
              <span>${escapeHTML(group)}</span>
              <span>${rows.length}</span>
            </div>
            ${rows
              .map((item) => {
                const checked = cartV2Checked.has(item.id);
                const thumbHtml = item.thumbFile
                  ? `<div class="side-cart-thumb"><img src="./thumbs/${escapeHTML(item.thumbFile)}" alt="${escapeHTML(item.name)}" width="36" height="36" loading="lazy" /></div>`
                  : `<div class="side-cart-thumb is-icon" aria-hidden="true">${OFFLINE_ICONS[item.id] || "🥬"}</div>`;
                const abBadge =
                  item.optionTag === "A안"
                    ? `<span class="side-cart-badge is-a">A안</span>`
                    : item.optionTag === "B안"
                      ? `<span class="side-cart-badge is-b">B안</span>`
                      : "";
                const href = safeURL(item.url);
                const actionEl = href
                  ? `<a class="side-cart-go ${item.channel === "naver" ? "is-naver" : ""} ${checked ? "is-done" : ""}" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer" data-cart-v2-go="${escapeHTML(item.id)}">${checked ? "담음 ✓" : "바로가기 ↗"}</a>`
                  : `<span class="side-cart-off">마트</span>`;
                return `
                  <div class="side-cart-row ${checked ? "is-checked" : ""}">
                    <input type="checkbox" data-cart-v2-check="${escapeHTML(item.id)}" ${checked ? "checked" : ""} aria-label="${escapeHTML(item.name)} 담음 체크" />
                    ${thumbHtml}
                    <div class="side-cart-info">
                      <div class="side-cart-name" title="${escapeHTML(item.name)}">${escapeHTML(item.name)}</div>
                      <div class="side-cart-meta">
                        ${abBadge}
                        <b>${item.price != null ? `${money(item.price)}원` : "마트 시세"}</b>
                      </div>
                    </div>
                    ${actionEl}
                  </div>
                `;
              })
              .join("")}
          </div>
        `;
      })
      .join("");

    $("#sideCol").innerHTML = `
      <section class="side-cart-panel" id="sidePrepCart" aria-label="3채널 원클릭 장바구니">
        <div class="side-cart-head">
          <h2>🛒 장바구니 <span class="panel-sub" style="font-size:11px;">${doneTotal}/${allItems.length} 담음</span></h2>
          <button type="button" class="side-cart-expand-btn" data-open-cart-tab>크게 보기 ↗</button>
        </div>
        <div class="side-cart-meal-strip">
          <span>선택 레시피 <strong>${totalMeals}끼</strong></span>
          <span>예상 사용분 <strong>약 ${rounded(totalUsed)}원</strong></span>
        </div>
        <div class="side-cart-tabs" role="tablist" aria-label="사이드바 구매 채널">
          ${sideTabs
            .map(
              (t) => `
              <button type="button" role="tab" aria-selected="${sideCartChannel === t.id ? "true" : "false"}"
                class="side-cart-tab ${sideCartChannel === t.id ? "is-active" : ""}"
                data-side-cart-tab="${escapeHTML(t.id)}">
                <span>${escapeHTML(t.label)}</span><em>${t.count}</em>
              </button>
            `
            )
            .join("")}
        </div>
        <div class="side-cart-verdict">🚫 레몬즙 20ml 제외 확정 · 브로콜리/차전자피 대체 · 바로가기 클릭 시 자동 체크</div>
        <div class="side-cart-scroll">${groupsHtml}</div>
        <div class="side-cart-foot">
          <button class="link-btn" type="button" id="copyCartV2List">목록 복사</button>
          <button class="link-btn" type="button" id="resetCartV2Checks">체크 초기화</button>
        </div>
      </section>
    `;
  };

  // --- Modals ---
  const openSupplementModal = (id) => {
    const item = supplementMap.get(id);
    if (!item) return;
    activeModal = { type: "supplement", id };
    const picked = suppState.selectedIds.includes(item.id);
    const tier = TIER_STYLE[item.tier];
    const sourceHref = safeURL(item.source?.url);

    $("#modalBody").innerHTML = `
      <div class="modal-title">
        <div>
          <span class="status" style="--status-color: ${tier.color}; --status-ink: ${tier.ink};">${escapeHTML(item.tierBadge)}</span>
          <h2 id="modalTitle">${escapeHTML(item.name)}</h2>
          <p class="lead">${escapeHTML(item.timeLabel)} · 쉬는 달: ${escapeHTML(item.restCycle)}</p>
        </div>
        <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
      </div>

      <div class="modal-metrics">
        <div class="stat-box">
          <span>1회 용량</span>
          <strong>${escapeHTML(item.doseShort)}</strong>
        </div>
        <div class="stat-box">
          <span>1일 비용</span>
          <strong>${escapeHTML(item.dailyCostLabel)}</strong>
        </div>
        <div class="stat-box">
          <span>병당 일수</span>
          <strong>약 ${item.daysPerBottle}일치</strong>
        </div>
        <div class="stat-box is-accent">
          <span>대표가 (${escapeHTML(item.storeLabel)})</span>
          <strong>${money(item.bottlePrice)}원</strong>
        </div>
      </div>

      <div class="modal-section">
        <h3>임상 근거 · 복용 팁</h3>
        <div class="info-box">
          <span>용량 기준: ${escapeHTML(item.dose)}</span>
          <p>${escapeHTML(item.evidenceSummary)}</p>
        </div>
      </div>

      <div class="info-grid">
        <div class="info-box">
          <span>라벨에서 찾을 표기</span>
          <p>${escapeHTML(item.labelCriteria)}</p>
        </div>
        <div class="info-box is-avoid">
          <span>피할 성분 · 형태</span>
          <p>${escapeHTML(item.avoid)}</p>
        </div>
      </div>

      <div class="modal-section">
        <h3>추천 제품 · 실구매가</h3>
        <div class="product-list">
          ${item.products
            .map((prod) => {
              const href = safeURL(prod.url);
              const titleEl = href
                ? `<a class="product-card-title" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(prod.name)} ↗</a>`
                : `<span class="product-card-title">${escapeHTML(prod.name)}</span>`;
              return `
                <div class="product-card ${prod.primary ? "is-primary" : ""}">
                  <div class="product-card-head">
                    ${titleEl}
                    <span class="product-card-price">${money(prod.price)}원</span>
                  </div>
                  <p class="product-card-note"><strong>${escapeHTML(prod.store)}</strong> · ${escapeHTML(prod.priceText)} · 약 ${prod.days}일치</p>
                  <p class="product-card-note">${escapeHTML(prod.note)}</p>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="caution-bar"><strong>주의:</strong> ${escapeHTML(item.caution)}</div>

      <div class="modal-foot">
        <div>
          ${
            sourceHref
              ? `근거: <a href="${escapeHTML(sourceHref)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.source.label)} ↗</a>`
              : ""
          }
        </div>
        <button class="${picked ? "" : "primary"}" type="button" data-modal-supp-toggle="${escapeHTML(item.id)}">
          ${picked ? "루틴에서 빼기" : "루틴 · 장바구니에 담기"}
        </button>
      </div>
    `;

    $("#detailModal").classList.add("is-open");
    $("#detailModal").setAttribute("aria-hidden", "false");
  };

  const openRecipeModal = (id) => {
    const recipe = recipeMap.get(id);
    if (!recipe) return;
    activeModal = { type: "recipe", id };
    const plan = prepState.plans[recipe.id];
    const batches = plan.included ? plan.batches : 1;
    const cost = recipeCost(recipe);
    const nut = recipeNutrition(recipe);
    const per = recipe.mealsPerBatch;
    const accent = RECIPE_ACCENT[recipe.accent] || { color: "var(--owned)", ink: "var(--ink)" };
    const optionItems = recipe.ingredients.filter((i) => i.productOptions && i.productOptions.length);
    const groups = Array.from(new Set(recipe.ingredients.map((i) => i.group)));
    const doneSet = completedSteps.get(recipe.id) || new Set();

    $("#modalBody").innerHTML = `
      <div class="modal-title">
        <div>
          <span class="status" style="--status-color: ${accent.color}; --status-ink: ${accent.ink};">${escapeHTML(recipe.no)} · ${escapeHTML(recipe.label)}</span>
          <h2 id="modalTitle">${escapeHTML(recipe.name)}</h2>
          <p class="lead">${escapeHTML(recipe.description)} (${escapeHTML(recipe.yieldNote)})</p>
        </div>
        <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
      </div>

      <div class="modal-metrics">
        <div class="stat-box">
          <span>1회 (${per}끼) 예상</span>
          <strong>약 ${rounded(cost)}원</strong>
        </div>
        <div class="stat-box is-accent">
          <span>1팩 예상가</span>
          <strong>약 ${rounded(cost / per)}원</strong>
        </div>
        <div class="stat-box">
          <span>1팩 칼로리</span>
          <strong>${Math.round(nut.kcal / per)} kcal</strong>
        </div>
        <div class="stat-box">
          <span>1팩 단·탄·지</span>
          <strong>${Math.round(nut.protein / per)}g · ${Math.round(nut.carbs / per)}g · ${Math.round(nut.fat / per)}g</strong>
        </div>
      </div>

      ${
        recipe.containerRule
          ? `<div class="container-rule-card is-${escapeHTML(recipe.containerRule.kind)}" style="padding:11px 14px;">
              <span class="container-rule-tag">${escapeHTML(recipe.containerRule.badge)}</span>
              <p>${escapeHTML(recipe.containerRule.detail)}</p>
            </div>`
          : ""
      }

      ${
        recipe.scienceBox
          ? `<div class="science-modal-box">
              <h3>${escapeHTML(recipe.scienceBox.title)}</h3>
              <ul>
                ${recipe.scienceBox.points
                  .map(
                    (pt) =>
                      `<li><strong>${escapeHTML(pt.label)}:</strong> ${escapeHTML(pt.text)}</li>`
                  )
                  .join("")}
              </ul>
            </div>`
          : ""
      }

      ${
        optionItems.length
          ? `<div class="modal-section">
              <h3>고기 · 재료 옵션 전환</h3>
              ${optionItems
                .map((item) => {
                  const chosen = chosenProductId(item);
                  return `
                    <div class="radio-group" role="radiogroup" aria-label="${escapeHTML(item.name)}">
                      ${item.productOptions
                        .map((opt) => {
                          const prod = productMap.get(opt.productId);
                          const price = prod ? prepState.prices[prod.id] ?? prod.price : 0;
                          const unitLabel = prod ? prod.packLabel : "1팩";
                          const checked = chosen === opt.productId;
                          return `
                            <label class="radio-pill ${checked ? "is-checked" : ""}">
                              <input type="radio" name="opt-${escapeHTML(item.id)}" value="${escapeHTML(opt.productId)}"
                                data-prep-selection="${escapeHTML(item.id)}" ${checked ? "checked" : ""} />
                              <span>${escapeHTML(opt.label)}</span>
                              ${price ? `<small style="color:var(--muted)">(${money(price)}원 / ${escapeHTML(unitLabel)})</small>` : ""}
                            </label>
                          `;
                        })
                        .join("")}
                    </div>
                  `;
                })
                .join("")}
            </div>`
          : ""
      }

      <div class="modal-section">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
          <h3 style="margin:0;">필요 재료 분량 ${plan.included && batches > 1 ? `(현재 ${batches}회 · ${batches * per}끼 자동 배수 표시)` : `(1회 · ${per}끼 기준)`}</h3>
          <div class="stepper" aria-label="${escapeHTML(recipe.name)} 배수 조절">
            <button type="button" data-prep-minus="${escapeHTML(recipe.id)}" ${!plan.included ? "disabled" : ""} aria-label="조리 횟수 줄이기">−</button>
            <span>${plan.included ? `${plan.batches}회` : "0회"}</span>
            <button type="button" data-prep-plus="${escapeHTML(recipe.id)}" ${plan.included && plan.batches >= 10 ? "disabled" : ""} aria-label="조리 횟수 늘리기">+</button>
          </div>
        </div>
        ${
          PREP_DATA.measureStandard
            ? `<div class="measure-bar" style="margin-bottom:4px;"><span>📏</span><strong>${escapeHTML(PREP_DATA.measureStandard)}</strong></div>`
            : ""
        }
        <div class="ingredient-groups">
          ${groups
            .map((group) => {
              const rows = recipe.ingredients.filter((i) => i.group === group);
              return `
                <div class="ingredient-group">
                  <h4>${escapeHTML(group)}</h4>
                  <ul>
                    ${rows
                      .map((item) => {
                        const displayName =
                          item.productOptions && item.productOptions.length
                            ? (
                                item.productOptions.find((o) => o.productId === chosenProductId(item)) ||
                                item.productOptions[0]
                              ).label
                            : item.name;
                        const multBadge =
                          plan.included && batches > 1
                            ? `<span class="mult-tag">×${batches}=${escapeHTML(quantity(item.amount * batches, item.unit))}</span>`
                            : "";
                        return `<li><span>${escapeHTML(displayName)}</span><b>${escapeHTML(item.displayAmount)}${multBadge}</b></li>`;
                      })
                      .join("")}
                  </ul>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="modal-section">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3>조리법 체크리스트 (${recipe.steps.length}단계)</h3>
          <span class="panel-sub">${doneSet.size}/${recipe.steps.length} 완료</span>
        </div>
        <ol class="step-checklist">
          ${recipe.steps
            .map((step, idx) => {
              const done = doneSet.has(idx);
              return `
                <li>
                  <label class="step-item ${done ? "is-done" : ""}">
                    <input type="checkbox" data-step-recipe="${escapeHTML(recipe.id)}" data-step-index="${idx}" ${done ? "checked" : ""} />
                    <div>
                      <strong>${String(idx + 1).padStart(2, "0")}. ${escapeHTML(step.title)}</strong>
                      <p>${escapeHTML(step.body)}</p>
                    </div>
                  </label>
                </li>
              `;
            })
            .join("")}
        </ol>
      </div>

      <div class="caution-bar">
        <strong>${escapeHTML(recipe.note.label)}:</strong> ${escapeHTML(recipe.note.body)}
      </div>

      <div class="modal-section">
        <h3>💬 내 코멘트 · HIVE 수정 요청</h3>
        <div class="card-comment-drawer">${renderCommentComposerInner(recipe, "modal")}</div>
      </div>

      <div class="modal-foot">
        <span class="panel-footnote" style="margin:0;">${escapeHTML(PREP_DATA.nutritionDisclaimer)}</span>
      </div>
    `;

    $("#detailModal").classList.add("is-open");
    $("#detailModal").setAttribute("aria-hidden", "false");
  };

  const openCommentHubModal = () => {
    activeModal = { type: "comments" };
    const unsyncedCount = prepComments.filter((c) => c.synced !== "hive").length;
    const groupedHtml = prepRecipes
      .map((recipe) => {
        const list = commentsForRecipe(recipe.id);
        if (!list.length) return "";
        return `
          <div class="modal-section">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <h3>${escapeHTML(recipe.no)}. ${escapeHTML(recipe.name)} (${list.length}건)</h3>
              <button type="button" class="option-pill" data-prep-detail="${escapeHTML(recipe.id)}">레시피 열기 ↗</button>
            </div>
            <div class="comment-history">
              ${list
                .map(
                  (c) => `
                  <div class="comment-item" style="background:#f3f6ef;">
                    <div class="comment-item-body">
                      <p>${escapeHTML(c.text)}</p>
                      <div class="comment-item-meta">
                        <span>${escapeHTML(formatCommentTime(c.createdAt))}</span>
                        <span class="comment-sync-pill ${c.synced === "hive" ? "is-hive" : "is-copied"}">${c.synced === "hive" ? "HIVE 전달됨" : "로컬·복사됨"}</span>
                      </div>
                    </div>
                    <button type="button" class="comment-del-btn" data-comment-delete="${escapeHTML(c.id)}" aria-label="코멘트 삭제" title="삭제">×</button>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `;
      })
      .filter(Boolean)
      .join("");

    $("#modalBody").innerHTML = `
      <div class="modal-title">
        <div>
          <span class="status" style="--status-color: var(--owned); --status-ink: var(--owned);">HIVE FEEDBACK HUB</span>
          <h2 id="modalTitle">💬 내 레시피 코멘트 모아보기 (${prepComments.length}건)</h2>
          <p class="lead">각 레시피에 남긴 수정 요청을 한눈에 확인하고 일괄 복사하거나 HIVE 대시보드로 재전송합니다.</p>
        </div>
        <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <button type="button" class="primary" id="copyAllComments" ${!prepComments.length ? "disabled" : ""}>전체 코멘트 일괄 복사</button>
        ${
          unsyncedCount
            ? `<button type="button" id="retryAllComments">미전송 ${unsyncedCount}건 HIVE 재전송</button>`
            : ""
        }
      </div>

      ${
        groupedHtml ||
        `<div class="empty-state">아직 저장된 레시피 코멘트가 없습니다. 각 레시피 카드 하단의 <strong>💬 내 코멘트 · 수정 요청</strong>을 눌러 남겨보세요!</div>`
      }
    `;

    $("#detailModal").classList.add("is-open");
    $("#detailModal").setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    activeModal = null;
    $("#detailModal").classList.remove("is-open");
    $("#detailModal").setAttribute("aria-hidden", "true");
  };

  // --- Copy Builders ---
  const buildSupplementCopyText = () => {
    const selected = SUPPLEMENTS.filter((item) => suppState.selectedIds.includes(item.id));
    const dailyTotal = selected.reduce((sum, item) => sum + item.dailyCost, 0);
    const bottleTotal = selected.reduce((sum, item) => sum + item.bottlePrice, 0);
    const customsBottles = selected.filter((item) => item.countsForCustoms).length;
    const lines = [
      "ZZEE 영양제 루틴 · 장바구니",
      `선택 ${selected.length}종 · 1회 구매 ${money(bottleTotal)}원 · 월 환산 약 ${money(dailyTotal * 30)}원`,
      `통관 한도: ${customsBottles}/${SUPPLEMENT_META.customsLimitBottles}병 (${customsBottles > 6 ? "6병 초과 - 분할 주문 필요" : "안전"})`,
      "",
    ];
    selected.forEach((item) => {
      const p = item.products[0];
      lines.push(
        `- [${item.tierLabel}] ${item.name} (${item.shortTime}, ${item.dose}) | ${item.storeLabel} ${money(item.bottlePrice)}원 (${item.dailyCostLabel}/일)`
      );
      if (p?.url) lines.push(`  ${p.url}`);
    });
    return lines.join("\n").trim();
  };

  const buildCartV2CopyText = () => {
    const allItems = cartV2AllItems();
    const lines = ["ZZEE 프렙 장바구니 (쿠팡 · 네이버 · 기타)", ""];
    const channels = [
      { id: "coupang", label: "쿠팡" },
      { id: "naver", label: "네이버 (육류 A/B안)" },
      { id: "offline", label: "기타 (집앞 마트·상비)" },
    ];
    channels.forEach((ch) => {
      const rows = allItems.filter((i) => i.channel === ch.id);
      if (!rows.length) return;
      lines.push(`[${ch.label}]`);
      rows.forEach((item) => {
        const mark = cartV2Checked.has(item.id) ? "☑" : "☐";
        const priceStr = item.price != null ? `${money(item.price)}원` : "마트 시세";
        const tag = item.optionTag ? `[${item.optionTag}] ` : "";
        lines.push(`${mark} ${tag}${item.name} · ${priceStr}${item.url ? ` · ${item.url}` : ""}`);
      });
      lines.push("");
    });
    return lines.join("\n").trim();
  };

  // --- Main Render & Routing ---
  const resolveRouteFromHash = () => {
    const hash = window.location.hash.replace(/^#/, "").toLowerCase();
    if (hash === "prep") return { tab: "prep", channel: null };
    if (hash === "cart") return { tab: "cart", channel: "all" };
    if (hash === "cart-coupang") return { tab: "cart", channel: "coupang" };
    if (hash === "cart-naver") return { tab: "cart", channel: "naver" };
    if (hash === "cart-etc" || hash === "cart-offline") return { tab: "cart", channel: "offline" };
    return { tab: "supplements", channel: null };
  };

  const hashForCartChannel = (ch) => {
    if (ch === "coupang") return "#cart-coupang";
    if (ch === "naver") return "#cart-naver";
    if (ch === "offline") return "#cart-etc";
    return "#cart";
  };

  const syncTabUI = () => {
    document.querySelectorAll("[data-tab-btn]").forEach((btn) => {
      const isCurrent = btn.dataset.tabBtn === activeTab;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-current", isCurrent ? "page" : "false");
    });
    $("#suppControls").classList.toggle("is-hidden", activeTab !== "supplements");
    $("#prepControls").classList.toggle("is-hidden", activeTab !== "prep");
    const cartControls = $("#cartControls");
    if (cartControls) cartControls.classList.toggle("is-hidden", activeTab !== "cart");
    const chSel = $("#cartChannelSelect");
    if (chSel && chSel.value !== activeCartChannel) chSel.value = activeCartChannel;
  };

  const render = () => {
    syncTabUI();
    if (activeTab === "supplements") {
      renderSupplementsMain();
      renderSupplementsAside();
      if (activeModal?.type === "supplement") openSupplementModal(activeModal.id);
    } else if (activeTab === "cart") {
      renderCartMain();
      renderCartAside();
    } else {
      renderPrepMain();
      renderPrepAside();
      if (activeModal?.type === "recipe") openRecipeModal(activeModal.id);
      else if (activeModal?.type === "comments") openCommentHubModal();
    }
  };

  const switchTab = (nextTab, updateHash = true, nextChannel = null) => {
    activeTab = nextTab === "prep" || nextTab === "cart" ? nextTab : "supplements";
    if (activeTab === "cart" && nextChannel) {
      activeCartChannel = nextChannel;
    }
    closeModal();
    if (updateHash) {
      const targetHash = activeTab === "cart" ? hashForCartChannel(activeCartChannel) : `#${activeTab}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }
    render();
  };

  // --- Event Delegation ---
  document.querySelectorAll("[data-tab-btn]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      switchTab(btn.dataset.tabBtn, true);
    });
  });

  window.addEventListener("hashchange", () => {
    const route = resolveRouteFromHash();
    const channelChanged = route.tab === "cart" && route.channel && route.channel !== activeCartChannel;
    if (route.tab !== activeTab || channelChanged) {
      switchTab(route.tab, false, route.channel);
    }
  });

  ["#suppSearch", "#suppTierFilter", "#suppTimeFilter", "#prepSearch", "#prepProteinFilter", "#prepIncludeFilter", "#cartSearch", "#cartDoneFilter"].forEach(
    (selector) => {
      const el = $(selector);
      if (!el) return;
      el.addEventListener("input", render);
      el.addEventListener("change", render);
    }
  );

  const cartChannelSelect = $("#cartChannelSelect");
  if (cartChannelSelect) {
    cartChannelSelect.addEventListener("change", () => {
      activeCartChannel = cartChannelSelect.value || "all";
      history.replaceState(null, "", hashForCartChannel(activeCartChannel));
      render();
    });
  }

  document.addEventListener("input", (event) => {
    const input = event.target.closest("[data-comment-input]");
    if (input) {
      commentDrafts.set(input.dataset.commentInput, input.value);
    }
  });

  document.addEventListener("click", async (event) => {
    if (event.target.closest("[data-close-modal]")) {
      closeModal();
      return;
    }

    if (event.target.closest("#openCommentHub")) {
      openCommentHubModal();
      return;
    }

    if (event.target.closest("[data-open-cart-tab]")) {
      switchTab("cart", true, activeCartChannel || "all");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (event.target.closest("[data-open-prep-tab]")) {
      switchTab("prep", true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const sideCartTab = event.target.closest("[data-side-cart-tab]");
    if (sideCartTab) {
      sideCartChannel = sideCartTab.dataset.sideCartTab || "coupang";
      renderPrepAside();
      return;
    }

    const cartV2Tab = event.target.closest("[data-cart-v2-tab]");
    if (cartV2Tab) {
      activeCartChannel = cartV2Tab.dataset.cartV2Tab || "all";
      if (activeTab === "cart") {
        history.replaceState(null, "", hashForCartChannel(activeCartChannel));
        syncTabUI();
        renderCartMain();
        renderCartAside();
      }
      return;
    }

    const cartV2Go = event.target.closest("[data-cart-v2-go]");
    if (cartV2Go) {
      const id = cartV2Go.dataset.cartV2Go;
      setCartV2ItemChecked(id, true);
      setTimeout(() => {
        if (activeTab === "cart") {
          renderCartMain();
          renderCartAside();
        } else if (activeTab === "prep") {
          const prevScroll = $("#sidePrepCart .side-cart-scroll")?.scrollTop || 0;
          renderPrepAside();
          const nextEl = $("#sidePrepCart .side-cart-scroll");
          if (nextEl) nextEl.scrollTop = prevScroll;
        }
      }, 0);
      return;
    }

    if (event.target.id === "copyCartV2List") {
      const btn = event.target;
      const orig = btn.textContent;
      try {
        await copyText(buildCartV2CopyText());
        btn.textContent = "복사 완료 ✓";
        setTimeout(() => {
          if (btn.isConnected) btn.textContent = orig;
        }, 1400);
      } catch {
        btn.textContent = "복사 실패";
      }
      return;
    }

    if (event.target.id === "resetCartV2Checks") {
      cartV2Checked = new Set();
      saveCartV2Checked();
      if (activeTab === "cart") {
        renderCartMain();
        renderCartAside();
      } else if (activeTab === "prep") {
        renderPrepAside();
      }
      return;
    }

    const presetBtn = event.target.closest("[data-prep-preset]");
    if (presetBtn) {
      const presetId = presetBtn.dataset.prepPreset;
      const preset = (PREP_DATA.presets || []).find((p) => p.id === presetId);
      if (preset) {
        prepRecipes.forEach((r) => {
          const on = !preset.recipes || preset.recipes.includes(r.id);
          prepState.plans[r.id] = { included: on, batches: 1 };
        });
        $("#prepProteinFilter").value = "all";
        $("#prepIncludeFilter").value = "all";
        $("#prepSearch").value = "";
        savePrepState();
        render();
      }
      return;
    }

    const cmtToggle = event.target.closest("[data-comment-toggle]");
    if (cmtToggle) {
      const id = cmtToggle.dataset.commentToggle;
      if (openCommentCards.has(id)) openCommentCards.delete(id);
      else openCommentCards.add(id);
      renderPrepMain();
      if (openCommentCards.has(id)) {
        const area = document.querySelector(`[data-comment-input="${CSS.escape(id)}"][data-comment-scope="card"]`);
        if (area) area.focus();
      }
      return;
    }

    const cmtChip = event.target.closest("[data-comment-chip]");
    if (cmtChip) {
      const id = cmtChip.dataset.commentChip;
      const chipText = cmtChip.dataset.chipText;
      const drawer = cmtChip.closest(".card-comment-drawer");
      const area = drawer?.querySelector("[data-comment-input]");
      const current = (area ? area.value : commentDrafts.get(id) || "").trim();
      const tag = `[${chipText}]`;
      const next = current.includes(tag) ? current : current ? `${current} ${tag} ` : `${tag} `;
      commentDrafts.set(id, next);
      if (area) {
        area.value = next;
        area.focus();
      }
      return;
    }

    const cmtSubmit = event.target.closest("[data-comment-submit]");
    if (cmtSubmit) {
      const id = cmtSubmit.dataset.commentSubmit;
      const drawer = cmtSubmit.closest(".card-comment-drawer");
      const area = drawer?.querySelector("[data-comment-input]");
      const text = area ? area.value : commentDrafts.get(id) || "";
      if (!text.trim()) {
        if (area) area.focus();
        return;
      }
      await submitRecipeComment(id, text, cmtSubmit);
      return;
    }

    const cmtDelete = event.target.closest("[data-comment-delete]");
    if (cmtDelete) {
      const cid = cmtDelete.dataset.commentDelete;
      prepComments = prepComments.filter((c) => c.id !== cid);
      savePrepComments();
      render();
      return;
    }

    if (event.target.id === "copyAllComments") {
      const btn = event.target;
      try {
        await copyText(buildAllCommentsCopyText());
        btn.textContent = "전체 복사 완료 ✓";
        setTimeout(() => {
          if (btn.isConnected) btn.textContent = "전체 코멘트 일괄 복사";
        }, 1400);
      } catch {
        btn.textContent = "복사 실패";
      }
      return;
    }

    if (event.target.id === "retryAllComments") {
      const btn = event.target;
      btn.disabled = true;
      btn.textContent = "HIVE 전송 중...";
      let okCount = 0;
      for (const c of prepComments) {
        if (c.synced === "hive") continue;
        const ok = await postCommentToHive(c.recipeName, c.text);
        if (ok) {
          c.synced = "hive";
          okCount += 1;
        }
      }
      savePrepComments();
      render();
      if (okCount === 0 && btn.isConnected) {
        btn.disabled = false;
        btn.textContent = "연결 실패 (로컬 대시보드 꺼짐)";
      }
      return;
    }

    const suppToggle = event.target.closest("[data-supp-toggle], [data-modal-supp-toggle]");
    if (suppToggle) {
      const id = suppToggle.dataset.suppToggle || suppToggle.dataset.modalSuppToggle;
      if (suppState.selectedIds.includes(id)) {
        suppState.selectedIds = suppState.selectedIds.filter((x) => x !== id);
      } else {
        suppState.selectedIds = [...suppState.selectedIds, id];
      }
      saveSupplementState();
      render();
      return;
    }

    const suppDetail = event.target.closest("[data-supp-detail]");
    if (suppDetail) {
      openSupplementModal(suppDetail.dataset.suppDetail);
      return;
    }

    const prepDetail = event.target.closest("[data-prep-detail]");
    if (prepDetail) {
      openRecipeModal(prepDetail.dataset.prepDetail);
      return;
    }

    const prepMinus = event.target.closest("[data-prep-minus]");
    if (prepMinus) {
      const plan = prepState.plans[prepMinus.dataset.prepMinus];
      if (!plan) return;
      if (plan.included && plan.batches > 1) {
        plan.batches -= 1;
      } else {
        plan.included = false;
        plan.batches = 1;
      }
      savePrepState();
      render();
      return;
    }

    const prepPlus = event.target.closest("[data-prep-plus]");
    if (prepPlus) {
      const plan = prepState.plans[prepPlus.dataset.prepPlus];
      if (!plan) return;
      if (!plan.included) {
        plan.included = true;
        plan.batches = 1;
      } else {
        plan.batches = Math.min(10, plan.batches + 1);
      }
      savePrepState();
      render();
      return;
    }

    if (event.target.id === "copySuppList") {
      const btn = event.target;
      try {
        await copyText(buildSupplementCopyText());
        btn.textContent = "복사 완료 ✓";
        setTimeout(() => {
          if (btn.isConnected) btn.textContent = "목록 복사";
        }, 1400);
      } catch {
        btn.textContent = "복사 실패";
      }
      return;
    }

    if (event.target.id === "resetSuppList") {
      suppState = { selectedIds: defaultSupplementIds() };
      saveSupplementState();
      render();
      return;
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target;

    if (target.dataset.cartV2Check) {
      setCartV2ItemChecked(target.dataset.cartV2Check, target.checked);
      if (activeTab === "cart") {
        renderCartMain();
        renderCartAside();
      } else if (activeTab === "prep") {
        const prevScroll = $("#sidePrepCart .side-cart-scroll")?.scrollTop || 0;
        renderPrepAside();
        const nextEl = $("#sidePrepCart .side-cart-scroll");
        if (nextEl) nextEl.scrollTop = prevScroll;
      }
      return;
    }

    if (target.dataset.prepInclude) {
      const plan = prepState.plans[target.dataset.prepInclude];
      if (plan) {
        plan.included = target.checked;
        savePrepState();
        render();
      }
      return;
    }

    if (target.dataset.prepSelection) {
      prepState.selections[target.dataset.prepSelection] = target.value;
      savePrepState();
      render();
      return;
    }

    if (target.dataset.stepRecipe !== undefined) {
      const recipeId = target.dataset.stepRecipe;
      const idx = Number(target.dataset.stepIndex);
      const set = completedSteps.get(recipeId) || new Set();
      if (target.checked) set.add(idx);
      else set.delete(idx);
      completedSteps.set(recipeId, set);
      if (activeModal?.type === "recipe") openRecipeModal(activeModal.id);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  const initRoute = resolveRouteFromHash();
  activeTab = initRoute.tab;
  if (initRoute.channel) activeCartChannel = initRoute.channel;
  render();
})();
