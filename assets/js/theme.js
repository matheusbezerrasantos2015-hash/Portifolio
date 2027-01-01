/* Executado antes da folha de estilos. O controle não depende dos demais scripts. */
(() => {
  'use strict';

  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'user-theme';
  let preference;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {
    // A escolha continua aplicável durante a visita.
  }

  function updateControl() {
    const button = document.querySelector('#theme-toggle');
    if (!button) return;

    const dark = root.dataset.theme === 'dark';
    const key = dark ? 'theme-enable-light' : 'theme-enable-dark';
    const label = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', window.PortfolioI18n?.t(key, label) ?? label);
  }

  function applyTheme() {
    root.dataset.theme = preference ?? (system.matches ? 'dark' : 'light');
    updateControl();
  }

  applyTheme();
  system.addEventListener('change', applyTheme);
  document.addEventListener('portfolio:langchange', updateControl);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('#theme-toggle');
    if (!button) return;

    updateControl();
    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // O armazenamento pode estar bloqueado.
      }
    });
  });
})();
