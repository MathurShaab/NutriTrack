/* ==========================================================================
   NutriTrack — Reusable UI Components & Icon Library
   Renders the persistent Stitch sidebar, 3-way theme toggle, mobile topbar,
   branded footer, SVG rings, modals, and toasts.
   ========================================================================== */

window.NT_UI = (function () {
  const ICONS = {
    logo: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a7 7 0 0 1 7 7c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 7-7z"/><path d="M12 7v6"/><path d="M9 10h6"/></svg>`,
    dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    body: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><path d="M6 10h12"/><path d="M12 10v5"/><path d="M9.5 21 12 15l2.5 6"/></svg>`,
    diet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v7a3 3 0 0 0 6 0V3"/><path d="M6 10v11"/><path d="M17 3c-2 0-3 2-3 5v4h3v9"/></svg>`,
    calculator: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="8" y1="6" x2="16" y2="6"/><circle cx="8.5" cy="11.5" r=".7" fill="currentColor"/><circle cx="12" cy="11.5" r=".7" fill="currentColor"/><circle cx="15.5" cy="11.5" r=".7" fill="currentColor"/><circle cx="8.5" cy="15.5" r=".7" fill="currentColor"/><circle cx="12" cy="15.5" r=".7" fill="currentColor"/><line x1="15.5" y1="14.5" x2="15.5" y2="17.5"/></svg>`,
    meals: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M8 8c0-2 1-2.5 1-4"/><path d="M12 8c0-2 1-2.5 1-4"/><path d="M16 8c0-2 1-2.5 1-4"/></svg>`,
    water: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5C12 2.5 6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-11.5-6-11.5Z"/></svg>`,
    ruler: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16 16 3l5 5L8 21 3 16Z"/><path d="m11 8 2 2"/><path d="m8 11 2 2"/><path d="m14 5 2 2"/></svg>`,
    analytics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>`,
    profile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
    admin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-4Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-4 2-5 0 2 1.5 2.5 1.5 2.5S12 6 12 2Z"/></svg>`,
    scale: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 9a4 4 0 0 1 8 0"/><path d="m12 9 2-2"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>`,
    download: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`
  };

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', href: 'dashboard.html', icon: 'dashboard' },
    { id: 'avatar', label: 'My Body', href: 'avatar.html', icon: 'body' },
    { id: 'diet-plan', label: 'Diet Planner', href: 'diet-plan.html', icon: 'diet' },
    { id: 'calculator', label: 'Nutrition Calculator', href: 'calculator.html', icon: 'calculator' },
    { id: 'meal-tracker', label: 'Meal Tracker', href: 'meal-tracker.html', icon: 'meals' },
    { id: 'water-tracker', label: 'Water Tracker', href: 'water-tracker.html', icon: 'water' },
    { id: 'measurements', label: 'Measurements', href: 'measurements.html', icon: 'ruler' },
    { id: 'analytics', label: 'Progress Analytics', href: 'analytics.html', icon: 'analytics' },
    { id: 'profile', label: 'My Profile', href: 'profile.html', icon: 'profile' },
    { id: 'settings', label: 'Settings', href: 'settings.html', icon: 'settings' },
    { id: 'admin', label: 'Admin Console', href: 'admin.html', icon: 'admin', section: 'Admin' }
  ];

  function getInitials(name = 'NT') {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  }

  /** Renders footer HTML matching the exact required branding */
  function renderFooterHTML() {
    return `
      <footer class="app-footer">
        <div class="footer-brand-line">
          <span>Built with <span class="heart" aria-label="love">❤️</span> by <strong>Jatin Mathur</strong></span>
          <span>•</span>
          <span>© 2026 NutriTrack. All Rights Reserved.</span>
        </div>
        <div class="footer-links">
          <a href="calculator.html">Calculator</a>
          <a href="settings.html">Preferences</a>
          <a href="index.html">Home</a>
        </div>
      </footer>
    `;
  }

  /** Mounts sidebar + mobile topbar + footer into any authenticated page */
  function mountAppShell(activeId) {
    const state = window.NT_API.loadState();
    const user = state.user;
    const mode = window.NT_THEME.getMode();
    const collapsed = localStorage.getItem('nt_sidebar_collapsed') === '1';

    let navHTML = '';
    let lastSection = '';
    const isAdmin = user && String(user.role || 'user').toLowerCase() === 'admin';
    NAV_ITEMS.forEach((item) => {
      if (item.id === 'admin' && !isAdmin) return;
      if (item.section && item.section !== lastSection) {
        navHTML += `<div class="nav-section-label">${item.section}</div>`;
        lastSection = item.section;
      }
      const isActive = item.id === activeId;
      navHTML += `
        <a href="${item.href}" class="nav-item ${isActive ? 'active' : ''}" title="${item.label}" ${isActive ? 'aria-current="page"' : ''}>
          ${ICONS[item.icon]}
          <span class="nav-label">${item.label}</span>
        </a>
      `;
    });

    const shellMount = document.getElementById('app-sidebar-mount');
    if (shellMount) {
      shellMount.innerHTML = `
        <div class="sidebar-backdrop" id="sidebarBackdrop"></div>
        <aside class="sidebar ${collapsed ? 'collapsed' : ''}" id="appSidebar" aria-label="Primary navigation">
          <div class="sidebar-brand">
            <a href="dashboard.html" class="brand-link">
              <div class="brand-mark">${ICONS.logo}</div>
              <span class="brand-text">NutriTrack</span>
            </a>
            <button type="button" class="sidebar-collapse-btn" id="sidebarCollapseBtn" aria-label="Toggle sidebar">
              ${ICONS.chevronLeft}
            </button>
          </div>
          <nav class="sidebar-nav">${navHTML}</nav>
          <div class="sidebar-footer">
            <div class="theme-switcher-wrap">
              <div class="theme-switcher" role="group" aria-label="Theme mode">
                <button type="button" class="theme-btn ${mode === 'light' ? 'active' : ''}" data-set-theme="light">Light</button>
                <button type="button" class="theme-btn ${mode === 'dark' ? 'active' : ''}" data-set-theme="dark">Dark</button>
                <button type="button" class="theme-btn ${mode === 'system' ? 'active' : ''}" data-set-theme="system">System</button>
              </div>
            </div>
            <a href="profile.html" class="sidebar-user">
              <div class="user-avatar-chip">${getInitials(user.name)}</div>
              <div class="sidebar-user-meta">
                <div class="sidebar-user-name">${escapeHTML(user.name)}</div>
                <div class="sidebar-user-role">${user.role === 'admin' ? 'Admin • ' : ''}${capitalizeDiet(user.dietPref)}</div>
              </div>
            </a>
          </div>
        </aside>
      `;
    }

    const topbarMount = document.getElementById('mobile-topbar-mount');
    if (topbarMount) {
      topbarMount.innerHTML = `
        <header class="mobile-topbar">
          <div class="flex items-center gap-3">
            <button type="button" class="btn-icon" id="mobileMenuBtn" aria-label="Open menu">${ICONS.menu}</button>
            <a href="dashboard.html" class="brand-link">
              <div class="brand-mark" style="width:30px;height:30px;">${ICONS.logo}</div>
              <span class="brand-text">NutriTrack</span>
            </a>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-secondary btn-sm" id="mobileThemeBtn" aria-label="Switch theme">
              ${window.NT_THEME.getEffective() === 'dark' ? ICONS.sun : ICONS.moon}
            </button>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('app-footer-mount');
    if (footerMount) footerMount.innerHTML = renderFooterHTML();

    const mainEl = document.querySelector('.app-main');
    if (mainEl && collapsed) mainEl.classList.add('sidebar-collapsed');

    // Bind collapse & mobile menu
    const collapseBtn = document.getElementById('sidebarCollapseBtn');
    const sidebar = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileThemeBtn = document.getElementById('mobileThemeBtn');

    if (collapseBtn && sidebar && mainEl) {
      collapseBtn.addEventListener('click', () => {
        const next = !sidebar.classList.contains('collapsed');
        sidebar.classList.toggle('collapsed', next);
        mainEl.classList.toggle('sidebar-collapsed', next);
        localStorage.setItem('nt_sidebar_collapsed', next ? '1' : '0');
      });
    }

    if (mobileMenuBtn && sidebar && backdrop) {
      mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.add('mobile-open');
        backdrop.classList.add('open');
      });
      backdrop.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
        backdrop.classList.remove('open');
      });
    }

    if (mobileThemeBtn) {
      mobileThemeBtn.addEventListener('click', () => {
        const next = window.NT_THEME.getEffective() === 'dark' ? 'light' : 'dark';
        window.NT_THEME.setMode(next);
        mobileThemeBtn.innerHTML = next === 'dark' ? ICONS.sun : ICONS.moon;
      });
    }
  }

  function capitalizeDiet(d) {
    if (d === 'egg') return 'Eggetarian';
    if (d === 'non_veg') return 'Non-Veg';
    return 'Vegetarian';
  }

  function dietLabel(d) {
    return capitalizeDiet(d);
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  /** Renders a crisp SVG radial ring gauge */
  function renderRing({ size = 128, stroke = 11, pct = 65, valueText = '', labelText = '', tone = '' }) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, pct));
    const offset = circ - (clamped / 100) * circ;
    return `
      <div class="ring-wrap" style="width:${size}px;height:${size}px;">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" />
          <circle class="ring-progress ${tone}" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"
                  stroke-dasharray="${circ}" stroke-dashoffset="${offset}" />
        </svg>
        <div class="ring-center">
          <div class="ring-value">${valueText}</div>
          ${labelText ? `<div class="ring-label">${labelText}</div>` : ''}
        </div>
      </div>
    `;
  }

  /** Toast notifications */
  function toast(message, type = 'success', duration = 3000) {
    let wrap = document.getElementById('toastContainer');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toastContainer';
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span>${escapeHTML(message)}</span>`;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 200ms ease';
      setTimeout(() => el.remove(), 220);
    }, duration);
  }

  /** Modal helper */
  function openModal({ title, bodyHTML, footerHTML = '', size = '' }) {
    closeModal();
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.id = 'ntActiveModal';
    backdrop.innerHTML = `
      <div class="modal-dialog ${size}" role="dialog" aria-modal="true" aria-label="${escapeHTML(title)}">
        <div class="modal-header">
          <h3>${escapeHTML(title)}</h3>
          <button type="button" class="btn-icon btn-ghost" data-close-modal aria-label="Close modal">${ICONS.close}</button>
        </div>
        <div class="modal-body">${bodyHTML}</div>
        ${footerHTML ? `<div class="modal-footer">${footerHTML}</div>` : ''}
      </div>
    `;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.closest('[data-close-modal]')) closeModal();
    });
    document.body.appendChild(backdrop);
    return backdrop;
  }

  function closeModal() {
    const existing = document.getElementById('ntActiveModal');
    if (existing) existing.remove();
  }

  /** Reusable YouTube-style Skeleton KPI Grid */
  function skeletonKPIGrid(count = 4) {
    return Array.from({ length: count }).map(() => `
      <div class="skeleton-card">
        <div class="flex justify-between items-center">
          <div class="skeleton skeleton-text w-50"></div>
          <div class="skeleton skeleton-circle" style="width:28px;height:28px;"></div>
        </div>
        <div class="skeleton skeleton-text xl w-70"></div>
        <div class="skeleton skeleton-text w-30"></div>
      </div>
    `).join('');
  }

  function skeletonMealCards(count = 6) {
    return Array.from({ length: count }).map(() => `
      <div class="skeleton-card">
        <div class="skeleton skeleton-media"></div>
        <div class="skeleton skeleton-text lg w-90"></div>
        <div class="skeleton skeleton-text w-50"></div>
        <div class="flex gap-2 mt-2">
          <div class="skeleton skeleton-btn" style="flex:1;"></div>
          <div class="skeleton skeleton-btn" style="width:76px;"></div>
        </div>
      </div>
    `).join('');
  }

  return {
    ICONS,
    mountAppShell,
    renderFooterHTML,
    renderRing,
    toast,
    openModal,
    closeModal,
    escapeHTML,
    dietLabel,
    getInitials,
    skeletonKPIGrid,
    skeletonMealCards
  };
})();
