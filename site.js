(function () {
  'use strict';

  /* ── Theme ─────────────────────────────────────────────────────────
     The head script has already applied any stored choice before first
     paint. This only wires the toggle and keeps the browser chrome in
     step. No stored value means "follow the system", which stays true
     if the visitor changes their OS setting while the page is open. */

  var root = document.documentElement;
  var mql = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

  function resolved() {
    var set = root.dataset.theme;
    if (set === 'dark' || set === 'light') return set;
    return mql && mql.matches ? 'dark' : 'light';
  }

  function paintChrome() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content',
        getComputedStyle(root).getPropertyValue('--paper').trim() || '#FCFCFA');
    }
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      var goingDark = resolved() === 'light';
      btn.setAttribute('aria-label', goingDark ? 'Ganti ke mode gelap' : 'Ganti ke mode terang');
      btn.setAttribute('aria-pressed', resolved() === 'dark' ? 'true' : 'false');
    }
  }

  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = resolved() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      paintChrome();
    });
  }
  if (mql && mql.addEventListener) {
    mql.addEventListener('change', function () {
      if (!root.dataset.theme) paintChrome();
    });
  }
  paintChrome();

  /* ── Nav underline ─────────────────────────────────────────────────
     Marks the section you are actually looking at, not just the link you
     last clicked. The page's own link is the resting position. */

  var nav = document.querySelector('.mast-nav');
  if (nav) (function () {
    var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
    if (!links.length) return;

    var line = document.createElement('span');
    line.className = 'nav-underline';
    nav.appendChild(line);

    /* the link that owns this page, used whenever no section is in view */
    var home = nav.querySelector('a[aria-current="page"]');

    /* only same-page hashes can be tracked by scroll */
    var tracked = links.map(function (a) {
      var h = a.getAttribute('href') || '';
      if (h.charAt(0) !== '#' || h.length < 2) return null;
      return document.querySelector(h);
    });

    /* deliberately undefined, not null: the first activate(null) must not
       be mistaken for "already there" and skip the initial placement */
    var current;

    /* the work page has no self-link, so it rests on its first section */
    var resting = home || links[tracked.findIndex(function (s) { return !!s; })] || null;

    /* The line rests at width:0/opacity:0 in CSS and transitions to its
       real size. On the very first placement there is nothing to animate
       from — the browser may not have resolved the starting style yet, in
       which case the transition never runs and the line is left at zero
       width, invisible, until something moves it. So the first placement
       is applied with transitions off and flushed before they come back. */
    var primed = false;

    function place(el) {
      if (!el) { line.style.opacity = '0'; return; }
      var cs = getComputedStyle(el);
      var padL = parseFloat(cs.paddingLeft) || 0;
      var padR = parseFloat(cs.paddingRight) || 0;

      if (!primed) line.style.transition = 'none';

      /* the links carry padding for a 44px hit area — underline the words,
         not the hit area, or the line runs wider than the text */
      line.style.width = (el.offsetWidth - padL - padR) + 'px';
      line.style.transform = 'translateX(' + (el.offsetLeft + padL) + 'px)';
      line.style.opacity = '1';

      if (!primed) {
        void line.offsetWidth;      /* flush, so the next move animates */
        line.style.transition = '';
        primed = true;
      }
    }

    function activate(el) {
      if (el === current) return;
      current = el;
      /* a class, not aria-current: the page's own link already carries
         aria-current="page", and a second one would be announced twice */
      links.forEach(function (a) { a.classList.remove('is-here'); });
      if (el) el.classList.add('is-here');
      place(el);
    }

    function pick() {
      var header = document.querySelector('.masthead');
      var headerBottom = header ? header.getBoundingClientRect().bottom : 0;
      /* A reading line a quarter down the screen, not the header's edge.
         Waiting for a heading to slide under the header means the underline
         moves long after you have plainly arrived in the next section. */
      var edge = headerBottom + innerHeight * 0.25;
      var found = null;
      tracked.forEach(function (sec, i) {
        if (sec && sec.getBoundingClientRect().top <= edge) found = links[i];
      });
      /* the last section wins once the page bottoms out */
      if (scrollY + innerHeight >= document.body.scrollHeight - 4) {
        for (var i = tracked.length - 1; i >= 0; i--) {
          if (tracked[i]) { found = links[i]; break; }
        }
      }
      activate(found || resting);
    }

    /* pick() is four rect reads. Calling it straight from the scroll event
       is cheaper than the bookkeeping to defer it, and it cannot be skipped
       by a frame callback that never arrives. */
    addEventListener('scroll', pick, { passive: true });

    /* answer a nav click at once rather than waiting out the smooth scroll */
    links.forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (h.charAt(0) === '#' && h.length > 1) {
        a.addEventListener('click', function () { activate(a); });
      }
    });
    addEventListener('resize', function () { current = null; pick(); }, { passive: true });
    /* the face may still be swapping when we first measure */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { current = null; pick(); });
    }
    pick();
  })();

  /* ── Live frames ───────────────────────────────────────────────────
     Only the work page has these; everything below no-ops elsewhere. */

  var stages = Array.prototype.slice.call(document.querySelectorAll('.stage'));
  if (!stages.length) return;

  /* Scale each live frame to its container, so the site inside renders at a
     real viewport width and is merely shrunk to fit. */
  function fit(stage) {
    var iframe = stage.querySelector('iframe');
    if (!iframe) return;
    var w = parseInt(stage.dataset.w, 10);
    iframe.style.transform = 'scale(' + (stage.clientWidth / w) + ')';
  }

  function mount(stage) {
    if (stage.dataset.mounted) return;
    /* A stage hidden by a media query has no width to scale into. Leave it
       alone, so a phone never downloads a frame it was never going to show. */
    if (!stage.clientWidth) return;
    stage.dataset.mounted = '1';

    var iframe = document.createElement('iframe');
    iframe.src = stage.dataset.src;
    iframe.setAttribute('tabindex', '-1');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.setAttribute('scrolling', 'no');
    iframe.setAttribute('referrerpolicy', 'no-referrer');
    iframe.title = stage.dataset.src;

    /* A timer may say "slow", but only the iframe itself can say "done".
       Letting a timeout settle the outcome meant a site that loaded a
       second late was marked failed and then never revealed when it
       actually arrived — loaded, and invisible behind the error. */
    var shown = false;
    function note(text) {
      var span = stage.querySelector('.stage-note span');
      if (span && !shown) span.textContent = text;
    }
    function live() {
      if (shown) return;
      shown = true;
      stage.classList.add('is-live');
      fit(stage);
    }

    iframe.addEventListener('load', live);
    iframe.addEventListener('error', function () {
      note('Pratinjau butuh koneksi. Ketuk untuk membuka langsung.');
    });
    /* these only change the wording; load can still win at any point */
    setTimeout(function () { note('Masih memuat…'); }, 6000);
    setTimeout(function () { note('Agak lama. Ketuk untuk membuka langsung.'); }, 25000);

    stage.querySelector('.frame-wrap').appendChild(iframe);
    fit(stage);
  }

  var risers = Array.prototype.slice.call(document.querySelectorAll('.rise'));

  function reveal(el) {
    el.classList.add('in');
    Array.prototype.forEach.call(el.querySelectorAll('.stage'), mount);
  }

  /* One authored moment: a project rises into place and its live frames
     mount at the same instant, so the page fills in as you reach it. */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        reveal(e.target);
        io.unobserve(e.target);
      });
    }, { rootMargin: '200px 0px' });

    risers.forEach(function (el) { io.observe(el); });
  }

  /* Safety net. The reveal is a nicety; the work is the point. If the
     observer never reports (a hidden tab that never composites, a
     background render, an engine that disagrees) show everything and
     load the frames anyway. Nothing here may leave the work invisible. */
  function revealAll() { risers.forEach(reveal); }
  if (!('IntersectionObserver' in window)) revealAll();
  else setTimeout(revealAll, 1600);
  addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') revealAll();
  });

  function refresh(stage) {
    var owner = stage.closest('.rise');
    /* crossing the breakpoint can reveal a stage that was hidden */
    if (!stage.dataset.mounted && owner && owner.classList.contains('in')) mount(stage);
    fit(stage);
  }

  /* Watch the box, not the window. The frame's scale depends on the stage's
     width, and that can change without a window resize — a font landing, a
     scrollbar appearing, the breakpoint being crossed. A stale scale leaves
     the preview the wrong size with no event to correct it. */
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function (entries) {
      entries.forEach(function (e) { refresh(e.target); });
    });
    stages.forEach(function (s) { ro.observe(s); });
  } else {
    var t;
    addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(function () { stages.forEach(refresh); }, 120);
    }, { passive: true });
  }
})();
