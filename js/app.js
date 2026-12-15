document.addEventListener("DOMContentLoaded", () => {
  const quotes = Array.isArray(DISTILLED_QUOTES) ? DISTILLED_QUOTES : [];
  const sdgLookup = typeof UN_SDGS === "object" && UN_SDGS !== null ? UN_SDGS : {};
  const images = Array.isArray(HERO_IMAGES) && HERO_IMAGES.length > 0
    ? HERO_IMAGES
    : ["assets/images/hero-image-1.jpg"];

  // Set Main 1920x1080 Hero Banner Image if configured in datas.js
  const mainBannerBg = document.getElementById("main-banner-bg");
  if (mainBannerBg && typeof MAIN_BANNER_IMAGE === "string" && MAIN_BANNER_IMAGE.trim() !== "") {
    mainBannerBg.style.backgroundImage = `url('${MAIN_BANNER_IMAGE}')`;
  }

  // Inject Live Quote Counter directly below top-right banner tabs (no index.html edit needed)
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
      counterEl.title = `Explore all ${totalCount.toLocaleString()} distilled quotes in the live archive`;
      counterEl.setAttribute("aria-label", `${totalCount} distilled quotes in the live archive`);
      counterEl.innerHTML = `
        <span class="live-pulse-dot" aria-hidden="true"></span>
        <span id="live-quote-count" class="live-counter-num">0</span>
        <span class="live-counter-label">Distilled Quotes</span>
      `;
      rightStack.appendChild(counterEl);
    }

    const numEl = counterEl.querySelector("#live-quote-count");
    if (!numEl) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || totalCount <= 0) {
      numEl.textContent = totalCount.toLocaleString();
      return;
    }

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
      const entry = typeof TAB_CONTENT === "object" && TAB_CONTENT[key] ? TAB_CONTENT[key] : null;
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
  let currentQuoteIndex = 0;
  let currentBgIndex = 0;
  let activeLayer = "a";
  let selectedTheme = "ALL";
  let selectedSdg = "ALL";
  let searchQuery = "";

  // Quote Slide & Archive Elements
  const bgLayerA = document.getElementById("bg-layer-a");
  const bgLayerB = document.getElementById("bg-layer-b");
  const glassLens = document.getElementById("glass-lens");
  const slideIndicator = document.getElementById("slide-indicator");
  const totalCountNav = document.getElementById("total-count-nav");
  const heroNumber = document.getElementById("hero-number");
  const heroPrinciple = document.getElementById("hero-principle");
  const heroQuote = document.getElementById("hero-quote");
  const heroObservation = document.getElementById("hero-observation");
  const quotesGrid = document.getElementById("quotes-grid");
  const searchInput = document.getElementById("search-input");
  const jumpInput = document.getElementById("jump-input");
  const copyFeedback = document.getElementById("copy-feedback");

  // Dynamically add clickable UN SDG pill to Hero Quote meta bar (no index.html edit needed)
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
    return sdgLookup[code] && sdgLookup[code].scope ? sdgLookup[code].scope : "";
  }

  function setBackgroundImage(imgIndex) {
    const src = images[imgIndex % images.length];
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

  function renderHeroQuote(index, updateHash = true) {
    if (quotes.length === 0) return;
    currentQuoteIndex = (index + quotes.length) % quotes.length;

    const item = quotes[currentQuoteIndex];
    const displayNum = formatNumber(currentQuoteIndex + 1);
    const totalNum = formatNumber(quotes.length);

    heroNumber.textContent = `#${displayNum}`;
    heroPrinciple.textContent = getItemTheme(item);
    heroQuote.textContent = item.quote;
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
      history.replaceState(null, "", `#quote-${currentQuoteIndex + 1}`);
    }
  }

  // Build Theme & UN SDG Filter Bar dynamically right above #quotes-grid
  let filterStatusText = null;
  let filterSdgCallout = null;
  let filterClearBtn = null;
  let themeFilterRow = null;
  let sdgFilterRow = null;

  function buildFilterBar() {
    if (!quotesGrid || !quotesGrid.parentNode || quotes.length === 0) return;

    // Collect theme counts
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

    // UN SDG filter group (only if SDG metadata exists)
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

    // Active SDG info & result status bar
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

    filterClearBtn = document.createElement("button");
    filterClearBtn.type = "button";
    filterClearBtn.className = "filter-clear-btn";
    filterClearBtn.textContent = "Clear Filters";
    filterClearBtn.hidden = true;

    statusRow.appendChild(statusLeft);
    statusRow.appendChild(filterClearBtn);
    filterBar.appendChild(statusRow);

    quotesGrid.parentNode.insertBefore(filterBar, quotesGrid);

    // Event delegation for Theme buttons
    themeFilterRow.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-theme]");
      if (!btn) return;
      const val = btn.dataset.theme;
      selectedTheme = selectedTheme === val && val !== "ALL" ? "ALL" : val;
      updateFilterButtonsUI();
      renderArchive();
    });

    // Event delegation for UN SDG buttons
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

    // Clear all filters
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
    const query = searchQuery.trim().toLowerCase();
    let matchCount = 0;

    quotes.forEach((item, idx) => {
      const num = idx + 1;
      const formattedNum = formatNumber(num);
      const theme = getItemTheme(item);
      const observation = item.observation || "";
      const batch = item.batch || "";
      const itemSdgs = getItemSdgs(item);
      const primarySdg = item.primarySdg || itemSdgs[0] || "";

      // Theme filter
      if (selectedTheme !== "ALL" && theme !== selectedTheme) return;

      // UN SDG filter (matches Primary or Secondary alignment)
      if (selectedSdg !== "ALL" && !itemSdgs.includes(selectedSdg)) return;

      // Free-text search across number, theme, batch, quote, SDG codes, and observation
      if (query) {
        const searchable = `${num} ${formattedNum} ${theme} ${batch} ${item.quote} ${itemSdgs.join(" ")} ${item.sdgTitle || ""} ${observation}`.toLowerCase();
        if (!searchable.includes(query)) return;
      }

      matchCount++;

      // Build clickable UN SDG pills for card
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
          <blockquote class="quote-item-text">${escapeHtml(item.quote)}</blockquote>
        </div>
        <div class="quote-item-footer">
          ${sdgPillsHtml}
          ${observation ? `<p class="quote-item-obs">${escapeHtml(observation)}</p>` : ""}
        </div>
      `;

      // Clicking a card's SDG pill filters by that SDG without scrolling away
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

      // Clicking the card loads it into the Hero Glassmorphism Stage
      article.addEventListener("click", () => {
        renderHeroQuote(idx, true);
        document.getElementById("featured-stage").scrollIntoView({ behavior: "smooth" });
      });

      quotesGrid.appendChild(article);
    });

    // Update filter status summary
    const isFiltered = selectedTheme !== "ALL" || selectedSdg !== "ALL" || query !== "";
    if (filterStatusText) {
      filterStatusText.textContent = `Showing ${matchCount} of ${quotes.length} quotes`;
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

    // Clean empty state when combined filters match 0 quotes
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

  function injectStructuredData() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Distilled Nature Quotes",
      "description": "Values and principles distilled from natural architecture and living systems, aligned with UN Sustainable Development Goals.",
      "numberOfItems": quotes.length,
      "itemListElement": quotes.map((item, idx) => {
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
  document.getElementById("prev-btn").addEventListener("click", () => {
    renderHeroQuote(currentQuoteIndex - 1);
  });

  document.getElementById("next-btn").addEventListener("click", () => {
    renderHeroQuote(currentQuoteIndex + 1);
  });

  document.getElementById("random-btn").addEventListener("click", () => {
    if (quotes.length <= 1) return;
    let rand = currentQuoteIndex;
    while (rand === currentQuoteIndex) {
      rand = Math.floor(Math.random() * quotes.length);
    }
    renderHeroQuote(rand);
  });

  document.getElementById("switch-bg-btn").addEventListener("click", () => {
    currentBgIndex = (currentBgIndex + 1) % images.length;
    setBackgroundImage(currentBgIndex);
  });

  document.getElementById("copy-btn").addEventListener("click", () => {
    const item = quotes[currentQuoteIndex];
    if (!item) return;
    const sdgTag = item.primarySdg ? ` | UN ${item.primarySdg}` : "";
    const textToCopy = `#${formatNumber(currentQuoteIndex + 1)} — ${item.quote} (${getItemTheme(item)}${sdgTag} — Distilled Nature Quotes)`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      copyFeedback.textContent = "Copied!";
      setTimeout(() => { copyFeedback.textContent = ""; }, 2000);
    });
  });

  document.getElementById("jump-btn").addEventListener("click", () => {
    const target = parseInt(jumpInput.value, 10);
    if (!isNaN(target) && target >= 1 && target <= quotes.length) {
      renderHeroQuote(target - 1);
      jumpInput.value = "";
    }
  });

  jumpInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("jump-btn").click();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderArchive();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
    if (document.activeElement.tagName === "INPUT" || !infoModal.hidden) return;
    if (e.key === "ArrowRight") renderHeroQuote(currentQuoteIndex + 1);
    if (e.key === "ArrowLeft") renderHeroQuote(currentQuoteIndex - 1);
  });

  // Update search placeholder to hint UN SDG searchability
  if (searchInput) {
    searchInput.placeholder = "Search quotes, themes, or UN SDGs (e.g. SDG 15, forest)...";
  }

  mountBannerLiveCounter(quotes.length);
  totalCountNav.textContent = quotes.length;
  jumpInput.max = quotes.length;
  jumpInput.placeholder = `1 - ${quotes.length}`;

  const hashMatch = window.location.hash.match(/^#quote-(\d+)$/);
  const startIdx = hashMatch ? Math.max(0, Math.min(quotes.length - 1, parseInt(hashMatch[1], 10) - 1)) : 0;

  setBackgroundImage(0);
  renderHeroQuote(startIdx, false);
  buildFilterBar();
  renderArchive();
  injectStructuredData();

  if (hashMatch) {
    document.getElementById("featured-stage").scrollIntoView();
  } else {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }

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
