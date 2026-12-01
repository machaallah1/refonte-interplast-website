/* Interplast — interactions: mobile menu, brands dropdown, home carousel, product filter, FAQ accordion, quote form type. Vanilla JS, no dependencies. */
(function () {
  // Responsive mobile navigation (burger menu)
  (function initMobileNav() {
    var nav = document.querySelector('nav[aria-label="Main"]');
    if (!nav) return;
    var navRow = nav.parentElement;
    var header = navRow && navRow.parentElement;
    if (!navRow || !header) return;

    header.classList.add('site-header');
    navRow.classList.add('site-nav-row');
    nav.classList.add('site-nav');

    var topbar = navRow.previousElementSibling;
    if (topbar) topbar.classList.add('site-topbar');

    var cta = navRow.querySelector(':scope > a:last-of-type');
    if (cta && cta !== navRow.firstElementChild) cta.classList.add('site-nav-cta');

    if (!nav.id) nav.id = 'site-main-nav';

    var burger = document.createElement('button');
    burger.type = 'button';
    burger.className = 'site-burger';
    burger.setAttribute('aria-label', 'Open navigation menu');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-controls', nav.id);

    var menuSvg = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    var closeSvg = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    burger.innerHTML = menuSvg;

    function setMenuOpen(open) {
      header.classList.toggle('is-menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      burger.innerHTML = open ? closeSvg : menuSvg;
    }

    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenuOpen(!header.classList.contains('is-menu-open'));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenuOpen(false); });
    });

    document.addEventListener('click', function (e) {
      if (header.classList.contains('is-menu-open') && !header.contains(e.target)) setMenuOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenuOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && header.classList.contains('is-menu-open')) setMenuOpen(false);
    });

    navRow.insertBefore(burger, nav);
  })();

  // Header "Our brands" dropdown
  document.querySelectorAll('[data-dd-toggle]').forEach(function (btn) {
    var menu = btn.parentElement.querySelector('[data-dd-menu]');
    var chev = btn.querySelector('[data-dd-chev]');
    if (!menu) return;
    function set(open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', open);
      if (chev) chev.style.transform = 'rotate(' + (open ? 180 : 0) + 'deg)';
    }
    set(false);
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(menu.hidden); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  });

  // Home hero carousel (Interplast / Everlast / Ingreen)
  document.querySelectorAll('[data-carousel]').forEach(function (c) {
    var slides = [].slice.call(c.querySelectorAll('[data-slide]'));
    var tabs = [].slice.call(c.querySelectorAll('[data-tab]'));
    var i = 0, paused = false;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        var on = k === i;
        s.style.opacity = on ? 1 : 0;
        s.style.pointerEvents = on ? 'auto' : 'none';
        s.setAttribute('aria-hidden', !on);
        s.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
      });
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute('aria-selected', on);
        t.style.borderTopColor = on ? '#FFFFFF' : 'rgba(255,255,255,0.35)';
        t.style.color = on ? '#FFFFFF' : 'rgba(255,255,255,0.75)';
      });
    }
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { show(k); }); });
    c.addEventListener('mouseenter', function () { paused = true; });
    c.addEventListener('mouseleave', function () { paused = false; });
    c.addEventListener('focusin', function () { paused = true; });
    c.addEventListener('focusout', function () { paused = false; });
    show(0);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(function () { if (!paused) show(i + 1); }, 6500);
    }
  });

  // Products page filter
  var filters = [].slice.call(document.querySelectorAll('[data-filter]'));
  if (filters.length) {
    var cards = [].slice.call(document.querySelectorAll('[data-cats]'));
    var count = document.querySelector('[data-count]');
    var base = 'padding: 11px 18px; border-radius: 999px; font-size: 15px; font-weight: 600; letter-spacing: 0.03em; min-height: 44px; ';
    var on = base + 'background: #0633BC; color: #FFFFFF; border: 2px solid #0633BC';
    var off = base + 'background: #FFFFFF; color: #0B1A5C; border: 2px solid #C9D3EA';
    function apply(id) {
      var n = 0;
      cards.forEach(function (c) {
        var show = id === 'all' || c.dataset.cats.split(' ').indexOf(id) !== -1;
        c.style.display = show ? '' : 'none';
        if (show) n++;
      });
      filters.forEach(function (f) {
        var a = f.dataset.filter === id;
        f.setAttribute('aria-pressed', a);
        f.style.cssText = a ? on : off;
      });
      if (count) count.textContent = n + (n === 1 ? ' product' : ' products');
    }
    filters.forEach(function (f) { f.addEventListener('click', function () { apply(f.dataset.filter); }); });
    apply('all');
  }

  // FAQ accordion
  var faqs = [].slice.call(document.querySelectorAll('[data-faq]'));
  faqs.forEach(function (el, k) {
    var btn = el.querySelector('button'), ans = el.querySelector('[data-faq-a]'), icon = btn.lastElementChild;
    function set(open) {
      ans.hidden = !open;
      btn.setAttribute('aria-expanded', open);
      el.style.borderColor = open ? '#0633BC' : '#E1E6F0';
      icon.textContent = open ? '−' : '+';
      icon.style.background = open ? '#0633BC' : '#EAF0FB';
      icon.style.color = open ? '#FFFFFF' : '#0633BC';
    }
    set(k === 0);
    btn.addEventListener('click', function () { set(ans.hidden); });
  });

  // Contact: domestic / export quote
  var types = [].slice.call(document.querySelectorAll('[data-type]'));
  if (types.length) {
    var note = document.querySelector('[data-type-note]');
    var exp = [].slice.call(document.querySelectorAll('[data-export]'));
    var b = 'flex: 1; min-height: 48px; border-radius: 6px; font-family: Barlow, sans-serif; font-weight: 700; font-size: 16px; letter-spacing: 0.04em; text-transform: uppercase; ';
    var tOn = b + 'background: #0633BC; color: #FFFFFF; border: 2px solid #0633BC';
    var tOff = b + 'background: #FFFFFF; color: #0B1A5C; border: 2px solid #C9D3EA';
    function setType(t) {
      var isExp = t === 'export';
      exp.forEach(function (x) { x.hidden = !isExp; });
      types.forEach(function (btn) {
        var a = btn.dataset.type === t;
        btn.style.cssText = a ? tOn : tOff;
        btn.setAttribute('aria-pressed', a);
      });
      if (note) note.textContent = isExp ? 'Export orders: tell us the destination country and delivery terms.' : 'Orders within Ghana: delivery from our Spintex Road plant.';
    }
    types.forEach(function (btn) { btn.addEventListener('click', function () { setType(btn.dataset.type); }); });
    setType('domestic');
  }

  // Language switcher (EN / FR) powered by Google Translate
  (function initGoogleTranslate() {
    var enLink = null, frLink = null;
    document.querySelectorAll('span a').forEach(function (a) {
      var txt = a.textContent.trim().toUpperCase();
      if (txt === 'EN' && a.parentElement && a.parentElement.querySelectorAll('a').length === 2) enLink = a;
      if (txt === 'FR' && a.parentElement && a.parentElement.querySelectorAll('a').length === 2) frLink = a;
    });
    if (!enLink || !frLink || enLink.parentElement !== frLink.parentElement) return;

    var switcher = enLink.parentElement;
    switcher.classList.add('notranslate');
    switcher.setAttribute('translate', 'no');

    var activeCss = 'background: #FFFFFF; color: #0B1A5C; padding: 2px 8px; border-radius: 3px; font-weight: 700; text-decoration: none';
    var idleCss = 'background: transparent; color: #FFFFFF; padding: 2px 8px; border-radius: 3px; font-weight: 400; text-decoration: none';

    function setLangUI(lang) {
      var isFr = lang === 'fr';
      enLink.style.cssText = isFr ? idleCss : activeCss;
      frLink.style.cssText = isFr ? activeCss : idleCss;
      enLink.setAttribute('aria-current', isFr ? 'false' : 'true');
      frLink.setAttribute('aria-current', isFr ? 'true' : 'false');
    }

    function getCookie(name) {
      var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : '';
    }

    function getSavedLang() {
      try {
        var stored = localStorage.getItem('interplast_lang');
        if (stored === 'fr' || stored === 'en') return stored;
      } catch (e) {}
      var ck = getCookie('googtrans');
      if (ck && ck.indexOf('/fr') !== -1) return 'fr';
      return 'en';
    }

    function setGoogTransCookie(lang) {
      var host = location.hostname;
      if (lang === 'fr') {
        document.cookie = 'googtrans=/en/fr; path=/';
        if (host) document.cookie = 'googtrans=/en/fr; path=/; domain=' + host;
      } else {
        var exp = 'Thu, 01 Jan 1970 00:00:00 UTC';
        document.cookie = 'googtrans=; expires=' + exp + '; path=/';
        if (host) {
          document.cookie = 'googtrans=; expires=' + exp + '; path=/; domain=' + host;
          document.cookie = 'googtrans=; expires=' + exp + '; path=/; domain=.' + host;
        }
      }
    }

    function saveLang(lang) {
      try { localStorage.setItem('interplast_lang', lang); } catch (e) {}
      setGoogTransCookie(lang);
    }

    var scriptLoaded = false;
    function ensureGoogleTranslateScript() {
      if (scriptLoaded) return;
      scriptLoaded = true;
      if (!document.getElementById('google_translate_element')) {
        var box = document.createElement('div');
        box.id = 'google_translate_element';
        box.className = 'notranslate';
        box.setAttribute('aria-hidden', 'true');
        document.body.appendChild(box);
      }
      window.googleTranslateElementInit = function () {
        if (!window.google || !window.google.translate) return;
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'en,fr',
          autoDisplay: false
        }, 'google_translate_element');
        if (getSavedLang() === 'fr') triggerTranslate('fr');
      };
      var s = document.createElement('script');
      s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      s.async = true;
      document.head.appendChild(s);
    }

    function triggerTranslate(lang, tries) {
      tries = tries || 0;
      var combo = document.querySelector('.goog-te-combo');
      if (combo) {
        if (combo.value !== lang) {
          combo.value = lang;
          combo.dispatchEvent(new Event('change'));
        }
        return;
      }
      if (tries < 50) {
        setTimeout(function () { triggerTranslate(lang, tries + 1); }, 100);
      }
    }

    var current = getSavedLang();
    setGoogTransCookie(current);
    setLangUI(current);
    ensureGoogleTranslateScript();

    enLink.addEventListener('click', function (e) {
      e.preventDefault();
      var wasTranslated = document.documentElement.classList.contains('translated-ltr') ||
        document.documentElement.classList.contains('translated-rtl') ||
        getSavedLang() === 'fr';
      saveLang('en');
      setLangUI('en');
      if (wasTranslated) window.location.reload();
    });

    frLink.addEventListener('click', function (e) {
      e.preventDefault();
      saveLang('fr');
      setLangUI('fr');
      ensureGoogleTranslateScript();
      triggerTranslate('fr');
    });
  })();
})();
