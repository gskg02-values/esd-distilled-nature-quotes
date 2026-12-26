document.addEventListener("DOMContentLoaded", () => {
  const defaultQuotes = Array.isArray(typeof DISTILLED_QUOTES !== "undefined" ? DISTILLED_QUOTES : null)
    ? DISTILLED_QUOTES
    : [];
  const defaultImages = (typeof HERO_IMAGES !== "undefined" && Array.isArray(HERO_IMAGES) && HERO_IMAGES.length > 0)
    ? HERO_IMAGES
    : ["assets/images/hero-image-1.jpg"];
  const sdgLookup = (typeof UN_SDGS === "object" && UN_SDGS !== null) ? UN_SDGS : {};

  // Build volume manifest (falls back gracefully to single Vol 1 if volumes.js is absent)
  const volumeList = (typeof VOLUMES !== "undefined" && Array.isArray(VOLUMES) && VOLUMES.length > 0)
    ? VOLUMES
    : [
        {
          id: "vol-1",
          label: "Vol 1",
          title: "Original Collection",
          subtitle: "Observations decoded from living systems — aligned with UN Sustainable Development Goals and Education for Sustainable Development (ESD).",
          inline: true,
          count: defaultQuotes.length,
          images: defaultImages
        }
      ];

  // Caches
  const volumeCache = new Map();
  const inflightVolumeLoads = new Map();
  const imageStatusCache = new Map(); // src -> "ok" | "fail"

  // Seed inline volume (Vol 1) immediately from js/datas.js
  volumeList.forEach((vol) => {
    if (vol.inline) {
      volumeCache.set(vol.id, defaultQuotes);
    }
  });

  // Set Main 1920x1080 Hero Banner Image if configured in datas.js
  const mainBannerBg = document.getElementById("main-banner-bg");
  if (mainBannerBg && typeof MAIN_BANNER_IMAGE === "string" && MAIN_BANNER_IMAGE.trim() !== "") {
    mainBannerBg.style.backgroundImage = `url('${MAIN_BANNER_IMAGE}')`;
  }

  // Compute total quote count across all volumes without eagerly downloading lazy files
  function getGrandTotalCount() {
    return volumeList.reduce((sum, vol) => {
      if (volumeCache.has(vol.id)) {
        return sum + volumeCache.get(vol.id).length;
      }
      return sum + (typeof vol.count === "number" && vol.count > 0 ? vol.count : 0);
    }, 0);
  }

  // Inject / Update Live Quote Counter directly below top-right banner tabs
  let counterAnimatedOnce = false;
  function mountBannerLiveCounter(totalCount) {
    const bannerTabs = document.querySelector(".banner-tabs");
    if (!bannerTabs || !bannerTabs.parentNode) return;

    let rightStack = bannerTabs.closest(".banner-right-stack");
    if (!rightStack) {
      rightStack = document.createElement("div");
      rightStack.className = "banner-right-stack";
      bannerTabs.parentNode.insertBefore(rightStack, bannerTabs);
      rightStack.appendChild(bannerTabs);
    }

    let counterEl = document.getElementById("banner-live-counter");
    if (!counterEl) {
      counterEl = document.createElement("a");
      counterEl.id = "banner-live-counter";
      counterEl.href = "#all-quotes";
      counterEl.className = "banner-live-counter";
      counterEl.innerHTML = `
        <span class="live-pulse-dot" aria-hidden="true"></span>
        <span id="live-quote-count" class="live-counter-num">0</span>
        <span class="live-counter-label">Distilled Quotes</span>
      `;
      rightStack.appendChild(counterEl);
    }

    counterEl.title = `Explore all ${totalCount.toLocaleString()} distilled quotes across ${volumeList.length} volumes`;
    counterEl.setAttribute("aria-label", `${totalCount} distilled quotes in the live archive`);

    const numEl = counterEl.querySelector("#live-quote-count");
    if (!numEl) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (counterAnimatedOnce || prefersReducedMotion || totalCount <= 0) {
      numEl.textContent = totalCount.toLocaleString();
      counterAnimatedOnce = true;
      return;
    }

    counterAnimatedOnce = true;
    const duration = 850;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * totalCount);
      numEl.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        numEl.textContent = totalCount.toLocaleString();
      }
    }

    requestAnimationFrame(step);
  }

  // Top-Right Tab Modal Logic
  const infoModal = document.getElementById("info-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("close-modal-btn");

  document.querySelectorAll(".banner-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-tab");
      const entry = (typeof TAB_CONTENT === "object" && TAB_CONTENT[key]) ? TAB_CONTENT[key] : null;
      if (!entry) return;

      modalKicker.textContent = entry.kicker || "DISTILLED NATURE QUOTES";
      modalTitle.textContent = entry.title || btn.textContent;
      modalBody.innerHTML = (entry.paragraphs || [])
        .map((text) => `<p>${text}</p>`)
        .join("");

      infoModal.hidden = false;
    });
  });

  function closeModal() {
    if (infoModal) infoModal.hidden = true;
  }

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (infoModal) {
    infoModal.addEventListener("click", (e) => {
      if (e.target === infoModal) closeModal();
    });
  }

  // State
  let activeVolume = volumeList[0];
  let activeVolumeId = activeVolume.id;
  let quotes = volumeCache.get(activeVolume.id) || [];
  let images = (Array.isArray(activeVolume.images) && activeVolume.images.length > 0)
    ? activeVolume.images
    : defaultImages;
  let currentQuoteIndex = 0;
  let currentBgIndex = 0;
  let activeLayer = "a";
  let bgLoadToken = 0;
  let lastAppliedBgSrc = "";
  let selectedTheme = "ALL";
  let selectedSdg = "ALL";
  let searchQuery = "";
  let langMode = "both"; // "both" | "en" | "ta"

  // DOM Elements
  const volumeTabsContainer = document.getElementById("volume-tabs");
  const bgLayerA = document.getElementById("bg-layer-a");
  const bgLayerB = document.getElementById("bg-layer-b");
  const glassLens = document.getElementById("glass-lens");
  const slideIndicator = document.getElementById("slide-indicator");
  const totalCountNav = document.getElementById("total-count-nav");
  const archiveSubtitle = document.getElementById("archive-subtitle");
  const langToggleBar = document.getElementById("lang-toggle-bar");
  const heroNumber = document.getElementById("hero-number");
  const heroPrinciple = document.getElementById("hero-principle");
  const heroQuote = document.getElementById("hero-quote");
  const heroBilingualDivider = document.getElementById("hero-bilingual-divider");
  const heroQuoteTa = document.getElementById("hero-quote-ta");
  const heroObservation = document.getElementById("hero-observation");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const randomBtn = document.getElementById("random-btn");
  const copyBtn = document.getElementById("copy-btn");
  const jumpBtn = document.getElementById("jump-btn");
  const switchBgBtn = document.getElementById("switch-bg-btn");
  const quotesGrid = document.getElementById("quotes-grid");
  const searchInput = document.getElementById("search-input");
  const jumpInput = document.getElementById("jump-input");
  const copyFeedback = document.getElementById("copy-feedback");

  // Dynamically add clickable UN SDG pill to Hero Quote meta bar
  let heroSdgBadge = document.getElementById("hero-sdg-badge");
  const quoteMeta = document.querySelector(".quote-meta");
  if (!heroSdgBadge && quoteMeta) {
    heroSdgBadge = document.createElement("button");
    heroSdgBadge.type = "button";
    heroSdgBadge.id = "hero-sdg-badge";
    heroSdgBadge.className = "hero-sdg-badge";
    heroSdgBadge.hidden = true;
    quoteMeta.appendChild(heroSdgBadge);

    heroSdgBadge.addEventListener("click", () => {
      const code = heroSdgBadge.dataset.sdg;
      if (!code) return;
      selectedSdg = code;
      selectedTheme = "ALL";
      updateFilterButtonsUI();
      renderArchive();
      const archiveEl = document.getElementById("all-quotes");
      if (archiveEl) archiveEl.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Helpers
  function formatNumber(num) {
    return num < 1000 ? String(num).padStart(3, "0") : String(num);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getItemTheme(item) {
    return item.theme || item.principle || "Distilled Value";
  }

  function getQuoteTa(item) {
    if (!item) return "";
    const ta = item.quoteTa || item.tamil || "";
    return typeof ta === "string" ? ta.trim() : "";
  }

  function volumeHasBilingual(arr) {
    return Array.isArray(arr) && arr.some((item) => getQuoteTa(item) !== "");
  }

  function getItemSdgs(item) {
    if (Array.isArray(item.sdgs) && item.sdgs.length > 0) return item.sdgs;
    if (item.primarySdg) return [item.primarySdg];
    return [];
  }

  function getSdgNumber(code) {
    const m = String(code || "").match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 999;
  }

  function getSdgTitle(code, fallback = "") {
    if (sdgLookup[code] && sdgLookup[code].title) return sdgLookup[code].title;
    return fallback;
  }

  function getSdgScope(code) {
    return (sdgLookup[code] && sdgLookup[code].scope) ? sdgLookup[code].scope : "";
  }

  function buildHash(volId, quoteNum) {
    if (volId === volumeList[0].id) {
      return `#quote-${quoteNum}`;
    }
    return quoteNum ? `#${volId}-quote-${quoteNum}` : `#${volId}`;
  }

  function setHeroControlsDisabled(disabled) {
    [prevBtn, nextBtn, randomBtn, copyBtn, jumpBtn, jumpInput].forEach((el) => {
      if (el) el.disabled = disabled;
    });
  }

  // Lazy-loading Volume JS Scripts via <script> injection (works on https:// and file://)
  function loadVolumeData(vol) {
    if (volumeCache.has(vol.id)) {
      return Promise.resolve(volumeCache.get(vol.id));
    }
    if (!vol.file) {
      volumeCache.set(vol.id, []);
      return Promise.resolve([]);
    }
    if (inflightVolumeLoads.has(vol.id)) {
      return inflightVolumeLoads.get(vol.id);
    }

    const promise = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = vol.file;
      script.async = true;

      script.onload = () => {
        const store = (window.VOLUMES_DATA && typeof window.VOLUMES_DATA === "object")
          ? window.VOLUMES_DATA
          : {};
        const loaded = Array.isArray(store[vol.id]) ? store[vol.id] : [];
        volumeCache.set(vol.id, loaded);
        inflightVolumeLoads.delete(vol.id);
        resolve(loaded);
      };

      script.onerror = () => {
        volumeCache.set(vol.id, []);
        inflightVolumeLoads.delete(vol.id);
        resolve([]);
      };

      document.head.appendChild(script);
    });

    inflightVolumeLoads.set(vol.id, promise);
    return promise;
  }

  // Lazy Backdrop Loader: rotates cleanly every 5 quotes, preloads only the next image, and falls back smoothly
  function applyBackdropUrl(src) {
    if (!src || src === lastAppliedBgSrc) return;
    lastAppliedBgSrc = src;

    const incoming = activeLayer === "a" ? bgLayerB : bgLayerA;
    const outgoing = activeLayer === "a" ? bgLayerA : bgLayerB;

    incoming.style.backgroundImage = `url('${src}')`;
    incoming.classList.add("active");
    outgoing.classList.remove("active");
    activeLayer = activeLayer === "a" ? "b" : "a";

    if (glassLens) {
      glassLens.style.backgroundImage = `url('${src}')`;
    }
  }

  function preloadSingleImage(src) {
    if (!src || imageStatusCache.has(src)) return;
    const pre = new Image();
    pre.onload = () => imageStatusCache.set(src, "ok");
    pre.onerror = () => imageStatusCache.set(src, "fail");
    pre.src = src;
  }

  function setBackgroundImage(imgIndex) {
    const token = ++bgLoadToken;
    const candidates = [];

    // 1. Active volume's valid images rotated by imgIndex
    const workingImages = images.filter((src) => imageStatusCache.get(src) !== "fail");
    for (let i = 0; i < workingImages.length; i++) {
      const idx = (imgIndex + i) % workingImages.length;
      if (!candidates.includes(workingImages[idx])) candidates.push(workingImages[idx]);
    }

    // 2. Fallback to Vol 1 images rotated by imgIndex (if Vol 2/3 images aren't added yet)
    for (let i = 0; i < defaultImages.length; i++) {
      const idx = (imgIndex + i) % defaultImages.length;
      if (!candidates.includes(defaultImages[idx])) candidates.push(defaultImages[idx]);
    }

    const preloadPool = workingImages.length > 0 ? workingImages : defaultImages;

    function tryNext(pos) {
      if (token !== bgLoadToken || pos >= candidates.length) return;
      const src = candidates[pos];
      if (imageStatusCache.get(src) === "fail") {
        tryNext(pos + 1);
        return;
      }

      if (imageStatusCache.get(src) === "ok") {
        applyBackdropUrl(src);
        if (preloadPool.length > 1) {
          preloadSingleImage(preloadPool[(imgIndex + 1) % preloadPool.length]);
        }
        return;
      }

      const loader = new Image();
      loader.onload = () => {
        imageStatusCache.set(src, "ok");
        if (token !== bgLoadToken) return;
        applyBackdropUrl(src);
        if (preloadPool.length > 1) {
          preloadSingleImage(preloadPool[(imgIndex + 1) % preloadPool.length]);
        }
      };
      loader.onerror = () => {
        imageStatusCache.set(src, "fail");
        if (token !== bgLoadToken) return;
        tryNext(pos + 1);
      };
      loader.src = src;
    }

    tryNext(0);
  }

  // Render Volume Tabs inside .site-header
  function renderVolumeTabs() {
    if (!volumeTabsContainer) return;
    volumeTabsContainer.innerHTML = "";

    volumeList.forEach((vol) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = vol.id === activeVolumeId;
      const knownCount = volumeCache.has(vol.id)
        ? volumeCache.get(vol.id).length
        : (vol.count || 0);
      const isEmptyFuture = knownCount === 0 && !vol.inline;

      btn.className = `volume-tab-btn${isActive ? " active" : ""}${isEmptyFuture ? " is-upcoming" : ""}`;
      btn.dataset.volumeId = vol.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isActive));
      btn.textContent = vol.label;
      btn.title = knownCount > 0
        ? `${vol.label} — ${vol.title} (${knownCount} quotes)`
        : `${vol.label} — ${vol.title}`;

      btn.addEventListener("click", () => switchVolume(vol.id, 0, true));
      volumeTabsContainer.appendChild(btn);
    });
  }

  function updateVolumeTabsUI() {
    if (!volumeTabsContainer) return;
    volumeTabsContainer.querySelectorAll(".volume-tab-btn").forEach((btn) => {
      const isActive = btn.dataset.volumeId === activeVolumeId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  // Bilingual Display Toggle Sync (Hero bar + Archive bar)
  function syncLanguageToggles() {
    const showToggle = volumeHasBilingual(quotes);
    if (langToggleBar) langToggleBar.hidden = !showToggle;

    document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langMode === langMode);
    });
  }

  function setLangMode(mode) {
    if (mode !== "both" && mode !== "en" && mode !== "ta") return;
    langMode = mode;
    syncLanguageToggles();
    if (quotes.length > 0) {
      renderHeroQuote(currentQuoteIndex, false);
    }
    renderArchive();
  }

  if (langToggleBar) {
    langToggleBar.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-lang-mode]");
      if (!btn) return;
      setLangMode(btn.dataset.langMode);
    });
  }

  // Switch Active Volume (with lazy loading of JS data + lazy image swap)
  async function switchVolume(volId, startIdx = 0, updateHash = false) {
    const vol = volumeList.find((v) => v.id === volId);
    if (!vol) return;

    activeVolume = vol;
    activeVolumeId = vol.id;
    updateVolumeTabsUI();

    // Show clean loading state if JS file hasn't been fetched yet
    if (!volumeCache.has(vol.id)) {
      heroNumber.textContent = vol.label;
      heroPrinciple.textContent = vol.title || "Loading Volume";
      if (heroSdgBadge) heroSdgBadge.hidden = true;
      heroQuote.hidden = false;
      heroQuote.textContent = `Loading ${vol.label}...`;
      if (heroBilingualDivider) heroBilingualDivider.hidden = true;
      if (heroQuoteTa) heroQuoteTa.hidden = true;
      heroObservation.textContent = "Fetching quotes on demand...";
      setHeroControlsDisabled(true);
    }

    const loadedQuotes = await loadVolumeData(vol);
    if (activeVolumeId !== vol.id) return; // guard against rapid tab clicks

    quotes = loadedQuotes;
    images = (Array.isArray(vol.images) && vol.images.length > 0) ? vol.images : defaultImages;
    selectedTheme = "ALL";
    selectedSdg = "ALL";
    searchQuery = "";
    if (searchInput) searchInput.value = "";

    // Update archive subtitle & live counters
    if (archiveSubtitle && vol.subtitle) {
      archiveSubtitle.textContent = vol.subtitle;
    }
    if (totalCountNav) totalCountNav.textContent = quotes.length;
    mountBannerLiveCounter(getGrandTotalCount());
    renderVolumeTabs();

    // Reset jump bar
    if (quotes.length > 0) {
      setHeroControlsDisabled(false);
      jumpInput.max = quotes.length;
      jumpInput.placeholder = `1 - ${quotes.length}`;
    } else {
      setHeroControlsDisabled(true);
      jumpInput.value = "";
      jumpInput.placeholder = "—";
    }

    // Load Volume's own first backdrop image lazily
    const safeIdx = quotes.length > 0 ? Math.max(0, Math.min(quotes.length - 1, startIdx)) : 0;
    const initialBgIdx = images.length > 0 ? Math.floor(safeIdx / 5) % images.length : 0;
    currentBgIndex = initialBgIdx;
    setBackgroundImage(initialBgIdx);

    syncLanguageToggles();
    renderHeroQuote(safeIdx, updateHash);
    buildFilterBar();
    renderArchive();

    if (updateHash) {
      const targetHash = quotes.length > 0 ? buildHash(vol.id, safeIdx + 1) : `#${vol.id}`;
      history.replaceState(null, "", targetHash);
    }
  }

  function renderHeroQuote(index, updateHash = true) {
    if (quotes.length === 0) {
      currentQuoteIndex = 0;
      heroNumber.textContent = "—";
      heroPrinciple.textContent = activeVolume.title || activeVolume.label;
      if (heroSdgBadge) heroSdgBadge.hidden = true;
      heroQuote.hidden = false;
      heroQuote.textContent = activeVolume.emptyTitle || `${activeVolume.label} quotes are coming soon.`;
      if (heroBilingualDivider) heroBilingualDivider.hidden = true;
      if (heroQuoteTa) {
        heroQuoteTa.textContent = "";
        heroQuoteTa.classList.remove("is-primary-ta");
        heroQuoteTa.hidden = true;
      }
      heroObservation.textContent = activeVolume.emptyNote || "";
      slideIndicator.textContent = `${activeVolume.label} • 0 Quotes`;
      return;
    }

    currentQuoteIndex = (index + quotes.length) % quotes.length;

    const item = quotes[currentQuoteIndex];
    const displayNum = formatNumber(currentQuoteIndex + 1);
    const totalNum = formatNumber(quotes.length);
    const quoteTa = getQuoteTa(item);

    heroNumber.textContent = `#${displayNum}`;
    heroPrinciple.textContent = getItemTheme(item);
    heroQuote.textContent = item.quote || "";

    if (quoteTa && langMode === "both") {
      heroQuote.hidden = false;
      if (heroBilingualDivider) heroBilingualDivider.hidden = false;
      if (heroQuoteTa) {
        heroQuoteTa.textContent = quoteTa;
        heroQuoteTa.classList.remove("is-primary-ta");
        heroQuoteTa.hidden = false;
      }
    } else if (quoteTa && langMode === "ta") {
      heroQuote.hidden = true;
      if (heroBilingualDivider) heroBilingualDivider.hidden = true;
      if (heroQuoteTa) {
        heroQuoteTa.textContent = quoteTa;
        heroQuoteTa.classList.add("is-primary-ta");
        heroQuoteTa.hidden = false;
      }
    } else {
      heroQuote.hidden = false;
      if (heroBilingualDivider) heroBilingualDivider.hidden = true;
      if (heroQuoteTa) {
        heroQuoteTa.textContent = "";
        heroQuoteTa.classList.remove("is-primary-ta");
        heroQuoteTa.hidden = true;
      }
    }

    heroObservation.textContent = item.observation || "";
    slideIndicator.textContent = `Slide ${displayNum} / ${totalNum}`;

    if (heroSdgBadge) {
      const primary = item.primarySdg || getItemSdgs(item)[0] || "";
      if (primary) {
        const title = getSdgTitle(primary, item.sdgTitle || "");
        heroSdgBadge.textContent = title ? `UN ${primary} • ${title}` : `UN ${primary}`;
        heroSdgBadge.dataset.sdg = primary;
        heroSdgBadge.title = `Filter archive by ${primary}${title ? ": " + title : ""}`;
        heroSdgBadge.hidden = false;
      } else {
        heroSdgBadge.hidden = true;
      }
    }

    if (images.length > 1) {
      const autoBgIndex = Math.floor(currentQuoteIndex / 5) % images.length;
      if (autoBgIndex !== currentBgIndex) {
        currentBgIndex = autoBgIndex;
        setBackgroundImage(currentBgIndex);
      }
    }

    if (updateHash) {
      history.replaceState(null, "", buildHash(activeVolumeId, currentQuoteIndex + 1));
    }
  }

  // Build Theme & UN SDG Filter Bar dynamically right above #quotes-grid
  let filterStatusText = null;
  let filterSdgCallout = null;
  let filterClearBtn = null;
  let themeFilterRow = null;
  let sdgFilterRow = null;

  function buildFilterBar() {
    const existingBar = document.getElementById("filter-bar");
    if (existingBar) existingBar.remove();

    filterStatusText = null;
    filterSdgCallout = null;
    filterClearBtn = null;
    themeFilterRow = null;
    sdgFilterRow = null;

    if (!quotesGrid || !quotesGrid.parentNode || quotes.length === 0) return;

    const themeCounts = new Map();
    const sdgCounts = new Map();

    quotes.forEach((item) => {
      const theme = getItemTheme(item);
      themeCounts.set(theme, (themeCounts.get(theme) || 0) + 1);

      const uniqueItemSdgs = new Set(getItemSdgs(item));
      uniqueItemSdgs.forEach((code) => {
        sdgCounts.set(code, (sdgCounts.get(code) || 0) + 1);
      });
    });

    const sortedThemes = Array.from(themeCounts.entries()).sort((a, b) => b[1] - a[1]);
    const sortedSdgs = Array.from(sdgCounts.entries()).sort(
      (a, b) => getSdgNumber(a[0]) - getSdgNumber(b[0])
    );

    const filterBar = document.createElement("div");
    filterBar.id = "filter-bar";
    filterBar.className = "filter-bar glass-panel-subtle";
    filterBar.setAttribute("aria-label", "Filter quotes by theme and UN Sustainable Development Goals");

    // Theme filter group
    const themeGroup = document.createElement("div");
    themeGroup.className = "filter-group";
    themeGroup.innerHTML = `<span class="filter-group-label">Filter by Theme</span>`;
    themeFilterRow = document.createElement("div");
    themeFilterRow.className = "filter-pills";

    const allThemeBtn = document.createElement("button");
    allThemeBtn.type = "button";
    allThemeBtn.className = "filter-pill active";
    allThemeBtn.dataset.theme = "ALL";
    allThemeBtn.innerHTML = `All Themes <span class="filter-pill-count">${quotes.length}</span>`;
    themeFilterRow.appendChild(allThemeBtn);

    sortedThemes.forEach(([theme, count]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.dataset.theme = theme;
      btn.innerHTML = `${escapeHtml(theme)} <span class="filter-pill-count">${count}</span>`;
      themeFilterRow.appendChild(btn);
    });

    themeGroup.appendChild(themeFilterRow);
    filterBar.appendChild(themeGroup);

    // UN SDG filter group
    if (sortedSdgs.length > 0) {
      const sdgGroup = document.createElement("div");
      sdgGroup.className = "filter-group";
      sdgGroup.innerHTML = `<span class="filter-group-label">Filter by UN Sustainable Development Goal (SDG)</span>`;
      sdgFilterRow = document.createElement("div");
      sdgFilterRow.className = "filter-pills";

      const allSdgBtn = document.createElement("button");
      allSdgBtn.type = "button";
      allSdgBtn.className = "filter-pill sdg-filter-pill active";
      allSdgBtn.dataset.sdg = "ALL";
      allSdgBtn.innerHTML = `All SDGs <span class="filter-pill-count">${quotes.length}</span>`;
      sdgFilterRow.appendChild(allSdgBtn);

      sortedSdgs.forEach(([code, count]) => {
        const title = getSdgTitle(code);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-pill sdg-filter-pill";
        btn.dataset.sdg = code;
        btn.title = title ? `${code}: ${title}` : code;
        btn.innerHTML = `${escapeHtml(code)} <span class="filter-pill-count">${count}</span>`;
        sdgFilterRow.appendChild(btn);
      });

      sdgGroup.appendChild(sdgFilterRow);
      filterBar.appendChild(sdgGroup);
    }

    // Active SDG info, optional bilingual toggle & result status bar
    const statusRow = document.createElement("div");
    statusRow.className = "filter-status-row";

    const statusLeft = document.createElement("div");
    statusLeft.className = "filter-status-left";

    filterStatusText = document.createElement("span");
    filterStatusText.className = "filter-status-text";
    statusLeft.appendChild(filterStatusText);

    filterSdgCallout = document.createElement("span");
    filterSdgCallout.className = "filter-sdg-callout";
    filterSdgCallout.hidden = true;
    statusLeft.appendChild(filterSdgCallout);

    const statusRight = document.createElement("div");
    statusRight.className = "filter-status-right";

    if (volumeHasBilingual(quotes)) {
      const archiveLangPill = document.createElement("div");
      archiveLangPill.className = "lang-toggle-pill";
      archiveLangPill.setAttribute("role", "group");
      archiveLangPill.setAttribute("aria-label", "Archive language display");
      archiveLangPill.innerHTML = `
        <button type="button" class="lang-toggle-btn${langMode === "both" ? " active" : ""}" data-lang-mode="both">Both</button>
        <button type="button" class="lang-toggle-btn${langMode === "en" ? " active" : ""}" data-lang-mode="en">EN</button>
        <button type="button" class="lang-toggle-btn${langMode === "ta" ? " active" : ""}" data-lang-mode="ta" lang="ta">தமிழ்</button>
      `;
      archiveLangPill.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-lang-mode]");
        if (!btn) return;
        setLangMode(btn.dataset.langMode);
      });
      statusRight.appendChild(archiveLangPill);
    }

    filterClearBtn = document.createElement("button");
    filterClearBtn.type = "button";
    filterClearBtn.className = "filter-clear-btn";
    filterClearBtn.textContent = "Clear Filters";
    filterClearBtn.hidden = true;
    statusRight.appendChild(filterClearBtn);

    statusRow.appendChild(statusLeft);
    statusRow.appendChild(statusRight);
    filterBar.appendChild(statusRow);

    quotesGrid.parentNode.insertBefore(filterBar, quotesGrid);

    themeFilterRow.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-theme]");
      if (!btn) return;
      const val = btn.dataset.theme;
      selectedTheme = selectedTheme === val && val !== "ALL" ? "ALL" : val;
      updateFilterButtonsUI();
      renderArchive();
    });

    if (sdgFilterRow) {
      sdgFilterRow.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-sdg]");
        if (!btn) return;
        const val = btn.dataset.sdg;
        selectedSdg = selectedSdg === val && val !== "ALL" ? "ALL" : val;
        updateFilterButtonsUI();
        renderArchive();
      });
    }

    filterClearBtn.addEventListener("click", resetAllFilters);
  }

  function resetAllFilters() {
    selectedTheme = "ALL";
    selectedSdg = "ALL";
    searchQuery = "";
    if (searchInput) searchInput.value = "";
    updateFilterButtonsUI();
    renderArchive();
  }

  function updateFilterButtonsUI() {
    if (themeFilterRow) {
      themeFilterRow.querySelectorAll("button[data-theme]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.theme === selectedTheme);
      });
    }
    if (sdgFilterRow) {
      sdgFilterRow.querySelectorAll("button[data-sdg]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.sdg === selectedSdg);
      });
    }
  }

  function renderArchive() {
    quotesGrid.innerHTML = "";

    if (quotes.length === 0) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "empty-state glass-panel-subtle";
      emptyBox.innerHTML = `
        <p class="empty-state-msg">${escapeHtml(activeVolume.emptyTitle || `${activeVolume.label} is coming soon.`)}</p>
        <p class="quote-item-obs">${escapeHtml(activeVolume.emptyNote || "")}</p>
      `;
      quotesGrid.appendChild(emptyBox);
      return;
    }

    const query = searchQuery.trim().toLowerCase();
    let matchCount = 0;

    quotes.forEach((item, idx) => {
      const num = idx + 1;
      const formattedNum = formatNumber(num);
      const theme = getItemTheme(item);
      const observation = item.observation || "";
      const batch = item.batch || "";
      const quoteTa = getQuoteTa(item);
      const itemSdgs = getItemSdgs(item);
      const primarySdg = item.primarySdg || itemSdgs[0] || "";

      if (selectedTheme !== "ALL" && theme !== selectedTheme) return;
      if (selectedSdg !== "ALL" && !itemSdgs.includes(selectedSdg)) return;

      if (query) {
        const searchable = `${num} ${formattedNum} ${theme} ${batch} ${item.quote} ${quoteTa} ${item.themeTa || ""} ${item.observationTa || ""} ${itemSdgs.join(" ")} ${item.sdgTitle || ""} ${observation}`.toLowerCase();
        if (!searchable.includes(query)) return;
      }

      matchCount++;

      let cardQuoteHtml = "";
      if (quoteTa && langMode === "both") {
        cardQuoteHtml = `
          <blockquote class="quote-item-text">${escapeHtml(item.quote)}</blockquote>
          <div class="bilingual-divider card-divider" aria-hidden="true"></div>
          <p class="quote-item-ta" lang="ta">${escapeHtml(quoteTa)}</p>
        `;
      } else if (quoteTa && langMode === "ta") {
        cardQuoteHtml = `
          <p class="quote-item-ta is-primary-ta" lang="ta">${escapeHtml(quoteTa)}</p>
        `;
      } else {
        cardQuoteHtml = `<blockquote class="quote-item-text">${escapeHtml(item.quote)}</blockquote>`;
      }

      const sdgPillsHtml = itemSdgs.length > 0
        ? `<div class="quote-card-sdgs">${itemSdgs.map((code) => {
            const isPrimary = code === primarySdg;
            const title = getSdgTitle(code);
            return `<button type="button" class="sdg-pill${isPrimary ? " primary" : ""}" data-card-sdg="${escapeHtml(code)}" title="Filter by ${escapeHtml(code)}${title ? ": " + escapeHtml(title) : ""}">${escapeHtml(code)}</button>`;
          }).join("")}</div>`
        : "";

      const article = document.createElement("article");
      article.className = "quote-item-card";
      article.dataset.quote = String(num);
      article.innerHTML = `
        <div>
          <div class="quote-item-top">
            <span class="quote-item-num">#${formattedNum}</span>
            <span class="quote-item-theme">${escapeHtml(theme)}</span>
          </div>
          ${cardQuoteHtml}
        </div>
        <div class="quote-item-footer">
          ${sdgPillsHtml}
          ${observation ? `<p class="quote-item-obs">${escapeHtml(observation)}</p>` : ""}
        </div>
      `;

      article.querySelectorAll(".sdg-pill").forEach((pillBtn) => {
        pillBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const code = pillBtn.dataset.cardSdg;
          if (!code) return;
          selectedSdg = selectedSdg === code ? "ALL" : code;
          updateFilterButtonsUI();
          renderArchive();
        });
      });

      article.addEventListener("click", () => {
        renderHeroQuote(idx, true);
        document.getElementById("featured-stage").scrollIntoView({ behavior: "smooth" });
      });

      quotesGrid.appendChild(article);
    });

    const isFiltered = selectedTheme !== "ALL" || selectedSdg !== "ALL" || query !== "";
    if (filterStatusText) {
      filterStatusText.textContent = `Showing ${matchCount} of ${quotes.length} quotes (${activeVolume.label})`;
    }
    if (filterSdgCallout) {
      if (selectedSdg !== "ALL") {
        const title = getSdgTitle(selectedSdg);
        const scope = getSdgScope(selectedSdg);
        filterSdgCallout.textContent = title
          ? `UN ${selectedSdg}: ${title}${scope ? " — " + scope : ""}`
          : `UN ${selectedSdg}`;
        filterSdgCallout.hidden = false;
      } else {
        filterSdgCallout.hidden = true;
      }
    }
    if (filterClearBtn) {
      filterClearBtn.hidden = !isFiltered;
    }

    if (matchCount === 0) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "empty-state glass-panel-subtle";
      emptyBox.innerHTML = `
        <p class="empty-state-msg">No quotes match the current combination of filters.</p>
        <button type="button" class="btn-glass empty-reset-btn">Reset All Filters</button>
      `;
      emptyBox.querySelector(".empty-reset-btn").addEventListener("click", resetAllFilters);
      quotesGrid.appendChild(emptyBox);
    }
  }

  // Initial Schema.org JSON-LD for Vol 1 (rendered on page load for search indexing)
  function injectStructuredData(sourceQuotes) {
    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Distilled Nature Quotes",
      "description": "Values and principles distilled from natural architecture and living systems, aligned with UN Sustainable Development Goals.",
      "numberOfItems": sourceQuotes.length,
      "itemListElement": sourceQuotes.map((item, idx) => {
        const sdgs = getItemSdgs(item);
        const theme = getItemTheme(item);
        return {
          "@type": "ListItem",
          "position": idx + 1,
          "item": {
            "@type": "Quotation",
            "text": item.quote,
            "about": theme,
            "keywords": [theme, ...sdgs].join(", ")
          }
        };
      })
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  // Hero & Archive Controls
  prevBtn.addEventListener("click", () => {
    if (quotes.length === 0) return;
    renderHeroQuote(currentQuoteIndex - 1);
  });

  nextBtn.addEventListener("click", () => {
    if (quotes.length === 0) return;
    renderHeroQuote(currentQuoteIndex + 1);
  });

  randomBtn.addEventListener("click", () => {
    if (quotes.length <= 1) return;
    let rand = currentQuoteIndex;
    while (rand === currentQuoteIndex) {
      rand = Math.floor(Math.random() * quotes.length);
    }
    renderHeroQuote(rand);
  });

  switchBgBtn.addEventListener("click", () => {
    const poolSize = Math.max(images.length, defaultImages.length);
    if (poolSize === 0) return;
    currentBgIndex = (currentBgIndex + 1) % poolSize;
    setBackgroundImage(currentBgIndex);
  });

  copyBtn.addEventListener("click", () => {
    const item = quotes[currentQuoteIndex];
    if (!item) return;
    const quoteTa = getQuoteTa(item);
    let bodyText = item.quote || "";
    if (quoteTa && langMode === "ta") {
      bodyText = quoteTa;
    } else if (quoteTa && langMode === "both") {
      bodyText = `${item.quote}\n${quoteTa}`;
    }
    const sdgTag = item.primarySdg ? ` | UN ${item.primarySdg}` : "";
    const textToCopy = `#${formatNumber(currentQuoteIndex + 1)} (${activeVolume.label}) — ${bodyText} (${getItemTheme(item)}${sdgTag} — Distilled Nature Quotes)`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textToCopy).then(() => {
        copyFeedback.textContent = "Copied!";
        setTimeout(() => { copyFeedback.textContent = ""; }, 2000);
      }).catch(() => {});
    }
  });

  jumpBtn.addEventListener("click", () => {
    const target = parseInt(jumpInput.value, 10);
    if (!isNaN(target) && target >= 1 && target <= quotes.length) {
      renderHeroQuote(target - 1);
      jumpInput.value = "";
    }
  });

  jumpInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") jumpBtn.click();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderArchive();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
    if (document.activeElement.tagName === "INPUT" || !infoModal.hidden || quotes.length === 0) return;
    if (e.key === "ArrowRight") renderHeroQuote(currentQuoteIndex + 1);
    if (e.key === "ArrowLeft") renderHeroQuote(currentQuoteIndex - 1);
  });

  if (searchInput) {
    searchInput.placeholder = "Search quotes, themes, Tamil, or UN SDGs (e.g. SDG 15)...";
  }

  // Parse initial URL hash (#quote-N, #vol-2, or #vol-2-quote-N)
  const rawHash = window.location.hash || "";
  const volQuoteMatch = rawHash.match(/^#(vol-\d+)-quote-(\d+)$/);
  const volOnlyMatch = rawHash.match(/^#(vol-\d+)$/);
  const legacyQuoteMatch = rawHash.match(/^#quote-(\d+)$/);

  let startVolId = volumeList[0].id;
  let startQuoteIdx = 0;
  let shouldScrollToStage = false;

  if (volQuoteMatch && volumeList.some((v) => v.id === volQuoteMatch[1])) {
    startVolId = volQuoteMatch[1];
    startQuoteIdx = Math.max(0, parseInt(volQuoteMatch[2], 10) - 1);
    shouldScrollToStage = true;
  } else if (volOnlyMatch && volumeList.some((v) => v.id === volOnlyMatch[1])) {
    startVolId = volOnlyMatch[1];
    startQuoteIdx = 0;
    shouldScrollToStage = true;
  } else if (legacyQuoteMatch) {
    startVolId = volumeList[0].id;
    startQuoteIdx = Math.max(0, parseInt(legacyQuoteMatch[1], 10) - 1);
    shouldScrollToStage = true;
  }

  // Initialize Page
  mountBannerLiveCounter(getGrandTotalCount());
  renderVolumeTabs();
  injectStructuredData(defaultQuotes);

  switchVolume(startVolId, startQuoteIdx, false).then(() => {
    if (shouldScrollToStage) {
      const targetEl = volOnlyMatch
        ? document.getElementById("quote-workspace")
        : document.getElementById("featured-stage");
      if (targetEl) targetEl.scrollIntoView();
    } else {
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }
  });

  // Show Back-to-Top button only after scrolling past the hero banner
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      if (window.scrollY > 360) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    };

    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();
  }
});