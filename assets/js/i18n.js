/* O HTML contém o português. As chaves são independentes da redação. */
(() => {
  'use strict';

  const english = window.I18N_EN ?? {};
  const storageKey = 'user-lang';
  const root = document.documentElement;
  const buttons = [...document.querySelectorAll('#lang-toggle button')];
  const messages = [
    {
      selector: '[data-i18n]',
      read(element) {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) {
          if (walker.currentNode.data.trim()) nodes.push(walker.currentNode);
        }
        const originals = nodes.map(node => node.data);
        return {
          key: element.dataset.i18n,
          update(translation) {
            const values = Array.isArray(translation) ? translation : [translation];
            nodes.forEach((node, index) => {
              const original = originals[index];
              const value = values.length === nodes.length ? values[index] : null;
              node.data = typeof value === 'string'
                ? original.replace(original.trim(), () => value)
                : original;
            });
          }
        };
      }
    },
    ...['alt', 'aria-label', 'placeholder', 'title', 'content'].map(attribute => ({
      selector: '[data-i18n-' + attribute + ']',
      read(element) {
        const original = element.getAttribute(attribute);
        return {
          key: element.getAttribute('data-i18n-' + attribute),
          update: value => element.setAttribute(attribute, value ?? original)
        };
      }
    }))
  ].flatMap(({ selector, read }) => [...document.querySelectorAll(selector)].map(read));

  const topics = {
    pt: ['Engenharia de Software', 'FinOps e Cloud', 'Cibersegurança', 'IA aplicada'],
    en: ['Software Engineering', 'FinOps and Cloud', 'Cybersecurity', 'Applied AI']
  };
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const typedText = document.querySelector('.typed');
  let animation;
  let language = 'pt';

  function renderFocus() {
    if (!typedText) return;
    animation?.destroy();
    animation = undefined;
    delete typedText.dataset.animated;
    const items = topics[language];
    typedText.textContent = items[0];
    if (motion.matches || typeof window.Typed !== 'function') return;
    try {
      animation = new window.Typed(typedText, {
        strings: items,
        contentType: null,
        loop: true,
        smartBackspace: false,
        showCursor: false,
        typeSpeed: 42,
        backSpeed: 22,
        backDelay: 2900
      });
      typedText.dataset.animated = '';
    } catch {
      typedText.textContent = items[0];
    }
  }

  if (typedText) {
    // Todas as frases participam do tamanho da mesma célula. A grade
    // repete a medição quando fontes ou viewport alteram as quebras de linha.
    for (const text of [...topics.pt, ...topics.en]) {
      const sample = document.createElement('span');
      sample.className = 'focus-measure';
      sample.setAttribute('aria-hidden', 'true');
      sample.textContent = text;
      typedText.before(sample);
    }
    motion.addEventListener('change', renderFocus);
  }

  const pageMeta = {
    pt: {
      title: 'Matheus Bezerra | Portfólio de Desenvolvimento de Software',
      description: 'Matheus Bezerra, estudante de Desenvolvimento de Software Multiplataforma e pesquisador acadêmico na FATEC Porto Ferreira. Conheça seus projetos de software e sua trajetória.',
      locale: 'pt_BR'
    },
    en: {
      title: 'Matheus Bezerra | Software Development Portfolio',
      description: 'Explore software projects and academic research by Matheus Bezerra, a Multiplatform Software Development student at FATEC Porto Ferreira.',
      locale: 'en_US'
    }
  };

  function apply(next) {
    language = next;
    root.lang = next === 'en' ? 'en-US' : 'pt-BR';
    root.dataset.lang = next;

    for (const { key, update } of messages) update(next === 'en' ? english[key] : undefined);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.lang === next));

    const home = document.querySelector('[data-portfolio-home]');
    if (home) {
      home.href = '/?lang=' + next;
      document.title = translate('thanks-page-title', document.body.dataset.titlePt);
    } else {
      const meta = pageMeta[next];
      document.title = meta.title;
      const values = {
        'meta[name="description"]': meta.description,
        'meta[property="og:title"]': meta.title,
        'meta[property="og:description"]': meta.description,
        'meta[property="og:locale"]': meta.locale,
        'meta[property="og:locale:alternate"]': pageMeta[next === 'en' ? 'pt' : 'en'].locale,
        'meta[name="twitter:title"]': meta.title,
        'meta[name="twitter:description"]': meta.description
      };
      for (const [selector, content] of Object.entries(values)) {
        document.querySelector(selector)?.setAttribute('content', content);
      }
    }

    renderFocus();
    document.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: next } }));
  }

  function translate(key, fallback) {
    return language === 'en' ? english[key] ?? fallback : fallback;
  }

  function storedLanguage() {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  }

  const valid = value => value === 'pt' || value === 'en';
  function applyFromLocation() {
    const query = new URLSearchParams(location.search).get('lang');
    const saved = storedLanguage();
    apply(valid(query) ? query : valid(saved) ? saved : 'pt');
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const next = button.dataset.lang;
      try { localStorage.setItem(storageKey, next); } catch { /* Escolha válida na página atual. */ }
      const url = new URL(location.href);
      url.searchParams.set('lang', next);
      history.replaceState(history.state, '', url);
      if (next === language) return;

      // Mantém a seção em leitura à mesma altura quando blocos anteriores
      // ganham ou perdem linhas na troca de idioma.
      const header = document.querySelector('.header');
      const top = (header?.getBoundingClientRect().bottom ?? 0) + 24;
      const sections = [...document.querySelectorAll('main > section')];
      const current = sections.find(section => section.getBoundingClientRect().bottom > top);
      const previousTop = current?.getBoundingClientRect().top;
      apply(next);
      if (current && window.scrollY > 0) {
        window.scrollBy({
          top: current.getBoundingClientRect().top - previousTop,
          behavior: 'instant'
        });
      }
    });
  }

  window.PortfolioI18n = { get lang() { return language; }, t: translate };
  window.addEventListener('popstate', applyFromLocation);
  applyFromLocation();
})();
