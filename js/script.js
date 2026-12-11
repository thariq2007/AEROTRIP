/* AEROTRIP — site behaviour. Content comes from js/config.js.
   No innerHTML is used anywhere: all content is inserted as text nodes. */
(function () {
  'use strict';

  var CFG = window.AEROTRIP_CONFIG;
  if (!CFG) { console.warn('AEROTRIP: js/config.js was not loaded.'); return; }

  var doc = document;
  var root = doc.documentElement;
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function get(path) {
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, CFG);
  }
  function h(tag, attrs) {
    var n = doc.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') n.className = v; else n.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var kids = [].concat(arguments[i]);
      kids.forEach(function (c) {
        if (c == null || c === false) return;
        n.appendChild(c.nodeType ? c : doc.createTextNode(String(c)));
      });
    }
    return n;
  }
  function icon(name, cls) {
    var s = doc.createElementNS(SVG_NS, 'svg');
    s.setAttribute('class', 'icon' + (cls ? ' ' + cls : ''));
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('focusable', 'false');
    var u = doc.createElementNS(SVG_NS, 'use');
    u.setAttribute('href', '#i-' + name);
    s.appendChild(u);
    return s;
  }
  function safeUrl(u) {
    try {
      var p = new URL(u, window.location.href);
      return ['http:', 'https:', 'mailto:', 'tel:', 'file:'].indexOf(p.protocol) > -1 ? u : '#';
    } catch (e) { return '#'; }
  }
  function smoothTo(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
  function stagger(el, i) { el.style.setProperty('--d', (i % 4) * 90 + 'ms'); }

  /* ---------- config → page ---------- */
  function applyTheme() {
    var c = CFG.colors || {};
    var map = { oceanBlue: '--ocean', turquoise: '--turq', skyBlue: '--sky', sunshineYellow: '--sun', warmWhite: '--white', darkNavy: '--navy' };
    Object.keys(map).forEach(function (k) { if (c[k]) root.style.setProperty(map[k], c[k]); });
  }

  function applyText() {
    $$('[data-config]').forEach(function (n) {
      var v = get(n.getAttribute('data-config'));
      if (typeof v === 'string') n.textContent = v;
    });
    $$('[data-config-src]').forEach(function (n) {
      var v = get(n.getAttribute('data-config-src'));
      if (typeof v === 'string' && n.getAttribute('src') !== v) n.setAttribute('src', v);
    });
    $$('[data-config-alt]').forEach(function (n) {
      var v = get(n.getAttribute('data-config-alt'));
      if (typeof v === 'string') n.setAttribute('alt', v);
    });
    $$('[data-config-placeholder]').forEach(function (n) {
      var v = get(n.getAttribute('data-config-placeholder'));
      if (typeof v === 'string') n.setAttribute('placeholder', v);
    });
    if (CFG.seo) {
      if (CFG.seo.title) doc.title = CFG.seo.title;
      var md = $('meta[name="description"]');
      if (md && CFG.seo.description) md.setAttribute('content', CFG.seo.description);
    }
    var cta = $('#campaignCta');
    if (cta && CFG.campaign && CFG.campaign.href) cta.setAttribute('href', CFG.campaign.href);
  }

  /* ---------- renderers ---------- */
  function renderPillars() {
    var ul = $('#introPillars');
    if (!ul || !CFG.intro) return;
    (CFG.intro.pillars || []).forEach(function (p) {
      ul.appendChild(h('li', {}, h('span', { class: 'pillars__icon' }, icon(p.icon)), h('span', {}, p.title)));
    });
  }

  function renderDestinations() {
    var grid = $('#destGrid');
    if (!grid) return;
    CFG.destinations.forEach(function (d, i) {
      var card = h('article', { class: 'dest reveal', 'data-tags': (d.tags || []).join(' '), 'data-id': d.id },
        h('div', { class: 'dest__media' },
          h('img', { src: d.image, alt: d.alt, width: '1600', height: '1000', loading: 'lazy', decoding: 'async' })),
        h('div', { class: 'dest__shade', 'aria-hidden': 'true' }),
        h('div', { class: 'dest__body' },
          h('span', { class: 'dest__country' }, icon('map-pin'), d.country),
          h('h3', { class: 'dest__name' }, d.name),
          h('p', { class: 'dest__desc' }, d.summary),
          h('button', { type: 'button', class: 'dest__link', 'data-dest': d.id, 'aria-label': 'Explore destination: ' + d.name + ', ' + d.country },
            'Explore Destination', icon('arrow-up-right'))));
      stagger(card, i);
      grid.appendChild(card);
    });
  }

  function renderExperiences() {
    var list = $('#expList');
    if (!list) return;
    CFG.experiences.forEach(function (e, i) {
      var chips = h('ul', { class: 'chips' }, (e.chips || []).map(function (c) { return h('li', {}, c); }));
      var item = h('article', { class: 'exp exp--' + (i + 1) + ' reveal' },
        h('div', { class: 'exp__media' },
          h('img', { src: e.image, alt: e.alt, width: '1600', height: '1000', loading: 'lazy', decoding: 'async' })),
        h('div', { class: 'exp__body' },
          h('h3', { class: 'exp__title' }, e.title),
          h('p', {}, e.description),
          chips,
          h('a', { class: 'exp__link', href: '#destinations', 'data-filter': e.filter }, e.cta, icon('arrow-right'))));
      list.appendChild(item);
    });
  }

  function renderBenefits() {
    var ul = $('#benefitList');
    if (!ul) return;
    CFG.benefits.forEach(function (b, i) {
      var li = h('li', { class: 'benefit reveal' },
        h('span', { class: 'benefit__icon' }, icon(b.icon)),
        h('h3', {}, b.title),
        h('p', {}, b.text));
      stagger(li, i);
      ul.appendChild(li);
    });
  }

  function renderStories() {
    var grid = $('#storyGrid');
    if (!grid) return;
    CFG.testimonials.forEach(function (t, i) {
      var stars = h('div', { class: 'stars', role: 'img', 'aria-label': '5 out of 5 stars' });
      for (var s = 0; s < 5; s++) stars.appendChild(icon('star'));
      var fig = h('figure', { class: 'story story--' + (i + 1) + ' reveal' },
        stars,
        h('blockquote', {}, h('p', {}, t.quote)),
        h('figcaption', {},
          h('span', { class: 'avatar', 'aria-hidden': 'true' }, t.initials),
          h('span', { class: 'story__who' }, h('strong', {}, t.name), h('span', {}, t.destination))));
      stagger(fig, i);
      grid.appendChild(fig);
    });
  }

  function renderGallery() {
    var grid = $('#galleryGrid');
    if (!grid) return;
    CFG.gallery.forEach(function (g, i) {
      var fig = h('figure', { class: 'gal gal--' + g.key + ' reveal' },
        h('img', { src: g.image, alt: g.alt, width: '1600', height: '1000', loading: 'lazy', decoding: 'async' }),
        h('figcaption', {}, g.label));
      stagger(fig, i);
      grid.appendChild(fig);
    });
  }

  function renderFooter() {
    var c = CFG.contact || {};
    var cl = $('#contactList');
    if (cl) {
      if (c.email) cl.appendChild(h('li', {}, icon('mail'), h('a', { href: 'mailto:' + c.email }, c.email)));
      if (c.phone) cl.appendChild(h('li', {}, icon('phone'), h('a', { href: 'tel:' + String(c.phone).replace(/[^+\d]/g, '') }, c.phone)));
      if (c.address) cl.appendChild(h('li', {}, icon('map-pin'), h('span', {}, c.address)));
      if (c.hours) cl.appendChild(h('li', {}, icon('clock'), h('span', {}, c.hours)));
    }
    var sl = $('#socialList');
    if (sl) {
      (CFG.social || []).forEach(function (s) {
        sl.appendChild(h('li', {}, h('a', { href: safeUrl(s.url), target: '_blank', rel: 'noopener noreferrer' }, icon(s.icon), s.name)));
      });
    }
  }

  /* ---------- header, nav, scroll ---------- */
  var header = $('#siteHeader');
  var toggle = $('#navToggle');
  var navMenu = $('#primaryNav');

  function setMenu(open) {
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navMenu.classList.toggle('is-open', open);
    root.classList.toggle('menu-open', open);
  }
  function initNav() {
    if (!toggle) return;
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    doc.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') === 'true' && !navMenu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    $$('a', navMenu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
  }

  var sections = [];
  var navLinks = [];
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.pageYOffset || root.scrollTop;
      header.classList.toggle('is-scrolled', y > 8);
      var toTop = $('#toTop');
      if (toTop) toTop.classList.toggle('is-visible', y > 700);

      var probe = (header ? header.offsetHeight : 0) + 120;
      var current = y < 40 ? 'home' : '';
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= probe) current = s.getAttribute('data-section');
      });
      navLinks.forEach(function (a) {
        var on = a.getAttribute('data-nav') === current && current !== '';
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
      ticking = false;
    });
  }
  function initScrollState() {
    sections = $$('[data-section]');
    navLinks = $$('.nav__link');
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    var tt = $('#toTop');
    if (tt) tt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
  }

  /* ---------- reveal ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      els.forEach(function (e) { e.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- destination filter ---------- */
  function applyFilter(tag) {
    var bar = $('#destFilter');
    var cards = $$('.dest');
    if (!tag) {
      cards.forEach(function (c) { c.classList.remove('is-dim'); });
      bar.hidden = true;
      return;
    }
    var count = 0;
    cards.forEach(function (c) {
      var match = (c.getAttribute('data-tags') || '').split(' ').indexOf(tag) > -1;
      c.classList.toggle('is-dim', !match);
      if (match) count++;
    });
    var label = (CFG.filters && CFG.filters[tag]) || tag;
    $('#destFilterLabel').textContent = 'Highlighting ' + label + ': ' + count + ' destination' + (count === 1 ? '' : 's');
    bar.hidden = false;
  }
  function initFilters() {
    $$('[data-filter]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        applyFilter(a.getAttribute('data-filter'));
        smoothTo($('#destinations'));
      });
    });
    var clear = $('#destFilterClear');
    if (clear) clear.addEventListener('click', function () { applyFilter(''); });
    // Plain "#destinations" nav links reset the highlight
    $$('a[href="#destinations"]:not([data-filter])').forEach(function (a) {
      a.addEventListener('click', function () { applyFilter(''); });
    });
  }

  /* ---------- dialogs ---------- */
  function openDialog(d) {
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    root.classList.add('no-scroll');
  }
  function closeDialog(d) {
    if (typeof d.close === 'function') d.close(); else d.removeAttribute('open');
    root.classList.remove('no-scroll');
  }
  function initDialogs() {
    var lastTrigger = null;
    $$('.dialog').forEach(function (d) {
      d.addEventListener('close', function () {
        root.classList.remove('no-scroll');
        if (lastTrigger && doc.body.contains(lastTrigger)) lastTrigger.focus();
      });
      d.addEventListener('click', function (e) { if (e.target === d) closeDialog(d); });
      $$('[data-close]', d).forEach(function (b) { b.addEventListener('click', function () { closeDialog(d); }); });
    });

    var dd = $('#destDialog');
    doc.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-dest]');
      if (btn) {
        var d = CFG.destinations.filter(function (x) { return x.id === btn.getAttribute('data-dest'); })[0];
        if (!d) return;
        lastTrigger = btn;
        $('#destDialogImg').src = d.image;
        $('#destDialogImg').alt = d.alt;
        $('#destDialogCountry').textContent = d.country;
        $('#destDialogTitle').textContent = d.name;
        $('#destDialogText').textContent = d.details || d.summary;
        $('#destDialogBest').textContent = d.bestTime || '';
        $('#destDialogIdeal').textContent = d.idealFor || '';
        var ul = $('#destDialogList');
        ul.textContent = '';
        (d.highlights || []).forEach(function (t) { ul.appendChild(h('li', {}, icon('check'), t)); });
        openDialog(dd);
        return;
      }
      var lg = e.target.closest('[data-legal]');
      if (lg) {
        var entry = CFG.legal && CFG.legal[lg.getAttribute('data-legal')];
        if (!entry) return;
        lastTrigger = lg;
        $('#infoDialogTitle').textContent = entry.title;
        var body = $('#infoDialogBody');
        body.textContent = '';
        entry.body.forEach(function (p) { body.appendChild(h('p', {}, p)); });
        openDialog($('#infoDialog'));
      }
    });
    $('#destDialogCta').addEventListener('click', function () {
      lastTrigger = null;
      closeDialog(dd);
      smoothTo($('#contact'));
    });
  }

  /* ---------- init ---------- */
  applyTheme();
  applyText();
  renderPillars();
  renderDestinations();
  renderExperiences();
  renderBenefits();
  renderStories();
  renderGallery();
  renderFooter();
  initNav();
  initFilters();
  initDialogs();
  initScrollState();
  initReveal();
})();
