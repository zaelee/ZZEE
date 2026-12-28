(() => {
  "use strict";

  const STORAGE = {
    calibration: "3z-creator:v1:calibration",
    parts: "3z-creator:v1:parts",
    preprint: "3z-creator:v1:preprint",
    setup: "3z-creator:v1:setup",
    maint: "3z-creator:v1:maintDate",
  };

  const NOZZLES = {
    "0.4": {
      minWall: 1.2,
      layer: "0.20 mm",
      wallGen: "Classic",
      maxPractical: 180,
    },
    "0.2": {
      minWall: 0.8,
      layer: "0.08 mm",
      wallGen: "Arachne",
      maxPractical: 50,
    },
  };

  // Unverified starting clearance values (mm per side, PLA 0.4mm baseline)
  const STARTING_CLEARANCE = {
    press: { label: "압입 (Press)", base: 0.10, axial: "+0.80 mm", tip: "힘을 주어 고정하는 결합입니다. 코끼리발 방지를 위해 구멍 입구 0.5mm×45° 모따기를 넣으세요." },
    snug: { label: "끼움 고정 (Snug)", base: 0.15, axial: "+0.80 mm", tip: "간판·벽등·타일처럼 접착제와 함께 끼우는 부품에 적합합니다. 구멍 안쪽 심(Seam)은 심 페인팅으로 피하세요." },
    slip: { label: "탈착 슬립 (Slip)", base: 0.22, axial: "+0.80 mm", tip: "손으로 쉽게 끼우고 빼는 뚜껑·소품·정렬 핀 기준입니다. 수평 구멍은 티어드롭 단면을 권장합니다." },
    dovetail: { label: "도브테일 · 분할 핀", base: 0.20, axial: "+0.80 mm", tip: "단순 분할과 도브테일은 Bambu Studio 내장 Cut 도구(C)를 우선 사용하고, 공차 키트로 실측 후 조정하세요." },
    hinge: { label: "가동 힌지 (Print-in-Place)", base: 0.40, axial: "축방향 0.35 mm", tip: "프린트 인 플레이스 힌지는 반경 0.40mm·축방향 0.35mm부터 시작하고, 힌지 부위 심을 바깥으로 피하세요." },
    magnet: { label: "자석 포켓", base: 0.15, axial: "깊이 +0.25 mm", tip: "자석 공차(±0.05)와 접착제 두께를 고려했습니다. 레이어 일시정지 매립 시 덮는 두께를 0.6mm 이상 확보하세요." },
  };

  const DEMO_PARTS = [
    { name: "돔 본체", nozzle: "0.4", material: "PLA", color: "브라운", size: "150×150×125" },
    { name: "바닥 타일판", nozzle: "0.4", material: "PLA", color: "다크우드", size: "156×156×8" },
    { name: "여닫이 문 + 프레임", nozzle: "0.4", material: "PLA", color: "베이지", size: "62×48×14" },
    { name: "미니 소품 · 간판 (아크릴 도색용)", nozzle: "0.2", material: "PLA", color: "화이트", size: "34×24×28" },
  ];

  const state = {
    nozzle: "0.4",
    material: "PLA",
    calibration: loadJSON(STORAGE.calibration, {}),
    parts: loadJSON(STORAGE.parts, DEMO_PARTS),
    preprint: loadJSON(STORAGE.preprint, {}),
    setup: loadJSON(STORAGE.setup, {}),
  };

  const $ = (id) => document.getElementById(id);

  function loadJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return structuredCloneFallback(fallback);
      const parsed = JSON.parse(raw);
      return parsed ?? structuredCloneFallback(fallback);
    } catch {
      return structuredCloneFallback(fallback);
    }
  }

  function saveJSON(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore quota / privacy-mode errors gracefully
    }
  }

  function structuredCloneFallback(v) {
    return JSON.parse(JSON.stringify(v));
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.textContent = "";
    }, 2600);
  }

  function comboKey(nozzle = state.nozzle, material = state.material) {
    return `${nozzle}|${material}`;
  }

  function clampPositive(n, fallback) {
    const num = Number(n);
    return Number.isFinite(num) && num > 0 ? num : fallback;
  }

  // ---- HARDWARE BAR ----
  function renderHardware() {
    document.querySelectorAll("[data-nozzle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.nozzle === state.nozzle));
    });
    document.querySelectorAll("[data-material]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.material === state.material));
    });

    const n = NOZZLES[state.nozzle];
    $("m-min-wall").textContent = `${n.minWall.toFixed(1)} mm`;
    $("m-layer").textContent = n.layer;
    $("m-wallgen").textContent = n.wallGen;

    const alertEl = $("hw-alert");
    alertEl.className = "hw-alert";
    alertEl.textContent = "";

    if (state.nozzle === "0.2" && state.material === "TPU") {
      alertEl.classList.add("show", "err");
      alertEl.textContent =
        "금지 조합: 0.2mm 노즐에 TPU는 막힘·버클링 위험이 높습니다. TPU는 반드시 0.4mm 노즐과 건조기 직결로 출력하세요.";
    } else if (state.nozzle === "0.2") {
      alertEl.classList.add("show", "warn");
      alertEl.textContent =
        "0.2mm 노즐 주의: 출력 시간이 3~5배 길어지므로 50mm 이하 소형 파츠에만 권장합니다. 프린터·Bambu Studio 양쪽 노즐 설정을 맞추고 필라멘트를 건조하세요. (CF/GF/야광 금지)";
    } else if (state.material === "PETG") {
      alertEl.classList.add("show", "warn");
      alertEl.textContent =
        "PETG 주의: 습기에 민감하므로 건조기 직결을 권장합니다. 매끈한(Smooth) PEI 판에는 풀(이형제)을 바르고, 기본 텍스처 PEI 판을 권장합니다.";
    } else if (state.material === "TPU") {
      alertEl.classList.add("show", "warn");
      alertEl.textContent =
        "TPU 주의: 건조기 직결 + 0.4mm 노즐 전용입니다. 유연 소재 특성상 슬립·힌지 공차는 부적합하며 압입/개스킷 용도만 실측으로 조정하세요.";
    }

    $("cal-target-combo").textContent = `${state.nozzle}mm · ${state.material}`;
    syncCalInputsFromState();
    renderBed();
    renderTolerance();
    renderSpec();
  }

  // ---- 01 BED CHECKER ----
  function evaluateBed() {
    const w = clampPositive($("bed-w").value, 110);
    const d = clampPositive($("bed-d").value, 70);
    const h = clampPositive($("bed-h").value, 45);
    const brim = Math.max(0, Number($("bed-brim").value) || 0);

    const wEff = w + 2 * brim;
    const dEff = d + 2 * brim;
    const diagSpan = (wEff + dEff) / Math.SQRT2; // Exact AABB side length when rotated 45 deg

    const straightSafe = wEff <= 172 && dEff <= 172;
    const straightPhys = wEff <= 180 && dEff <= 180;
    const diagSafe = diagSpan <= 172;
    const diagPhys = diagSpan <= 180;
    const hSafe = h <= 172;
    const hPhys = h <= 180;

    let status = "ok";
    let title = "";
    let rotateDeg = 0;
    const notes = [];

    if (!hPhys) {
      status = "err";
      title = `높이 초과 (H ${h.toFixed(1)}mm > 180mm) — Z축 분할 필요`;
      notes.push("Bambu Studio의 Cut 도구(C)로 수평 분할하거나 도브테일/커넥터를 추가하세요.");
    } else if (straightSafe) {
      status = hSafe ? "ok" : "warn";
      title = hSafe ? "안전 영역(172mm) 내 바로 배치 가능" : "바닥은 안전, 높이만 172mm 초과 (180mm 이내)";
    } else if (straightPhys) {
      status = "warn";
      title = `물리 한계(180mm) 이내 — 브림 포함 ${wEff.toFixed(1)}×${dEff.toFixed(1)}mm (여유 촉박)`;
      notes.push("172mm 권장 영역을 넘었습니다. Bambu Studio 미리보기에서 브림·퍼지라인 간섭을 꼭 확인하세요.");
    } else if (diagSafe || diagPhys) {
      status = "warn";
      rotateDeg = 45;
      title = `직교 배치 초과 → 45° 대각 회전 시 추정 배치 가능 (외곽 ${diagSpan.toFixed(1)}mm)`;
      notes.push("직육면체 외곽 기준 45° 회전 추정치입니다. 실제 형상에 따라 여유가 더 남거나 부족할 수 있으니 Bambu Studio에서 최종 확인하세요.");
    } else {
      status = "err";
      title = `베드 크기 초과 (브림 포함 ${wEff.toFixed(1)}×${dEff.toFixed(1)}mm > 180mm)`;
      if (brim > 0 && w <= 180 && d <= 180) {
        notes.push(`모델 자체(${w}×${d}mm)는 180mm 이내지만 양쪽 브림(${brim * 2}mm) 때문에 초과했습니다. 브림 폭을 줄이거나 끄고 재확인하세요.`);
      } else {
        notes.push("Bambu Studio의 Cut 도구(C · 도브테일/커넥터)로 부품을 나누어 출력하세요.");
      }
    }

    // Bed-slinger orientation & 0.2mm nozzle checks
    const minBase = Math.min(w, d);
    const aspectH = h / Math.max(1, minBase);
    if (aspectH > 3.0) {
      notes.push(`키가 큰 형상(높이/밑면 비율 ${aspectH.toFixed(1)}): 긴 바닥면을 Y축과 평행하게 두고(90° 회전 검토), 5mm 이상 외곽 브림과 Y 가속도 하향을 권장합니다.`);
      if (rotateDeg === 0 && w > d) {
        rotateDeg = 90;
      }
    } else if (rotateDeg === 0 && w > d && w / d >= 1.8) {
      notes.push("베드 슬링어(Y축 왕복) 안정성을 위해 긴 쪽을 Y축과 평행하게 90° 돌려 배치하는 편이 유리합니다.");
    }

    if (state.nozzle === "0.2" && Math.max(w, d, h) > 50) {
      if (status === "ok") status = "warn";
      notes.push(`0.2mm 노즐 실용 권장 크기(50mm) 초과(최대 ${Math.max(w, d, h).toFixed(1)}mm): 출력 시간이 매우 길어집니다. 0.4mm 노즐 전환을 검토하세요.`);
    }

    return { w, d, h, brim, wEff, dEff, diagSpan, status, title, rotateDeg, notes };
  }

  function renderBed() {
    const res = evaluateBed();
    const box = $("bed-verdict");
    box.className = `verdict-box ${res.status}`;
    $("bed-verdict-title").textContent = res.title;
    $("bed-verdict-sub").textContent =
      `모델 ${res.w}×${res.d}×${res.h} mm · 브림 포함 바닥 ${res.wEff.toFixed(1)}×${res.dEff.toFixed(1)} mm (45° 대각 외곽 ${res.diagSpan.toFixed(1)} mm)`;

    const ul = $("bed-verdict-notes");
    ul.textContent = "";
    res.notes.forEach((txt) => {
      const li = document.createElement("li");
      li.textContent = txt;
      ul.appendChild(li);
    });

    // Update SVG preview (1 SVG unit == 1 mm inside 180x180 bed centered at 110,108)
    const drawW = Math.min(res.w, 200);
    const drawD = Math.min(res.d, 200);
    const drawWEff = Math.min(res.wEff, 208);
    const drawDEff = Math.min(res.dEff, 208);

    const group = $("svg-part-group");
    group.setAttribute("transform", `translate(110,108) rotate(${res.rotateDeg})`);

    const brimRect = $("svg-brim");
    brimRect.setAttribute("x", (-drawWEff / 2).toFixed(1));
    brimRect.setAttribute("y", (-drawDEff / 2).toFixed(1));
    brimRect.setAttribute("width", drawWEff.toFixed(1));
    brimRect.setAttribute("height", drawDEff.toFixed(1));
    brimRect.setAttribute("visibility", res.brim > 0 ? "visible" : "hidden");

    const partRect = $("svg-part");
    partRect.setAttribute("x", (-drawW / 2).toFixed(1));
    partRect.setAttribute("y", (-drawD / 2).toFixed(1));
    partRect.setAttribute("width", drawW.toFixed(1));
    partRect.setAttribute("height", drawD.toFixed(1));
    const fillCol = res.status === "err" ? "#b6341d" : res.status === "warn" ? "#9c620a" : "#173b32";
    partRect.setAttribute("fill", fillCol);

    const lbl = $("svg-part-label");
    lbl.textContent = `${res.w}×${res.d}${res.rotateDeg ? ` (${res.rotateDeg}°)` : ""}`;

    return res;
  }

  // ---- 02 TOLERANCE CALCULATOR & CALIBRATION ----
  function getEffectiveTolerance() {
    const fitKey = $("tol-fit").value;
    const pin = clampPositive($("tol-pin").value, 8.0);
    const spec = STARTING_CLEARANCE[fitKey];
    const rec = state.calibration[comboKey()];

    let perSide = spec.base;
    let measured = false;
    let sourceText = "미측정 · 초기 시작값";
    let extraNote = spec.tip;

    if (rec && rec[fitKey] != null && Number.isFinite(Number(rec[fitKey]))) {
      perSide = Number(rec[fitKey]);
      measured = true;
      sourceText = `실측값 적용 (${rec.filament || `${state.nozzle}mm ${state.material}`})`;
    } else if (state.material === "PETG" && fitKey !== "magnet") {
      sourceText = "미측정 · 초기 시작값 (PETG 키트 검증 필요)";
      extraNote =
        "PETG는 심 덩어리·흘러내림 때문에 PLA보다 편측 +0.05mm 정도 느슨하게 필요한 경우가 많습니다. 고정 적용하지 말고 공차 키트로 실측해 저장하세요.";
    } else if (state.material === "TPU") {
      if (fitKey === "slip" || fitKey === "hinge" || fitKey === "dovetail") {
        sourceText = "TPU 비권장 결합";
        extraNote = "유연한 TPU는 탈착 슬립·가동 힌지·도브테일에 적합하지 않습니다. 압입(0.00~-0.10mm 간섭) 위주로 실측하세요.";
      } else {
        sourceText = "미측정 · TPU 실측 필수";
      }
    } else if (state.nozzle === "0.2" && fitKey === "hinge") {
      perSide = 0.30;
      sourceText = "미측정 · 0.2mm 초기 시작값";
    }

    const hole = pin + 2 * perSide;
    return { fitKey, fitLabel: spec.label, pin, perSide, hole, axial: spec.axial, measured, sourceText, extraNote };
  }

  function renderTolerance() {
    const t = getEffectiveTolerance();
    $("tol-combo-label").textContent = `${state.nozzle} mm · ${state.material} · ${t.fitLabel}`;
    const badge = $("tol-source-badge");
    badge.textContent = t.sourceText;
    badge.className = `calc-source-badge ${t.measured ? "measured" : "unverified"}`;

    $("tol-hole-out").textContent = `구멍 지름 ${t.hole.toFixed(2)} mm`;
    $("tol-formula-out").textContent = `${t.pin.toFixed(2)} + 2 × ${t.perSide.toFixed(2)} mm (편측 간극)`;
    $("tol-axial").textContent = t.axial;
    $("tol-fit-tip").textContent = t.extraNote;
    return t;
  }

  function syncCalInputsFromState() {
    const rec = state.calibration[comboKey()] || {};
    $("cal-filament").value = rec.filament || "";
    $("cal-press").value = rec.press != null ? Number(rec.press).toFixed(2) : "";
    $("cal-snug").value = rec.snug != null ? Number(rec.snug).toFixed(2) : "";
    $("cal-slip").value = rec.slip != null ? Number(rec.slip).toFixed(2) : "";
    renderSavedCalList();
  }

  function renderSavedCalList() {
    const wrap = $("saved-cal-list");
    wrap.textContent = "";
    const entries = Object.entries(state.calibration);
    if (!entries.length) {
      const p = document.createElement("p");
      p.className = "panel-sub";
      p.style.margin = "0";
      p.textContent = "아직 저장된 실측 기록이 없습니다. 공차 키트 v2를 출력한 뒤 위에서 저장하세요.";
      wrap.appendChild(p);
      return;
    }

    const title = document.createElement("strong");
    title.textContent = `저장된 실측 기록 (${entries.length}건 · 이 브라우저에 보관)`;
    wrap.appendChild(title);

    entries.forEach(([key, rec]) => {
      const [noz, mat] = key.split("|");
      const row = document.createElement("div");
      row.className = "saved-cal-item";

      const info = document.createElement("span");
      const summary = [
        rec.press != null ? `압입 ${Number(rec.press).toFixed(2)}` : null,
        rec.snug != null ? `끼움 ${Number(rec.snug).toFixed(2)}` : null,
        rec.slip != null ? `슬립 ${Number(rec.slip).toFixed(2)}` : null,
      ]
        .filter(Boolean)
        .join(" · ");
      info.textContent = `${noz}mm ${mat}${rec.filament ? ` (${rec.filament})` : ""} — ${summary}`;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn danger sm";
      delBtn.textContent = "삭제";
      delBtn.addEventListener("click", () => {
        delete state.calibration[key];
        saveJSON(STORAGE.calibration, state.calibration);
        syncCalInputsFromState();
        renderTolerance();
        renderSpec();
        showToast("실측 기록을 삭제했습니다.");
      });

      row.appendChild(info);
      row.appendChild(delBtn);
      wrap.appendChild(row);
    });
  }

  function saveCalibration() {
    const press = $("cal-press").value ? Number($("cal-press").value) : null;
    const snug = $("cal-snug").value ? Number($("cal-snug").value) : null;
    const slip = $("cal-slip").value ? Number($("cal-slip").value) : null;
    if (press === null && snug === null && slip === null) {
      showToast("압입·끼움·슬립 중 최소 1개 항목을 선택하세요.");
      return;
    }
    const key = comboKey();
    state.calibration[key] = {
      nozzle_mm: Number(state.nozzle),
      material: state.material,
      filament: $("cal-filament").value.trim(),
      press,
      snug,
      slip,
      measured_at: new Date().toISOString().slice(0, 10),
    };
    saveJSON(STORAGE.calibration, state.calibration);
    renderSavedCalList();
    renderTolerance();
    renderSpec();
    showToast(`${state.nozzle}mm · ${state.material} 실측값을 저장했습니다.`);
  }

  function exportCalibrationJSON() {
    const payload = {
      schema_version: "1.0.0",
      status: Object.keys(state.calibration).length ? "measured" : "unmeasured",
      exported_at: new Date().toISOString(),
      records: Object.values(state.calibration),
    };
    downloadText("a1mini_calibration.local.json", JSON.stringify(payload, null, 2), "application/json");
    showToast("a1mini_calibration.local.json을 내보냈습니다.");
  }

  function importCalibrationJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const next = {};
        if (Array.isArray(parsed.records)) {
          parsed.records.forEach((r) => {
            if (!r || !r.nozzle_mm || !r.material) return;
            const k = `${String(r.nozzle_mm)}|${String(r.material)}`;
            next[k] = r;
          });
        } else if (parsed && typeof parsed === "object") {
          Object.entries(parsed).forEach(([k, v]) => {
            if (k.includes("|") && v && typeof v === "object") next[k] = v;
          });
        }
        state.calibration = { ...state.calibration, ...next };
        saveJSON(STORAGE.calibration, state.calibration);
        syncCalInputsFromState();
        renderTolerance();
        renderSpec();
        showToast(`실측 기록 ${Object.keys(next).length}건을 불러왔습니다.`);
      } catch {
        showToast("유효한 실측 JSON 파일이 아닙니다.");
      }
    };
    reader.readAsText(file, "utf-8");
  }

  // ---- 03 NON-AMS PLATE PLANNER ----
  function groupPlates() {
    const map = new Map();
    state.parts.forEach((p) => {
      const key = `${p.nozzle}|${p.material}|${p.color.trim() || "미지정"}`;
      if (!map.has(key)) {
        map.set(key, { nozzle: p.nozzle, material: p.material, color: p.color.trim() || "미지정", items: [] });
      }
      map.get(key).items.push(p);
    });
    // Sort by nozzle (0.4 first), then material, then color so nozzle swaps stay minimal
    return Array.from(map.values()).sort((a, b) => {
      if (a.nozzle !== b.nozzle) return a.nozzle === "0.4" ? -1 : 1;
      if (a.material !== b.material) return a.material.localeCompare(b.material);
      return a.color.localeCompare(b.color);
    });
  }

  function renderParts() {
    const tbody = $("parts-tbody");
    tbody.textContent = "";

    if (!state.parts.length) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 6;
      td.style.color = "#53645d";
      td.textContent = "등록된 부품이 없습니다. 위에서 부품을 추가하거나 '디오라마 예시'를 눌러보세요.";
      tr.appendChild(td);
      tbody.appendChild(tr);
    } else {
      state.parts.forEach((p, idx) => {
        const tr = document.createElement("tr");
        [p.name, `${p.nozzle}mm`, p.material, p.color, p.size || "—"].forEach((val) => {
          const td = document.createElement("td");
          td.textContent = val;
          tr.appendChild(td);
        });
        const tdDel = document.createElement("td");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn danger sm";
        btn.textContent = "삭제";
        btn.addEventListener("click", () => {
          state.parts.splice(idx, 1);
          saveJSON(STORAGE.parts, state.parts);
          renderParts();
          renderSpec();
        });
        tdDel.appendChild(btn);
        tr.appendChild(tdDel);
        tbody.appendChild(tr);
      });
    }

    const groups = groupPlates();
    const nozzlesUsed = new Set(groups.map((g) => g.nozzle));
    const swaps = Math.max(0, nozzlesUsed.size - 1);
    const hasBadCombo = state.parts.some((p) => p.nozzle === "0.2" && p.material === "TPU");

    $("plate-summary").textContent = groups.length
      ? `총 ${groups.length}개 출력 그룹(플레이트) · 노즐 교체 ${swaps}회 · 실제 베드 배치는 Bambu Studio에서 최종 확정하세요.${
          hasBadCombo ? " ⚠️ 0.2mm + TPU 금지 조합이 포함되어 있습니다!" : ""
        }`
      : "";

    const container = $("plate-groups");
    container.textContent = "";
    groups.forEach((g, idx) => {
      const card = document.createElement("article");
      card.className = "plate-card";
      const head = document.createElement("div");
      head.className = "plate-card-head";
      const title = document.createElement("strong");
      title.textContent = `Plate ${String(idx + 1).padStart(2, "0")} · ${g.color}`;
      const badge = document.createElement("span");
      badge.className = "pill";
      badge.textContent = `${g.nozzle}mm · ${g.material}`;
      head.appendChild(title);
      head.appendChild(badge);
      card.appendChild(head);

      const ul = document.createElement("ul");
      g.items.forEach((it) => {
        const li = document.createElement("li");
        li.textContent = `${it.name}${it.size ? ` (${it.size}mm)` : ""}`;
        ul.appendChild(li);
      });
      card.appendChild(ul);
      container.appendChild(card);
    });
  }

  // ---- CHECKLISTS & MAINTENANCE ----
  function initChecklist(containerId, storageKey, stateObj, progressId) {
    const inputs = document.querySelectorAll(`#${containerId} input[type="checkbox"]`);
    const updateCount = () => {
      if (!progressId) return;
      const done = Array.from(inputs).filter((i) => i.checked).length;
      $(progressId).textContent = `${done} / ${inputs.length}`;
    };
    inputs.forEach((inp) => {
      const k = inp.dataset.check || inp.dataset.setup;
      inp.checked = Boolean(stateObj[k]);
      inp.addEventListener("change", () => {
        stateObj[k] = inp.checked;
        saveJSON(storageKey, stateObj);
        updateCount();
      });
    });
    updateCount();
  }

  function renderMaintenance() {
    const inp = $("maint-date");
    const status = $("maint-status");
    const saved = window.localStorage.getItem(STORAGE.maint) || "";
    if (saved && !inp.value) inp.value = saved;
    if (!inp.value) {
      status.textContent = "미기록 (월 1회 권장)";
      status.style.color = "#53645d";
      return;
    }
    const diffDays = Math.floor((Date.now() - new Date(inp.value).getTime()) / 86400000);
    if (diffDays >= 30) {
      status.textContent = `${diffDays}일 경과 — 레일 방청 윤활 점검 필요!`;
      status.style.color = "#972512";
    } else if (diffDays >= 0) {
      status.textContent = `${diffDays}일 전 정비 완료 (양호)`;
      status.style.color = "#1c5b2a";
    } else {
      status.textContent = "예정일 기록됨";
      status.style.color = "#53645d";
    }
  }

  // ---- INTEGRATED PRINT-SPEC.MD ----
  function renderSpec() {
    const bed = evaluateBed();
    const tol = getEffectiveTolerance();
    const groups = groupPlates();
    const n = NOZZLES[state.nozzle];

    const lines = [
      `# A1 mini Print Spec (3Z Creator)`,
      ``,
      `- **Printer**: Bambu Lab A1 mini (180×180×180mm · Standalone / No AMS)`,
      `- **Active Hardware**: ${state.nozzle}mm 노즐 · ${state.material} (최소 벽 ${n.minWall.toFixed(1)}mm · 표준 레이어 ${n.layer} · ${n.wallGen})`,
      `- **Target Footprint**: ${bed.w} × ${bed.d} × ${bed.h} mm (브림 ${bed.brim}mm → 바닥 ${bed.wEff.toFixed(1)}×${bed.dEff.toFixed(1)}mm / 판정: ${bed.title})`,
      `- **Tolerance Basis**: ${tol.sourceText} — ${tol.fitLabel}: 핀 Ø${tol.pin.toFixed(2)}mm → **구멍 Ø${tol.hole.toFixed(2)}mm** (편측 ${tol.perSide.toFixed(2)}mm · 입구 모따기 0.5mm×45° · ${tol.axial})`,
      ``,
      `## 1. Non-AMS Plate Breakdown (Nozzle -> Material -> Color)`,
      `| Plate | Nozzle | Material | Color | Parts |`,
      `| :--- | :--- | :--- | :--- | :--- |`,
    ];

    if (groups.length) {
      groups.forEach((g, idx) => {
        const partList = g.items.map((it) => `${it.name}${it.size ? ` (${it.size})` : ""}`).join(", ");
        lines.push(`| P${String(idx + 1).padStart(2, "0")} | ${g.nozzle}mm | ${g.material} | ${g.color} | ${partList} |`);
      });
    } else {
      lines.push(`| P01 | ${state.nozzle}mm | ${state.material} | (색상 입력) | (부품 입력) |`);
    }

    lines.push(
      ``,
      `## 2. Verification States (Do Not Conflate)`,
      `- [ ] ① Mesh Preflight (\`& $A1 preflight <file.stl> --nozzle ${state.nozzle} --strict\`)`,
      `- [ ] ② Bambu Studio Slicer Preview (overhangs, tree supports, brim bounds, seam placement)`,
      `- [ ] ③ Physical Test Print (first layer checked, actual fit logged in \`a1mini_calibration.local.json\`)`
    );

    $("spec-output").value = lines.join("\n");
  }

  // ---- HELPERS ----
  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} 복사했습니다.`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${label} 복사했습니다.`);
    }
  }

  function downloadText(filename, content, mime = "text/markdown;charset=utf-8") {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ---- WIRE EVENTS ----
  function init() {
    document.querySelectorAll("[data-nozzle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.nozzle = btn.dataset.nozzle;
        $("p-nozzle").value = state.nozzle;
        renderHardware();
      });
    });

    document.querySelectorAll("[data-material]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.material = btn.dataset.material;
        $("p-mat").value = state.material;
        renderHardware();
      });
    });

    ["bed-w", "bed-d", "bed-h", "bed-brim"].forEach((id) => {
      $(id).addEventListener("input", () => {
        renderBed();
        renderSpec();
      });
      $(id).addEventListener("change", () => {
        renderBed();
        renderSpec();
      });
    });

    document.querySelectorAll("[data-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [w, d, h, brim] = btn.dataset.sample.split(",");
        $("bed-w").value = w;
        $("bed-d").value = d;
        $("bed-h").value = h;
        $("bed-brim").value = brim;
        renderBed();
        renderSpec();
      });
    });

    ["tol-fit", "tol-pin"].forEach((id) => {
      $(id).addEventListener("input", () => {
        renderTolerance();
        renderSpec();
      });
      $(id).addEventListener("change", () => {
        renderTolerance();
        renderSpec();
      });
    });

    $("btn-save-cal").addEventListener("click", saveCalibration);
    $("btn-export-cal").addEventListener("click", exportCalibrationJSON);
    $("btn-import-cal").addEventListener("click", () => $("file-import-cal").click());
    $("file-import-cal").addEventListener("change", (e) => {
      importCalibrationJSON(e.target.files?.[0]);
      e.target.value = "";
    });

    $("part-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("p-name").value.trim();
      const color = $("p-color").value.trim();
      if (!name || !color) return;
      state.parts.push({
        name,
        nozzle: $("p-nozzle").value,
        material: $("p-mat").value,
        color,
        size: $("p-size").value.trim(),
      });
      saveJSON(STORAGE.parts, state.parts);
      $("p-name").value = "";
      $("p-size").value = "";
      renderParts();
      renderSpec();
      showToast(`'${name}' 부품을 추가했습니다.`);
    });

    $("btn-load-demo").addEventListener("click", () => {
      state.parts = structuredCloneFallback(DEMO_PARTS);
      saveJSON(STORAGE.parts, state.parts);
      renderParts();
      renderSpec();
      showToast("디오라마 다색 예시를 불러왔습니다.");
    });

    $("btn-clear-parts").addEventListener("click", () => {
      state.parts = [];
      saveJSON(STORAGE.parts, state.parts);
      renderParts();
      renderSpec();
      showToast("부품 목록을 비웠습니다.");
    });

    $("btn-reset-checks").addEventListener("click", () => {
      state.preprint = {};
      saveJSON(STORAGE.preprint, state.preprint);
      document.querySelectorAll('#preprint-checklist input[type="checkbox"]').forEach((i) => {
        i.checked = false;
      });
      $("check-progress").textContent = "0 / 6";
      showToast("이번 출력 체크리스트를 초기화했습니다.");
    });

    $("btn-copy-spec").addEventListener("click", () => copyText($("spec-output").value, "print-spec.md를"));
    $("btn-download-spec").addEventListener("click", () => {
      downloadText("print-spec.md", $("spec-output").value);
      showToast("print-spec.md 파일을 저장했습니다.");
    });

    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = $(btn.dataset.copyTarget);
        if (el) copyText(String(el.value ?? el.textContent ?? "").trim(), "내용을");
      });
    });

    $("maint-date").addEventListener("change", (e) => {
      window.localStorage.setItem(STORAGE.maint, e.target.value);
      renderMaintenance();
    });

    const matBtns = document.querySelectorAll("[data-mat-filter]");
    const matCards = document.querySelectorAll("[data-mat-card]");
    matBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.matFilter;
        matBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        matCards.forEach((card) => {
          card.classList.remove("hl", "dim");
          if (target === "all") return;
          if (card.dataset.matCard === target) card.classList.add("hl");
          else card.classList.add("dim");
        });
      });
    });

    initChecklist("preprint-checklist", STORAGE.preprint, state.preprint, "check-progress");
    initChecklist("setup-checklist", STORAGE.setup, state.setup, null);
    renderParts();
    renderHardware();
    renderMaintenance();
  }

  init();
})();
