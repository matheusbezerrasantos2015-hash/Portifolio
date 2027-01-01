/**
 * Idioma (PT-BR / EN) e texto digitado do topo.
 *
 * Como funciona:
 * - Todo elemento com data-i18n tem o texto em português no próprio HTML.
 *   O texto em português é a chave do dicionário em assets/js/i18n-en.js.
 * - Atributos (alt, aria-label, placeholder, title) entram em data-i18n-attr.
 * - Para adicionar ou mudar um texto: edite o HTML em português e
 *   a tradução correspondente em i18n-en.js.
 */
(function () {
  'use strict';

  var EN = window.I18N_EN || {};
  var STORAGE_KEY = 'user-lang';

  var META = {
    pt: {
      title: 'Matheus Bezerra | Portfólio de Desenvolvimento de Software',
      description: 'Matheus Bezerra, estudante de Desenvolvimento de Software Multiplataforma e pesquisador acadêmico na FATEC Porto Ferreira. Engenharia de Software, FinOps, Cibersegurança, Análise de Dados e IA aplicada.',
      ogTitle: 'Matheus Bezerra | Portfólio de Desenvolvimento de Software',
      ogDescription: 'Estudante de DSM e pesquisador acadêmico na FATEC Porto Ferreira. Engenharia de Software, FinOps, Cibersegurança e IA aplicada.',
      locale: 'pt_BR'
    },
    en: {
      title: 'Matheus Bezerra | Software Development Portfolio',
      description: 'Matheus Bezerra, Multiplatform Software Development student and academic researcher at FATEC Porto Ferreira. Software Engineering, FinOps, Cybersecurity, Data Analysis and Applied AI.',
      ogTitle: 'Matheus Bezerra | Software Development Portfolio',
      ogDescription: 'DSM student and academic researcher at FATEC Porto Ferreira. Software Engineering, FinOps, Cybersecurity and Applied AI.',
      locale: 'en_US'
    }
  };

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* segue sem salvar */ } }

  var textEls = Array.prototype.map.call(document.querySelectorAll('[data-i18n]'), function (el) {
    return { el: el, orig: el.innerHTML, key: norm(el.innerHTML) };
  });

  var attrEls = Array.prototype.map.call(document.querySelectorAll('[data-i18n-attr]'), function (el) {
    return {
      el: el,
      attrs: el.getAttribute('data-i18n-attr').split('|').map(function (name) {
        var v = el.getAttribute(name) || '';
        return { name: name, orig: v, key: norm(v) };
      })
    };
  });

  var lang = 'pt';
  var typed = null;
  var typedEl = document.querySelector('.typed');
  var heroTitle = document.querySelector('.hero-title');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function detectLanguage() {
    var q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'pt') return q;
    var saved = safeGet(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt') return saved;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'pt';
    return /^pt/i.test(nav) ? 'pt' : 'en';
  }

  function translate(ptKey) {
    return lang === 'en' && EN[ptKey] ? EN[ptKey] : ptKey;
  }

  function setMeta(selector, attr, value) {
    var node = document.querySelector(selector);
    if (node) node.setAttribute(attr, value);
  }

  /* ---------- Texto digitado sem "tremer" a página ----------
     A altura do título é travada na maior altura que qualquer uma das
     frases ocupa. Assim o restante da página nunca muda de posição. */
  function typedItems() {
    if (!typedEl) return [];
    var raw = lang === 'en' ? typedEl.getAttribute('data-typed-items-en') : typedEl.getAttribute('data-typed-items');
    return (raw || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function reserveTitleHeight() {
    if (!heroTitle || !typedEl) return;
    var items = typedItems();
    if (!items.length) return;
    heroTitle.style.minHeight = '';
    var clone = heroTitle.cloneNode(true);
    clone.removeAttribute('id');
    clone.setAttribute('aria-hidden', 'true');
    clone.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;min-height:0;height:auto;width:' + heroTitle.clientWidth + 'px;';
    var cloneTyped = clone.querySelector('.typed');
    heroTitle.parentNode.appendChild(clone);
    var max = 0;
    items.forEach(function (text) {
      cloneTyped.textContent = text;
      max = Math.max(max, clone.getBoundingClientRect().height);
    });
    clone.parentNode.removeChild(clone);
    heroTitle.style.minHeight = Math.ceil(max) + 'px';
  }

  function startTyped() {
    if (!typedEl) return;
    if (typed) { typed.destroy(); typed = null; }
    typedEl.textContent = '';
    var items = typedItems();
    reserveTitleHeight();
    if (!items.length) return;
    if (reduceMotion || typeof Typed === 'undefined') { typedEl.textContent = items[0]; return; }
    typed = new Typed(typedEl, {
      strings: items,
      loop: true,
      typeSpeed: 90,
      backSpeed: 45,
      backDelay: 2000
    });
  }

  function apply(next, persist) {
    lang = next === 'en' ? 'en' : 'pt';
    var root = document.documentElement;
    root.setAttribute('lang', lang === 'en' ? 'en' : 'pt-BR');
    root.setAttribute('data-lang', lang);

    textEls.forEach(function (t) {
      t.el.innerHTML = (lang === 'en' && EN[t.key]) ? EN[t.key] : t.orig;
    });

    attrEls.forEach(function (a) {
      a.attrs.forEach(function (at) {
        a.el.setAttribute(at.name, (lang === 'en' && EN[at.key]) ? EN[at.key] : at.orig);
      });
    });

    if (document.querySelector('meta[property="og:title"]')) {
      var m = META[lang];
      document.title = m.title;
      setMeta('meta[name="description"]', 'content', m.description);
      setMeta('meta[property="og:title"]', 'content', m.ogTitle);
      setMeta('meta[property="og:description"]', 'content', m.ogDescription);
      setMeta('meta[property="og:locale"]', 'content', m.locale);
    } else if (document.body.getAttribute('data-title-pt')) {
      document.title = translate(document.body.getAttribute('data-title-pt'));
    }

    var toggle = document.getElementById('lang-toggle');
    if (toggle) toggle.setAttribute('data-current', lang);

    if (persist) safeSet(STORAGE_KEY, lang);
    startTyped();
    document.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: lang } }));
  }

  var toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () { apply(lang === 'en' ? 'pt' : 'en', true); });
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(reserveTitleHeight, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserveTitleHeight);

  window.PortfolioI18n = {
    get lang() { return lang; },
    t: translate
  };

  apply(detectLanguage(), false);
})();
