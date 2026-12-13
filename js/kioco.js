// Keep's preference is shared by the static homepage and all generated posts.
(() => {
  const root = document.documentElement;
  const key = 'KEEP-THEME-STATUS';
  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch { /* Storage may be unavailable. */ }

  function paint(dark) {
    root.classList.toggle('dark-mode', dark);
    root.classList.toggle('light-mode', !dark);
  }
  paint(typeof saved?.isDark === 'boolean' ? saved.isDark : scheme.matches);

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.ki-mode');
    if (!button) return;
    const sync = () => {
      const dark = root.classList.contains('dark-mode');
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? '切换到浅色模式' : '切换到深色模式';
    };
    sync();
    button.hidden = false;
    new MutationObserver(sync).observe(root, {attributes: true, attributeFilter: ['class']});
    button.addEventListener('click', () => {
      const dark = !root.classList.contains('dark-mode');
      const keepMode = window.KEEP?.utils?.modeToggle;
      if (keepMode) {
        dark ? keepMode.enableDarkMode() : keepMode.enableLightMode();
      } else {
        paint(dark);
        saved = {fontSizeLevel: 0, isShowToc: true, ...saved, isDark: dark};
        try { localStorage.setItem(key, JSON.stringify(saved)); } catch { /* Keep this tab's selection. */ }
      }
    });
    if (!window.KEEP) {
      scheme.addEventListener?.('change', event => {
        if (typeof saved?.isDark !== 'boolean') paint(event.matches);
      });
    }
  });
})();
