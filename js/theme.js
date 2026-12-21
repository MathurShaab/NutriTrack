/* ==========================================================================
   NutriTrack — Adaptive Light / Dark / System Theme Manager
   Applies [data-theme] synchronously before paint to prevent flashing.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'nt_theme_mode'; // 'dark' | 'light' | 'system'
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function resolveTheme(mode) {
    if (mode === 'light') return 'light';
    if (mode === 'dark') return 'dark';
    return mediaQuery.matches ? 'dark' : 'light';
  }

  function applyTheme(mode) {
    const valid = ['light', 'dark', 'system'].includes(mode) ? mode : 'dark';
    const effective = resolveTheme(valid);
    document.documentElement.setAttribute('data-theme', effective);
    document.documentElement.setAttribute('data-theme-mode', valid);
    try {
      localStorage.setItem(STORAGE_KEY, valid);
    } catch (_) {}

    // Update any mounted theme switcher buttons across sidebar/settings/nav
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.setTheme === valid);
      btn.setAttribute('aria-pressed', btn.dataset.setTheme === valid ? 'true' : 'false');
    });

    window.dispatchEvent(new CustomEvent('nt:themechange', { detail: { mode: valid, effective } }));
  }

  function getMode() {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'dark';
    } catch (_) {
      return 'dark';
    }
  }

  function getEffective() {
    return resolveTheme(getMode());
  }

  // Apply immediately on load (default to Midnight Aurora Dark matching Stitch)
  applyTheme(getMode());

  // React to OS theme changes when in System mode
  mediaQuery.addEventListener('change', () => {
    if (getMode() === 'system') applyTheme('system');
  });

  // Delegate clicks on any [data-set-theme] control
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-set-theme]');
    if (btn) {
      applyTheme(btn.dataset.setTheme);
    }
  });

  window.NT_THEME = {
    getMode,
    getEffective,
    setMode: applyTheme
  };
})();
