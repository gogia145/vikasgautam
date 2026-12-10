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

  /* ---------- "Discuss a project" links preselect the service in the form ---------- */
  $$('a[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      var sel = document.getElementById('f-service');
      if (!sel) return;
      var want = a.getAttribute('data-service');
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === want) sel.selectedIndex = i;
    });
  });

  /* ---------- Contact form (FormSubmit) ----------
     Sends inquiries to your inbox through https://formsubmit.co — no server
     needed, so it works on GitHub Pages. The first submission triggers a
     one-time activation email; click "Activate Form" in it.
     After activation you can swap the email below for the random string
     FormSubmit gives you, to keep your address hidden from bots. */
  var EMAIL = 'vikasgautam2507@zohomail.in';
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;
  var form = $('#contact-form');
  var status = $('#form-status');
  var submitBtn = $('#form-submit');
  function setErr(input, msg) {
    var err = input.parentNode.querySelector('.err');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }
  function setStatus(text, cls) { status.className = 'form__status' + (cls ? ' ' + cls : ''); status.textContent = text; }
  function sendInquiry() {
    var name = form.elements.name, email = form.elements.email, msg = form.elements.message;
    var ok = true;
    if (!name.value.trim()) { setErr(name, 'Please enter your name.'); ok = false; } else setErr(name, '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setErr(email, 'Please enter a valid email address.'); ok = false; } else setErr(email, '');
    if (msg.value.trim().length < 10) { setErr(msg, 'Please add a few details about your project (at least 10 characters).'); ok = false; } else setErr(msg, '');
    if (!ok) {
      setStatus('Please fix the highlighted fields.', 'err');
      var bad = form.querySelector('[aria-invalid="true"]');
      if (bad) bad.focus();
      return;
    }
    if (form.elements._honey && form.elements._honey.value) return; // spam bot
    if (submitBtn.disabled) return;

    // FormSubmit only accepts messages from a page on a real web address.
    if (location.protocol === 'file:') {
      setStatus('The form only sends once the site is online (e.g. on GitHub Pages). Opened from your computer, it can\'t send. Please email ' + EMAIL + ' directly.', 'err');
      return;
    }

    var service = form.elements.service.value;
    var payload = {
      name: name.value.trim(),
      email: email.value.trim(),
      service: service,
      budget: form.elements.budget.value || 'Not specified',
      message: msg.value.trim(),
      _subject: 'New portfolio inquiry: ' + service + ' — ' + name.value.trim(),
      _replyto: email.value.trim(),
      _template: 'table',
      _captcha: 'false'
    };

    submitBtn.disabled = true;
    setStatus('Sending your message…');

    var controller = ('AbortController' in window) ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, 15000);

    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; }); })
      .then(function (r) {
        var m = (r.data && r.data.message) || '';
        if (r.ok && String(r.data.success) === 'true') {
          form.reset();
          setStatus('Thank you! Your message has been sent. I\'ll reply to ' + payload.email + ' soon.', 'ok');
        } else if (/activat/i.test(m)) {
          setStatus('Almost there: this form must be activated once. Check the inbox (and spam) of ' + EMAIL + ' for the FormSubmit email and click "Activate Form", then send again.', 'err');
        } else {
          setStatus('Sorry, the message could not be sent' + (m ? ' (' + m + ')' : '') + '. Please email me directly at ' + EMAIL + '.', 'err');
        }
      })
      .catch(function (err) {
        var why = err && err.name === 'AbortError' ? 'the request timed out' : 'the connection was blocked or failed';
        setStatus('Sorry, the message could not be sent (' + why + '). Please email me directly at ' + EMAIL + '.', 'err');
      })
      .then(function () { clearTimeout(timer); submitBtn.disabled = false; });
  }

  if (form) {
    // Handle the button click directly. Some embedded previews block the
    // browser's form "submit" event, so this makes the button always respond.
    submitBtn.addEventListener('click', function (e) { e.preventDefault(); sendInquiry(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); sendInquiry(); });
    $$('input', form).forEach(function (inp) {
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); sendInquiry(); } });
    });
  }
})();
