(() => {
  'use strict';

  const header = document.querySelector('.header');
  const menu = header?.querySelector('#mobile-menu');
  const menuButton = header?.querySelector('.mobile-toggle');

  if (menu && menuButton) {
    const compact = window.matchMedia('(max-width: 900px)');
    function setMenu(open, restoreFocus = false) {
      const key = open ? 'menu-close' : 'menu-open';
      const fallback = open ? 'Fechar menu' : 'Abrir menu';
      menu.hidden = !open;
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', window.PortfolioI18n?.t(key, fallback) ?? fallback);
      if (restoreFocus) menuButton.focus();
    }

    header.dataset.menuReady = '';
    setMenu(false);
    menuButton.addEventListener('click', () => setMenu(menu.hidden));
    menu.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      const section = document.getElementById(link.hash.slice(1));
      setMenu(false);
      section?.focus({ preventScroll: true });
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) setMenu(false, true);
    });
    document.addEventListener('click', event => {
      if (!menu.hidden && !header.contains(event.target)) setMenu(false);
    });
    document.addEventListener('portfolio:langchange', () => setMenu(!menu.hidden));
    compact.addEventListener('change', () => setMenu(false));
  }

  const topLink = document.querySelector('.scroll-top');
  if (topLink) {
    const update = () => topLink.classList.toggle('active', window.scrollY > 400);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('pageshow', update);
    update();
  }

  const filters = [...document.querySelectorAll('.portfolio-filters button')];
  const projects = [...document.querySelectorAll('.project-grid .portfolio-item')];
  for (const button of filters) {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      for (const option of filters) option.setAttribute('aria-pressed', String(option === button));
      for (const project of projects) project.hidden = filter !== '*' && !project.matches(filter);
    });
  }
})();
