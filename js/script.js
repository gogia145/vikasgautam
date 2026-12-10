/* Vikas Gautam — Portfolio interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Sticky nav state + back-to-top ---------- */
  var nav = $('.nav');
  var toTop = $('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('is-scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Mobile menu ---------- */
  var toggle = $('.nav__toggle');
  var links = $('#nav-links');
  function closeMenu() {
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    links.classList.remove('is-open');
  }
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      links.classList.toggle('is-open', !open);
    });
    $$('a', links).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', function (e) {
      if (links.classList.contains('is-open') && !links.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });
  }

  /* ---------- Active section highlighting ---------- */
  var navLinks = $$('.nav__links a[href^="#"]:not(.nav__cta)');
  if ('IntersectionObserver' in window && navLinks.length) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) {
      var sec = document.getElementById(a.getAttribute('href').slice(1));
      if (sec) sectionObs.observe(sec);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- Project screenshots (optional) ----------
     Drop a screenshot named after the domain into assets/projects/
     (e.g. assets/projects/everydaydose.jpg), list its name in SHOTS below,
     and it replaces the generated
     browser mock-up automatically. Missing files simply keep the mock-up. */
  var SHOTS = []; // e.g. ['everydaydose', 'bloombaby'] — names of .jpg files you add to assets/projects/
  $$('img[data-shot]').forEach(function (img) {
    var src = img.getAttribute('data-shot');
    var name = src.split('/').pop().replace(/\.jpg$/, '');
    if (SHOTS.indexOf(name) === -1) return;
    img.src = src; img.hidden = false;
  });

  /* ---------- Project filters ---------- */
  var filterBtns = $$('.filter');
  var cards = $$('.proj[data-cat]');
  var empty = $('#proj-empty');
  function cats(card) { return (card.getAttribute('data-cat') || '').split(/\s+/); }
  filterBtns.forEach(function (btn) {
    var key = btn.getAttribute('data-filter');
    var n = key === 'all' ? cards.length : cards.filter(function (c) { return cats(c).indexOf(key) > -1; }).length;
    var badge = $('small', btn);
    if (badge) badge.textContent = String(n);
  });
  function applyFilter(key) {
    var shown = 0;
    cards.forEach(function (c) {
      var show = key === 'all' || cats(c).indexOf(key) > -1;
      c.hidden = !show;
      if (show) { shown++; c.classList.add('in'); }
    });
    filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === key)); });
    if (empty) empty.hidden = shown > 0;
    $$('#cases, #projects').forEach(function (grid) {
      grid.style.display = $$('.proj:not([hidden])', grid).length ? '' : 'none';
    });
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { applyFilter(btn.getAttribute('data-filter')); });
  });

  /* ---------- Copy email ---------- */
  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var label = $('span', btn);
      function done(msg) { if (label) { label.textContent = msg; setTimeout(function () { label.textContent = 'Copy'; }, 1800); } }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done('Copied'); }, function () { done('Copy failed'); });
      } else { done('Copy failed'); }
    });
  });

  /* ---------- Contact form ----------
     No server needed: validates, then opens the visitor's email app with the
     inquiry pre-filled to the address below. To collect submissions on a
     server instead (Netlify Forms / Formspree), see README.md. */
  var EMAIL = 'vikasgautam2507@zohomail.in';
  var form = $('#contact-form');
  var status = $('#form-status');
  function setErr(input, msg) {
    var err = input.parentNode.querySelector('.err');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name, email = form.elements.email, msg = form.elements.message;
      var ok = true;
      if (!name.value.trim()) { setErr(name, 'Please enter your name.'); ok = false; } else setErr(name, '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setErr(email, 'Please enter a valid email address.'); ok = false; } else setErr(email, '');
      if (msg.value.trim().length < 10) { setErr(msg, 'Please add a few details about your project.'); ok = false; } else setErr(msg, '');
      if (!ok) {
        status.className = 'form__status';
        status.textContent = 'Please fix the highlighted fields.';
        var bad = form.querySelector('[aria-invalid="true"]');
        if (bad) bad.focus();
        return;
      }
      var service = form.elements.service.value;
      var budget = form.elements.budget.value || 'Not specified';
      var subject = 'Project inquiry: ' + service + ' — ' + name.value.trim();
      var body = 'Name: ' + name.value.trim() + '\nEmail: ' + email.value.trim() + '\nService: ' + service +
        '\nBudget: ' + budget + '\n\nProject details:\n' + msg.value.trim();
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.className = 'form__status ok';
      status.textContent = 'Your email app should open with the message ready to send. If it doesn\'t, email ' + EMAIL + ' directly.';
    });
  }
})();
