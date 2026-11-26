(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var quick = root.classList.contains('quick');
  var loader = document.querySelector('.loader');
  var stage = document.getElementById('stage');

  function easeInOut(k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }

  /* ── 3D boot ───────────────────────────────────────────────────────
     three.js is fetched here rather than in a <script> tag, so the loader
     can count it arriving. Any failure lands on the still image. */

  var gates = { dom: false, font: false, lib: false, scene: false };
  var hero = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function fail() {
    hero = null;
    root.classList.remove('has-3d');
    root.classList.add('no-3d');
    gates.lib = gates.scene = true;
  }

  function hasWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch (e) { return false; }
  }

  if (stage) {
    stage.classList.add('is-waiting');
    if (!hasWebGL()) fail();
    else {
      loadScript('vendor/three.min.js')
        .then(function () { gates.lib = true; return loadScript('hero3d.js'); })
        .then(function () {
          hero = window.Hero3D && window.Hero3D.start(stage, { reduced: reduced, onLost: fail });
          if (!hero || !hero.ok) { fail(); return; }
          root.classList.add('has-3d');
          return hero.ready.then(function () { gates.scene = true; });
        })
        .catch(fail);
    }
  }

  /* ── Loader ────────────────────────────────────────────────────────
     A bar fills and a three-digit counter rolls to 100. The count is real:
     it can't pass what has actually loaded, and it can't run faster than a
     minimum time, so a fast connection still gets the moment. At 100 the
     bar folds into "hi" and the visitor is zoomed through it. */

  if (loader) (function () {
    var fill = loader.querySelector('.ld-fill');
    var track = loader.querySelector('.ld-track');
    var mark = loader.querySelector('.ld-mark');
    var strips = Array.prototype.slice.call(loader.querySelectorAll('.ld-strip'));

    gates.dom = true;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { gates.font = true; });
    else gates.font = true;
    if (!stage) gates.lib = gates.scene = true;

    /* nothing may hold the page hostage: past this, count out regardless */
    setTimeout(function () { gates.font = gates.lib = gates.scene = true; }, 7000);

    function cap() {
      return 0.1 + (gates.dom ? 0.12 : 0) + (gates.font ? 0.16 : 0) + (gates.lib ? 0.32 : 0) + (gates.scene ? 0.3 : 0);
    }

    /* each column rolls up to its next digit; going past 9 it rolls on
       through the trailing 0 and snaps back, like a real odometer */
    var col = [0, 0, 0], busy = [0, 0, 0];
    function roll(i, v) {
      var s = strips[i];
      if (!s || col[i] === v) return;
      clearTimeout(busy[i]);
      if (v > col[i] || reduced) {
        s.style.transition = reduced ? 'none' : '';
        s.style.transform = 'translateY(' + -v + 'em)';
        col[i] = v;
        return;
      }
      col[i] = v;
      s.style.transition = 'transform .22s cubic-bezier(.45,0,.6,1)';
      s.style.transform = 'translateY(-10em)';
      busy[i] = setTimeout(function () {
        s.style.transition = 'none';
        s.style.transform = 'translateY(0)';
        void s.offsetHeight;
        s.style.transition = '';
        if (v) s.style.transform = 'translateY(' + -v + 'em)';
      }, 225);
    }
    function count(v) {
      roll(0, Math.floor(v / 100));
      roll(1, Math.floor(v / 10) % 10);
      roll(2, v % 10);
    }

    var t0 = performance.now();
    var minDur = reduced ? 300 : (quick ? 1100 : 2700);
    var shown = 0, lastVal = -1, lastAt = 0, counting = true;

    function loop(t) {
      if (!counting) return;
      var k = Math.min(1, (t - t0) / minDur);
      var target = Math.min(k * k * (3 - 2 * k), cap());
      shown += (target - shown) * (reduced ? 1 : 0.14);
      if (target >= 1 && shown > 0.996) shown = 1;
      fill.style.strokeDashoffset = (128 * (1 - shown)).toFixed(2);
      var v = Math.floor(shown * 100);
      if (v !== lastVal && (t - lastAt > 250 || v === 100)) { count(v); lastVal = v; lastAt = t; }
      if (lastVal === 100) {
        counting = false;
        setTimeout(fold, reduced ? 0 : (quick ? 260 : 420));
        return;
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    /* ── The ending: the full bar folds into "hi", the screen floods
       ultramarine with "hi" in white, then "hi" becomes a window and zooms
       toward the visitor until they pass through its "i" onto the page. */

    function size() {
      var r = loader.getBoundingClientRect();
      return { w: r.width || innerWidth, h: r.height || innerHeight };
    }
    var vp = size();
    var S = vp.w < 600 ? 1.45 : 1.9;                 /* "hi" scale once folded */
    var O = [27, 14];                                /* centre of the i's stem */
    function setT(s, z, e) {
      var x = vp.w / 2 + O[0] * s * (1 - e), y = vp.h / 2 + O[1] * s * (1 - e);
      var tf = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) scale(' + (s * z).toFixed(4) + ') translate(' + -O[0] + 'px,' + -O[1] + 'px)';
      mark.style.transform = tf;
      hole.style.transform = tf;
    }
    var hole = loader.querySelector('.ld-hole');
    var word = loader.querySelector('.ld-word');
    /* h stem, h shoulder, i stem, i dot: four strokes lying end to end as the bar */
    var polys = ['s', 'h', 'i', 'd'].map(function (k) { return document.getElementById('ld-p-' + k); });
    var FROM = [[[-64, 0], [-38, 0]], [[-38, 0], [-7, 0], [24, 0]], [[24, 0], [52, 0]], [[52, 0], [64, 0]]];
    var TO = [[[-27, -34], [-27, 34]], [[-27, -6], [7, -6], [7, 34]], [[27, -6], [27, 34]], [[27, -26], [27, -16]]];
    var LAG = [0, 0.06, 0.12, 0.18];
    setT(1, 1, 0);
    addEventListener('resize', function () { if (counting) { vp = size(); setT(1, 1, 0); } }, { passive: true });

    function fold() {
      try { sessionStorage.setItem('wr-seen', '1'); } catch (e) {}
      if (reduced) { fadeOut(); return; }
      vp = size();
      loader.classList.add('is-done');
      track.style.opacity = '0';
      fill.style.opacity = '0';
      word.style.opacity = '1';
      var start = performance.now(), D = quick ? 460 : 700;
      (function tick(t) {
        var k = Math.min(1, (t - start) / D);
        polys.forEach(function (pl, n) {
          var e = easeInOut(Math.min(1, Math.max(0, (k - LAG[n]) / (1 - LAG[n]))));
          pl.setAttribute('points', FROM[n].map(function (p, i) {
            var q = TO[n][i];
            return (p[0] + (q[0] - p[0]) * e).toFixed(2) + ',' + (p[1] + (q[1] - p[1]) * e).toFixed(2);
          }).join(' '));
        });
        setT(1 + (S - 1) * easeInOut(k), 1, 0);
        if (k < 1) requestAnimationFrame(tick);
        else setTimeout(flood, quick ? 60 : 160);
      })(start);
    }

    function flood() {
      loader.classList.add('is-flood');
      setTimeout(zoom, quick ? 320 : 520);
    }

    function zoom() {
      loader.classList.add('is-zoom');
      word.style.opacity = '0';
      root.classList.remove('is-loading');
      drop(false);
      setTimeout(function () { if (stage) stage.classList.remove('is-waiting'); }, 380);
      /* big enough that the i's stem alone is wider than the screen */
      var Z = 1.7 * Math.max(vp.w, vp.h) / (10 * S);
      var start = performance.now(), PRE = quick ? 120 : 180, D = quick ? 720 : 980;
      (function tick(t) {
        var el = t - start;
        if (el < PRE) {
          setT(S, 1 - 0.1 * Math.sin((el / PRE) * Math.PI / 2), 0);   /* a small breath in */
          requestAnimationFrame(tick);
          return;
        }
        var k = Math.min(1, (el - PRE) / D);
        setT(S, 0.9 + (Z - 0.9) * k * k * k, easeInOut(Math.min(1, k * 1.5)));
        if (k < 1) requestAnimationFrame(tick);
        else done();
      })(start);
    }

    function fadeOut() {
      root.classList.remove('is-loading');
      drop();
      loader.style.transition = 'opacity .3s ease';
      loader.style.opacity = '0';
      setTimeout(done, 320);
    }

    function done() { if (loader.parentNode) loader.parentNode.removeChild(loader); }
  })();

  function drop(showCopy) {
    if (stage && showCopy !== false) stage.classList.remove('is-waiting');
    if (!hero || !hero.ok) return;
    if (gates.scene) hero.drop();
    else hero.ready.then(function () { if (hero) hero.drop(); });
  }

  /* ── Reveals ───────────────────────────────────────────────────────
     Each block enters once, the first time it comes into view. Without
     an observer everything is simply shown. */

  var risers = Array.prototype.slice.call(document.querySelectorAll('.rise'));
  Array.prototype.forEach.call(document.querySelectorAll('.caps'), function (list) {
    Array.prototype.forEach.call(list.querySelectorAll('.rise'), function (el, i) {
      el.style.transitionDelay = (i * 70) + 'ms';
    });
  });
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    risers.forEach(function (el) { io.observe(el); });
  } else {
    risers.forEach(function (el) { el.classList.add('in'); });
  }

  /* ── Work trays: a "Visit site" chip that follows the mouse ───────── */

  Array.prototype.forEach.call(document.querySelectorAll('.tray'), function (tray) {
    tray.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = tray.getBoundingClientRect();
      tray.style.setProperty('--cx', (e.clientX - r.left) + 'px');
      tray.style.setProperty('--cy', (e.clientY - r.top) + 'px');
      tray.classList.add('is-hover');
    });
    tray.addEventListener('pointerleave', function () { tray.classList.remove('is-hover'); });
  });
})();
