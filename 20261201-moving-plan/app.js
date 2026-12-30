(() => {
  'use strict';

  const DATA = window.ZZEE_HOME_DATA;
  const CAMPING = window.ZZEE_CAMPING_DATA || DATA?.camping;
  if (!DATA || !CAMPING) return;

  // =========================================================================
  // 1. ShoppingMath (exact preserved moving-plan calculation rules)
  // =========================================================================
  const finite = (value) => typeof value === 'number' && Number.isFinite(value) && value >= 0;
  const eligible = (item) => !['owned', 'family'].includes(item.kind);
  const optionFor = (item, saved) =>
    item.options.find((option) => option.id === saved?.optionId) ||
    item.options.find((option) => option.id === item.defaultOption) ||
    item.options[0];

  function calculateMoving(items, movingState = {}) {
    const result = {
      selected: 0,
      goodsMin: 0,
      goodsMax: 0,
      shippingMin: 0,
      shippingMax: 0,
      unknownGoods: 0,
      unknownShipping: 0,
    };
    for (const item of items) {
      const saved = movingState[item.id];
      if (!eligible(item) || !(saved?.selected ?? item.selected)) continue;
      const option = optionFor(item, saved);
      result.selected += 1;
      if (finite(option.priceMin) && finite(option.priceMax)) {
        result.goodsMin += option.priceMin;
        result.goodsMax += option.priceMax;
      } else {
        result.unknownGoods += 1;
      }
      if (finite(option.shippingMin) && finite(option.shippingMax)) {
        result.shippingMin += option.shippingMin;
        result.shippingMax += option.shippingMax;
      } else {
        if (finite(option.shippingMin)) {
          result.shippingMin += option.shippingMin;
          result.shippingMax += option.shippingMin;
        }
        result.unknownShipping += 1;
      }
    }
    return {
      ...result,
      totalMin: result.goodsMin + result.shippingMin,
      totalMax: result.goodsMax + result.shippingMax,
    };
  }

  function purchaseScenarios(items, movingState = {}) {
    const cartState = {};
    const mainState = {};
    const extraState = {};
    const allState = {};
    for (const item of items) {
      const isPurchase = eligible(item) && item.budgetRole !== 'readiness';
      const isExtra = item.budgetRole === 'extra';
      const optionId = optionFor(item, movingState[item.id]).id;
      cartState[item.id] = { selected: item.kind === 'cart', optionId: item.defaultOption };
      mainState[item.id] = { selected: isPurchase && !isExtra, optionId };
      extraState[item.id] = { selected: isPurchase && isExtra, optionId };
      allState[item.id] = { selected: isPurchase, optionId };
    }
    return {
      cart: calculateMoving(items, cartState),
      main: calculateMoving(items, mainState),
      extras: calculateMoving(items, extraState),
      all: calculateMoving(items, allState),
    };
  }

  window.ShoppingMath = { calculate: calculateMoving, eligible, optionFor, purchaseScenarios };

  // =========================================================================
  // 2. Utilities, Formatting & Escaping
  // =========================================================================
  const nf = new Intl.NumberFormat('ko-KR');
  const esc = (text) =>
    String(text ?? '').replace(/[&<>"']/g, (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
    );

  const safeHttpUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url.trim());
  const safeAssetUrl = (url) =>
    typeof url === 'string' &&
    (/^https?:\/\//i.test(url.trim()) || /^(?:\.\/|\.\.\/)[a-zA-Z0-9._/\-?=&%#]+$/.test(url.trim()));

  const renderStrongText = (raw) =>
    String(raw ?? '')
      .split(/(<strong>.*?<\/strong>)/gi)
      .map((part) => {
        const m = /^<strong>(.*?)<\/strong>$/i.exec(part);
        return m ? `<strong>${esc(m[1])}</strong>` : esc(part);
      })
      .join('');

  const moneyRange = (min, max) => {
    if (!finite(min) || !finite(max)) return '확인 필요';
    return min === max ? `${nf.format(min)}원` : `${nf.format(min)}~${nf.format(max)}원`;
  };

  const moneyOne = (val) => (val == null || !Number.isFinite(val) ? '확인 필요' : `${nf.format(val)}원`);

  const formatUsd = (val) => {
    if (!val) return '';
    return Number.isInteger(val) ? `$${val}` : `$${val.toFixed(2)}`;
  };

  const compactKrw = (val) => {
    if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) return '-';
    if (val >= 10000) {
      const m = val / 10000;
      const rounded = Math.round(m * 10) / 10;
      return `₩${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}만`;
    }
    if (val >= 1000) {
      const k = val / 1000;
      const rounded = Math.round(k * 10) / 10;
      return `₩${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}천`;
    }
    return `₩${nf.format(val)}`;
  };

  const formatManVal = (wonVal) => {
    const m = wonVal / 10000;
    const rounded = Math.round(m * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  };

  const printerRangeMan = (min, max) => {
    if (!finite(min) || !finite(max)) return '확인 필요';
    if (min === 0 && max === 0) return '0원';
    if (min === max) return moneyOne(min);
    if (min < 10000 && max < 10000) return moneyRange(min, max);
    return `${formatManVal(min)}~${formatManVal(max)}만원`;
  };

  const weightNumber = (w) => Number(String(w || '').replace(/[^0-9.]/g, '')) || 0;
  const priceNumber = (p) => Number(String(p || '').replace(/[^0-9]/g, '')) || 0;
  const won = (v) => (v ? `₩${nf.format(v)}` : '-');
  const gram = (v) => (v >= 1000 ? `${(v / 1000).toFixed(2)}kg` : `${Math.round(v)}g`);

  const compactCampingPrice = (price) => {
    const v = priceNumber(price);
    return v ? compactKrw(v) : '-';
  };

  const brandMark = (brand) => {
    const clean = String(brand || '').replace(/\s+by\s+.*/i, '').trim();
    if (!clean) return 'ITEM';
    if (clean.length <= 10) return clean;
    return clean
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 4)
      .toUpperCase();
  };

  const shortSize = (str) => {
    if (!str) return '-';
    return String(str).split('·')[0].split(';')[0].trim().slice(0, 14) || '-';
  };

  // Minimal clean SVG icon by category for monogram fallback tiles
  function categoryIconSvg(category) {
    const c = String(category || '').toLowerCase();
    if (/침실|sleep/.test(c)) {
      return '<svg viewBox="0 0 24 24"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M3 14h18"/><path d="M7 10V8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/></svg>';
    }
    if (/가전|화면|power|lighting|lantern|headlamp|speaker/.test(c)) {
      return '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
    }
    if (/냄비|팬|주방|cook|kitchen|fire/.test(c)) {
      return '<svg viewBox="0 0 24 24"><path d="M4 11h16v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-4z"/><path d="M2 11h20M9 7v2M15 7v2"/></svg>';
    }
    if (/칼|도마|tools|후가공|유지보수/.test(c)) {
      return '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
    }
    if (/배기|방진|공기질/.test(c)) {
      return '<svg viewBox="0 0 24 24"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>';
    }
    if (/필라멘트|온습도/.test(c)) {
      return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v5M12 15v5M4 12h5M15 12h5"/></svg>';
    }
    if (/전원|화재/.test(c)) {
      return '<svg viewBox="0 0 24 24"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>';
    }
    if (/shelter|캠핑|tent/.test(c)) {
      return '<svg viewBox="0 0 24 24"><path d="M12 3L2 20h20L12 3z"/><path d="M12 12v8"/></svg>';
    }
    if (/backpack|보관|드레스룸|수납|작업대|cooler|wagon/.test(c)) {
      return '<svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M9 6V4h6v2M4 11h16"/></svg>';
    }
    if (/카메라|camera/.test(c)) {
      return '<svg viewBox="0 0 24 24"><path d="M4 7h3l2-2h6l2 2h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></svg>';
    }
    return '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M9 15h6"/></svg>';
  }

  function mediaTileHtml({ img, fallbackImg, alt, category, badge, dark = false }) {
    const validImg = safeAssetUrl(img) ? img : safeAssetUrl(fallbackImg) ? fallbackImg : '';
    const validFb = safeAssetUrl(fallbackImg) && fallbackImg !== validImg ? fallbackImg : '';
    return `<div class="gear-image${dark ? ' is-dark' : ''}">
      ${
        validImg
          ? `<img src="${esc(validImg)}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback-src="${esc(validFb)}" data-img-guard="1" />`
          : ''
      }
      <div class="img-monogram"${validImg ? ' hidden' : ''}>
        ${categoryIconSvg(category)}
        <span>${esc(category || badge || 'ITEM')}</span>
      </div>
      ${badge ? `<span class="brand-logo" title="${esc(badge)}">${esc(badge)}</span>` : ''}
    </div>`;
  }

  function bindImageGuards(root) {
    if (!root) return;
    root.querySelectorAll('img[data-img-guard]').forEach((img) => {
      const onErr = () => {
        const fbSrc = img.dataset.fallbackSrc;
        if (fbSrc && img.getAttribute('src') !== fbSrc) {
          img.dataset.fallbackSrc = '';
          img.src = fbSrc;
          return;
        }
        img.hidden = true;
        const mono = img.nextElementSibling;
        if (mono && mono.classList.contains('img-monogram')) mono.hidden = false;
      };
      img.addEventListener('error', onErr);
      if (img.complete && !img.naturalWidth) onErr();
    });
  }

  // =========================================================================
  // 3. Storage & Legacy Key Preservation (100% backward compatible)
  // =========================================================================
  const STORAGE_KEY = 'zzee-home-board-20261216-v1';
  const LEGACY_MOVING_KEY = 'moving-shopping-20261120-v2';
  const LEGACY_WISH_SAVED_KEY = 'zzee-wishlist-saved-v1';
  const LEGACY_WISH_VARIANTS_KEY = 'zzee-wishlist-variants-v2';

  const CAMPING_LOCAL_KEY = 'zzee-camping-local-gear';
  const CAMPING_NOTES_KEY = 'zzee-camping-gear-notes';
  const CAMPING_PACK_KEY = 'zzee-camping-pack-preview';

  const allMovingItems = DATA.moving.items || [];
  const movingItems = allMovingItems.filter((i) => i.boardTab !== 'interior');
  const interiorItems = allMovingItems.filter((i) => i.boardTab === 'interior');
  const kitchenItems = DATA.kitchen.items || [];
  const wishlistItems = DATA.wishlist.items || [];
  const discoverData = DATA.discover || {};
  const discoverItems = discoverData.items || [];
  const baseCampingItems = CAMPING.items || [];
  const requiredPackCategories = CAMPING.requiredPackCategories || [];
  const printerGuide = DATA.printerGuide || {};
  const printerItems = printerGuide.items || [];
  const legacyAliases = DATA.wishlist.legacySaveAliases || {};

  const safeReadJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  };

  const safeWriteJSON = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Page stays functional if storage is unavailable
    }
  };

  function normalizeSavedIds(arr) {
    if (!Array.isArray(arr)) return [];
    return [...new Set(arr.map((id) => legacyAliases[id] || id).filter((id) => typeof id === 'string' && id))];
  }

  const VALID_TABS = ['moving', 'interior', 'kitchen', 'wishlist', 'discover', 'camping', 'printer'];
  const CAMPING_SECTION_HASHES = {
    'shared-gear': 'Shared Gear',
    backpacking: 'Backpacking',
    'auto-camping': 'Auto Camping',
  };

  function resolveTabFromHash() {
    const raw = window.location.hash.replace(/^#/, '').trim();
    if (raw === 'interior-planb') return { tab: 'interior', section: 'planb' };
    if (raw === 'moving-plana') return { tab: 'moving', section: 'moving-plana' };
    if (raw === 'moving-planb') return { tab: 'moving', section: 'moving-planb' };
    if (VALID_TABS.includes(raw)) return { tab: raw, section: null };
    if (['wishlist-brands', 'wishlist-apparel', 'wishlist-general', 'wishlist-washing-guide'].includes(raw)) {
      return { tab: 'wishlist', section: raw };
    }
    if (CAMPING_SECTION_HASHES[raw]) return { tab: 'camping', section: raw };
    return { tab: null, section: null };
  }

  function getActiveMovingLayoutPlan() {
    const lp = DATA.moving.layoutPlans;
    const planAIds = lp?.planA?.enableIds || [];
    if (!planAIds.length) return 'planA';
    const onCount = planAIds.filter((id) => Boolean(state.moving[id]?.selected)).length;
    if (onCount === planAIds.length) return 'planA';
    if (onCount === 0) return 'planB';
    return 'mixed';
  }

  function applyMovingLayoutPlan(key) {
    const plan = DATA.moving.layoutPlans?.[key];
    if (!plan) return;
    for (const id of plan.enableIds || []) {
      if (state.moving[id]) state.moving[id].selected = true;
    }
    for (const id of plan.disableIds || []) {
      if (state.moving[id]) state.moving[id].selected = false;
    }
    persistBoard();
  }

  function getActiveWoodPlan() {
    const presets = DATA.moving.themePresets;
    if (!presets?.planA?.options || !presets?.planB?.options) return 'planA';
    const ids = Object.keys(presets.planB.options);
    let mujiCnt = 0;
    let planACnt = 0;
    for (const id of ids) {
      const item = allMovingItems.find((x) => x.id === id);
      const opt = item ? optionFor(item, state.moving[id]) : null;
      if (!opt) continue;
      if (opt.theme === 'muji') mujiCnt += 1;
      else if (opt.id === presets.planA.options[id]) planACnt += 1;
    }
    if (mujiCnt === ids.length) return 'planB';
    if (planACnt === ids.length) return 'planA';
    return 'mixed';
  }

  function loadBoardState() {
    const state = {
      activeTab: 'moving',
      moving: {},
      kitchen: {},
      kitchenOptions: {},
      wishlist: {
        checked: {},
        saved: [],
        variants: {},
        sonyLensIncluded: true,
      },
      discover: {
        promotedIds: [],
      },
      printerItems: {},
      printerChecklist: {},
      notes: {},
    };

    const unified = safeReadJSON(STORAGE_KEY, null);
    let legacyMoving = {};
    let legacySaved = [];
    let legacyVariants = {};
    if (!unified) {
      legacyMoving = safeReadJSON(LEGACY_MOVING_KEY, {}) || {};
      legacySaved = safeReadJSON(LEGACY_WISH_SAVED_KEY, []) || [];
      legacyVariants = safeReadJSON(LEGACY_WISH_VARIANTS_KEY, {}) || {};
    }

    const PLAN_A_SYNC_VER = '2026-12-29-planA-v2';
    const needPlanASync = Boolean(unified && unified.planASyncVer !== PLAN_A_SYNC_VER);
    state.planASyncVer = PLAN_A_SYNC_VER;
    const srcMoving = needPlanASync ? {} : (unified?.moving || legacyMoving);
    for (const item of allMovingItems) {
      const saved = srcMoving[item.id];
      state.moving[item.id] = {
        selected: eligible(item) && (typeof saved?.selected === 'boolean' ? saved.selected : Boolean(item.selected)),
        optionId: item.options.some((o) => o.id === saved?.optionId) ? saved.optionId : item.defaultOption,
      };
    }

    const srcKitchen = unified?.kitchen || {};
    const srcKitchenOpts = unified?.kitchenOptions || {};
    for (const item of kitchenItems) {
      state.kitchen[item.id] =
        typeof srcKitchen[item.id] === 'boolean' ? srcKitchen[item.id] : item.include !== false;
      if (Array.isArray(item.options) && item.options.length) {
        const chosen = srcKitchenOpts[item.id];
        const valid = item.options.some((o) => o.id === chosen);
        state.kitchenOptions[item.id] = valid ? chosen : item.defaultOption || item.options[0].id;
      }
    }

    const srcWish = unified?.wishlist;
    state.wishlist.saved = normalizeSavedIds(srcWish ? srcWish.saved : legacySaved);
    state.wishlist.sonyLensIncluded =
      typeof srcWish?.sonyLensIncluded === 'boolean' ? srcWish.sonyLensIncluded : true;
    const srcVariants = srcWish?.variants || legacyVariants || {};
    for (const item of wishlistItems) {
      state.wishlist.checked[item.id] = Boolean(srcWish?.checked?.[item.id]);
      if (item.variantGroup && Array.isArray(item.variants)) {
        const chosen = srcVariants[item.variantGroup];
        const valid = item.variants.some((v) => v.id === chosen);
        state.wishlist.variants[item.variantGroup] = valid ? chosen : item.defaultVariant || item.variants[0].id;
      }
    }

    const validDiscoverIds = new Set(discoverItems.map((d) => d.id));
    const srcPromoted = Array.isArray(unified?.discover?.promotedIds) ? unified.discover.promotedIds : [];
    state.discover.promotedIds = [...new Set(srcPromoted.filter((id) => validDiscoverIds.has(id)))];
    for (const d of discoverItems) {
      if (typeof srcWish?.checked?.[d.id] === 'boolean') {
        state.wishlist.checked[d.id] = srcWish.checked[d.id];
      }
    }

    const srcPrinterItems = unified?.printerItems || {};
    for (const item of printerItems) {
      state.printerItems[item.id] = item.owned
        ? false
        : typeof srcPrinterItems[item.id] === 'boolean'
          ? srcPrinterItems[item.id]
          : Boolean(item.defaultSelected);
    }

    const srcChecklist = unified?.printerChecklist || {};
    for (const entry of printerGuide.checklist || []) {
      state.printerChecklist[entry.id] = Boolean(srcChecklist[entry.id]);
    }

    state.notes = unified?.notes && typeof unified.notes === 'object' ? { ...unified.notes } : {};

    const hashInfo = resolveTabFromHash();
    if (hashInfo.tab) {
      state.activeTab = hashInfo.tab;
    } else if (VALID_TABS.includes(unified?.activeTab)) {
      state.activeTab = unified.activeTab;
    }

    return state;
  }

  const state = loadBoardState();
  const persistBoard = () => safeWriteJSON(STORAGE_KEY, state);

  // Camping state (exact keys & migration from camping-inventory/index.html)
  const isAsdTestItem = (gear) =>
    [gear?.item, gear?.brand, gear?.category].some((v) => String(v || '').trim().toLowerCase() === 'asd');

  let localCampingGear = (safeReadJSON(CAMPING_LOCAL_KEY, []) || []).filter((g) => g && !isAsdTestItem(g));
  safeWriteJSON(CAMPING_LOCAL_KEY, localCampingGear);
  let campingNotes = safeReadJSON(CAMPING_NOTES_KEY, {}) || {};
  let selectedPackIds = new Set(safeReadJSON(CAMPING_PACK_KEY, []) || []);

  Object.entries(CAMPING.migratedPackIds || {}).forEach(([from, to]) => {
    if (selectedPackIds.has(from)) {
      selectedPackIds.delete(from);
      selectedPackIds.add(to);
    }
  });

  const allCampingGear = () => [...baseCampingItems, ...localCampingGear];
  const isBackpackingCandidate = (gear) => gear.section === 'Backpacking' || gear.section === 'Shared Gear';

  function ensureDefaultPack() {
    if (selectedPackIds.size) return;
    allCampingGear()
      .filter((g) => g.status === 'Owned' && isBackpackingCandidate(g))
      .forEach((g) => selectedPackIds.add(g.id));
    safeWriteJSON(CAMPING_PACK_KEY, [...selectedPackIds]);
  }

  function syncPackSelection() {
    const packable = new Set(
      allCampingGear()
        .filter((g) => g.status === 'Owned' && isBackpackingCandidate(g))
        .map((g) => g.id)
    );
    selectedPackIds = new Set([...selectedPackIds].filter((id) => packable.has(id)));
    safeWriteJSON(CAMPING_PACK_KEY, [...selectedPackIds]);
  }

  ensureDefaultPack();

  // =========================================================================
  // 4. Filter / Sort State (per tab) & Active Modal Tracker
  // =========================================================================
  const filtersByTab = {
    moving: { q: '', primary: 'all', secondary: 'all', sort: 'default' },
    interior: { q: '', primary: 'all', secondary: 'all', sort: 'default' },
    kitchen: { q: '', primary: 'all', secondary: 'all', sort: 'default' },
    wishlist: { q: '', primary: 'all', secondary: 'all', sort: 'default' },
    discover: { q: '', primary: 'all', secondary: 'all', sort: 'default' },
    camping: { q: '', primary: 'all', secondary: 'all', sort: 'default' },
    printer: { q: '', primary: 'all', secondary: 'all', sort: 'default' },
  };

  let openModalCtx = null; // { domain, id } | null

  // =========================================================================
  // 5. Domain Calculations
  // =========================================================================
  function discoverToWishItem(d) {
    return {
      id: d.id,
      saveId: `discover-${d.id}`,
      fromDiscover: true,
      discoverId: d.id,
      wishlistGroup: '위시리스트',
      rank: `발견 · ${d.discoveredAt || 'NEW'}`,
      choice: `${d.sourceHandle || 'Instagram'} 발견`,
      mediaDark: false,
      categories: [...new Set([d.wishCategory || 'gear', 'discover'])],
      categoryLabel: `${d.categoryLabel || '발견'} · 승격`,
      title: d.title,
      model: d.brand || d.sourceHandle || 'Instagram',
      priceLabel: d.priceLabel || '참고가',
      price: d.price || '확인 필요',
      priceKrw: typeof d.priceKrw === 'number' ? d.priceKrw : null,
      priceUsd: typeof d.priceUsd === 'number' ? d.priceUsd : null,
      original: '',
      compare: d.sourceHandle || '',
      reason: d.summary || '',
      specs: d.specs || [],
      watch: d.watch || '',
      image: d.image || '',
      alt: d.title,
      searchText: [d.title, d.brand, d.categoryLabel, d.sourceHandle, d.summary, ...(d.specs || [])].join(' '),
      primary: safeHttpUrl(d.officialUrl)
        ? { label: d.officialLabel || '공식 링크', href: d.officialUrl }
        : safeHttpUrl(d.sourceUrl)
          ? { label: '인스타 원본 보기', href: d.sourceUrl }
          : null,
      secondary:
        safeHttpUrl(d.officialUrl) && safeHttpUrl(d.sourceUrl)
          ? { label: '인스타 원본', href: d.sourceUrl }
          : null,
    };
  }

  function allWishlistItems() {
    const promotedSet = new Set(state.discover.promotedIds || []);
    const promoted = discoverItems.filter((d) => promotedSet.has(d.id)).map(discoverToWishItem);
    return [...wishlistItems, ...promoted];
  }
  function getActiveWishView(item) {
    if (item.variantGroup && Array.isArray(item.variants)) {
      const vId = state.wishlist.variants[item.variantGroup] || item.defaultVariant;
      const v = item.variants.find((x) => x.id === vId) || item.variants[0];
      return {
        ...item,
        image: v.image,
        alt: v.alt,
        choice: v.choice,
        categoryLabel: v.category,
        title: v.title,
        model: v.model,
        priceLabel: v.priceLabel,
        price: v.price,
        priceKrw: v.priceKrw,
        priceUsd: v.priceUsd,
        original: v.original,
        compare: v.compare,
        reason: v.reason,
        specs: v.specs,
        watch: v.watch,
        primary: v.primary,
        secondary: v.secondary,
        extraLinks: v.extraLinks || item.extraLinks || null,
        activeSaveId: v.saveId,
        activeVariantId: v.id,
      };
    }
    return { ...item, activeSaveId: item.saveId, activeVariantId: null };
  }

  function getActiveKitchenView(item) {
    if (Array.isArray(item.options) && item.options.length) {
      const optId = state.kitchenOptions[item.id] || item.defaultOption;
      const opt = item.options.find((o) => o.id === optId) || item.options[0];
      return {
        ...item,
        ...opt,
        id: item.id,
        category: item.category,
        options: item.options,
        activeOptionId: opt.id,
      };
    }
    return { ...item, activeOptionId: null };
  }

  function calculateKitchen() {
    let selected = 0;
    let total = 0;
    for (const item of kitchenItems) {
      if (!state.kitchen[item.id]) continue;
      const view = getActiveKitchenView(item);
      selected += 1;
      if (finite(view.price)) total += view.price * (view.qty || 1);
    }
    return { selected, total };
  }

  function calculateWishlist() {
    let selected = 0;
    let krw = 0;
    let usd = 0;
    let sonyWithLens = false;
    for (const item of allWishlistItems()) {
      if (!state.wishlist.checked[item.id]) continue;
      selected += 1;
      const view = getActiveWishView(item);
      if (typeof view.priceKrw === 'number') krw += view.priceKrw;
      if (typeof view.priceUsd === 'number') usd += view.priceUsd;
      if (item.bundle && state.wishlist.sonyLensIncluded) {
        krw += item.bundle.priceKrw;
        sonyWithLens = true;
      }
    }
    return {
      selected,
      krw,
      usd: Math.round(usd * 100) / 100,
      savedCount: state.wishlist.saved.length,
      sonyWithLens,
    };
  }

  function calculatePrinter() {
    let selected = 0;
    let min = 0;
    let max = 0;
    let ownedCount = 0;
    for (const item of printerItems) {
      if (item.owned) {
        ownedCount += 1;
        continue;
      }
      if (!state.printerItems[item.id]) continue;
      selected += 1;
      if (finite(item.priceMin) && finite(item.priceMax)) {
        min += item.priceMin;
        max += item.priceMax;
      }
    }
    return { selected, min, max, ownedCount };
  }

  function calculateGrandSummary() {
    const mv = calculateMoving(movingItems, state.moving);
    const inr = calculateMoving(interiorItems, state.moving);
    const kt = calculateKitchen();
    const wl = calculateWishlist();
    const pr = calculatePrinter();
    const min = mv.totalMin + inr.totalMin + kt.total + wl.krw;
    const max = mv.totalMax + inr.totalMax + kt.total + wl.krw;
    const text = moneyRange(min, max) + (wl.usd > 0 ? ` + ${formatUsd(wl.usd)}` : '');
    return {
      mv,
      inr,
      kt,
      wl,
      pr,
      min,
      max,
      totalCount: mv.selected + inr.selected + kt.selected + wl.selected,
      text,
    };
  }

  // =========================================================================
  // 6. Dynamic Single-Row Controls Configuration
  // =========================================================================
  const $controls = document.getElementById('controlsBar');
  const $search = document.getElementById('searchInput');
  const $primary = document.getElementById('filterPrimary');
  const $secondary = document.getElementById('filterSecondary');
  const $sort = document.getElementById('sortSelect');

  function syncControlsForTab(tab) {
    $controls.hidden = false;
    const f = filtersByTab[tab];
    $search.value = f.q;

    if (tab === 'moving') {
      $search.placeholder = '이사 품목, 가전, 모델, 구매처 검색';
      const cats = [...new Set(movingItems.map((i) => i.category))];
      $primary.innerHTML =
        '<option value="all">전체 웨이브·카테고리</option>' +
        '<optgroup label="구매 웨이브">' +
        '<option value="wave:wave1">1차 구매 (핵심 가전·수납)</option>' +
        '<option value="wave:wave2">2차 구매 (생활용품·정리)</option>' +
        '<option value="wave:owned">보유 · 가족지원</option>' +
        '</optgroup>' +
        `<optgroup label="카테고리">${cats
          .map((c) => `<option value="cat:${esc(c)}">${esc(c)}</option>`)
          .join('')}</optgroup>`;
      $secondary.innerHTML =
        '<option value="all">전체 상태·구매처</option>' +
        '<optgroup label="상태">' +
        '<option value="st:selected">예산 담김</option>' +
        '<option value="st:unselected">후보 (미선택)</option>' +
        '<option value="st:owned">보유·가족</option>' +
        '</optgroup>' +
        '<optgroup label="구매처">' +
        ['오늘의집', '쿠팡', '네이버', '기타'].map((s) => `<option value="store:${esc(s)}">${esc(s)}</option>`).join('') +
        '</optgroup>';
      $sort.innerHTML =
        '<option value="default">웨이브순</option>' +
        '<option value="price-asc">가격 낮은순</option>' +
        '<option value="price-desc">가격 높은순</option>' +
        '<option value="selected">담김 우선</option>';
    } else if (tab === 'interior') {
      $search.placeholder = '가구, 커튼, 러그, 휴도 테이블, 브랜드 검색';
      const cats = [...new Set(interiorItems.map((i) => i.category))];
      $primary.innerHTML =
        '<option value="all">전체 카테고리·웨이브</option>' +
        `<optgroup label="카테고리">${cats
          .map((c) => `<option value="cat:${esc(c)}">${esc(c)}</option>`)
          .join('')}</optgroup>` +
        '<optgroup label="구매 웨이브">' +
        '<option value="wave:wave1">1차 구매 (큰 가구)</option>' +
        '<option value="wave:wave2">2차 구매 (패브릭·소품)</option>' +
        '</optgroup>';
      $secondary.innerHTML =
        '<option value="all">전체 상태·구매처</option>' +
        '<optgroup label="상태">' +
        '<option value="st:selected">예산 담김</option>' +
        '<option value="st:unselected">후보 (미선택)</option>' +
        '</optgroup>' +
        '<optgroup label="구매처">' +
        ['오늘의집', '쿠팡', '네이버', '기타'].map((s) => `<option value="store:${esc(s)}">${esc(s)}</option>`).join('') +
        '</optgroup>';
      $sort.innerHTML =
        '<option value="default">카테고리순</option>' +
        '<option value="price-asc">가격 낮은순</option>' +
        '<option value="price-desc">가격 높은순</option>' +
        '<option value="selected">담김 우선</option>';
    } else if (tab === 'kitchen') {
      $search.placeholder = '주방 품목, 브랜드, 규격 검색';
      const cats = [...new Set(kitchenItems.map((i) => i.category))];
      $primary.innerHTML =
        '<option value="all">전체 카테고리</option>' +
        cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      $secondary.innerHTML =
        '<option value="all">전체 상태</option>' +
        '<option value="checked">예산 담김</option>' +
        '<option value="unchecked">예산 제외</option>' +
        '<option value="st:selected">확정 선택</option>' +
        '<option value="st:proposed">추천 후보</option>' +
        '<option value="st:reserve">예비 후보</option>';
      $sort.innerHTML =
        '<option value="default">카테고리순</option>' +
        '<option value="price-asc">가격 낮은순</option>' +
        '<option value="price-desc">가격 높은순</option>' +
        '<option value="selected">담김 우선</option>';
    } else if (tab === 'wishlist') {
      $search.placeholder = '의류·위시 품목, 브랜드, 모델 검색';
      const cats = (DATA.wishlist.categories || []).filter((c) => c.id !== 'all');
      const fullWish = allWishlistItems();
      const apparelCnt = fullWish.filter((i) => i.wishlistGroup === '의류').length;
      const generalCnt = fullWish.length - apparelCnt;
      $primary.innerHTML =
        '<option value="all">전체 그룹·카테고리</option>' +
        '<optgroup label="그룹">' +
        `<option value="grp:의류">의류 (${apparelCnt}종 · 신발·웨어)</option>` +
        `<option value="grp:위시리스트">위시리스트 (${generalCnt}종 · 장비·테크)</option>` +
        '</optgroup>' +
        `<optgroup label="세부 카테고리">${cats
          .map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`)
          .join('')}<option value="discover">발견에서 승격됨</option></optgroup>`;
      $secondary.innerHTML =
        '<option value="all">전체 상태</option>' +
        '<option value="saved">★ 1순위 저장됨</option>' +
        '<option value="checked">예산 담김</option>' +
        '<option value="unchecked">미선택</option>';
      $sort.innerHTML =
        '<option value="default">그룹·순위순</option>' +
        '<option value="price-asc">가격 낮은순</option>' +
        '<option value="price-desc">가격 높은순</option>' +
        '<option value="saved">★ 저장 우선</option>';
    } else if (tab === 'discover') {
      $search.placeholder = '발견 제품명, 브랜드, 인스타 계정, 메모 검색';
      const cats = discoverData.categories || [];
      $primary.innerHTML =
        '<option value="all">전체 카테고리</option>' +
        cats.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join('');
      $secondary.innerHTML =
        '<option value="all">전체 상태</option>' +
        '<option value="unpromoted">검토 중 (미승격)</option>' +
        '<option value="promoted">★ 위시로 이동됨</option>';
      $sort.innerHTML =
        '<option value="default">최신 발견순</option>' +
        '<option value="date-asc">오래된순</option>' +
        '<option value="promoted">★ 위시 승격 우선</option>';
    } else if (tab === 'camping') {
      $search.placeholder = '장비명, 브랜드, 카테고리 검색';
      const cats = [...new Set(allCampingGear().map((g) => g.category))].sort((a, b) => a.localeCompare(b));
      $primary.innerHTML =
        '<option value="all">전체 섹션·카테고리</option>' +
        '<optgroup label="Section">' +
        CAMPING.sections.map((s) => `<option value="sec:${esc(s)}">${esc(s)}</option>`).join('') +
        '</optgroup>' +
        `<optgroup label="Category">${cats
          .map((c) => `<option value="cat:${esc(c)}">${esc(c)}</option>`)
          .join('')}</optgroup>`;
      $secondary.innerHTML =
        '<option value="all">전체 상태</option>' +
        '<option value="Owned">Owned (보유)</option>' +
        '<option value="Wishlist">Wishlist (위시)</option>' +
        '<option value="Dream Gear">Dream Gear (드림)</option>' +
        '<option value="packed">Packed (패킹중)</option>';
      $sort.innerHTML =
        '<option value="default">섹션순</option>' +
        '<option value="weight-asc">가벼운순</option>' +
        '<option value="weight-desc">무거운순</option>' +
        '<option value="price-asc">가격 낮은순</option>' +
        '<option value="price-desc">가격 높은순</option>';
    } else if (tab === 'printer') {
      $search.placeholder = 'A1 mini 창고 준비물, 규격, 역할 검색';
      const cats = [...new Set(printerItems.map((i) => i.category))];
      $primary.innerHTML =
        '<option value="all">전체 카테고리</option>' +
        cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      $secondary.innerHTML =
        '<option value="all">전체 상태</option>' +
        '<option value="pri:required">필수 신규</option>' +
        '<option value="pri:recommended">권장 신규</option>' +
        '<option value="pri:optional">선택 (추후)</option>' +
        '<option value="pri:owned">보유 (₩0)</option>' +
        '<option value="selected">예산 담김만</option>';
      $sort.innerHTML =
        '<option value="default">기본 순서</option>' +
        '<option value="price-asc">예상가 낮은 순</option>' +
        '<option value="price-desc">예상가 높은 순</option>' +
        '<option value="priority">우선순위 순</option>';
    }

    $primary.value = [...$primary.options].some((o) => o.value === f.primary) ? f.primary : 'all';
    $secondary.value = [...$secondary.options].some((o) => o.value === f.secondary) ? f.secondary : 'all';
    $sort.value = [...$sort.options].some((o) => o.value === f.sort) ? f.sort : 'default';
  }

  // =========================================================================
  // 7. Strict 5-Element Compact Cards (Moving / Kitchen / Wishlist / Camping)
  // =========================================================================
  function renderMovingCard(item) {
    const saved = state.moving[item.id];
    const opt = optionFor(item, saved);
    const canBuy = eligible(item);
    const isSelected = canBuy && saved.selected;
    const store = opt.preferredStore || item.purchaseChannel || '기타';
    const cardTitle = opt.cardLabel || item.label;
    const img = opt.imageUrl || item.imageUrl || '';
    const mujiOpts = (item.options || []).filter((o) => o.theme === 'muji');
    const isMujiActive = opt.theme === 'muji';

    let statusText = '후보';
    let statusVar = 'var(--wishlist)';
    if (!canBuy) {
      statusText = item.kind === 'owned' ? '보유' : '가족지원';
      statusVar = 'var(--owned)';
    } else if (isSelected) {
      statusText = item.confirmed ? '확정 · 예산 담김' : '예산 담김';
      statusVar = 'var(--owned)';
    } else if (item.purchaseWave === 'wave1') {
      statusText = '1차 우선';
      statusVar = 'var(--dream)';
    }

    const priceCompact = !canBuy
      ? '보유'
      : finite(opt.priceMin)
        ? opt.priceMin === opt.priceMax
          ? compactKrw(opt.priceMin)
          : `${compactKrw(opt.priceMin)}~`
        : '-';
    const priceTitle = !canBuy ? '예산 제외' : moneyRange(opt.priceMin, opt.priceMax);
    const waveRight =
      item.purchaseWave === 'wave1'
        ? `1차 · ${item.timingShort || '1주 전'}`
        : item.purchaseWave === 'wave2'
          ? `2차 · ${item.timingShort || '입주전후'}`
          : '보유·가족';

    if (item.wideGuideHref && safeAssetUrl(item.wideGuideHref)) {
      const optPriceText = canBuy ? moneyRange(opt.priceMin, opt.priceMax) : '보유';
      const optShipText =
        !canBuy
          ? ''
          : opt.shippingMin === 0 && opt.shippingMax === 0
            ? '무료배송'
            : `배송 +${moneyRange(opt.shippingMin, opt.shippingMax)}`;
      return `<article class="gear-card is-wide-guide${isSelected ? ' is-selected' : ''}" data-card-domain="moving" data-card-id="${esc(item.id)}" style="--status-color: ${statusVar}">
        ${mediaTileHtml({ img, alt: item.label, category: item.category, badge: store })}
        <div class="wide-guide-main">
          <div class="wide-guide-pills">
            <span class="guide-pill">${esc(item.wideGuideBadge || `${item.category} · 리서치 아카이브`)}</span>
            <span class="status">${esc(statusText)}</span>
            ${item.options.length > 1 ? `<span class="qty">${item.options.length}개 예산 선택지</span>` : ''}
            <span class="qty">${esc(waveRight)}</span>
          </div>
          <div class="gear-title" data-open-domain="moving" data-open-id="${esc(item.id)}">
            <strong title="${esc(item.label)}">${esc(item.label)}</strong>
          </div>
          <p class="wide-guide-summary">${esc(item.wideGuideSummary || item.notes || '')}</p>
          <div class="wide-guide-active-row">
            <span class="wide-active-price" title="${esc(priceTitle)}">${esc(optPriceText)}${optShipText ? ` · ${esc(optShipText)}` : ''}</span>
            <span class="wide-active-opt" title="${esc(opt.name)}">${esc(opt.name)}</span>
          </div>
        </div>
        <div class="wide-guide-controls">
          ${
            item.options.length > 1
              ? `<select class="wide-guide-select" data-modal-moving-opt="${esc(item.id)}" aria-label="${esc(item.label)} 옵션 선택">
                  ${item.options
                    .map((o) => `<option value="${esc(o.id)}" ${o.id === opt.id ? 'selected' : ''}>${esc(o.name)} (${esc(moneyRange(o.priceMin, o.priceMax))})</option>`)
                    .join('')}
                </select>`
              : ''
          }
          <div class="wide-guide-actions">
            <button type="button" class="card-action toggle${isSelected ? ' is-on' : ''}" data-toggle-domain="moving" data-toggle-id="${esc(item.id)}" ${canBuy ? '' : 'disabled'}>${!canBuy ? '보유' : isSelected ? '담김 ✓' : '담기'}</button>
            <button type="button" class="card-action detail" data-open-domain="moving" data-open-id="${esc(item.id)}">상세</button>
            <a class="wide-guide-cta" href="${esc(item.wideGuideHref)}" target="_blank" rel="noopener noreferrer">${esc(item.wideGuideCta || '새 창으로 리서치 가이드 보기 ↗')}</a>
          </div>
        </div>
      </article>`;
    }

    const isMovingPlanB = item.planGroup === 'planB';
    return `<article class="gear-card${isSelected ? ' is-selected' : ''}${isMujiActive ? ' is-muji-wood' : ''}${isMovingPlanB ? ' is-moving-planb' : ''}" data-card-domain="moving" data-card-id="${esc(item.id)}" style="--status-color: ${statusVar}">
      ${mediaTileHtml({ img, alt: cardTitle, category: item.category, badge: store })}
      <div class="gear-body">
        <div class="gear-title" data-open-domain="moving" data-open-id="${esc(item.id)}">
          <span>${esc(item.category)}${isMujiActive ? ' · ☀️ 플랜 B 밝은 나무' : isMovingPlanB ? ' · ✨ 이사 플랜 B' : ''}</span>
          <strong title="${esc(cardTitle)}">${esc(cardTitle)}</strong>
        </div>
        <div class="status-row">
          <span class="status">${esc(statusText)}</span>
          ${
            mujiOpts.length
              ? `<span class="qty ${isMujiActive ? 'is-muji-pill' : ''}">${isMujiActive ? `밝은원목 ${mujiOpts.length}종` : `플랜B 밝은나무 ${mujiOpts.length}종`}</span>`
              : isMovingPlanB
                ? `<span class="qty is-planb-pill">플랜B · ${item.options.length}후보</span>`
                : item.options.length > 1
                  ? `<span class="qty">${item.options.length}옵션</span>`
                  : ''
          }
        </div>
        <div class="gear-meta">
          <div class="meta-box"><span>가격</span><strong title="${esc(priceTitle)}">${esc(priceCompact)}</strong></div>
          <div class="meta-box"><span>일정</span><strong title="${esc(waveRight)}">${esc(waveRight)}</strong></div>
        </div>
        <div class="card-actions">
          <button type="button" class="card-action toggle${isSelected ? ' is-on' : ''}" data-toggle-domain="moving" data-toggle-id="${esc(item.id)}" ${canBuy ? '' : 'disabled'}>${!canBuy ? '보유' : isSelected ? '담김 ✓' : '담기'}</button>
          <button type="button" class="card-action detail" data-open-domain="moving" data-open-id="${esc(item.id)}">상세</button>
        </div>
      </div>
    </article>`;
  }

  function renderKitchenCard(item) {
    const view = getActiveKitchenView(item);
    const checked = Boolean(state.kitchen[item.id]);
    const qty = view.qty || 1;
    const total = finite(view.price) ? view.price * qty : null;
    const statusText = checked
      ? item.confirmed
        ? '확정 · 예산 담김'
        : '예산 담김'
      : item.excludeReason === '서브 대안'
        ? '서브 대안'
        : item.status === 'reserve'
          ? '예비 후보'
          : '후보';
    const statusVar = checked ? 'var(--owned)' : item.floorplanAlert ? 'var(--dream)' : 'var(--wishlist)';
    const fullPriceTitle = total != null ? (qty > 1 ? `${moneyOne(view.price)} × ${qty} = ${moneyOne(total)}` : moneyOne(total)) : '확인 필요';
    const sizeText = shortSize(view.size);
    const optCnt = Array.isArray(item.options) && item.options.length > 1 ? item.options.length : 0;

    return `<article class="gear-card${checked ? ' is-selected' : ''}" data-card-domain="kitchen" data-card-id="${esc(item.id)}" style="--status-color: ${statusVar}">
      ${mediaTileHtml({ img: view.image, alt: view.name, category: item.category, badge: brandMark(view.brand) })}
      <div class="gear-body">
        <div class="gear-title" data-open-domain="kitchen" data-open-id="${esc(item.id)}">
          <span>${esc(item.category)}</span>
          <strong title="${esc(view.name)}">${esc(view.name)}</strong>
        </div>
        <div class="status-row">
          <span class="status">${esc(statusText)}</span>
          ${optCnt ? `<span class="qty">${optCnt}후보</span>` : ''}
          ${qty > 1 ? `<span class="qty">×${qty}</span>` : ''}
          ${item.floorplanAlert ? '<span class="qty is-warn">주의</span>' : ''}
        </div>
        <div class="gear-meta">
          <div class="meta-box"><span>가격</span><strong title="${esc(fullPriceTitle)}">${esc(compactKrw(total))}</strong></div>
          <div class="meta-box"><span>규격</span><strong title="${esc(view.size || '-')}">${esc(sizeText)}</strong></div>
        </div>
        <div class="card-actions">
          <button type="button" class="card-action toggle${checked ? ' is-on' : ''}" data-toggle-domain="kitchen" data-toggle-id="${esc(item.id)}">${checked ? '담김 ✓' : '담기'}</button>
          <button type="button" class="card-action detail" data-open-domain="kitchen" data-open-id="${esc(item.id)}">상세</button>
        </div>
      </div>
    </article>`;
  }

  function renderWishlistCard(item) {
    const view = getActiveWishView(item);
    const checked = Boolean(state.wishlist.checked[item.id]);
    const isSaved = state.wishlist.saved.includes(view.activeSaveId);
    const totalKrw =
      typeof view.priceKrw === 'number'
        ? view.priceKrw + (item.bundle && state.wishlist.sonyLensIncluded ? item.bundle.priceKrw : 0)
        : null;

    const statusText = checked ? '예산 담김' : isSaved ? '1순위' : '후보';
    const statusVar = checked ? 'var(--owned)' : isSaved ? 'var(--dream)' : 'var(--wishlist)';

    const priceShort = totalKrw != null ? compactKrw(totalKrw) : formatUsd(view.priceUsd) || view.price || '-';
    const priceTitle = totalKrw != null ? moneyOne(totalKrw) : view.price || '-';

    let metaRightLabel = '구성';
    let metaRightVal = '단품';
    if (item.variants && item.variants.length > 1) {
      metaRightLabel = '후보';
      metaRightVal = `${item.variants.length}종 전환`;
    } else if (item.bundle) {
      metaRightLabel = '렌즈';
      metaRightVal = state.wishlist.sonyLensIncluded ? 'GM II 포함' : '바디만';
    } else if (view.priceUsd) {
      metaRightLabel = '구매';
      metaRightVal = 'USD 직구';
    } else if (view.original) {
      metaRightLabel = '정가비교';
      metaRightVal = '할인 확인';
    } else if (item.hasPrinterGuideLink) {
      metaRightLabel = '도면';
      metaRightVal = 'A1 mini';
    }

    const rankShort = String(item.rank || '').split('·')[1]?.trim() || 'WISH';

    return `<article class="gear-card${checked ? ' is-selected' : ''}" data-card-domain="wishlist" data-card-id="${esc(item.id)}" style="--status-color: ${statusVar}">
      ${mediaTileHtml({
        img: view.image,
        alt: view.alt || view.title,
        category: view.categoryLabel,
        badge: rankShort,
        dark: Boolean(item.mediaDark),
      })}
      <div class="gear-body">
        <div class="gear-title" data-open-domain="wishlist" data-open-id="${esc(item.id)}">
          <span>${esc(view.categoryLabel)}</span>
          <strong title="${esc(view.title)}">${esc(view.title)}</strong>
        </div>
        <div class="status-row">
          <span class="status">${esc(statusText)}</span>
          ${isSaved ? '<span class="qty is-star">★ 1순위</span>' : ''}
          ${item.variants ? `<span class="qty">${item.variants.length}후보</span>` : ''}
        </div>
        <div class="gear-meta">
          <div class="meta-box"><span>가격</span><strong title="${esc(priceTitle)}">${esc(priceShort)}</strong></div>
          <div class="meta-box"><span>${esc(metaRightLabel)}</span><strong>${esc(metaRightVal)}</strong></div>
        </div>
        <div class="card-actions">
          <button type="button" class="card-action toggle${checked ? ' is-on' : ''}" data-toggle-domain="wishlist" data-toggle-id="${esc(item.id)}">${checked ? '담김 ✓' : '담기'}</button>
          <button type="button" class="card-action detail" data-open-domain="wishlist" data-open-id="${esc(item.id)}">상세</button>
        </div>
      </div>
    </article>`;
  }

  function renderDiscoverCard(item) {
    const promoted = state.discover.promotedIds.includes(item.id);
    const hasMemo = Boolean(state.notes[`discover:${item.id}`]);
    const statusText = promoted ? '★ 위시 이동됨' : '발견';
    const statusVar = promoted ? 'var(--owned)' : 'var(--discover)';
    const priceShort =
      typeof item.priceKrw === 'number'
        ? compactKrw(item.priceKrw)
        : typeof item.priceUsd === 'number'
          ? formatUsd(item.priceUsd)
          : shortSize(item.price || '확인 필요');

    return `<article class="gear-card${promoted ? ' is-selected' : ''}" data-card-domain="discover" data-card-id="${esc(item.id)}" style="--status-color: ${statusVar}">
      ${mediaTileHtml({
        img: item.image || '',
        alt: item.title,
        category: item.categoryLabel || item.category,
        badge: brandMark(item.brand || item.sourceHandle),
      })}
      <div class="gear-body">
        <div class="gear-title" data-open-domain="discover" data-open-id="${esc(item.id)}">
          <span>${esc(item.categoryLabel || item.category)} · ${esc(item.sourceHandle || 'Instagram')}</span>
          <strong title="${esc(item.title)}">${esc(item.title)}</strong>
        </div>
        <div class="status-row">
          <span class="status">${esc(statusText)}</span>
          <span class="qty">${esc(item.discoveredAt || '')}</span>
          ${hasMemo ? '<span class="qty">메모</span>' : ''}
        </div>
        <div class="gear-meta">
          <div class="meta-box"><span>가격</span><strong title="${esc(item.price || '-')}">${esc(priceShort)}</strong></div>
          <div class="meta-box"><span>출처</span><strong title="${esc(item.sourceHandle || '-')}">${esc(item.sourceHandle || 'DM')}</strong></div>
        </div>
        <div class="card-actions">
          <button type="button" class="card-action toggle${promoted ? ' is-on' : ''}" data-promote-discover="${esc(item.id)}">${promoted ? '★ 위시됨' : '☆ 위시로 이동'}</button>
          <button type="button" class="card-action detail" data-open-domain="discover" data-open-id="${esc(item.id)}">상세</button>
        </div>
      </div>
    </article>`;
  }

  const CAMPING_STATUS_COLOR = {
    Owned: 'var(--owned)',
    Wishlist: 'var(--wishlist)',
    'Dream Gear': 'var(--dream)',
  };

  function renderCampingCard(gear) {
    const canPack = gear.status === 'Owned' && isBackpackingCandidate(gear);
    const isPacked = selectedPackIds.has(gear.id);
    const statusVar = CAMPING_STATUS_COLOR[gear.status] || 'var(--muted)';
    const qtyLabel = Number(gear.quantity || 1) > 1 ? `${gear.quantity}ea` : '';
    const hasMemo = Boolean(campingNotes[gear.id]?.review || campingNotes[gear.id]?.purchaseDate);

    return `<article class="gear-card${isPacked ? ' is-packed' : ''}" data-card-domain="camping" data-card-id="${esc(gear.id)}" style="--status-color: ${statusVar}">
      ${mediaTileHtml({
        img: gear.image,
        fallbackImg: gear.fallbackImage || CAMPING.localFallbackSvgByItem?.[gear.item] || '',
        alt: gear.item,
        category: gear.category,
        badge: brandMark(gear.brand),
      })}
      <div class="gear-body">
        <div class="gear-title" data-open-domain="camping" data-open-id="${esc(gear.id)}">
          <span>${esc(gear.section)} · ${esc(gear.category)}</span>
          <strong title="${esc(gear.item)}">${esc(gear.item)}</strong>
        </div>
        <div class="status-row">
          <span class="status">${esc(gear.status)}</span>
          ${gear.roleBadge ? `<span class="qty ${gear.roleBadge.includes('예비') ? 'is-backup' : 'is-primary-pick'}">${esc(gear.roleBadge)}</span>` : ''}
          ${qtyLabel ? `<span class="qty">${esc(qtyLabel)}</span>` : ''}
          ${hasMemo ? '<span class="qty">메모</span>' : ''}
        </div>
        <div class="gear-meta">
          <div class="meta-box"><span>가격</span><strong title="${esc(gear.price || '-')}">${esc(compactCampingPrice(gear.price))}</strong></div>
          <div class="meta-box"><span>무게</span><strong>${esc(gear.weight || '-')}</strong></div>
        </div>
        <div class="card-actions">
          <button type="button" class="card-action toggle${isPacked ? ' is-on' : ''}" data-toggle-domain="camping" data-toggle-id="${esc(gear.id)}" ${canPack ? '' : 'disabled'}>${isPacked ? 'Packed ✓' : gear.status === 'Owned' ? 'Pack' : 'Owned only'}</button>
          <button type="button" class="card-action detail" data-open-domain="camping" data-open-id="${esc(gear.id)}">상세</button>
        </div>
      </div>
    </article>`;
  }

  const PRINTER_PRIORITY_ORDER = ['required', 'recommended', 'optional', 'owned'];
  const PRINTER_PRIORITY_META = {
    required: {
      label: '필수 신규',
      badge: '필수',
      color: 'var(--dream)',
      sectionTitle: '필수 신규 구매',
      sectionSub: 'Layout A 초기 필수 세팅',
    },
    recommended: {
      label: '권장 신규',
      badge: '권장',
      color: 'var(--wishlist)',
      sectionTitle: '권장 신규',
      sectionSub: '편의·안전·바닥 보강',
    },
    optional: {
      label: '선택 (추후)',
      badge: '선택',
      color: 'var(--muted)',
      sectionTitle: '선택 · 추후 추가',
      sectionSub: '운영 후 필요 시 추가',
    },
    owned: {
      label: '보유 ₩0',
      badge: '보유 ₩0',
      color: 'var(--owned)',
      sectionTitle: '보유 장비 활용',
      sectionSub: '추가 지출 ₩0 · 기존 보유',
    },
  };

  function renderPrinterCard(item) {
    const isOwned = Boolean(item.owned);
    const isSelected = !isOwned && Boolean(state.printerItems[item.id]);
    const pMeta = PRINTER_PRIORITY_META[item.priority] || PRINTER_PRIORITY_META.optional;
    const hasMemo = Boolean(state.notes[`printer:${item.id}`]);

    const statusText = isOwned ? '보유 ₩0' : isSelected ? '예산 담김' : '후보';
    const statusVar = isOwned || isSelected ? 'var(--owned)' : pMeta.color;
    const priceCompact = isOwned ? '₩0 (보유)' : printerRangeMan(item.priceMin, item.priceMax);
    const priceTitle = isOwned
      ? '보유 장비 활용 · 추가 비용 ₩0'
      : item.budgetEstimate
        ? `${moneyRange(item.priceMin, item.priceMax)} (기존 예상 ${item.budgetEstimate})`
        : moneyRange(item.priceMin, item.priceMax);
    const priceFieldLabel = !isOwned && safeHttpUrl(item.buyUrl) ? '가성비 실가' : '예상가';
    const specShort = shortSize(item.spec);

    return `<article class="gear-card${isSelected ? ' is-selected' : ''}" data-card-domain="printer" data-card-id="${esc(item.id)}" style="--status-color: ${statusVar}">
      ${mediaTileHtml({ img: item.image || '', alt: item.name, category: item.category, badge: pMeta.badge })}
      <div class="gear-body">
        <div class="gear-title" data-open-domain="printer" data-open-id="${esc(item.id)}">
          <span>${esc(item.category)}</span>
          <strong title="${esc(item.name)}">${esc(item.name)}</strong>
        </div>
        <div class="status-row">
          <span class="status">${esc(statusText)}</span>
          ${item.buyChannel ? `<span class="qty">${esc(item.buyChannel)}</span>` : ''}
          ${item.placement ? `<span class="qty" title="${esc(item.placement)}">${esc(item.placement)}</span>` : ''}
          ${hasMemo ? '<span class="qty">메모</span>' : ''}
        </div>
        <div class="gear-meta">
          <div class="meta-box"><span>${esc(priceFieldLabel)}</span><strong title="${esc(priceTitle)}">${esc(priceCompact)}</strong></div>
          <div class="meta-box"><span>규격</span><strong title="${esc(item.spec || '-')}">${esc(specShort)}</strong></div>
        </div>
        <div class="card-actions">
          <button type="button" class="card-action toggle${isSelected ? ' is-on' : ''}" data-toggle-domain="printer" data-toggle-id="${esc(item.id)}" ${isOwned ? 'disabled' : ''}>${isOwned ? '보유' : isSelected ? '담김 ✓' : '담기'}</button>
          <button type="button" class="card-action detail" data-open-domain="printer" data-open-id="${esc(item.id)}">상세</button>
        </div>
      </div>
    </article>`;
  }

  // =========================================================================
  // 8. Main Content Renderers (Moving / Kitchen / Wishlist / Camping / Printer)
  // =========================================================================
  function renderMovingMain() {
    const f = filtersByTab.moving;
    const q = f.q.trim().toLowerCase();
    const lp = DATA.moving.layoutPlans;
    const layoutPlan = getActiveMovingLayoutPlan();

    const hasPlanB = Boolean(lp?.planB);
    const layoutPlanBarHtml = lp
      ? `<section class="moving-plan-bar" id="moving-plana" aria-label="이사 배치 플랜 요약">
          <div class="moving-plan-copy" id="moving-planb">
            <strong>🏠 ${hasPlanB ? '이사 배치 플랜 A (최신 확정) / 플랜 B (기존 배치)' : esc(lp.planA.label)}</strong>
            <p>${esc(hasPlanB && layoutPlan === 'planB' ? lp.planB.summary : lp.planA.summary)}</p>
          </div>
          <div class="moving-plan-btns">
            ${
              hasPlanB
                ? `<button type="button" class="is-planb ${layoutPlan === 'planA' ? 'is-active' : ''}" data-moving-layout-plan="planA">${esc(lp.planA.shortLabel)}</button>
                   <button type="button" class="${layoutPlan === 'planB' ? 'is-active' : ''}" data-moving-layout-plan="planB">${esc(lp.planB.shortLabel)}</button>`
                : ''
            }
            <a class="moving-plan-link" href="${esc(hasPlanB && layoutPlan === 'planB' ? lp.planB.floorplanUrl : lp.planA.floorplanUrl)}">📐 실측 평면도 (플랜 A) ↗</a>
            <a class="moving-plan-link" href="./planA-v3-3d-viewer.html">🧊 플랜 A 1:1 3D 뷰어 ↗</a>
          </div>
        </section>${
          (!hasPlanB || layoutPlan !== 'planB') && lp.planA?.highlights?.length
            ? `<section class="moving-planb-brief" aria-label="이사 플랜 A 확정 요약">
                <div class="moving-planb-brief-head">
                  <h3>★ 이사 플랜 A 최종 확정 핵심 정리 · 2026-12-29 실측 반영</h3>
                  <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
                    <a href="./real-floorplan-layout.html?preset=planA">2D 실측 평면도 ↗</a>
                    <a href="./planA-v3-3d-viewer.html">플랜 A v3 1:1 3D 뷰어 ↗</a>
                  </div>
                </div>
                <div class="moving-planb-grid">
                  ${lp.planA.highlights
                    .map(
                      (h) => `<div class="moving-planb-point">
                        <strong>${esc(h.title)}</strong>
                        <p>${esc(h.desc)}</p>
                      </div>`
                    )
                    .join('')}
                </div>
              </section>`
            : ''
        }`
      : '';

    let list = movingItems.filter((item) => {
      const saved = state.moving[item.id];
      const opt = optionFor(item, saved);
      const canBuy = eligible(item);

      if (f.primary.startsWith('wave:') && item.purchaseWave !== f.primary.slice(5)) return false;
      if (f.primary.startsWith('cat:') && item.category !== f.primary.slice(4)) return false;

      if (f.secondary === 'st:selected' && !(canBuy && saved.selected)) return false;
      if (f.secondary === 'st:unselected' && !(canBuy && !saved.selected)) return false;
      if (f.secondary === 'st:owned' && canBuy) return false;
      if (f.secondary.startsWith('store:') && item.purchaseChannel !== f.secondary.slice(6)) return false;

      if (!q) return true;
      return [item.label, item.category, item.purchaseChannel, item.notes, opt.name, opt.dimensions]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (!list.length) {
      return `${layoutPlanBarHtml}<div class="empty-box"><strong>표시할 이사 품목이 없습니다</strong>검색어나 필터를 초기화해 보세요.</div>`;
    }

    const priceOf = (item) => {
      if (!eligible(item)) return 0;
      const opt = optionFor(item, state.moving[item.id]);
      return (opt.priceMin || 0) + (opt.shippingMin || 0);
    };

    if (f.sort !== 'default') {
      list = [...list].sort((a, b) => {
        if (f.sort === 'price-asc') return priceOf(a) - priceOf(b);
        if (f.sort === 'price-desc') return priceOf(b) - priceOf(a);
        if (f.sort === 'selected') {
          const sa = eligible(a) && state.moving[a.id].selected ? 1 : 0;
          const sb = eligible(b) && state.moving[b.id].selected ? 1 : 0;
          return sb - sa;
        }
        return 0;
      });
      return `${layoutPlanBarHtml}<section class="section">
        <div class="section-head"><h2>이사 · 가전 · 생활</h2><p>${list.length}종 표시</p></div>
        <div class="gear-grid">${list.map(renderMovingCard).join('')}</div>
      </section>`;
    }

    const planBList = list.filter((i) => i.planGroup === 'planB');
    const regularList = list.filter((i) => i.planGroup !== 'planB');

    const planBSection = planBList.length
      ? (() => {
          const selCnt = planBList.filter((i) => eligible(i) && state.moving[i.id].selected).length;
          return `<section class="section" id="moving-planb-items">
            <div class="section-head">
              <h2>보류 · 기각된 구 플랜 B 참고 품목</h2>
              <p>${planBList.length}종 · ${selCnt}개 담김 · 무타공 미닫이(→커튼 대체) · 작은방 건조기 랙(→책상 하부 대체)</p>
            </div>
            <div class="gear-grid">${planBList.map(renderMovingCard).join('')}</div>
          </section>`;
        })()
      : '';

    const waves = [
      { id: 'wave1', title: '1차 구매 · 핵심 가전 · 드레스룸', sub: '입주 1~2주 전' },
      { id: 'wave2', title: '2차 구매 · 생활용품 · 수납', sub: '입주 전후' },
      { id: 'owned', title: '보유 · 가족 지원', sub: '예산 제외·확인' },
    ];

    const waveSections = waves
      .map((w) => {
        const items = regularList.filter((i) => i.purchaseWave === w.id);
        if (!items.length) return '';
        const selectedCnt = items.filter((i) => eligible(i) && state.moving[i.id].selected).length;
        return `<section class="section" id="moving-${w.id}">
          <div class="section-head">
            <h2>${esc(w.title)}</h2>
            <p>${items.length}종 · ${selectedCnt}개 담김 · ${esc(w.sub)}</p>
          </div>
          <div class="gear-grid">${items.map(renderMovingCard).join('')}</div>
        </section>`;
      })
      .join('');

    return layoutPlan === 'planB'
      ? `${layoutPlanBarHtml}${planBSection}${waveSections}`
      : `${layoutPlanBarHtml}${waveSections}${planBSection}`;
  }

  function renderInteriorMain() {
    const f = filtersByTab.interior;
    const q = f.q.trim().toLowerCase();

    const hubHtml = `<section class="interior-hub" aria-label="공간 도면 및 3D 뷰어 바로가기">
      <div class="interior-hub-head">
        <h2>공간 도면 · 3D 뷰어 바로가기</h2>
        <p>큰방 375×350cm · 작은방 240×210cm 실측 · 2D 평면도 &amp; 1:1 Archviz 3D</p>
      </div>
      <div class="interior-hub-grid">
        <a class="interior-hub-card" href="./real-floorplan-layout.html">
          <div class="interior-hub-thumb">
            <img src="./room-plan-whole.png?v=20261124v7" alt="실측 평면도" loading="lazy" />
          </div>
          <div class="interior-hub-body">
            <span class="hub-pill">2D 드래그</span>
            <strong>실측 평면도 ↗</strong>
            <small>가구 드래그 배치 · 동선 체크</small>
          </div>
        </a>
        <a class="interior-hub-card" href="./planA-v3-3d-viewer.html">
          <div class="interior-hub-thumb">
            <img src="./planA-v3-3d-thumb.jpg?v=20261229" alt="플랜 A v3 1:1 3D 뷰어" loading="lazy" />
          </div>
          <div class="interior-hub-body">
            <span class="hub-pill is-3d">1:1 3D · 셰이더</span>
            <strong>플랜 A v3 1:1 3D 뷰어 ↗</strong>
            <small>뚫린 창문 · 벽 낮추기 · 거울 · 가구 이동</small>
          </div>
        </a>
        <a class="interior-hub-card" href="./room-3d-viewer.html">
          <div class="interior-hub-thumb">
            <img src="./room-3d-isometric.jpg?v=20261208" alt="큰방 3D 모델링 뷰어" loading="lazy" />
          </div>
          <div class="interior-hub-body">
            <span class="hub-pill is-3d">Three.js 3D</span>
            <strong>큰방 3D 모델링 뷰어 ↗</strong>
            <small>침대·소파·일자 데스크 3D</small>
          </div>
        </a>
        <a class="interior-hub-card" href="./storage-3d-viewer.html">
          <div class="interior-hub-thumb">
            <img src="./room-plan-closet.png?v=20261124v7" alt="수납장 3D 뷰어" loading="lazy" />
          </div>
          <div class="interior-hub-body">
            <span class="hub-pill is-3d">Storage 3D</span>
            <strong>수납장 3D 뷰어 ↗</strong>
            <small>북향 창고 92×240cm · 3단 선반</small>
          </div>
        </a>
        <a class="interior-hub-card" href="./sofa-1p-vs-2p-compare.html">
          <div class="interior-hub-thumb">
            <img src="./render-sofa-2p-160cm.jpg" alt="소파 1인 vs 2인 비교" loading="lazy" />
          </div>
          <div class="interior-hub-body">
            <span class="hub-pill">치수 비교</span>
            <strong>소파 1인 vs 2인 비교 ↗</strong>
            <small>120cm vs 160cm 공간·시야</small>
          </div>
        </a>
        <a class="interior-hub-card" href="./blanket-series/index.html">
          <div class="interior-hub-thumb">
            <img src="./blanket-series-thumb.jpg?v=20261230" alt="블랭킷 시리즈" loading="lazy" />
          </div>
          <div class="interior-hub-body">
            <span class="hub-pill">110종 · 201색상</span>
            <strong>블랭킷 시리즈 ↗</strong>
            <small>톤온톤·무릎담요 50선 · 보헤미안 패턴 60선</small>
          </div>
        </a>
      </div>
    </section>`;

    const woodPlan = getActiveWoodPlan();
    const woodPlanBarHtml = DATA.moving.themePresets
      ? `<section class="wood-plan-bar" aria-label="나무 가구 원목 톤 플랜 전환">
          <div class="wood-plan-copy">
            <strong>🪵 플랜 A 월넛/멀바우 최종 확정</strong>
            <p>트루베 2000 세트 · 1600×600 책상 · 몬트디자인 보니타 Q · 헤즈로 접이식 · 패런트 202 · 룸앤홈 지아 · 리앤룸 3곳 커튼</p>
          </div>
          <div class="wood-plan-btns">
            <button type="button" class="${woodPlan === 'planA' ? 'is-active' : ''}" data-moving-preset="planA">★ 플랜 A · 월넛/멀바우 확정</button>
            <button type="button" class="is-muji ${woodPlan === 'planB' ? 'is-active' : ''}" data-moving-preset="planB">☀️ 플랜 B · 소프트 밝은 오크 (4종)</button>
          </div>
        </section>`
      : '';

    let list = interiorItems.filter((item) => {
      const saved = state.moving[item.id];
      const opt = optionFor(item, saved);
      const canBuy = eligible(item);

      if (f.primary.startsWith('wave:') && item.purchaseWave !== f.primary.slice(5)) return false;
      if (f.primary.startsWith('cat:') && item.category !== f.primary.slice(4)) return false;

      if (f.secondary === 'st:selected' && !(canBuy && saved.selected)) return false;
      if (f.secondary === 'st:unselected' && !(canBuy && !saved.selected)) return false;
      if (f.secondary.startsWith('store:') && item.purchaseChannel !== f.secondary.slice(6)) return false;

      if (!q) return true;
      return [item.label, item.category, item.purchaseChannel, item.notes, opt.name, opt.dimensions]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (!list.length) {
      return `${hubHtml}${woodPlanBarHtml}<div class="empty-box"><strong>표시할 인테리어 품목이 없습니다</strong>검색어나 필터를 초기화해 보세요.</div>`;
    }

    const priceOf = (item) => {
      if (!eligible(item)) return 0;
      const opt = optionFor(item, state.moving[item.id]);
      return (opt.priceMin || 0) + (opt.shippingMin || 0);
    };

    if (f.sort !== 'default') {
      list = [...list].sort((a, b) => {
        if (f.sort === 'price-asc') return priceOf(a) - priceOf(b);
        if (f.sort === 'price-desc') return priceOf(b) - priceOf(a);
        if (f.sort === 'selected') {
          const sa = eligible(a) && state.moving[a.id].selected ? 1 : 0;
          const sb = eligible(b) && state.moving[b.id].selected ? 1 : 0;
          return sb - sa;
        }
        return 0;
      });
      return `${hubHtml}${woodPlanBarHtml}<section class="section">
        <div class="section-head"><h2>인테리어 큐레이션</h2><p>${list.length}종 표시</p></div>
        <div class="gear-grid">${list.map(renderMovingCard).join('')}</div>
      </section>`;
    }

    const categoryOrder = [
      { key: '생활가구', title: '생활가구 · 1600책상 · 트루베 1200+800상부 · 바오트 2P · 헤즈로 · 듀블', sub: '플랜 A 확정 핵심 가구' },
      { key: '가전·화면', title: '화면·데스크 암 · 노스바유 NB F100A 65cm 롱 모니터암', sub: 'B1 우측뒤(X=158) 장착 · 소파·책상 2-모드 확정' },
      { key: '드레스룸', title: '드레스룸 · 패런트 202 거울장 · 룸앤홈 지아 스텐 행거', sub: '큰방 윗벽 284.6cm 확정 · 외투+빨래건조 2-in-1' },
      { key: '침실', title: '침실 · 몬트디자인 보니타 Q · 에이스 CA LQ · 패브릭', sub: '작은방 가로 216×150 LED헤드 + 3칸 서랍 확정' },
      { key: '창문·바닥', title: '창문 · 리앤룸 3곳 암막커튼 · 하드웨어 · 대형 러그(170×230)', sub: '침대 반창숏(140~150) · 작은방문 양면암막 · 물세탁', guideHref: './curtain-install-guide.html', guideLabel: '커튼·빔 가이드 ↗' },
      { key: '오브제·소품', title: '인테리어 오브제 · 스위치 · 향', sub: '디테일 소품' },
    ];
    const extras = [...new Set(list.map((i) => i.category))].filter(
      (c) => !categoryOrder.some((def) => def.key === c)
    );
    const groups = [
      ...categoryOrder,
      ...extras.map((c) => ({ key: c, title: c, sub: '인테리어' })),
    ];

    const sectionsHtml = groups
      .map((g) => {
        const items = list.filter((i) => i.category === g.key);
        if (!items.length) return '';
        const selectedCnt = items.filter((i) => eligible(i) && state.moving[i.id].selected).length;
        return `<section class="section">
          <div class="section-head">
            <h2>${esc(g.title)}</h2>
            <p>${items.length}종 · ${selectedCnt}개 담김 · ${esc(g.sub)}${g.guideHref && safeAssetUrl(g.guideHref) ? ` <a class="mini-link" style="margin-left:8px;vertical-align:middle;" href="${esc(g.guideHref)}">${esc(g.guideLabel || '가이드 ↗')}</a>` : ''}</p>
          </div>
          <div class="gear-grid">${items.map(renderMovingCard).join('')}</div>
        </section>`;
      })
      .join('');

    return `${hubHtml}${woodPlanBarHtml}${sectionsHtml}`;
  }

  function renderKitchenMain() {
    const f = filtersByTab.kitchen;
    const q = f.q.trim().toLowerCase();

    let list = kitchenItems.filter((item) => {
      const view = getActiveKitchenView(item);
      const checked = Boolean(state.kitchen[item.id]);
      if (f.primary !== 'all' && item.category !== f.primary) return false;
      if (f.secondary === 'checked' && !checked) return false;
      if (f.secondary === 'unchecked' && checked) return false;
      if (f.secondary.startsWith('st:') && item.status !== f.secondary.slice(3)) return false;
      if (!q) return true;
      return [
        view.name,
        view.brand,
        item.category,
        view.size,
        item.role,
        view.reason,
        ...(view.specs || []),
        ...(item.options || []).map((o) => `${o.brand || ''} ${o.name || ''} ${o.optionTitle || ''}`),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (!list.length) {
      return '<div class="empty-box"><strong>표시할 주방 품목이 없습니다</strong>검색어나 필터를 초기화해 보세요.</div>';
    }

    const totalOf = (item) => {
      const view = getActiveKitchenView(item);
      return finite(view.price) ? view.price * (view.qty || 1) : 0;
    };

    if (f.sort !== 'default') {
      list = [...list].sort((a, b) => {
        if (f.sort === 'price-asc') return totalOf(a) - totalOf(b);
        if (f.sort === 'price-desc') return totalOf(b) - totalOf(a);
        if (f.sort === 'selected') return Number(Boolean(state.kitchen[b.id])) - Number(Boolean(state.kitchen[a.id]));
        return 0;
      });
      return `<section class="section">
        <div class="section-head"><h2>자취방 주방</h2><p>${list.length}종 표시</p></div>
        <div class="gear-grid">${list.map(renderKitchenCard).join('')}</div>
      </section>`;
    }

    const cats = [...new Set(list.map((i) => i.category))];
    return cats
      .map((cat) => {
        const items = list.filter((i) => i.category === cat);
        const selSum = items
          .filter((i) => state.kitchen[i.id])
          .reduce((acc, i) => acc + totalOf(i), 0);
        return `<section class="section">
          <div class="section-head">
            <h2>${esc(cat)}</h2>
            <p>${items.length}종 · 선택 ${moneyOne(selSum)}</p>
          </div>
          <div class="gear-grid">${items.map(renderKitchenCard).join('')}</div>
        </section>`;
      })
      .join('');
  }

  function renderWishlistWashingGuide(query) {
    const g = DATA.wishlist.washingGuide;
    if (!g || !safeAssetUrl(g.href || g.image)) return '';
    const q = (query || '').trim().toLowerCase();
    if (q) {
      const hay = [
        g.badge,
        g.title,
        g.summary,
        g.subtitle,
        g.searchText,
        g.safety,
        ...(g.methods || []).map((m) => `${m.pill} ${m.title} ${m.summary}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return '';
    }
    const targetHref = g.href || g.image;
    return `<a class="apparel-guide-bar" id="${esc(g.id || 'wishlist-washing-guide')}" href="${esc(targetHref)}" target="_blank" rel="noopener noreferrer" aria-labelledby="washing-guide-title">
      <div class="apparel-guide-bar-copy">
        <span class="guide-pill">${esc(g.badge || 'APPAREL CARE GUIDE · 면 100% 전용')}</span>
        <strong id="washing-guide-title">${esc(g.title)}</strong>
        <p>${esc(g.summary || g.subtitle || '')}</p>
      </div>
      <span class="apparel-guide-cta">${esc(g.ctaLabel || '새 창으로 가이드 보기 ↗')}</span>
    </a>`;
  }

  function renderWishlistBrandGuide(query) {
    const guide = DATA.wishlist.brandGuide;
    if (!guide || !Array.isArray(guide.groups) || !guide.groups.length) return '';
    const q = (query || '').trim().toLowerCase();

    const groupsHtml = guide.groups
      .map((g) => {
        const matched = (g.brands || []).filter((b) => {
          if (!q) return true;
          return [g.title, g.pill, b.name, b.en, b.signature, b.vibe].join(' ').toLowerCase().includes(q);
        });
        if (!matched.length) return '';
        const rowsHtml = matched
          .map((b) => {
            const href = safeHttpUrl(b.href);
            const tagHtml = b.featured ? '<span class="brand-pick-pill">MY PICK</span>' : '';
            const inner = `
              <div class="brand-row-main">
                <div class="brand-row-title">
                  <strong>${esc(b.name)}</strong>
                  <span class="brand-row-en">${esc(b.en || '')}</span>
                  ${tagHtml}
                </div>
                <div class="brand-row-sig">${esc(b.signature)}</div>
                <p class="brand-row-vibe">${esc(b.vibe)}</p>
              </div>
              <span class="brand-row-arrow" aria-hidden="true">↗</span>`;
            return href
              ? `<a class="brand-row" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
              : `<div class="brand-row">${inner}</div>`;
          })
          .join('');
        return `<article class="brand-group-card is-${esc(g.tone || 'warm')}">
          <div class="brand-group-head">
            <span class="brand-group-pill">${esc(g.pill)}</span>
            <h3>${esc(g.title)}</h3>
            <span class="brand-group-count">${matched.length}개</span>
          </div>
          <div class="brand-list">${rowsHtml}</div>
        </article>`;
      })
      .filter(Boolean)
      .join('');

    if (!groupsHtml) return '';
    const totalShown = guide.groups.reduce(
      (sum, g) =>
        sum +
        (g.brands || []).filter((b) => !q || [g.title, g.pill, b.name, b.en, b.signature, b.vibe].join(' ').toLowerCase().includes(q))
          .length,
      0
    );

    return `<section class="section brand-guide" id="wishlist-brands" aria-labelledby="wishlist-brands-title">
      <div class="brand-guide-head">
        <div>
          <h2 id="wishlist-brands-title">${esc(guide.title || '내 취향 브랜드 리스트')}</h2>
          <p>${esc(guide.subtitle || '')}</p>
        </div>
        <span class="brand-total-pill">${totalShown} 브랜드</span>
      </div>
      <div class="brand-guide-grid">${groupsHtml}</div>
    </section>`;
  }

  function renderWishlistMain() {
    const f = filtersByTab.wishlist;
    const q = f.q.trim().toLowerCase();

    let list = allWishlistItems().filter((item) => {
      const view = getActiveWishView(item);
      const checked = Boolean(state.wishlist.checked[item.id]);
      const isSaved = state.wishlist.saved.includes(view.activeSaveId);
      const grp = item.wishlistGroup || '위시리스트';
      if (f.primary.startsWith('grp:')) {
        if (grp !== f.primary.slice(4)) return false;
      } else if (f.primary !== 'all' && !(item.categories || []).includes(f.primary)) {
        return false;
      }
      if (f.secondary === 'saved' && !isSaved) return false;
      if (f.secondary === 'checked' && !checked) return false;
      if (f.secondary === 'unchecked' && checked) return false;
      if (!q) return true;
      return [
        grp,
        item.searchText,
        view.title,
        view.model,
        view.categoryLabel,
        view.reason,
        ...(view.specs || []),
        ...(item.variants || []).map((v) => `${v.title} ${v.model}`),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    const showBrands = f.primary === 'all' || f.primary === 'grp:의류' || f.primary === 'wear';
    const washingGuideHtml = showBrands && f.secondary === 'all' ? renderWishlistWashingGuide(q) : '';
    const brandGuideHtml = showBrands && f.secondary === 'all' ? renderWishlistBrandGuide(q) : '';
    const washingSectionHtml = washingGuideHtml ? `<div class="wishlist-guide-wrap">${washingGuideHtml}</div>` : '';

    if (!list.length) {
      if (washingSectionHtml || brandGuideHtml) {
        return `${washingSectionHtml}${brandGuideHtml}`;
      }
      return '<div class="empty-box"><strong>표시할 위시리스트 품목이 없습니다</strong>검색어나 필터를 초기화해 보세요.</div>';
    }

    const krwEst = (item) => {
      const v = getActiveWishView(item);
      if (typeof v.priceKrw === 'number') {
        return v.priceKrw + (item.bundle && state.wishlist.sonyLensIncluded ? item.bundle.priceKrw : 0);
      }
      return (v.priceUsd || 0) * 1400;
    };

    const sortItems = (arr) => {
      if (f.sort === 'default') return arr;
      return [...arr].sort((a, b) => {
        if (f.sort === 'price-asc') return krwEst(a) - krwEst(b);
        if (f.sort === 'price-desc') return krwEst(b) - krwEst(a);
        if (f.sort === 'saved') {
          const sa = state.wishlist.saved.includes(getActiveWishView(a).activeSaveId) ? 1 : 0;
          const sb = state.wishlist.saved.includes(getActiveWishView(b).activeSaveId) ? 1 : 0;
          return sb - sa;
        }
        return 0;
      });
    };

    const groups = [
      { id: 'wishlist-apparel', key: '의류', title: '의류', sub: '아우터 · 셔츠 · 팬츠 · 신발 · 트레이닝' },
      { id: 'wishlist-general', key: '위시리스트', title: '위시리스트', sub: '장비 · 테크 · 보호대' },
    ];

    const sectionsHtml = groups
      .map((g) => {
        const items = sortItems(list.filter((i) => (i.wishlistGroup || '위시리스트') === g.key));
        if (!items.length) return '';
        const checkedCnt = items.filter((i) => state.wishlist.checked[i.id]).length;
        return `<section class="section" id="${esc(g.id)}">
          <div class="section-head">
            <h2>${esc(g.title)}</h2>
            <p>${items.length}종${checkedCnt ? ` · ${checkedCnt}개 담김` : ''} · ${esc(g.sub)}</p>
          </div>
          <div class="gear-grid">${items.map(renderWishlistCard).join('')}</div>
        </section>`;
      })
      .join('');

    return `${sectionsHtml}${washingSectionHtml}${brandGuideHtml}`;
  }

  function renderDiscoverMain() {
    const f = filtersByTab.discover;
    const q = f.q.trim().toLowerCase();

    let list = discoverItems.filter((item) => {
      const promoted = state.discover.promotedIds.includes(item.id);
      if (f.primary !== 'all' && item.category !== f.primary) return false;
      if (f.secondary === 'promoted' && !promoted) return false;
      if (f.secondary === 'unpromoted' && promoted) return false;
      if (!q) return true;
      return [
        item.title,
        item.brand,
        item.categoryLabel,
        item.sourceHandle,
        item.price,
        item.summary,
        item.watch,
        ...(item.specs || []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (!discoverItems.length) {
      return '<div class="empty-box"><strong>발견 인박스가 비어 있습니다</strong>기존 발견 항목을 정리 완료했습니다. 새 공유 제품이 들어오면 이곳에 표시됩니다.</div>';
    }

    if (!list.length) {
      return '<div class="empty-box"><strong>표시할 발견 제품이 없습니다</strong>검색어나 필터를 초기화해 보세요.</div>';
    }

    if (f.sort !== 'default') {
      list = [...list].sort((a, b) => {
        if (f.sort === 'date-asc') return String(a.discoveredAt || '').localeCompare(String(b.discoveredAt || ''));
        if (f.sort === 'promoted') {
          const pa = state.discover.promotedIds.includes(a.id) ? 1 : 0;
          const pb = state.discover.promotedIds.includes(b.id) ? 1 : 0;
          return pb - pa;
        }
        return 0;
      });
      return `<section class="section">
        <div class="section-head"><h2>발견 제품 인박스</h2><p>${list.length}종 표시</p></div>
        <div class="gear-grid">${list.map(renderDiscoverCard).join('')}</div>
      </section>`;
    }

    const cats = discoverData.categories || [];
    const grouped = cats
      .map((c) => {
        const items = list.filter((i) => i.category === c.id);
        if (!items.length) return '';
        const promCnt = items.filter((i) => state.discover.promotedIds.includes(i.id)).length;
        return `<section class="section" id="discover-${esc(c.id)}">
          <div class="section-head">
            <h2>${esc(c.label)}</h2>
            <p>${items.length}종${promCnt ? ` · 위시 승격 ${promCnt}종` : ''}</p>
          </div>
          <div class="gear-grid">${items.map(renderDiscoverCard).join('')}</div>
        </section>`;
      })
      .join('');

    return grouped || `<section class="section"><div class="gear-grid">${list.map(renderDiscoverCard).join('')}</div></section>`;
  }

  function renderCampingMain() {
    syncPackSelection();
    const f = filtersByTab.camping;
    const q = f.q.trim().toLowerCase();

    let list = allCampingGear().filter((gear) => {
      if (f.primary.startsWith('sec:') && gear.section !== f.primary.slice(4)) return false;
      if (f.primary.startsWith('cat:') && gear.category !== f.primary.slice(4)) return false;
      if (f.secondary === 'packed' && !selectedPackIds.has(gear.id)) return false;
      if (['Owned', 'Wishlist', 'Dream Gear'].includes(f.secondary) && gear.status !== f.secondary) return false;
      if (!q) return true;
      return [gear.section, gear.category, gear.brand, gear.item, gear.roleBadge, gear.weight, gear.price, gear.status, gear.sourcingNote]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (!list.length) {
      return '<div class="empty-box"><strong>조건에 맞는 캠핑 장비가 없습니다</strong>필터를 초기화하거나 새 장비를 추가해 보세요.</div>';
    }

    if (f.sort !== 'default') {
      list = [...list].sort((a, b) => {
        if (f.sort === 'weight-asc') return (weightNumber(a.weight) || 999999) - (weightNumber(b.weight) || 999999);
        if (f.sort === 'weight-desc') return weightNumber(b.weight) - weightNumber(a.weight);
        if (f.sort === 'price-asc') return (priceNumber(a.price) || 999999999) - (priceNumber(b.price) || 999999999);
        if (f.sort === 'price-desc') return priceNumber(b.price) - priceNumber(a.price);
        return 0;
      });
      return `<section class="section">
        <div class="section-head"><h2>Camping Inventory</h2><p>${list.length} items</p></div>
        <div class="gear-grid">${list.map(renderCampingCard).join('')}</div>
      </section>`;
    }

    return CAMPING.sections
      .map((sec) => {
        const items = list.filter((g) => g.section === sec);
        if (!items.length) return '';
        const ownedW = items.filter((g) => g.status === 'Owned').reduce((sum, g) => sum + weightNumber(g.weight), 0);
        const secId = sec.toLowerCase().replace(/\s+/g, '-');
        return `<section class="section" id="${esc(secId)}">
          <div class="section-head">
            <h2>${esc(sec)}</h2>
            <p>${items.length} items · owned weight ${gram(ownedW)}</p>
          </div>
          <div class="gear-grid">${items.map(renderCampingCard).join('')}</div>
        </section>`;
      })
      .join('');
  }

  function renderPrinterMain() {
    const pg = printerGuide;
    const f = filtersByTab.printer;
    const q = f.q.trim().toLowerCase();

    const bannerHtml = `<section class="printer-banner">
      <img class="printer-thumb" src="${esc(pg.image || './assets/wishlist/bambu-a1-mini.png')}" alt="${esc(pg.model || 'Bambu Lab A1 mini')}" />
      <div>
        <div class="printer-banner-head">
          <span class="status" style="--status-color: var(--owned)">Layout A 확정</span>
          <h2>Bambu Lab A1 mini</h2>
          <span class="printer-banner-model">PF002-M · ₩309,000 (위시 별도)</span>
        </div>
        <p>북향 창고(92×240×235cm) 50×52×82cm 3단 타워 · 보유 2종 ₩0 우선 활용 · Wi-Fi 2.4GHz 원격 출력</p>
      </div>
      <div class="printer-banner-actions">
        <a class="primary" href="./storage-3d-viewer.html">창고 3D 뷰어 ↗</a>
        <a href="./real-floorplan-layout.html?a1mini=1">드래그 평면도 ↗</a>
        <button type="button" data-open-domain="wishlist" data-open-id="bambu-a1-mini">위시 상세</button>
      </div>
    </section>`;

    let list = printerItems.filter((item) => {
      const isSelected = !item.owned && Boolean(state.printerItems[item.id]);
      if (f.primary !== 'all' && item.category !== f.primary) return false;
      if (f.secondary === 'selected' && !isSelected) return false;
      if (f.secondary.startsWith('pri:') && item.priority !== f.secondary.slice(4)) return false;
      if (!q) return true;
      const pLabel = PRINTER_PRIORITY_META[item.priority]?.label || '';
      return [
        item.name,
        item.category,
        item.spec,
        item.placement,
        item.reason,
        item.watch,
        item.buyChannel,
        item.pickSummary,
        ...(item.offers || []).map((o) => `${o.seller} ${o.name}`),
        pLabel,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (!list.length) {
      return `${bannerHtml}<div class="empty-box"><strong>표시할 A1 mini 준비물이 없습니다</strong>검색어나 필터를 초기화해 보세요.</div>`;
    }

    if (f.sort === 'price-asc' || f.sort === 'price-desc') {
      list = [...list].sort((a, b) => {
        const diff = f.sort === 'price-asc' ? a.priceMin - b.priceMin : b.priceMin - a.priceMin;
        if (diff !== 0) return diff;
        return f.sort === 'price-asc' ? a.priceMax - b.priceMax : b.priceMax - a.priceMax;
      });
      return `${bannerHtml}<section class="section">
        <div class="section-head"><h2>A1 mini 창고 준비물</h2><p>${list.length}종 표시</p></div>
        <div class="gear-grid">${list.map(renderPrinterCard).join('')}</div>
      </section>`;
    }

    const sectionsHtml = PRINTER_PRIORITY_ORDER.map((pri) => {
      let items = list.filter((i) => i.priority === pri);
      if (!items.length) return '';
      if (f.sort === 'priority') {
        items = [...items].sort((a, b) => {
          const sa = !a.owned && state.printerItems[a.id] ? 1 : 0;
          const sb = !b.owned && state.printerItems[b.id] ? 1 : 0;
          return sb - sa || b.priceMax - a.priceMax;
        });
      }
      const pMeta = PRINTER_PRIORITY_META[pri];
      const grpMin = items.reduce((s, i) => s + (i.priceMin || 0), 0);
      const grpMax = items.reduce((s, i) => s + (i.priceMax || 0), 0);
      const selCnt = items.filter((i) => !i.owned && state.printerItems[i.id]).length;
      const metaSub =
        pri === 'owned'
          ? `${items.length}종 · ₩0 활용`
          : `${items.length}종 · ${selCnt}개 담김 · ${printerRangeMan(grpMin, grpMax)}`;

      return `<section class="section" id="printer-${esc(pri)}">
        <div class="section-head">
          <h2>${esc(pMeta.sectionTitle)}</h2>
          <p>${esc(metaSub)}</p>
        </div>
        <div class="gear-grid">${items.map(renderPrinterCard).join('')}</div>
      </section>`;
    }).join('');

    return `${bannerHtml}${sectionsHtml}`;
  }

  // =========================================================================
  // 9. Context-Aware Sticky Aside Renderer
  // =========================================================================
  function buildSelectedChecklistText(tab) {
    if (tab === 'moving') {
      const mv = calculateMoving(movingItems, state.moving);
      const rows = movingItems
        .filter((i) => eligible(i) && state.moving[i.id].selected)
        .map((i) => {
          const o = optionFor(i, state.moving[i.id]);
          return `- [ ] [${i.purchaseChannel}] ${i.label} (${o.name}) | ${moneyRange(o.priceMin, o.priceMax)}`;
        });
      return [
        '# ZZEE 이사 선택 체크리스트',
        `선택: ${mv.selected}종 · 합계: ${moneyRange(mv.totalMin, mv.totalMax)} (상품 ${moneyRange(mv.goodsMin, mv.goodsMax)} + 배송 ${moneyRange(mv.shippingMin, mv.shippingMax)})`,
        '',
        ...rows,
      ].join('\n');
    }
    if (tab === 'interior') {
      const inr = calculateMoving(interiorItems, state.moving);
      const rows = interiorItems
        .filter((i) => eligible(i) && state.moving[i.id].selected)
        .map((i) => {
          const o = optionFor(i, state.moving[i.id]);
          return `- [ ] [${i.category} · ${i.purchaseChannel}] ${i.label} (${o.name}) | ${moneyRange(o.priceMin, o.priceMax)}`;
        });
      return [
        '# ZZEE 자취방 인테리어 선택 체크리스트',
        `선택: ${inr.selected}종 · 합계: ${moneyRange(inr.totalMin, inr.totalMax)} (상품 ${moneyRange(inr.goodsMin, inr.goodsMax)} + 배송 ${moneyRange(inr.shippingMin, inr.shippingMax)})`,
        '',
        ...rows,
      ].join('\n');
    }
    if (tab === 'kitchen') {
      const kt = calculateKitchen();
      const rows = kitchenItems
        .filter((i) => state.kitchen[i.id])
        .map((i) => {
          const v = getActiveKitchenView(i);
          const fullName = v.brand && String(v.name || '').startsWith(v.brand) ? v.name : `${v.brand || ''} ${v.name || ''}`.trim();
          return `- [ ] [${i.category}] ${fullName} (${v.size}) | ${moneyOne(v.price * (v.qty || 1))}`;
        });
      return [
        '# ZZEE 자취방 주방 선택 체크리스트',
        `선택: ${kt.selected}종 · 상품가 합계: ${moneyOne(kt.total)}`,
        '',
        ...rows,
      ].join('\n');
    }
    if (tab === 'wishlist') {
      const wl = calculateWishlist();
      const rows = allWishlistItems()
        .filter((i) => state.wishlist.checked[i.id] || state.wishlist.saved.includes(getActiveWishView(i).activeSaveId))
        .map((i) => {
          const v = getActiveWishView(i);
          const mark = state.wishlist.checked[i.id] ? 'x' : ' ';
          const star = state.wishlist.saved.includes(v.activeSaveId) ? ' ★' : '';
          return `- [${mark}] ${v.title}${star} (${v.model}) | ${v.price}`;
        });
      return [
        '# ZZEE 위시리스트 체크리스트',
        `예산 담김: ${wl.selected}종 (${moneyOne(wl.krw)}${wl.usd ? ' + ' + formatUsd(wl.usd) : ''}) · ★ 저장: ${wl.savedCount}개`,
        '',
        ...rows,
      ].join('\n');
    }
    if (tab === 'discover') {
      const promotedSet = new Set(state.discover.promotedIds || []);
      const rows = discoverItems.map((i) => {
        const mark = promotedSet.has(i.id) ? 'x' : ' ';
        return `- [${mark}] [${i.categoryLabel}] ${i.title} (${i.sourceHandle}) | ${i.price} | ${i.officialUrl || i.sourceUrl}`;
      });
      return [
        '# ZZEE 발견 제품 인박스',
        `전체 발견: ${discoverItems.length}종 · ★ 위시 승격: ${promotedSet.size}종`,
        '',
        ...rows,
      ].join('\n');
    }
    if (tab === 'printer') {
      const pr = calculatePrinter();
      const selectedNew = printerItems.filter((i) => !i.owned && state.printerItems[i.id]);
      const ownedList = printerItems.filter((i) => i.owned);
      return [
        '# Bambu Lab A1 mini 북향 창고 준비물 체크리스트',
        `선택 신규: ${pr.selected}종 · 예상가: ${moneyRange(pr.min, pr.max)} (${printerRangeMan(pr.min, pr.max)})`,
        `보유 장비 활용: ${ownedList.length}종 (₩0 절감) · A1 mini 본체 ₩309,000 별도`,
        '',
        '## 신규 구매 선택',
        ...(selectedNew.length
          ? selectedNew.map(
              (i) =>
                `- [ ] [${PRINTER_PRIORITY_META[i.priority]?.badge || i.priority}${i.buyChannel ? ' · ' + i.buyChannel : ''}] ${i.name} (${i.spec} · ${i.placement}) | ${moneyRange(i.priceMin, i.priceMax)}${safeHttpUrl(i.buyUrl) ? ' | ' + i.buyUrl : ''}`
            )
          : ['- (선택된 신규 항목 없음)']),
        '',
        '## 보유 장비 활용 (₩0)',
        ...ownedList.map((i) => `- [x] [보유 ₩0] ${i.name} (${i.spec} · ${i.placement})`),
      ].join('\n');
    }
    return '';
  }

  const requirementCovered = (req, items) =>
    items.some((g) => req.match?.includes(g.category) || req.items?.includes(g.item));

  function buildCampingChecklist(items) {
    const totalWeight = items.reduce((sum, i) => sum + weightNumber(i.weight), 0);
    const totalPrice = items.reduce((sum, i) => sum + priceNumber(i.price), 0);
    const missing = requiredPackCategories.filter((r) => !requirementCovered(r, items));
    return [
      '# Backpacking Gear Checklist',
      `Total Weight: ${gram(totalWeight)}`,
      `Total Purchase Price: ${won(totalPrice)}`,
      '',
      '## Required Coverage',
      ...requiredPackCategories.map((r) => `- [${requirementCovered(r, items) ? 'x' : ' '}] ${r.label}`),
      '',
      ...items.map((g) => `- [ ] ${g.category} | ${g.item} | ${g.weight || '-'} | ${g.status}`),
      '',
      missing.length ? `Missing: ${missing.map((r) => r.label).join(', ')}` : 'Missing: none',
    ].join('\n');
  }

  function renderAside() {
    const tab = state.activeTab;
    const grand = calculateGrandSummary();
    const $aside = document.getElementById('sidePanel');

    if (tab === 'moving' || tab === 'interior') {
      const isInterior = tab === 'interior';
      const activeItems = isInterior ? interiorItems : movingItems;
      const summary = isInterior ? grand.inr : grand.mv;
      const sc = purchaseScenarios(activeItems, state.moving);
      const stores = ['오늘의집', '쿠팡', '네이버', '기타'];
      const curStore = filtersByTab[tab].secondary.startsWith('store:')
        ? filtersByTab[tab].secondary.slice(6)
        : '';

      const storeRows = stores
        .map((s) => {
          const grp = activeItems.filter((i) => eligible(i) && i.purchaseChannel === s);
          if (!grp.length) return '';
          const sel = grp.filter((i) => state.moving[i.id].selected);
          const sum = sel.reduce((acc, i) => {
            const o = optionFor(i, state.moving[i.id]);
            return acc + (o.priceMin || 0) + (o.shippingMin || 0);
          }, 0);
          return `<button type="button" class="stat-row is-btn${curStore === s ? ' is-active' : ''}" data-aside-store="${esc(s)}">
            <b>${esc(s)}</b>
            <span>${sel.length}/${grp.length} · ${compactKrw(sum)}</span>
          </button>`;
        })
        .join('');

      $aside.innerHTML = `
        <section class="panel">
          <div class="panel-head">
            <h2>${isInterior ? '인테리어 예산 요약' : '이사 예산 요약'}</h2>
            <span class="panel-sub">${summary.selected} / ${activeItems.length}종</span>
          </div>
          <div class="aside-total">
            <span>선택 합계 (배송 포함)</span>
            <strong>${esc(moneyRange(summary.totalMin, summary.totalMax))}</strong>
            <small>상품 ${esc(moneyRange(summary.goodsMin, summary.goodsMax))} · 배송 ${esc(moneyRange(summary.shippingMin, summary.shippingMax))}</small>
          </div>
          <div class="stat-list">${storeRows}</div>
          ${
            DATA.moving.themePresets && isInterior
              ? (() => {
                  const wp = getActiveWoodPlan();
                  return `<div class="panel-actions" style="margin-top:10px;">
                    <button type="button" class="${wp === 'planA' ? 'primary' : ''}" data-moving-preset="planA" title="나무 가구 4종을 기존 월넛 원목으로 전환">🌙 월넛 4종</button>
                    <button type="button" class="${wp === 'planB' ? 'primary' : ''}" data-moving-preset="planB" title="나무 가구 4종만 밝은 나무(무지 스타일)로 전환">☀️ 밝은나무 4종</button>
                  </div>`;
                })()
              : DATA.moving.layoutPlans?.planB && !isInterior
                ? (() => {
                    const lp = getActiveMovingLayoutPlan();
                    return `<div class="panel-actions" style="margin-top:10px;">
                      <button type="button" class="${lp === 'planA' ? 'primary' : ''}" data-moving-layout-plan="planA">★ 플랜 A</button>
                      <button type="button" class="${lp === 'planB' ? 'primary' : ''}" data-moving-layout-plan="planB">플랜 B</button>
                    </div>`;
                  })()
                : ''
          }
          <div class="grand-mini">
            <span>전체 선택 (${grand.totalCount}종)</span>
            <strong title="${isInterior ? '인테리어' : '이사'} 전체 후보 시 ${esc(moneyRange(sc.all.totalMin, sc.all.totalMax))}">${esc(grand.text)}</strong>
          </div>
          <div class="panel-actions single">
            <button type="button" class="dark-btn" data-copy-tab="${esc(tab)}">선택 체크리스트 복사</button>
          </div>
          <div class="copy-toast" id="asideToast" role="status"></div>
        </section>

        <details class="aside-details"${isInterior ? ' open' : ''}>
          <summary>📐 실측 평면도 (5장) · 3D 뷰어</summary>
          <div class="aside-details-body">
            <div class="mini-plan-grid">
              <div class="mini-plan-card" data-lightbox-src="./room-3d-isometric.jpg?v=20261208" data-lightbox-cap="큰방 375x350 3D 아이소메트릭">
                <img src="./room-3d-isometric.jpg?v=20261208" alt="큰방 3D" loading="lazy" />
                <span>큰방 3D</span>
              </div>
              <div class="mini-plan-card" data-lightbox-src="./room-plan-whole.png?v=20261124v7" data-lightbox-cap="전체 실측 구조 + 배선">
                <img src="./room-plan-whole.png?v=20261124v7" alt="전체 실측" loading="lazy" />
                <span>전체 실측</span>
              </div>
              <div class="mini-plan-card" data-lightbox-src="./room-plan-daily.png?v=20261124v7" data-lightbox-cap="평소 배치 (일자 데스크)">
                <img src="./room-plan-daily.png?v=20261124v7" alt="평소 배치" loading="lazy" />
                <span>평소 배치</span>
              </div>
              <div class="mini-plan-card" data-lightbox-src="./room-plan-cinema.png?v=20261124v7" data-lightbox-cap="빔 관람 배치">
                <img src="./room-plan-cinema.png?v=20261124v7" alt="빔 관람" loading="lazy" />
                <span>빔 관람</span>
              </div>
              <div class="mini-plan-card" data-lightbox-src="./room-plan-closet.png?v=20261124v7" data-lightbox-cap="드레스룸 (왕자 4P + 미닉스)">
                <img src="./room-plan-closet.png?v=20261124v7" alt="드레스룸" loading="lazy" />
                <span>드레스룸</span>
              </div>
            </div>
            <div class="mini-link-row">
              <a class="mini-link" href="./real-floorplan-layout.html">드래그 평면도 ↗</a>
              <a class="mini-link" href="./planA-v3-3d-viewer.html">플랜 A 1:1 3D ↗</a>
              <a class="mini-link" href="./room-3d-viewer.html">룸 3D ↗</a>
              <a class="mini-link" href="./storage-3d-viewer.html">창고 3D ↗</a>
              <a class="mini-link" href="./sofa-1p-vs-2p-compare.html">소파 비교 ↗</a>
              <a class="mini-link" href="./curtain-install-guide.html">커튼·빔 가이드 ↗</a>
              <a class="mini-link" href="./blanket-series/index.html">블랭킷 시리즈 ↗</a>
            </div>
          </div>
        </details>

        ${
          !isInterior
            ? `<details class="aside-details">
          <summary>🎵 MR3 · LP · 빔 배선 3줄</summary>
          <div class="aside-details-body">
            <div class="wire-list">
              <div class="wire-row-item"><strong>PC/모니터</strong> → MR3 후면 TRS (또는 전면 AUX)</div>
              <div class="wire-row-item"><strong>LP 턴테이블</strong> → MR3 후면 RCA (스위치 LINE)</div>
              <div class="wire-row-item"><strong>빔/폰</strong> → MR3 블루투스 5.4 무선</div>
            </div>
          </div>
        </details>`
            : ''
        }
      `;
      return;
    }

    if (tab === 'kitchen') {
      const kt = grand.kt;
      const rice = kitchenItems.find((i) => i.id === 'rice');
      $aside.innerHTML = `
        <section class="panel">
          <div class="panel-head">
            <h2>주방 예산 요약</h2>
            <span class="panel-sub">${kt.selected} / ${kitchenItems.length}종</span>
          </div>
          <div class="aside-total">
            <span>선택 상품가 합계</span>
            <strong>${esc(moneyOne(kt.total))}</strong>
            <small>배송비 별도 (가위 +2,500원 · 다이소 조건부)</small>
          </div>
          <div class="stat-list">
            <div class="stat-row"><b><i class="dot" style="--dot: var(--owned)"></i> 기본 선택</b><span>${kt.selected}개 포함</span></div>
            <div class="stat-row"><b><i class="dot" style="--dot: var(--wishlist)"></i> 도자기 밥용기</b><span>총 ${rice ? (rice.qty || 1) * 4 : 12}개 (${rice ? compactKrw(rice.price * rice.qty) : ''})</span></div>
            <div class="stat-row"><b><i class="dot" style="--dot: var(--dream)"></i> 다이소 26+30cm</b><span>₩5천 (세일스텐레스)</span></div>
          </div>
          <div class="grand-mini">
            <span>전체 선택 (${grand.totalCount}종)</span>
            <strong>${esc(grand.text)}</strong>
          </div>
          <div class="panel-actions single">
            <button type="button" class="dark-btn" data-copy-tab="kitchen">선택 체크리스트 복사</button>
          </div>
          <div class="copy-toast" id="asideToast" role="status"></div>
        </section>

        <details class="aside-details">
          <summary>🧾 주방 예산·배송 메모 &amp; 아카이브</summary>
          <div class="aside-details-body">
            <div>${renderStrongText(DATA.kitchen.noticeHtml)}</div>
            <ul>${(DATA.kitchen.budgetNotes || []).map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
            ${(DATA.kitchen.guides || [])
              .map(
                (g) => `<div><strong>${esc(g.title)}</strong>${(g.paragraphsHtml || []).map((p) => `<p style="margin-top:4px;">${renderStrongText(p)}</p>`).join('')}</div>`
              )
              .join('')}
            ${DATA.kitchen.ownedNote ? `<p><strong>보유·제외:</strong> ${esc(DATA.kitchen.ownedNote)}</p>` : ''}
            ${DATA.kitchen.caveatNote ? `<p>${esc(DATA.kitchen.caveatNote)}</p>` : ''}
            <div class="mini-link-row">
              ${(DATA.kitchen.archiveLinks || [])
                .map((a) => `<a class="mini-link" href="${esc(a.href)}" ${a.download ? 'download' : ''}>${esc(a.label)} ↗</a>`)
                .join('')}
            </div>
            <button type="button" id="copyKitchenResume" style="min-height:32px;font-size:12px;">이어하기 문구 복사</button>
          </div>
        </details>
      `;
      return;
    }

    if (tab === 'wishlist') {
      const wl = grand.wl;
      const fullWish = allWishlistItems();
      let refKrw = 0;
      for (const item of fullWish) {
        const v = getActiveWishView(item);
        if (typeof v.priceKrw === 'number') refKrw += v.priceKrw;
        if (item.bundle && state.wishlist.sonyLensIncluded) refKrw += item.bundle.priceKrw;
      }
      const wlMain =
        wl.selected === 0
          ? '0원'
          : wl.krw > 0 && wl.usd > 0
            ? `${moneyOne(wl.krw)} + ${formatUsd(wl.usd)}`
            : wl.usd > 0
              ? formatUsd(wl.usd)
              : moneyOne(wl.krw);

      const curWishGrp = filtersByTab.wishlist.primary.startsWith('grp:')
        ? filtersByTab.wishlist.primary.slice(4)
        : '';
      const wishGroups = [
        { key: '의류', label: '의류 (아우터·웨어·신발)', dot: 'var(--accent)' },
        { key: '위시리스트', label: '위시리스트 (장비·테크)', dot: 'var(--wishlist)' },
      ];
      const wishGroupRows = wishGroups
        .map((g) => {
          const grpItems = fullWish.filter((i) => (i.wishlistGroup || '위시리스트') === g.key);
          const grpChecked = grpItems.filter((i) => state.wishlist.checked[i.id]).length;
          return `<button type="button" class="stat-row is-btn${curWishGrp === g.key ? ' is-active' : ''}" data-aside-wish-grp="${esc(g.key)}">
            <b><i class="dot" style="--dot: ${g.dot}"></i> ${esc(g.label)}</b>
            <span>${grpChecked ? `${grpChecked}/` : ''}${grpItems.length}종</span>
          </button>`;
        })
        .join('');

      $aside.innerHTML = `
        <section class="panel">
          <div class="panel-head">
            <h2>위시리스트 요약</h2>
            <span class="panel-sub">${wl.selected} / ${fullWish.length}종 담김</span>
          </div>
          <div class="aside-total">
            <span>예산 담김 합계</span>
            <strong>${esc(wlMain)}</strong>
            <small>전체 기준 KRW ${esc(moneyOne(refKrw))}${wl.sonyWithLens ? ' · GM II 포함' : ''}</small>
          </div>
          <div class="stat-list">
            ${wishGroupRows}
            <div class="stat-row"><b><i class="dot" style="--dot: var(--dream)"></i> ★ 1순위 저장</b><span>${wl.savedCount}개</span></div>
            <div class="stat-row"><b><i class="dot" style="--dot: var(--owned)"></i> 예산 체크됨</b><span>${wl.selected}개</span></div>
          </div>
          <div class="panel-actions">
            <button type="button" id="wishCheckSaved">★ 1순위 담기</button>
            <button type="button" id="wishUncheckAll">담김 해제</button>
          </div>
          <div class="grand-mini">
            <span>전체 선택 (${grand.totalCount}종)</span>
            <strong>${esc(grand.text)}</strong>
          </div>
          <div class="panel-actions single">
            <button type="button" class="dark-btn" data-copy-tab="wishlist">위시 체크리스트 복사</button>
          </div>
          ${
            DATA.wishlist.washingGuide || DATA.wishlist.brandGuide
              ? `<div class="mini-link-row" style="margin-top:10px;">
                  ${DATA.wishlist.washingGuide ? `<a class="mini-link" href="${esc(DATA.wishlist.washingGuide.href || '../washing-guide/index.html')}" target="_blank" rel="noopener noreferrer">🧺 빈티지 워싱 가이드 ↗</a>` : ''}
                  ${DATA.wishlist.brandGuide ? '<a class="mini-link" href="#wishlist-brands">🏷️ 내 취향 브랜드 18선 ↓</a>' : ''}
                </div>`
              : ''
          }
          <div class="copy-toast" id="asideToast" role="status"></div>
        </section>

        <details class="aside-details">
          <summary>📋 가격 보는 법 &amp; 3단계 구매 플랜</summary>
          <div class="aside-details-body">
            <p>${esc(DATA.wishlist.priceGuideText || '')}</p>
            ${(DATA.wishlist.buyPlan?.steps || [])
              .map((s) => `<div><strong>${esc(s.step)} · ${esc(s.title)}</strong><p style="margin-top:2px;">${esc(s.body)}</p></div>`)
              .join('')}
          </div>
        </details>
      `;
      return;
    }

    if (tab === 'discover') {
      const promotedCnt = state.discover.promotedIds.length;
      const pendingCnt = discoverItems.length - promotedCnt;
      const curCat = filtersByTab.discover.primary;
      const catRows = (discoverData.categories || [])
        .map((c) => {
          const grp = discoverItems.filter((i) => i.category === c.id);
          const prom = grp.filter((i) => state.discover.promotedIds.includes(i.id)).length;
          return `<button type="button" class="stat-row is-btn${curCat === c.id ? ' is-active' : ''}" data-aside-discover-cat="${esc(c.id)}">
            <b>${esc(c.label)}</b>
            <span>${grp.length}종${prom ? ` · ★${prom}` : ''}</span>
          </button>`;
        })
        .join('');

      $aside.innerHTML = `
        <section class="panel">
          <div class="panel-head">
            <h2>발견 제품 인박스</h2>
            <span class="panel-sub">${discoverItems.length}종</span>
          </div>
          <div class="aside-total">
            <span>위시리스트로 승격됨</span>
            <strong>${promotedCnt} / ${discoverItems.length}종</strong>
            <small>검토 중 ${pendingCnt}종 · [☆ 위시로 이동] 클릭 시 위시 탭에 즉시 반영</small>
          </div>
          <div class="stat-list">${catRows}</div>
          <div class="panel-actions">
            <button type="button" class="primary" data-jump-wishlist="1">위시 탭 보기 (${allWishlistItems().length}) →</button>
            <button type="button" class="dark-btn" data-copy-tab="discover">발견 목록 복사</button>
          </div>
          <div class="copy-toast" id="asideToast" role="status"></div>
        </section>

        <details class="aside-details" open>
          <summary>📥 Instagram @zaeleez 자동 분류 안내</summary>
          <div class="aside-details-body">
            <p>${esc(discoverData.sourceNote || 'Instagram @zaeleez DM에서 공유한 제품 릴스/스토리가 먼저 발견 탭에 쌓입니다.')}</p>
            <p style="margin-top:6px;">가지고 싶은 제품이 생기면 카드의 <strong>☆ 위시로 이동</strong>을 눌러 위시리스트에 승격하고, 필요 없을 때는 다시 해제할 수 있습니다.</p>
          </div>
        </details>
      `;
      return;
    }

    if (tab === 'camping') {
      const gear = allCampingGear();
      const ownedItems = gear.filter((g) => g.status === 'Owned');
      const wishItems = gear.filter((g) => g.status === 'Wishlist');
      const dreamItems = gear.filter((g) => g.status === 'Dream Gear');
      const ownedWeight = ownedItems.reduce((s, g) => s + weightNumber(g.weight), 0);
      const ownedPrice = ownedItems.reduce((s, g) => s + priceNumber(g.price), 0);
      const wishPrice = wishItems.reduce((s, g) => s + priceNumber(g.price), 0);
      const dreamPrice = dreamItems.reduce((s, g) => s + priceNumber(g.price), 0);

      const packedItems = gear
        .filter((g) => selectedPackIds.has(g.id))
        .sort((a, b) => a.section.localeCompare(b.section) || a.category.localeCompare(b.category));
      const packWeight = packedItems.reduce((s, g) => s + weightNumber(g.weight), 0);
      const packPrice = packedItems.reduce((s, g) => s + priceNumber(g.price), 0);

      $aside.innerHTML = `
        <section class="panel">
          <div class="panel-head">
            <h2>캠핑 인벤토리 요약</h2>
            <span class="panel-sub">${gear.length} items</span>
          </div>
          <div class="aside-total">
            <span>보유 장비 무게 · 추정가</span>
            <strong>${esc(gram(ownedWeight))}</strong>
            <small>보유 ${ownedItems.length}종 · 확인가 ${esc(won(ownedPrice))}</small>
          </div>
          <div class="stat-list">
            <div class="stat-row"><b><i class="dot" style="--dot: var(--owned)"></i> Owned</b><span>${ownedItems.length}종</span></div>
            <div class="stat-row" title="Wishlist 합계 ${esc(won(wishPrice))} (배낭은 MINI2 Fir Green 단일 반영)"><b><i class="dot" style="--dot: var(--wishlist)"></i> Wishlist</b><span>${wishItems.length}종 · ${esc(compactKrw(wishPrice))}</span></div>
            <div class="stat-row" title="Dream/예비 합계 ${esc(won(dreamPrice))} (Focal 48 예비 포함)"><b><i class="dot" style="--dot: var(--dream)"></i> Dream · 예비</b><span>${dreamItems.length}종 · ${esc(compactKrw(dreamPrice))}</span></div>
          </div>
          <div class="panel-actions single">
            <button type="button" class="primary" id="openAddGearBtn">+ 내 캠핑 장비 추가</button>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <h2>Backpacking Preview</h2>
            <span class="panel-sub">${packedItems.length} items · ${esc(gram(packWeight))}</span>
          </div>
          <div style="font-size:12px;color:var(--muted);font-weight:700;">${packedItems.length} items · ${esc(gram(packWeight))} · ${esc(won(packPrice))}</div>
          <div class="required-list">
            ${requiredPackCategories
              .map((req) => {
                const ok = requirementCovered(req, packedItems);
                return `<div class="required-item ${ok ? 'is-covered' : 'is-missing'}">
                  <strong>${ok ? '✓' : '!'} ${esc(req.label)}</strong>
                  <span>${ok ? 'covered' : 'missing'}</span>
                </div>`;
              })
              .join('')}
          </div>
          ${
            packedItems.length
              ? `<div class="pack-table-wrap"><table class="pack-table">
                  <thead><tr><th>Category</th><th>Item</th><th>Weight</th></tr></thead>
                  <tbody>${packedItems
                    .map((g) => `<tr><td>${esc(g.category)}</td><td>${esc(g.item)}</td><td>${esc(g.weight || '-')}</td></tr>`)
                    .join('')}</tbody>
                </table></div>`
              : '<p style="font-size:12px;color:var(--muted);margin-top:8px;">Pack 버튼으로 백패킹 장비를 담아보세요.</p>'
          }
          <textarea class="checklist-area" id="campingChecklistOut" spellcheck="false" readonly>${esc(buildCampingChecklist(packedItems))}</textarea>
          <div class="panel-actions">
            <button type="button" id="copyCampingPack">Copy</button>
            <button type="button" id="resetCampingPack">Reset</button>
          </div>
          <div class="copy-toast" id="asideToast" role="status"></div>
        </section>

        <details class="aside-details">
          <summary>➕ 로컬 장비 추가 안내</summary>
          <div class="aside-details-body">
            <p>상단 <strong>+ 내 캠핑 장비 추가</strong>로 브라우저에 장비를 바로 기록할 수 있습니다. (저장 키: <code>zzee-camping-local-gear</code>)</p>
          </div>
        </details>
      `;
      return;
    }

    // Printer tab aside
    const pr = grand.pr;
    const curPri = filtersByTab.printer.secondary.startsWith('pri:')
      ? filtersByTab.printer.secondary.slice(4)
      : '';

    const priDefs = [
      { key: 'required', label: '필수 신규', dot: 'var(--dream)' },
      { key: 'recommended', label: '권장 신규', dot: 'var(--wishlist)' },
      { key: 'optional', label: '선택 추가', dot: 'var(--muted)' },
      { key: 'owned', label: '보유 중 ₩0', dot: 'var(--owned)' },
    ];

    const priRows = priDefs
      .map((p) => {
        const grp = printerItems.filter((i) => i.priority === p.key);
        const grpMin = grp.reduce((s, i) => s + (i.priceMin || 0), 0);
        const grpMax = grp.reduce((s, i) => s + (i.priceMax || 0), 0);
        if (p.key === 'owned') {
          return `<button type="button" class="stat-row is-btn${curPri === p.key ? ' is-active' : ''}" data-aside-printer-pri="${esc(p.key)}" title="기존 보유 장비 활용 (추가 비용 ₩0)">
            <b><i class="dot" style="--dot: ${p.dot}"></i> ${esc(p.label)}</b>
            <span>${grp.length}종 · ₩0</span>
          </button>`;
        }
        const sel = grp.filter((i) => state.printerItems[i.id]);
        const selMin = sel.reduce((s, i) => s + (i.priceMin || 0), 0);
        const selMax = sel.reduce((s, i) => s + (i.priceMax || 0), 0);
        const rightTxt = sel.length ? `${sel.length}/${grp.length} · ${printerRangeMan(selMin, selMax)}` : `0/${grp.length} · 0원`;
        return `<button type="button" class="stat-row is-btn${curPri === p.key ? ' is-active' : ''}" data-aside-printer-pri="${esc(p.key)}" title="${esc(p.label)} 전체 시 ${esc(moneyRange(grpMin, grpMax))}">
          <b><i class="dot" style="--dot: ${p.dot}"></i> ${esc(p.label)}</b>
          <span>${esc(rightTxt)}</span>
        </button>`;
      })
      .join('');

    const specs = printerGuide.specsSnapshot || [];
    const precautions = printerGuide.precautions || [];
    const rooms = printerGuide.roomComparison || [];
    const plans = [
      { src: './room-3d-isometric.jpg?v=20261208', alt: '큰방 375x350 3D 아이소메트릭', label: '큰방 3D' },
      { src: './room-plan-whole.png?v=20261124v7', alt: '전체 실측 구조 + 배선', label: '전체 실측' },
      { src: './room-plan-daily.png?v=20261124v7', alt: '평소 배치 (일자 데스크)', label: '평소 배치' },
      { src: './room-plan-cinema.png?v=20261124v7', alt: '빔 관람 배치', label: '빔 관람' },
      { src: './room-plan-closet.png?v=20261124v7', alt: '드레스룸 (왕자 4P + 미닉스)', label: '드레스룸' },
    ];

    $aside.innerHTML = `
      <section class="panel">
        <div class="panel-head">
          <h2>A1 mini 창고 예산 요약</h2>
          <span class="panel-sub">${pr.selected} / ${printerItems.length}종</span>
        </div>
        <div class="aside-total">
          <span>선택 신규 예상가</span>
          <strong title="${esc(moneyRange(pr.min, pr.max))}">${esc(printerRangeMan(pr.min, pr.max))}</strong>
          <small>보유 ${pr.ownedCount}종 ₩0 절감 · A1 mini 본체 ₩309,000 별도</small>
        </div>
        <div class="stat-list">${priRows}</div>
        <div class="grand-mini">
          <span>이사·인테리어·주방·위시 (${grand.totalCount}종)</span>
          <strong title="창고 선택 포함 시 ${esc(moneyRange(grand.min + pr.min, grand.max + pr.max))}">${esc(grand.text)}</strong>
        </div>
        <div class="panel-actions single">
          <button type="button" class="dark-btn" data-copy-tab="printer">선택 체크리스트 복사</button>
        </div>
        <div class="copy-toast" id="asideToast" role="status"></div>
      </section>

      <section class="panel">
        <div class="panel-head"><h2>3D · 도면 바로가기</h2></div>
        <div class="stat-list">
          <a class="stat-row" style="text-decoration:none;" href="./planA-v3-3d-viewer.html"><b>플랜 A 1:1 3D 뷰어</b><span>열기 ↗</span></a>
          <a class="stat-row" style="text-decoration:none;" href="./real-floorplan-layout.html?a1mini=1"><b>드래그 평면도</b><span>열기 ↗</span></a>
          <a class="stat-row" style="text-decoration:none;" href="./storage-3d-viewer.html"><b>창고 3D 뷰어</b><span>열기 ↗</span></a>
          <a class="stat-row" style="text-decoration:none;" href="./room-3d-viewer.html"><b>3D 룸 뷰어</b><span>열기 ↗</span></a>
          <a class="stat-row" style="text-decoration:none;" href="./sofa-1p-vs-2p-compare.html"><b>소파 1.5P vs 2P</b><span>열기 ↗</span></a>
        </div>
      </section>

      <details class="aside-details">
        <summary>📏 창고 사진 역산 실측 &amp; 제원 (${specs.length}항목)</summary>
        <div class="aside-details-body">
          <div class="aside-spec-list">
            ${specs
              .map(
                (s) => `<div class="aside-spec-item">
                  <span>${esc(s.label)}</span>
                  <strong>${esc(s.value)}</strong>
                  ${s.note ? `<small>${esc(s.note)}</small>` : ''}
                </div>`
              )
              .join('')}
          </div>
        </div>
      </details>

      <details class="aside-details">
        <summary>⚠️ 핵심 주의점 ${precautions.length}가지 (배기·습도·Wi-Fi·화재)</summary>
        <div class="aside-details-body">
          <div class="aside-precaution-list">
            ${precautions
              .map(
                (p) => `<div class="aside-precaution sev-${esc(p.severity)}">
                  <strong>${esc(p.num)}. ${esc(p.title)}</strong>
                  <p>${esc(p.body)}</p>
                </div>`
              )
              .join('')}
          </div>
        </div>
      </details>

      <details class="aside-details">
        <summary>🏠 공간별 배치 비교 (창고 · 드레스룸 · 큰방)</summary>
        <div class="aside-details-body">
          <div class="aside-room-list">
            ${rooms
              .map(
                (r) => `<div class="aside-room-card${r.verdict === 'recommended' ? ' is-rec' : ''}">
                  <span class="room-rank">${esc(r.rank)}</span>
                  <strong>${esc(r.room)}</strong>
                  ${r.pros?.length ? `<ul>${r.pros.map((x) => `<li>✓ ${esc(x)}</li>`).join('')}</ul>` : ''}
                  ${r.cons?.length ? `<ul>${r.cons.map((x) => `<li>· ${esc(x)}</li>`).join('')}</ul>` : ''}
                </div>`
              )
              .join('')}
          </div>
        </div>
      </details>

      <details class="aside-details">
        <summary>📐 실측 평면도 (${plans.length}장 · 클릭 확대)</summary>
        <div class="aside-details-body">
          <div class="mini-plan-grid">
            ${plans
              .map(
                (p) => `<div class="mini-plan-card" data-lightbox-src="${esc(p.src)}" data-lightbox-cap="${esc(p.alt)}">
                  <img src="${esc(p.src)}" alt="${esc(p.label)}" loading="lazy" />
                  <span>${esc(p.label)}</span>
                </div>`
              )
              .join('')}
          </div>
        </div>
      </details>
    `;
  }

  // =========================================================================
  // 10. Unified Rich Detail Modal (#itemModal — 0% Data Loss)
  // =========================================================================
  const $modal = document.getElementById('itemModal');
  const $modalContent = document.getElementById('modalContent');

  function modalMediaHtml(img, fallbackImg, alt, category, dark = false) {
    const validImg = safeAssetUrl(img) ? img : safeAssetUrl(fallbackImg) ? fallbackImg : '';
    const validFb = safeAssetUrl(fallbackImg) && fallbackImg !== validImg ? fallbackImg : '';
    return `<div class="modal-media${dark ? ' is-dark' : ''}">
      ${
        validImg
          ? `<img src="${esc(validImg)}" alt="${esc(alt)}" decoding="async" referrerpolicy="no-referrer" data-fallback-src="${esc(validFb)}" data-img-guard="1" />`
          : ''
      }
      <div class="img-monogram"${validImg ? ' hidden' : ''}>
        ${categoryIconSvg(category)}
        <span>${esc(category || 'ITEM')}</span>
      </div>
    </div>`;
  }

  function openItemModal(domain, id) {
    openModalCtx = { domain, id };
    renderOpenModal();
    $modal.classList.add('is-open');
    $modal.setAttribute('aria-hidden', 'false');
  }

  function closeItemModal() {
    openModalCtx = null;
    $modal.classList.remove('is-open');
    $modal.setAttribute('aria-hidden', 'true');
  }

  function renderOpenModal() {
    if (!openModalCtx) return;
    const { domain, id } = openModalCtx;

    if (domain === 'moving' || domain === 'interior') {
      const item = allMovingItems.find((x) => x.id === id);
      if (!item) return closeItemModal();
      const saved = state.moving[item.id];
      const opt = optionFor(item, saved);
      const canBuy = eligible(item);
      const isSelected = canBuy && saved.selected;
      const buyUrl = [opt.buyUrl, opt.preferredUrl, opt.priceSourceUrl, ...(opt.links || []).map((l) => l.url)].find(
        safeHttpUrl
      );
      const extraLinks = (opt.links || []).filter((l) => safeAssetUrl(l.url) && l.url !== buyUrl);
      const noteVal = state.notes[`moving:${item.id}`] || '';
      const statusVar = !canBuy || isSelected ? 'var(--owned)' : item.purchaseWave === 'wave1' ? 'var(--dream)' : 'var(--wishlist)';

      const modalTitle = opt.cardLabel || item.label;
      const modalStore = opt.preferredStore || item.purchaseChannel || '상품';
      const hasThumbOpts = item.options.length > 1 && item.options.some((o) => Boolean(o.imageUrl));

      $modalContent.innerHTML = `
        ${modalMediaHtml(opt.imageUrl || item.imageUrl, '', modalTitle, item.category)}
        <div class="modal-body">
          <div class="modal-title">
            <div>
              <span class="status" style="--status-color: ${statusVar}">${esc(!canBuy ? (item.kind === 'owned' ? '보유' : '가족지원') : isSelected ? (item.confirmed ? '확정 · 예산 담김' : '예산 담김') : '후보')}</span>
              <h2 id="modalTitle">${esc(modalTitle)}</h2>
              <p class="modal-subtitle">${esc(modalStore)} · ${esc(item.category)} · ${esc(opt.name)}</p>
            </div>
            <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
          </div>

          <div class="modal-actions-bar">
            ${
              canBuy
                ? `<button type="button" class="${isSelected ? 'is-on' : ''}" data-toggle-domain="moving" data-toggle-id="${esc(item.id)}">${isSelected ? (item.confirmed ? '✓ 확정 · 예산 담김' : '✓ 예산 담김') : '+ 예산 담기'}</button>`
                : ''
            }
            ${
              item.wideGuideHref && safeAssetUrl(item.wideGuideHref)
                ? `<a class="primary" href="${esc(item.wideGuideHref)}" target="_blank" rel="noopener noreferrer">${esc(item.wideGuideCta || '새 창으로 리서치 가이드 보기 ↗')}</a>`
                : ''
            }
            ${buyUrl ? `<a class="${item.wideGuideHref ? '' : 'primary'}" href="${esc(buyUrl)}" target="_blank" rel="noopener noreferrer">${esc(opt.buyLinkLabel || `${modalStore} 링크 열기`)} ↗</a>` : ''}
            ${extraLinks.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}
          </div>

          ${
            hasThumbOpts
              ? `<div class="modal-block">
                  <strong class="blk-label">원목 톤 / 후보 직접 비교 (${item.options.length}종 · 클릭 시 즉시 전환)</strong>
                  <div class="opt-thumb-grid">
                    ${item.options
                      .map((o) => {
                        const oImg = o.imageUrl || item.imageUrl || '';
                        const oStore = o.preferredStore || item.purchaseChannel || '';
                        const oBadge = item.planGroup === 'planB'
                          ? '✨ 이사 플랜 B'
                          : o.theme === 'muji'
                            ? '☀️ 플랜 B · 밝은 나무'
                            : '🌙 플랜 A · 기존';
                        const oShip = o.shippingMin === 0 && o.shippingMax === 0 ? '무료배송' : `배송 +${compactKrw(o.shippingMin || 0)}`;
                        return `<button type="button" class="opt-thumb-card${o.id === opt.id ? ' is-active' : ''}${o.theme === 'muji' ? ' is-muji' : ''}" data-pick-moving-opt="${esc(item.id)}" data-pick-opt-id="${esc(o.id)}">
                          ${oImg ? `<img src="${esc(oImg)}" alt="${esc(o.cardLabel || o.name)}" loading="lazy" />` : '<div class="opt-thumb-empty"></div>'}
                          <div class="opt-thumb-info">
                            <span class="opt-thumb-badge">${oBadge}${oStore ? ` · ${esc(oStore)}` : ''}</span>
                            <strong>${esc(o.cardLabel || o.name)}</strong>
                            <small>${esc(moneyRange(o.priceMin, o.priceMax))} · ${esc(oShip)}</small>
                          </div>
                        </button>`;
                      })
                      .join('')}
                  </div>
                </div>`
              : item.options.length > 1
                ? `<div class="modal-block">
                    <strong class="blk-label">옵션 / 후보 전환 (${item.options.length}개)</strong>
                    <select data-modal-moving-opt="${esc(item.id)}" style="width:100%;margin-top:4px;">
                      ${item.options
                        .map((o) => `<option value="${esc(o.id)}" ${o.id === opt.id ? 'selected' : ''}>${esc(o.name)} (${esc(moneyRange(o.priceMin, o.priceMax))})</option>`)
                        .join('')}
                    </select>
                  </div>`
                : ''
          }

          <div class="modal-kv-grid">
            <div class="modal-kv">
              <span>상품가 · 배송비</span>
              <strong>${esc(canBuy ? moneyRange(opt.priceMin, opt.priceMax) : '예산 제외')}</strong>
              <small>${canBuy ? (opt.shippingMin === 0 && opt.shippingMax === 0 ? '무료배송' : `배송 +${moneyRange(opt.shippingMin, opt.shippingMax)}`) : item.kind}</small>
            </div>
            <div class="modal-kv">
              <span>주문 · 배송 · 수령</span>
              <strong>${esc(item.timingShort || '입주 전후')} · ${esc(item.delivShort || '1~3일')}</strong>
              <small>${esc(item.unattShort || opt.unattendedDelivery || '-')}</small>
            </div>
          </div>

          ${opt.dimensions ? `<div class="modal-block"><strong class="blk-label">규격</strong>${esc(opt.dimensions)}</div>` : ''}
          ${item.notes ? `<div class="modal-block"><strong class="blk-label">선택 이유 · 메모</strong>${esc(item.notes)}</div>` : ''}
          ${opt.fitGuide ? `<div class="modal-block"><strong class="blk-label">배치 · 실측 가이드</strong>${esc(opt.fitGuide)}</div>` : ''}
          ${
            item.compareSheetImage && safeAssetUrl(item.compareSheetImage)
              ? `<div class="modal-block">
                  <strong class="blk-label">${esc(item.compareSheetTitle || '비교 · 실측 체크시트')}</strong>
                  <div class="mini-link-row" style="margin-top:6px;">
                    <button type="button" class="mini-link" data-lightbox-src="${esc(item.compareSheetImage)}" data-lightbox-cap="${esc(item.compareSheetTitle || item.label)}">📊 4티어 비교·실측 시트 크게 보기</button>
                    <a class="mini-link" href="${esc(item.compareSheetImage)}" target="_blank" rel="noopener noreferrer">시트 새 탭 ↗</a>
                    ${
                      item.layoutCompareImage && safeAssetUrl(item.layoutCompareImage)
                        ? `<button type="button" class="mini-link" data-lightbox-src="${esc(item.layoutCompareImage)}" data-lightbox-cap="드레스룸 Plan B 정면 입면도 · 3안 비교">📐 Plan B 도면 크게 보기</button>`
                        : ''
                    }
                  </div>
                </div>`
              : ''
          }
          ${opt.purchaseNote ? `<div class="modal-block is-caution"><strong class="blk-label">구매 참고 · 주의</strong>${esc(opt.purchaseNote)}</div>` : ''}
          ${opt.priceNote ? `<div class="modal-block"><strong class="blk-label">가격 근거</strong>${esc(opt.priceNote)}</div>` : ''}
          ${
            (opt.checks || []).length
              ? `<div class="modal-block"><strong class="blk-label">체크포인트 (${opt.checks.length}건)</strong><ul>${opt.checks
                  .map((c) => `<li>${esc(c)}</li>`)
                  .join('')}</ul></div>`
              : ''
          }
          ${
            (opt.offers || []).length
              ? `<table class="offer-table"><thead><tr><th>판매처</th><th>도착가</th><th>조건</th></tr></thead><tbody>${opt.offers
                  .map(
                    (o) => `<tr>
                      <td>${safeHttpUrl(o.url) ? `<a href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">${esc(o.seller)} ↗</a>` : esc(o.seller)}</td>
                      <td><strong>${esc(moneyRange(o.delivered, o.delivered))}</strong></td>
                      <td>${esc(o.statusLabel || o.conditions || '')}</td>
                    </tr>`
                  )
                  .join('')}</tbody></table>`
              : ''
          }

          <form class="modal-form" data-board-note-form="moving:${esc(item.id)}">
            <label>개인 메모 <textarea name="note" placeholder="직접 확인할 치수, 옵션 메모 등">${esc(noteVal)}</textarea></label>
            <div class="modal-submit-row">
              <span class="copy-toast" id="modalNoteToast"></span>
              <button class="primary" type="submit">메모 저장</button>
            </div>
          </form>
        </div>
      `;
      bindImageGuards($modalContent);
      return;
    }

    if (domain === 'kitchen') {
      const item = kitchenItems.find((x) => x.id === id);
      if (!item) return closeItemModal();
      const view = getActiveKitchenView(item);
      const checked = Boolean(state.kitchen[item.id]);
      const qty = view.qty || 1;
      const lineSub = finite(view.price) ? view.price * qty : null;
      const noteVal = state.notes[`kitchen:${item.id}`] || '';
      const statusVar = checked ? 'var(--owned)' : item.floorplanAlert ? 'var(--dream)' : 'var(--wishlist)';

      const optBlock =
        Array.isArray(item.options) && item.options.length > 1
          ? `<div class="modal-block">
              <strong class="blk-label">후보 비교 · 1클릭 전환 (${item.options.length}종)</strong>
              <div class="kitchen-opt-grid" style="margin-top:6px;">
                ${item.options
                  .map(
                    (o) => `<button type="button" class="kitchen-opt-btn${o.id === view.activeOptionId ? ' is-active' : ''}" data-kitchen-opt-item="${esc(item.id)}" data-kitchen-opt-id="${esc(o.id)}">
                      ${safeAssetUrl(o.image) ? `<img src="${esc(o.image)}" alt="${esc(o.optionTitle || o.name)}" loading="lazy" referrerpolicy="no-referrer" />` : ''}
                      <div class="kitchen-opt-copy">
                        <span>${esc(o.optionTag || o.brand || '')}</span>
                        <strong>${esc(o.optionTitle || o.name)}</strong>
                        <small>${esc(o.optionPrice || moneyOne((o.price || 0) * (o.qty || 1)))}</small>
                      </div>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`
          : '';

      $modalContent.innerHTML = `
        ${modalMediaHtml(view.image, '', view.name, item.category)}
        <div class="modal-body">
          <div class="modal-title">
            <div>
              <span class="status" style="--status-color: ${statusVar}">${checked ? (item.confirmed ? '확정 · 예산 담김' : '예산 담김') : item.excludeReason === '서브 대안' ? '서브 대안' : item.status === 'reserve' ? '예비 후보' : '후보'}</span>
              <h2 id="modalTitle">${esc(view.brand && String(view.name || '').startsWith(view.brand) ? view.name : `${view.brand || ''} ${view.name || ''}`.trim())}</h2>
              <p class="modal-subtitle">${esc(item.category)} · ${esc(view.role || item.role)} · ${esc(view.size)} · ${esc(view.qtyLabel)}</p>
            </div>
            <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
          </div>

          <div class="modal-actions-bar">
            <button type="button" class="${checked ? 'is-on' : ''}" data-toggle-domain="kitchen" data-toggle-id="${esc(item.id)}">${checked ? '✓ 예산 담김' : '+ 예산 담기'}</button>
            ${safeHttpUrl(view.url) ? `<a class="primary" href="${esc(view.url)}" target="_blank" rel="noopener noreferrer">${esc(view.shopLabel || '1순위 · 쿠팡')} ↗</a>` : ''}
            ${view.secondary && safeHttpUrl(view.secondary.url) ? `<a href="${esc(view.secondary.url)}" target="_blank" rel="noopener noreferrer">${esc(view.secondary.label)} ↗</a>` : ''}
          </div>

          ${optBlock}
          ${item.floorplanAlert ? `<div class="modal-block is-warn"><strong class="blk-label">⚠️ 실측·호환 주의</strong>${esc(item.floorplanAlert)}</div>` : ''}

          <div class="modal-kv-grid">
            <div class="modal-kv">
              <span>${esc(view.priceLabel || '확인 상품가')}</span>
              <strong>${esc(moneyOne(view.price))}${qty > 1 ? ` × ${qty} = ${esc(moneyOne(lineSub))}` : ''}</strong>
              <small>${esc(view.priceNote || '')}</small>
            </div>
            <div class="modal-kv">
              <span>배송 · 수량</span>
              <strong>${esc(view.shipping || '-')}</strong>
              <small>${esc(view.qtyLabel || '1개')}</small>
            </div>
          </div>

          ${view.reason ? `<div class="modal-block"><strong class="blk-label">선택 이유</strong>${esc(view.reason)}</div>` : ''}
          ${(view.specs || []).length ? `<div class="modal-chips">${view.specs.map((s) => `<span class="modal-chip">${esc(s)}</span>`).join('')}</div>` : ''}
          ${view.watch ? `<div class="modal-block is-caution"><strong class="blk-label">주의사항</strong>${esc(view.watch)}</div>` : ''}
          ${
            item.verification
              ? `<div class="modal-block"><strong class="blk-label">가격·규격 확인 근거</strong>${esc(item.verification)}
                  ${
                    (item.sources || []).length
                      ? `<div class="mini-link-row" style="margin-top:8px;">${item.sources
                          .filter((s) => safeHttpUrl(s.url))
                          .map((s) => `<a class="mini-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`)
                          .join('')}</div>`
                      : ''
                  }
                </div>`
              : ''
          }

          <form class="modal-form" data-board-note-form="kitchen:${esc(item.id)}">
            <label>개인 메모 <textarea name="note" placeholder="구매 전 확인할 내용 메모">${esc(noteVal)}</textarea></label>
            <div class="modal-submit-row">
              <span class="copy-toast" id="modalNoteToast"></span>
              <button class="primary" type="submit">메모 저장</button>
            </div>
          </form>
        </div>
      `;
      bindImageGuards($modalContent);
      return;
    }

    if (domain === 'wishlist') {
      const item = allWishlistItems().find((x) => x.id === id);
      if (!item) return closeItemModal();
      const view = getActiveWishView(item);
      const checked = Boolean(state.wishlist.checked[item.id]);
      const isSaved = state.wishlist.saved.includes(view.activeSaveId);
      const noteVal = state.notes[`wishlist:${item.id}`] || '';
      const statusVar = checked ? 'var(--owned)' : isSaved ? 'var(--dream)' : 'var(--wishlist)';

      const variantBlock =
        item.variantGroup && Array.isArray(item.variants)
          ? `<div class="modal-block">
              <strong class="blk-label">후보 전환 (${item.variants.length}종)</strong>
              <div class="variant-row" style="margin-top:6px;">
                ${item.variants
                  .map(
                    (v) => `<button type="button" class="variant-opt${v.id === view.activeVariantId ? ' is-active' : ''}" data-wish-variant-group="${esc(item.variantGroup)}" data-wish-variant-id="${esc(v.id)}">
                      <span>${esc(v.buttonRank)}</span>
                      <strong>${esc(v.buttonTitle)}</strong>
                      <small>${esc(v.buttonPrice)}</small>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`
          : '';

      const bundleBlock = item.bundle
        ? `<div class="bundle-inline">
            <img src="${esc(item.bundle.image)}" alt="${esc(item.bundle.fullName)}" />
            <div style="flex:1;min-width:0;">
              <label>
                <input type="checkbox" data-sony-lens="1" ${state.wishlist.sonyLensIncluded ? 'checked' : ''} />
                <span>${esc(item.bundle.title)} 렌즈 포함 (+₩2,640,000)</span>
              </label>
              <div style="font-size:11.5px;color:var(--muted);margin-top:3px;">
                합계 <strong>${esc(moneyOne(item.priceKrw + (state.wishlist.sonyLensIncluded ? item.bundle.priceKrw : 0)))}</strong> ·
                <a href="${esc(item.bundle.href)}" target="_blank" rel="noopener noreferrer">렌즈 공식정보 ↗</a>
              </div>
            </div>
          </div>`
        : '';

      $modalContent.innerHTML = `
        ${modalMediaHtml(view.image, '', view.alt || view.title, view.categoryLabel, Boolean(item.mediaDark))}
        <div class="modal-body">
          <div class="modal-title">
            <div>
              <span class="status" style="--status-color: ${statusVar}">${checked ? '예산 담김' : isSaved ? '★ 1순위' : '후보'}</span>
              <h2 id="modalTitle">${esc(view.title)}</h2>
              <p class="modal-subtitle">${esc(item.rank)} · ${esc(view.categoryLabel)} · ${esc(view.model)}</p>
            </div>
            <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
          </div>

          <div class="modal-actions-bar">
            <button type="button" class="${checked ? 'is-on' : ''}" data-toggle-domain="wishlist" data-toggle-id="${esc(item.id)}">${checked ? '✓ 예산 담김' : '+ 예산 담기'}</button>
            <button type="button" class="${isSaved ? 'is-star-on' : ''}" data-wish-save="${esc(view.activeSaveId)}">${isSaved ? '★ 1순위 저장됨' : '☆ 1순위 저장'}</button>
            ${item.fromDiscover ? `<button type="button" data-promote-discover="${esc(item.discoverId)}">↩ 발견으로 되돌리기</button>` : ''}
            ${view.primary && safeHttpUrl(view.primary.href) ? `<a class="primary" href="${esc(view.primary.href)}" target="_blank" rel="noopener noreferrer">${esc(view.primary.label)} ↗</a>` : ''}
            ${view.secondary && safeHttpUrl(view.secondary.href) ? `<a href="${esc(view.secondary.href)}" target="_blank" rel="noopener noreferrer">${esc(view.secondary.label)} ↗</a>` : ''}
            ${(view.extraLinks || [])
              .filter((l) => safeAssetUrl(l.href))
              .map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`)
              .join('')}
            ${item.hasPrinterGuideLink ? '<button type="button" data-jump-printer="1">🖨️ 설치·도면 탭 →</button>' : ''}
          </div>

          ${variantBlock}
          ${bundleBlock}

          <div class="modal-kv-grid">
            <div class="modal-kv">
              <span>${esc(view.priceLabel || '가격')}</span>
              <strong>${esc(view.price)}</strong>
              <small>${view.original ? `정가 ${esc(view.original)}` : ''}</small>
            </div>
            <div class="modal-kv">
              <span>비교 · 참고</span>
              <strong>${esc(view.choice || view.categoryLabel)}</strong>
              <small>${esc(view.compare || '-')}</small>
            </div>
          </div>

          ${view.reason ? `<div class="modal-block"><strong class="blk-label">선택 이유</strong>${esc(view.reason)}</div>` : ''}
          ${(view.specs || []).length ? `<div class="modal-chips">${view.specs.map((s) => `<span class="modal-chip">${esc(s)}</span>`).join('')}</div>` : ''}
          ${view.watch ? `<div class="modal-block is-caution"><strong class="blk-label">주의사항</strong>${esc(view.watch)}</div>` : ''}

          <form class="modal-form" data-board-note-form="wishlist:${esc(item.id)}">
            <label>개인 메모 <textarea name="note" placeholder="사이즈·할인·구매 타이밍 메모">${esc(noteVal)}</textarea></label>
            <div class="modal-submit-row">
              <span class="copy-toast" id="modalNoteToast"></span>
              <button class="primary" type="submit">메모 저장</button>
            </div>
          </form>
        </div>
      `;
      bindImageGuards($modalContent);
      return;
    }

    if (domain === 'discover') {
      const item = discoverItems.find((x) => x.id === id);
      if (!item) return closeItemModal();
      const promoted = state.discover.promotedIds.includes(item.id);
      const noteVal = state.notes[`discover:${item.id}`] || '';
      const statusVar = promoted ? 'var(--owned)' : 'var(--discover)';

      $modalContent.innerHTML = `
        ${modalMediaHtml(item.image || '', '', item.title, item.categoryLabel || item.category)}
        <div class="modal-body">
          <div class="modal-title">
            <div>
              <span class="status" style="--status-color: ${statusVar}">${promoted ? '★ 위시리스트 이동됨' : '발견'}</span>
              <h2 id="modalTitle">${esc(item.title)}</h2>
              <p class="modal-subtitle">${esc(item.categoryLabel || item.category)} · ${esc(item.brand || '')} · ${esc(item.sourceHandle || 'Instagram')} · ${esc(item.discoveredAt || '')}</p>
            </div>
            <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
          </div>

          <div class="modal-actions-bar">
            <button type="button" class="${promoted ? 'is-on' : 'primary'}" data-promote-discover="${esc(item.id)}">${promoted ? '★ 위시리스트에 담김 (해제)' : '☆ 위시리스트로 이동'}</button>
            ${promoted ? '<button type="button" data-jump-wishlist="1">위시 탭에서 보기 →</button>' : ''}
            ${safeHttpUrl(item.officialUrl) ? `<a class="primary" href="${esc(item.officialUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.officialLabel || '공식 링크')} ↗</a>` : ''}
            ${safeHttpUrl(item.sourceUrl) ? `<a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">인스타 원본 보기 ↗</a>` : ''}
          </div>

          <div class="modal-kv-grid">
            <div class="modal-kv">
              <span>${esc(item.priceLabel || '참고가')}</span>
              <strong>${esc(item.price || '확인 필요')}</strong>
              <small>${esc(item.brand || '-')}</small>
            </div>
            <div class="modal-kv">
              <span>발견 출처 · 일자</span>
              <strong>${esc(item.sourceHandle || 'Instagram DM')}</strong>
              <small>${esc(item.discoveredAt || '-')}</small>
            </div>
          </div>

          ${item.summary ? `<div class="modal-block"><strong class="blk-label">제품 요약</strong>${esc(item.summary)}</div>` : ''}
          ${(item.specs || []).length ? `<div class="modal-chips">${item.specs.map((s) => `<span class="modal-chip">${esc(s)}</span>`).join('')}</div>` : ''}
          ${item.watch ? `<div class="modal-block is-caution"><strong class="blk-label">구매 전 체크 · 주의</strong>${esc(item.watch)}</div>` : ''}

          <form class="modal-form" data-board-note-form="discover:${esc(item.id)}">
            <label>개인 메모 <textarea name="note" placeholder="구매 여부, 대안 제품, 확인한 최저가 메모">${esc(noteVal)}</textarea></label>
            <div class="modal-submit-row">
              <span class="copy-toast" id="modalNoteToast"></span>
              <button class="primary" type="submit">메모 저장</button>
            </div>
          </form>
        </div>
      `;
      bindImageGuards($modalContent);
      return;
    }

    if (domain === 'camping') {
      const gear = allCampingGear().find((x) => x.id === id);
      if (!gear) return closeItemModal();
      const note = campingNotes[gear.id] || {};
      const canPack = gear.status === 'Owned' && isBackpackingCandidate(gear);
      const isPacked = selectedPackIds.has(gear.id);
      const statusVar = CAMPING_STATUS_COLOR[gear.status] || 'var(--muted)';
      const linkUrl = safeHttpUrl(note.purchaseLink) ? note.purchaseLink : safeHttpUrl(gear.purchaseLink) ? gear.purchaseLink : '';
      const extraCampLinks = (gear.purchaseLinks || []).filter((l) => safeHttpUrl(l.url) && l.url !== linkUrl);
      const primaryCampLabel = (gear.purchaseLinks || []).find((l) => l.url === linkUrl)?.label || '구매 링크 열기';
      const isLocal = localCampingGear.some((g) => g.id === gear.id);

      $modalContent.innerHTML = `
        ${modalMediaHtml(
          gear.image,
          gear.fallbackImage || CAMPING.localFallbackSvgByItem?.[gear.item] || '',
          gear.item,
          gear.category
        )}
        <div class="modal-body">
          <div class="modal-title">
            <div>
              <div class="status-row">
                <span class="status" style="--status-color: ${statusVar}">${esc(gear.status)}</span>
                ${gear.roleBadge ? `<span class="qty ${gear.roleBadge.includes('예비') ? 'is-backup' : 'is-primary-pick'}">${esc(gear.roleBadge)}</span>` : ''}
              </div>
              <h2 id="modalTitle">${esc(gear.item)}</h2>
              <p class="modal-subtitle">${esc(gear.brand)} · ${esc(gear.section)} · ${esc(gear.category)} · ${esc(gear.weight || '-')} · ${esc(gear.price || '-')}${Number(gear.quantity || 1) > 1 ? ` · ${gear.quantity}ea` : ''}</p>
            </div>
            <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
          </div>

          <div class="modal-actions-bar">
            ${
              canPack
                ? `<button type="button" class="${isPacked ? 'is-on' : ''}" data-toggle-domain="camping" data-toggle-id="${esc(gear.id)}">${isPacked ? '✓ Packed' : '+ Pack'}</button>`
                : ''
            }
            ${linkUrl ? `<a class="primary" href="${esc(linkUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryCampLabel)} ↗</a>` : ''}
            ${extraCampLinks.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}
            ${isLocal ? `<button type="button" data-delete-local-gear="${esc(gear.id)}" style="color:var(--dream);border-color:color-mix(in srgb,var(--dream) 40%,var(--line));">로컬 장비 삭제</button>` : ''}
          </div>

          ${gear.shippingNote ? `<div class="modal-block"><strong class="blk-label">배송 · 판매 조건${gear.verifiedAt ? ` (${esc(gear.verifiedAt)} 확인)` : ''}</strong>${esc(gear.shippingNote)}</div>` : ''}
          ${gear.sourcingNote ? `<div class="modal-block is-caution"><strong class="blk-label">소싱 메모 · 대안 참고</strong>${esc(gear.sourcingNote)}</div>` : ''}
          ${gear.extraResearch ? `<div class="modal-block"><strong class="blk-label">선정 메모 · 비교</strong>${esc(gear.extraResearch)}</div>` : ''}

          <form class="modal-form" id="campingNoteForm" data-camping-id="${esc(gear.id)}">
            <label>Purchase Date <input name="purchaseDate" value="${esc(note.purchaseDate || '')}" placeholder="2026-07-06" /></label>
            <label>Purchase Link <input name="purchaseLink" value="${esc(note.purchaseLink || gear.purchaseLink || '')}" placeholder="https://..." /></label>
            <label>Satisfaction
              <div class="rating-row">
                <input name="satisfaction" type="range" min="0" max="5" step="0.5" value="${esc(note.satisfaction || 0)}" />
                <output id="campingSatOut">${esc(note.satisfaction || 0)}/5</output>
              </div>
            </label>
            <label>Use Review <textarea name="review" placeholder="사용 후기, 장단점, 다음 캠핑에서 확인할 점">${esc(note.review || '')}</textarea></label>
            <div class="modal-submit-row">
              <span class="copy-toast" id="modalNoteToast"></span>
              <button class="primary" type="submit">Save Memo</button>
            </div>
          </form>
        </div>
      `;
      bindImageGuards($modalContent);
      return;
    }

    if (domain === 'printer') {
      const item = printerItems.find((x) => x.id === id);
      if (!item) return closeItemModal();
      const isOwned = Boolean(item.owned);
      const isSelected = !isOwned && Boolean(state.printerItems[item.id]);
      const pMeta = PRINTER_PRIORITY_META[item.priority] || PRINTER_PRIORITY_META.optional;
      const noteVal = state.notes[`printer:${item.id}`] || '';
      const statusVar = isOwned || isSelected ? 'var(--owned)' : pMeta.color;
      const statusText = isOwned ? '보유 ₩0' : isSelected ? '예산 담김' : pMeta.label;
      const viewerHref = item.viewerItemId
        ? `./storage-3d-viewer.html#focus=${encodeURIComponent(item.viewerItemId)}`
        : './storage-3d-viewer.html';

      $modalContent.innerHTML = `
        ${modalMediaHtml(item.image || '', '', item.name, item.category)}
        <div class="modal-body">
          <div class="modal-title">
            <div>
              <span class="status" style="--status-color: ${statusVar}">${esc(statusText)}</span>
              <h2 id="modalTitle">${esc(item.name)}</h2>
              <p class="modal-subtitle">${esc(item.category)} · ${esc(pMeta.label)} · ${esc(item.placement)}</p>
            </div>
            <button class="close" type="button" data-close-modal aria-label="닫기">×</button>
          </div>

          <div class="modal-actions-bar">
            <button type="button" class="${isSelected ? 'is-on' : ''}" data-toggle-domain="printer" data-toggle-id="${esc(item.id)}" ${isOwned ? 'disabled' : ''}>${isOwned ? '✓ 보유 중 (₩0)' : isSelected ? '✓ 예산 담김' : '+ 예산 담기'}</button>
            ${safeHttpUrl(item.buyUrl) ? `<a class="primary" href="${esc(item.buyUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.buyLabel || '상품 정보 열기')} ↗</a>` : ''}
            <a class="${safeHttpUrl(item.buyUrl) ? '' : 'primary'}" href="${esc(viewerHref)}">창고 3D에서 위치 보기 ↗</a>
          </div>

          <div class="modal-kv-grid">
            <div class="modal-kv">
              <span>${esc(isOwned ? '예상가 · 우선순위' : item.verifiedAt ? '실판매가 (배송 포함)' : '예상가 · 우선순위')}</span>
              <strong>${esc(isOwned ? '₩0 (보유 활용)' : moneyRange(item.priceMin, item.priceMax))}</strong>
              <small>${esc(isOwned ? '기존 보유 장비 활용 · 신규 지출 없음' : item.budgetEstimate ? `${pMeta.label} · 기존 예상 ${item.budgetEstimate}${item.verifiedAt ? ` (${item.verifiedAt} 확인)` : ''}` : `${pMeta.label} · ${printerRangeMan(item.priceMin, item.priceMax)}`)}</small>
            </div>
            <div class="modal-kv">
              <span>규격 · 배치 위치</span>
              <strong>${esc(item.placement || '-')}</strong>
              <small>${esc(item.spec || '-')}</small>
            </div>
          </div>

          ${item.pickSummary ? `<div class="modal-block"><strong class="blk-label">가성비 1픽${item.verifiedAt ? ` (${esc(item.verifiedAt)} 쿠팡·네이버 확인)` : ''}</strong>${esc(item.pickSummary)}</div>` : ''}
          ${
            (item.offers || []).length
              ? `<div class="modal-block"><strong class="blk-label">쿠팡 · 네이버 가성비 실판매 비교 (${item.offers.length}건)</strong><table class="offer-table" style="margin-top:6px;"><thead><tr><th>구분 · 채널</th><th>상품 · 조건</th><th>도착가</th></tr></thead><tbody>${item.offers
                  .map(
                    (o) => `<tr>
                      <td><strong>${esc(o.tag || '')}</strong><br><small>${esc(o.seller || '')}</small></td>
                      <td>${safeHttpUrl(o.url) ? `<a href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">${esc(o.name)} ↗</a>` : esc(o.name)}${o.note ? `<br><small>${esc(o.note)}</small>` : ''}</td>
                      <td style="white-space:nowrap;"><strong>${esc(o.priceText || '')}</strong></td>
                    </tr>`
                  )
                  .join('')}</tbody></table></div>`
              : ''
          }
          ${item.reason ? `<div class="modal-block"><strong class="blk-label">선정 이유 · 역할</strong>${esc(item.reason)}</div>` : ''}
          ${item.watch ? `<div class="modal-block is-caution"><strong class="blk-label">주의사항 · 체크포인트</strong>${esc(item.watch)}</div>` : ''}

          <form class="modal-form" data-board-note-form="printer:${esc(item.id)}">
            <label>개인 메모 <textarea name="note" placeholder="실측 치수, 후보 제품 링크, 구매 타이밍 메모">${esc(noteVal)}</textarea></label>
            <div class="modal-submit-row">
              <span class="copy-toast" id="modalNoteToast"></span>
              <button class="primary" type="submit">메모 저장</button>
            </div>
          </form>
        </div>
      `;
      bindImageGuards($modalContent);
    }
  }

  // =========================================================================
  // 11. Master Render & Tab Switching
  // =========================================================================
  function updateHeaderCounts() {
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };
    set('cnt-moving', movingItems.length);
    set('cnt-interior', interiorItems.length);
    set('cnt-kitchen', kitchenItems.length);
    set('cnt-wishlist', allWishlistItems().length);
    set('cnt-discover', discoverItems.length);
    set('cnt-camping', allCampingGear().length);
    set('cnt-printer', printerItems.length);
  }

  function renderAll() {
    updateHeaderCounts();
    document.querySelectorAll('.domain-tile[data-tab]').forEach((btn) => {
      const active = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const $main = document.getElementById('mainContent');
    if (state.activeTab === 'moving') $main.innerHTML = renderMovingMain();
    else if (state.activeTab === 'interior') $main.innerHTML = renderInteriorMain();
    else if (state.activeTab === 'kitchen') $main.innerHTML = renderKitchenMain();
    else if (state.activeTab === 'wishlist') $main.innerHTML = renderWishlistMain();
    else if (state.activeTab === 'discover') $main.innerHTML = renderDiscoverMain();
    else if (state.activeTab === 'camping') $main.innerHTML = renderCampingMain();
    else if (state.activeTab === 'printer') $main.innerHTML = renderPrinterMain();

    bindImageGuards($main);
    renderAside();
    if (openModalCtx) renderOpenModal();
  }

  function setActiveTab(tabId, { updateHash = true, scrollTop = false } = {}) {
    if (!VALID_TABS.includes(tabId)) return;
    state.activeTab = tabId;
    persistBoard();
    syncControlsForTab(tabId);
    renderAll();
    if (updateHash) {
      try {
        history.replaceState(null, '', `#${tabId}`);
      } catch (_) {}
    }
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function flashAsideToast(msg) {
    const el = document.getElementById('asideToast');
    if (!el) return;
    el.textContent = msg;
    setTimeout(() => {
      if (el.textContent === msg) el.textContent = '';
    }, 2200);
  }

  // =========================================================================
  // 12. Event Handlers
  // =========================================================================
  $search.addEventListener('input', () => {
    filtersByTab[state.activeTab].q = $search.value;
    renderAll();
  });

  $primary.addEventListener('change', () => {
    filtersByTab[state.activeTab].primary = $primary.value;
    renderAll();
  });

  $secondary.addEventListener('change', () => {
    filtersByTab[state.activeTab].secondary = $secondary.value;
    renderAll();
  });

  $sort.addEventListener('change', () => {
    filtersByTab[state.activeTab].sort = $sort.value;
    renderAll();
  });

  document.getElementById('resetFilters').addEventListener('click', () => {
    filtersByTab[state.activeTab] = { q: '', primary: 'all', secondary: 'all', sort: 'default' };
    syncControlsForTab(state.activeTab);
    renderAll();
  });

  document.addEventListener('click', async (e) => {
    // Domain tab switch
    const tabBtn = e.target.closest('.domain-tile[data-tab]');
    if (tabBtn) {
      setActiveTab(tabBtn.dataset.tab);
      return;
    }

    // Close modals
    if (e.target.closest('[data-close-modal]')) {
      closeItemModal();
      return;
    }
    if (e.target.closest('[data-close-add-modal]')) {
      const m = document.getElementById('addGearModal');
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
      return;
    }

    // Open Add Camping Gear Modal
    if (e.target.id === 'openAddGearBtn') {
      const m = document.getElementById('addGearModal');
      m.classList.add('is-open');
      m.setAttribute('aria-hidden', 'false');
      return;
    }

    // Toggle select / pack (card or modal)
    const toggleBtn = e.target.closest('[data-toggle-domain]');
    if (toggleBtn) {
      const dom = toggleBtn.dataset.toggleDomain;
      const id = toggleBtn.dataset.toggleId;
      if (dom === 'moving' || dom === 'interior') {
        const item = allMovingItems.find((x) => x.id === id);
        if (item && eligible(item)) {
          state.moving[id].selected = !state.moving[id].selected;
          persistBoard();
          renderAll();
        }
      } else if (dom === 'kitchen') {
        state.kitchen[id] = !state.kitchen[id];
        persistBoard();
        renderAll();
      } else if (dom === 'wishlist') {
        state.wishlist.checked[id] = !state.wishlist.checked[id];
        persistBoard();
        renderAll();
      } else if (dom === 'camping') {
        if (selectedPackIds.has(id)) selectedPackIds.delete(id);
        else selectedPackIds.add(id);
        safeWriteJSON(CAMPING_PACK_KEY, [...selectedPackIds]);
        renderAll();
      } else if (dom === 'printer') {
        const item = printerItems.find((x) => x.id === id);
        if (item && !item.owned) {
          state.printerItems[id] = !state.printerItems[id];
          persistBoard();
          renderAll();
        }
      }
      return;
    }

    // Open detail modal (button, title, or card image)
    const openBtn = e.target.closest('[data-open-domain]');
    if (openBtn) {
      openItemModal(openBtn.dataset.openDomain, openBtn.dataset.openId);
      return;
    }
    const cardMedia = e.target.closest('.gear-card .gear-image');
    if (cardMedia) {
      const card = cardMedia.closest('.gear-card');
      if (card) openItemModal(card.dataset.cardDomain, card.dataset.cardId);
      return;
    }

    // Aside moving / interior store filter button
    const storeBtn = e.target.closest('[data-aside-store]');
    if (storeBtn) {
      const val = `store:${storeBtn.dataset.asideStore}`;
      const tab = state.activeTab === 'interior' ? 'interior' : 'moving';
      filtersByTab[tab].secondary = filtersByTab[tab].secondary === val ? 'all' : val;
      syncControlsForTab(tab);
      renderAll();
      return;
    }

    // Visual modal option card click (moving / interior)
    const pickOptBtn = e.target.closest('[data-pick-moving-opt]');
    if (pickOptBtn) {
      const itemId = pickOptBtn.dataset.pickMovingOpt;
      const optId = pickOptBtn.dataset.pickOptId;
      const item = allMovingItems.find((i) => i.id === itemId);
      if (item && state.moving[itemId] && item.options.some((o) => o.id === optId)) {
        state.moving[itemId].optionId = optId;
        persistBoard();
        renderAll();
        if (openModalCtx) openItemModal(openModalCtx.domain, openModalCtx.id);
      }
      return;
    }

    // Moving Layout Plan switcher (Plan A existing vs Plan B small-room Queen + walnut wide wardrobe)
    const layoutPlanBtn = e.target.closest('[data-moving-layout-plan]');
    if (layoutPlanBtn) {
      const key = layoutPlanBtn.dataset.movingLayoutPlan;
      const plan = DATA.moving.layoutPlans?.[key];
      if (plan) {
        applyMovingLayoutPlan(key);
        renderAll();
        flashAsideToast(`${plan.label}(으)로 전환했어요!`);
      }
      return;
    }

    // Moving / Interior Theme Preset switcher (Plan A Walnut vs Plan B MUJI Natural — 4 wood items only)
    const presetBtn = e.target.closest('[data-moving-preset]');
    if (presetBtn) {
      const key = presetBtn.dataset.movingPreset;
      const preset = DATA.moving.themePresets?.[key];
      if (preset?.options) {
        for (const [itemId, optId] of Object.entries(preset.options)) {
          const item = allMovingItems.find((i) => i.id === itemId);
          if (item && state.moving[itemId] && item.options.some((o) => o.id === optId)) {
            state.moving[itemId].optionId = optId;
          }
        }
        persistBoard();
        renderAll();
        flashAsideToast(`${preset.label}로 전환했어요! 각 카드 상세에서 밝은 원목 후보를 사진으로 비교할 수 있어요.`);
      }
      return;
    }

    // Discover -> Wishlist promotion toggle
    const promoteBtn = e.target.closest('[data-promote-discover]');
    if (promoteBtn) {
      const did = promoteBtn.dataset.promoteDiscover;
      const already = state.discover.promotedIds.includes(did);
      state.discover.promotedIds = already
        ? state.discover.promotedIds.filter((x) => x !== did)
        : [...state.discover.promotedIds, did];
      if (already && openModalCtx?.domain === 'wishlist' && openModalCtx.id === did) {
        closeItemModal();
      }
      persistBoard();
      renderAll();
      flashAsideToast(already ? '위시리스트에서 제외했어요.' : '위시리스트에 추가했어요!');
      return;
    }

    const discCatBtn = e.target.closest('[data-aside-discover-cat]');
    if (discCatBtn) {
      const val = discCatBtn.dataset.asideDiscoverCat;
      filtersByTab.discover.primary = filtersByTab.discover.primary === val ? 'all' : val;
      syncControlsForTab('discover');
      renderAll();
      return;
    }

    if (e.target.closest('[data-jump-wishlist]')) {
      closeItemModal();
      setActiveTab('wishlist', { scrollTop: true });
      return;
    }

    // Aside printer priority filter button
    const priBtn = e.target.closest('[data-aside-printer-pri]');
    if (priBtn) {
      const val = `pri:${priBtn.dataset.asidePrinterPri}`;
      filtersByTab.printer.secondary = filtersByTab.printer.secondary === val ? 'all' : val;
      syncControlsForTab('printer');
      renderAll();
      return;
    }

    // Aside wishlist group filter button
    const wishGrpBtn = e.target.closest('[data-aside-wish-grp]');
    if (wishGrpBtn) {
      const val = `grp:${wishGrpBtn.dataset.asideWishGrp}`;
      filtersByTab.wishlist.primary = filtersByTab.wishlist.primary === val ? 'all' : val;
      syncControlsForTab('wishlist');
      renderAll();
      return;
    }

    // Kitchen modal option switcher
    const kOptBtn = e.target.closest('[data-kitchen-opt-item]');
    if (kOptBtn) {
      state.kitchenOptions[kOptBtn.dataset.kitchenOptItem] = kOptBtn.dataset.kitchenOptId;
      persistBoard();
      renderAll();
      return;
    }

    // Wishlist quick actions (aside + modal)
    if (e.target.id === 'wishCheckSaved') {
      for (const item of allWishlistItems()) {
        state.wishlist.checked[item.id] = state.wishlist.saved.includes(getActiveWishView(item).activeSaveId);
      }
      persistBoard();
      renderAll();
      return;
    }
    if (e.target.id === 'wishUncheckAll') {
      for (const item of allWishlistItems()) state.wishlist.checked[item.id] = false;
      persistBoard();
      renderAll();
      return;
    }

    const varBtn = e.target.closest('[data-wish-variant-group]');
    if (varBtn) {
      state.wishlist.variants[varBtn.dataset.wishVariantGroup] = varBtn.dataset.wishVariantId;
      persistBoard();
      renderAll();
      return;
    }

    const saveBtn = e.target.closest('[data-wish-save]');
    if (saveBtn) {
      const sid = saveBtn.dataset.wishSave;
      state.wishlist.saved = state.wishlist.saved.includes(sid)
        ? state.wishlist.saved.filter((x) => x !== sid)
        : [...state.wishlist.saved, sid];
      persistBoard();
      renderAll();
      return;
    }

    if (e.target.closest('[data-jump-printer]')) {
      closeItemModal();
      setActiveTab('printer', { scrollTop: true });
      return;
    }

    // Delete user-added local camping gear
    const delBtn = e.target.closest('[data-delete-local-gear]');
    if (delBtn) {
      const gid = delBtn.dataset.deleteLocalGear;
      localCampingGear = localCampingGear.filter((g) => g.id !== gid);
      selectedPackIds.delete(gid);
      safeWriteJSON(CAMPING_LOCAL_KEY, localCampingGear);
      safeWriteJSON(CAMPING_PACK_KEY, [...selectedPackIds]);
      closeItemModal();
      syncControlsForTab('camping');
      renderAll();
      return;
    }

    // Copy checklist buttons
    const copyTabBtn = e.target.closest('[data-copy-tab]');
    if (copyTabBtn) {
      const txt = buildSelectedChecklistText(copyTabBtn.dataset.copyTab);
      try {
        await navigator.clipboard.writeText(txt);
        flashAsideToast('체크리스트를 복사했어요.');
      } catch (_) {
        flashAsideToast('복사 권한을 확인해 주세요.');
      }
      return;
    }

    if (e.target.id === 'copyKitchenResume') {
      try {
        await navigator.clipboard.writeText(DATA.kitchen.resumePrompt || '');
        flashAsideToast('이어하기 문구를 복사했어요.');
      } catch (_) {
        flashAsideToast('복사에 실패했어요.');
      }
      return;
    }

    if (e.target.id === 'copyCampingPack') {
      const out = document.getElementById('campingChecklistOut');
      try {
        await navigator.clipboard.writeText(out?.value || '');
        flashAsideToast('백패킹 체크리스트 복사 완료');
      } catch (_) {
        flashAsideToast('복사에 실패했어요.');
      }
      return;
    }

    if (e.target.id === 'resetCampingPack') {
      selectedPackIds = new Set();
      ensureDefaultPack();
      renderAll();
      flashAsideToast('기본 보유 장비로 초기화했어요.');
      return;
    }

    // Lightbox open / close
    const lbCard = e.target.closest('[data-lightbox-src]');
    if (lbCard) {
      const lb = document.getElementById('lightbox');
      document.getElementById('lb-img').src = lbCard.dataset.lightboxSrc;
      document.getElementById('lb-cap').textContent = lbCard.dataset.lightboxCap || '';
      lb.hidden = false;
      return;
    }
    if (e.target.id === 'lightbox' || e.target.id === 'lb-close') {
      document.getElementById('lightbox').hidden = true;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.modalMovingOpt) {
      state.moving[t.dataset.modalMovingOpt].optionId = t.value;
      persistBoard();
      renderAll();
      return;
    }
    if (t.dataset.sonyLens) {
      state.wishlist.sonyLensIncluded = t.checked;
      persistBoard();
      renderAll();
      return;
    }
    if (t.dataset.printerCheck) {
      state.printerChecklist[t.dataset.printerCheck] = t.checked;
      persistBoard();
      renderAside();
      const row = t.closest('.check-row');
      if (row) row.classList.toggle('is-done', t.checked);
      const sum = t.closest('details')?.querySelector('summary');
      if (sum) {
        const total = (printerGuide.checklist || []).length;
        const done = (printerGuide.checklist || []).filter((c) => state.printerChecklist[c.id]).length;
        sum.textContent = `✅ 필수 소모품 · 첫 세팅 체크리스트 (${done} / ${total} 완료)`;
      }
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.name === 'satisfaction' && e.target.closest('#campingNoteForm')) {
      const out = document.getElementById('campingSatOut');
      if (out) out.textContent = `${e.target.value}/5`;
    }
  });

  document.addEventListener('submit', (e) => {
    // Save personal note for Moving / Kitchen / Wishlist
    const noteForm = e.target.closest('[data-board-note-form]');
    if (noteForm) {
      e.preventDefault();
      const key = noteForm.dataset.boardNoteForm;
      const val = new FormData(noteForm).get('note');
      state.notes[key] = String(val || '').trim();
      persistBoard();
      const toast = document.getElementById('modalNoteToast');
      if (toast) toast.textContent = '저장 완료';
      return;
    }

    // Save camping note to zzee-camping-gear-notes
    if (e.target.id === 'campingNoteForm') {
      e.preventDefault();
      const gid = e.target.dataset.campingId;
      campingNotes[gid] = Object.fromEntries(new FormData(e.target));
      safeWriteJSON(CAMPING_NOTES_KEY, campingNotes);
      renderAll();
      const toast = document.getElementById('modalNoteToast');
      if (toast) toast.textContent = '메모 저장 완료';
      return;
    }

    // Add local camping gear to zzee-camping-local-gear
    if (e.target.id === 'addGearForm') {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      const itemName = String(fd.item || '').trim();
      if (!itemName) return;
      const newGear = {
        id: `local-${Date.now()}-${itemName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        section: String(fd.section || 'Shared Gear'),
        category: String(fd.category || 'Gear').trim(),
        brand: String(fd.brand || 'Local').trim(),
        item: itemName,
        weight: String(fd.weight || 'TBD').trim() || 'TBD',
        price: String(fd.price || '-').trim() || '-',
        status: String(fd.status || 'Owned'),
        quantity: Math.max(1, Number(fd.quantity) || 1),
        image: safeHttpUrl(fd.image) ? String(fd.image).trim() : '',
        purchaseLink: safeHttpUrl(fd.purchaseLink) ? String(fd.purchaseLink).trim() : '',
      };
      localCampingGear = [...localCampingGear, newGear];
      safeWriteJSON(CAMPING_LOCAL_KEY, localCampingGear);
      e.target.reset();
      const m = document.getElementById('addGearModal');
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
      syncControlsForTab('camping');
      renderAll();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const lb = document.getElementById('lightbox');
      if (lb && !lb.hidden) {
        lb.hidden = true;
        return;
      }
      const addM = document.getElementById('addGearModal');
      if (addM?.classList.contains('is-open')) {
        addM.classList.remove('is-open');
        addM.setAttribute('aria-hidden', 'true');
        return;
      }
      if (openModalCtx) closeItemModal();
    }
  });

  function applyWoodPresetKey(key) {
    const preset = DATA.moving.themePresets?.[key];
    if (!preset?.options) return;
    for (const [itemId, optId] of Object.entries(preset.options)) {
      const item = allMovingItems.find((i) => i.id === itemId);
      if (item && state.moving[itemId] && item.options.some((o) => o.id === optId)) {
        state.moving[itemId].optionId = optId;
      }
    }
    persistBoard();
  }

  window.addEventListener('hashchange', () => {
    const info = resolveTabFromHash();
    if (info.section === 'planb') applyWoodPresetKey('planB');
    if (info.section === 'moving-plana') applyMovingLayoutPlan('planA');
    if (info.section === 'moving-planb') applyMovingLayoutPlan('planB');
    if (info.tab && info.tab !== state.activeTab) {
      setActiveTab(info.tab, { updateHash: false });
    } else if (info.section === 'planb' || info.section === 'moving-plana' || info.section === 'moving-planb') {
      renderAll();
    }
    if (info.section && info.section !== 'planb') {
      document.getElementById(info.section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // =========================================================================
  // 13. Initial Mount
  // =========================================================================
  const initHash = resolveTabFromHash();
  if (initHash.section === 'planb') applyWoodPresetKey('planB');
  if (initHash.section === 'moving-plana') applyMovingLayoutPlan('planA');
  if (initHash.section === 'moving-planb') applyMovingLayoutPlan('planB');
  syncControlsForTab(state.activeTab);
  renderAll();
  if (initHash.section && initHash.section !== 'planb') {
    document.getElementById(initHash.section)?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
})();
