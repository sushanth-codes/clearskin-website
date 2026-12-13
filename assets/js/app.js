/* ==========================================================================
   ClearSkin — Shared Shell: Sidebar, Expandable Submenus, Search, Breadcrumbs
   ========================================================================== */

(function () {
  const ICONS = {
    home: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    book: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    grid: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    face: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01"/><path d="M8.5 14.5c1 1.5 2.3 2 3.5 2s2.5-.5 3.5-2"/></svg>',
    bottle: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v3H9z"/><path d="M7 9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9z"/><path d="M10 13h4"/></svg>',
    apple: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5c-4.5 0-7-3.6-7-7.5 0-3.3 2.1-5.5 4.5-5.5 1.1 0 1.9.4 2.5.9.6-.5 1.4-.9 2.5-.9 2.4 0 4.5 2.2 4.5 5.5 0 3.9-2.5 7.5-7 7.5z"/><path d="M12 7.5c0-2.2 1.2-4 3.5-4.5"/></svg>',
    scale: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-2.5 6h5L5 7z"/><path d="M19 7l-2.5 6h5L19 7z"/><path d="M8 21h8"/></svg>',
    medical: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M12 9v6M9 12h6"/></svg>',
    quiz: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 9h8M8 13h5M8 17h3"/><path d="M14 16l1.5 1.5 3-3"/></svg>',
    download: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>',
    info: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    chevronDown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    chevronLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>'
  };

  const LOGO_SVG = `
    <svg width="28" height="28" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M55 24C44 36 38 56 42 74C45 87 54 96 63 99C54 88 51 73 54 57C57 42 62 32 55 24Z" fill="#A8C5A2"/>
      <path d="M51 35C44 50 44 68 53 86" stroke="#5E8557" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 22C74 28 81 40 80 51C79 56 84 61 86 64C87 66 84 69 81 70C82 73 80 76 77 77C79 80 78 84 74 86C69 89 68 95 69 101" stroke="#6D4C9A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M74 47C76 47 78 48 79 49" stroke="#6D4C9A" stroke-width="3" stroke-linecap="round"/>
    </svg>`;

  function getCurrentFile() {
    const p = window.location.pathname.split("/").pop();
    return p || "index.html";
  }

  function renderShell() {
    const activePage = document.body.dataset.page || "home";
    const pageTitle = document.body.dataset.title || "Home";
    const data = window.ClearSkinData;
    const currentFile = getCurrentFile();

    // Restore desktop collapsed preference
    if (localStorage.getItem("clearskin_sidebar_collapsed") === "1") {
      document.body.classList.add("sidebar-collapsed");
    }

    // Build sidebar navigation grouped by section
    let lastSection = "";
    const navHtml = data.navItems.map((item) => {
      let sectionHeading = "";
      if (item.section !== lastSection) {
        lastSection = item.section;
        sectionHeading = `<div class="sidebar-section-label">${item.section}</div>`;
      }

      const isActive = item.id === activePage || currentFile === item.href;
      const hasChildren = Array.isArray(item.children) && item.children.length > 0;
      const openClass = isActive && hasChildren ? "open" : "";

      const subMenuHtml = hasChildren
        ? `<div class="submenu-list" id="submenu-${item.id}">
            ${item.children.map((ch) => `<a class="submenu-link" href="${ch.href}">${ch.label}</a>`).join("")}
           </div>`
        : "";

      return `
        ${sectionHeading}
        <div class="nav-group ${openClass}" data-nav-id="${item.id}">
          <div class="nav-item-row">
            <a class="nav-link ${isActive ? "active" : ""}" href="${item.href}" title="${item.label}">
              <span class="nav-icon">${ICONS[item.icon] || ICONS.book}</span>
              <span class="nav-label">${item.label}</span>
            </a>
            ${hasChildren ? `<button type="button" class="submenu-toggle" aria-expanded="${isActive ? "true" : "false"}" aria-controls="submenu-${item.id}" aria-label="Expand ${item.label} subtopics">${ICONS.chevronDown}</button>` : ""}
          </div>
          ${subMenuHtml}
        </div>`;
    }).join("");

    // Inject Sidebar & Backdrop
    const sidebarEl = document.getElementById("app-sidebar");
    if (sidebarEl) {
      sidebarEl.innerHTML = `
        <div class="sidebar-header">
          <a href="index.html" class="brand-link" aria-label="ClearSkin Home">
            <span class="brand-logo-wrap">${LOGO_SVG}</span>
            <span class="brand-text">
              <span class="brand-name">ClearSkin.</span>
              <span class="brand-tagline">Skin Health Education</span>
            </span>
          </a>
          <button type="button" class="sidebar-collapse-btn" id="sidebarCollapseBtn" aria-label="Collapse or expand sidebar" title="Toggle sidebar">
            ${ICONS.chevronLeft}
          </button>
        </div>
        <nav class="sidebar-nav" aria-label="Main navigation">
          ${navHtml}
        </nav>
        <div class="sidebar-footer">
          <div class="sidebar-badge" title="Evidence-based education">
            <span>AAD • NHS • MedlinePlus</span>
          </div>
          <div class="sidebar-footer-text">Educational resource only. Consult a dermatologist for personal care.</div>
        </div>`;
    }

    // Inject Topbar
    const topbarEl = document.getElementById("app-topbar");
    if (topbarEl) {
      topbarEl.innerHTML = `
        <div class="topbar-left">
          <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open navigation menu">
            ${ICONS.menu}
          </button>
          <a href="index.html" class="mobile-brand">
            <span class="brand-logo-wrap" style="width:32px;height:32px;border-radius:9px;">${LOGO_SVG}</span>
            <span>ClearSkin.</span>
          </a>
        </div>
        <div class="search-box" role="search">
          <div class="search-input-wrap">
            <span class="search-icon">${ICONS.search}</span>
            <input type="search" id="globalSearchInput" class="search-input" placeholder="Search acne topics, types, ingredients, myths..." aria-label="Search ClearSkin topics" autocomplete="off">
            <button type="button" id="searchClearBtn" class="search-clear-btn" aria-label="Clear search">${ICONS.close}</button>
          </div>
          <div id="searchDropdown" class="search-results-dropdown" role="region" aria-label="Search results"></div>
        </div>
        <div class="topbar-actions">
          <a href="awareness-zone.html#knowledge-quiz" class="btn btn-primary btn-sm btn-quiz-top">Take Acne Quiz</a>
          <a href="treatments.html#when-to-see" class="btn btn-secondary btn-sm">Dermatologist Guide</a>
        </div>`;
    }

    // Inject Breadcrumbs (on subpages)
    const crumbEl = document.getElementById("app-breadcrumbs");
    if (crumbEl && activePage !== "home") {
      crumbEl.innerHTML = `
        <a href="index.html">Home</a>
        <span class="crumb-sep" aria-hidden="true">/</span>
        <span class="crumb-current">${pageTitle}</span>`;
    }

    // Inject Footer
    const footerEl = document.getElementById("app-footer");
    if (footerEl) {
      footerEl.innerHTML = `
        <div class="footer-inner">
          <div class="footer-grid">
            <div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
                <span class="brand-logo-wrap" style="width:36px;height:36px;border:1px solid var(--border-soft);">${LOGO_SVG}</span>
                <div>
                  <strong style="font-family:var(--font-heading);font-size:1.15rem;color:var(--purple-primary);">ClearSkin.</strong>
                  <div style="font-size:0.78rem;color:var(--text-muted);">Acne Awareness &amp; Skin Health Education</div>
                </div>
              </div>
              <p style="font-size:0.86rem;">Clear, compassionate, science-backed acne education to help readers understand skin biology, separate myths from facts, and recognize when to seek medical care.</p>
            </div>
            <div>
              <h4>Learn</h4>
              <ul class="footer-links">
                <li><a href="understanding-acne.html">Understanding Acne</a></li>
                <li><a href="types-of-acne.html">Types of Acne</a></li>
                <li><a href="skin-types.html">Skin Types &amp; Marks</a></li>
                <li><a href="myths-vs-facts.html">Myths vs Facts</a></li>
              </ul>
            </div>
            <div>
              <h4>Daily Care &amp; Help</h4>
              <ul class="footer-links">
                <li><a href="skincare-guide.html">Skincare Guide</a></li>
                <li><a href="lifestyle-diet.html">Lifestyle &amp; Diet</a></li>
                <li><a href="treatments.html">Treatments &amp; Help</a></li>
                <li><a href="awareness-zone.html">Awareness Zone &amp; Quiz</a></li>
              </ul>
            </div>
            <div>
              <h4>Reference</h4>
              <ul class="footer-links">
                <li><a href="resources.html#downloads">Downloadable Guides</a></li>
                <li><a href="resources.html#ingredient-library">Ingredient Library</a></li>
                <li><a href="resources.html#glossary">Acne Glossary (A–Z)</a></li>
                <li><a href="about.html">About Us &amp; Contact</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-disclaimer">
            <span style="color:var(--purple-primary);flex-shrink:0;">${ICONS.info}</span>
            <div>
              <strong>Medical Disclaimer:</strong> ClearSkin is strictly an educational resource inspired by public clinical guidance from the American Academy of Dermatology (AAD), UK National Health Service (NHS), and NIH MedlinePlus. Content on this website does not constitute personal medical advice, diagnosis, or treatment prescription. Always consult a qualified physician or board-certified dermatologist regarding skin conditions.
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 ClearSkin Educational Initiative. Built for skin health literacy.</span>
            <span>All 11 educational pages &amp; interactive tools verified</span>
          </div>
        </div>`;
    }

    bindNavigationEvents();
    bindSearchEvents();
  }

  function bindNavigationEvents() {
    const collapseBtn = document.getElementById("sidebarCollapseBtn");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const sidebar = document.getElementById("app-sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");

    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        const collapsed = document.body.classList.toggle("sidebar-collapsed");
        localStorage.setItem("clearskin_sidebar_collapsed", collapsed ? "1" : "0");
      });
    }

    function closeMobile() {
      if (sidebar) sidebar.classList.remove("mobile-open");
      if (backdrop) backdrop.classList.remove("visible");
    }

    if (mobileBtn && sidebar && backdrop) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("mobile-open");
        backdrop.classList.toggle("visible", isOpen);
      });
      backdrop.addEventListener("click", closeMobile);
    }

    // Expandable submenus
    document.querySelectorAll(".submenu-toggle").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const group = btn.closest(".nav-group");
        if (!group) return;
        const isOpen = group.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });

    // Close mobile drawer when clicking a link on small screens
    if (sidebar) {
      sidebar.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          if (window.innerWidth <= 960) closeMobile();
        });
      });
    }
  }

  function bindSearchEvents() {
    const input = document.getElementById("globalSearchInput");
    const clearBtn = document.getElementById("searchClearBtn");
    const dropdown = document.getElementById("searchDropdown");
    if (!input || !dropdown) return;

    const index = window.ClearSkinData.searchIndex;

    function renderResults(q) {
      const term = q.trim().toLowerCase();
      if (!term) {
        dropdown.classList.remove("open");
        if (clearBtn) clearBtn.classList.remove("visible");
        return;
      }
      if (clearBtn) clearBtn.classList.add("visible");

      const matches = index.filter((item) =>
        item.title.toLowerCase().includes(term) ||
        item.page.toLowerCase().includes(term) ||
        item.snippet.toLowerCase().includes(term)
      );

      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="search-empty">No matching topics for "<strong>${escapeHtml(q)}</strong>". Try searching <em>whitehead</em>, <em>salicylic</em>, <em>diet</em>, or <em>quiz</em>.</div>`;
      } else {
        dropdown.innerHTML = matches.slice(0, 8).map((m) => `
          <a class="search-result-item" href="${m.url}">
            <span class="search-result-meta">${m.page}</span>
            <span class="search-result-title">${m.title}</span>
            <span class="search-result-snippet">${m.snippet}</span>
          </a>`).join("");
      }
      dropdown.classList.add("open");
    }

    input.addEventListener("input", (e) => renderResults(e.target.value));
    input.addEventListener("focus", (e) => {
      if (e.target.value.trim()) renderResults(e.target.value);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dropdown.classList.remove("open");
        input.blur();
      } else if (e.key === "Enter") {
        const first = dropdown.querySelector(".search-result-item");
        if (first) {
          e.preventDefault();
          window.location.href = first.getAttribute("href");
        }
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        input.value = "";
        renderResults("");
        input.focus();
      });
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) {
        dropdown.classList.remove("open");
      }
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  document.addEventListener("DOMContentLoaded", renderShell);
})();
