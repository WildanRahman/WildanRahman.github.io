/* Hero stage: a pile of glossy web parts (chevrons, toggles, cursors,
   browser windows, radio buttons, keycaps) that tumbles in after the
   loader and answers the pointer. Plain script on top of the vendored
   three.js r159 classic build, so it runs from file:// with no bundler.

   Each piece is one rigid body approximated by a sphere: springs pull every
   body toward one attractor, sphere contacts keep them apart and turn
   sliding into spin, the pointer is a moving repulsor. When the pile stops
   moving the loop stops rendering, so a settled hero costs nothing. */
(function () {
  'use strict';
  var T = window.THREE;
  if (!T) return;

  var V = function (x, y, z) { return new T.Vector3(x || 0, y || 0, z || 0); };

  /* ── Geometry ──────────────────────────────────────────────────────── */

  function stadium(len, w) {
    var r = w / 2, hx = Math.max(0, len / 2 - r), s = new T.Shape();
    s.moveTo(-hx, -r); s.lineTo(hx, -r);
    s.absarc(hx, 0, r, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(-hx, r);
    s.absarc(-hx, 0, r, Math.PI / 2, Math.PI * 1.5, false);
    return s;
  }

  function roundRect(w, h, r) {
    var x = -w / 2, y = -h / 2, s = new T.Shape();
    s.moveTo(x + r, y); s.lineTo(x + w - r, y);
    s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
    s.lineTo(x + w, y + h - r);
    s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
    s.lineTo(x + r, y + h);
    s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
    s.lineTo(x, y + r);
    s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
    return s;
  }

  function extrude(shape, depth, bevel, curve) {
    var g = new T.ExtrudeGeometry(shape, {
      depth: depth, steps: 1, curveSegments: curve || 20,
      bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.92, bevelSegments: 6
    });
    g.translate(0, 0, -depth / 2);
    return g;
  }

  /* Weld coincident vertices and recompute normals, so bevels and round
     ends shade as one smooth plastic surface instead of facets. Several
     geometries can be merged in the same pass. */
  function weld(geos) {
    var map = Object.create(null), verts = [], index = [];
    geos.forEach(function (g) {
      var src = g.index ? g.toNonIndexed() : g;
      var p = src.getAttribute('position');
      for (var i = 0; i < p.count; i++) {
        var x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        var k = Math.round(x * 1e4) + ',' + Math.round(y * 1e4) + ',' + Math.round(z * 1e4);
        var j = map[k];
        if (j === undefined) { j = verts.length / 3; map[k] = j; verts.push(x, y, z); }
        index.push(j);
      }
    });
    var out = new T.BufferGeometry();
    out.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
    out.setIndex(index);
    out.computeVertexNormals();
    return out;
  }

  function buildGeometry() {
    var G = {};

    /* chevron: two round-ended bars meeting at an apex, so "<" and ">" */
    var barLen = 1.15, barW = 0.34, hx = barLen / 2 - barW / 2, ang = 0.68, apex = -0.36;
    var a = extrude(stadium(barLen, barW), 0.3, 0.07);
    var b = a.clone();
    a.applyMatrix4(new T.Matrix4().makeRotationZ(ang));
    a.translate(apex + hx * Math.cos(ang), hx * Math.sin(ang), 0);
    b.applyMatrix4(new T.Matrix4().makeRotationZ(-ang));
    b.translate(apex + hx * Math.cos(ang), -hx * Math.sin(ang), 0);
    G.chevron = weld([a, b]); G.chevron.center();

    /* toggle switch: a pill with a knob */
    G.pill = weld([extrude(stadium(1.34, 0.64), 0.34, 0.1)]);
    G.knob = new T.SphereGeometry(0.235, 40, 24);

    /* cursor: the classic pointer arrow */
    var c = new T.Shape();
    c.moveTo(0, 0); c.lineTo(0, -1.0); c.lineTo(0.25, -0.77); c.lineTo(0.44, -1.14);
    c.lineTo(0.6, -1.06); c.lineTo(0.42, -0.71); c.lineTo(0.74, -0.71); c.lineTo(0, 0);
    G.cursor = weld([extrude(c, 0.24, 0.075, 4)]); G.cursor.center();

    /* browser window: slab, three dots, a content block */
    G.slab = weld([extrude(roundRect(1.22, 0.94, 0.16), 0.2, 0.06)]);
    G.dot = new T.SphereGeometry(0.058, 20, 12);
    G.block = weld([extrude(roundRect(0.84, 0.36, 0.08), 0.06, 0.025)]);

    /* radio button */
    G.ring = new T.TorusGeometry(0.34, 0.105, 28, 72);
    G.center = new T.SphereGeometry(0.165, 32, 20);

    /* keycap: a rounded cube for mass */
    G.cap = weld([extrude(roundRect(0.74, 0.74, 0.2), 0.56, 0.12, 12)]);
    return G;
  }

  /* ── Environment: a light studio baked to a reflection map ─────────── */

  function studio(renderer) {
    var s = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
    function lit(v) { var m = new T.MeshBasicMaterial({ color: 0xffffff }); m.color.setScalar(v); return m; }
    function add(mat, p, sc, side) {
      var m = new T.Mesh(box, mat); if (side) mat.side = side;
      m.position.set(p[0], p[1], p[2]); m.scale.set(sc[0], sc[1], sc[2]); s.add(m);
    }
    add(lit(0.6), [0, 4, 0], [30, 18, 30], T.BackSide);   // pale room
    var floor = new T.MeshBasicMaterial({ color: 0xffffff }); floor.color.setRGB(0.07, 0.075, 0.09);
    add(floor, [0, -4.85, 0], [30, 0.1, 30]);              // dark floor, for form
    add(lit(5.5), [0, 12.8, 0], [10, 0.1, 8]);             // overhead softbox
    add(lit(10), [-14, 6, 6], [0.1, 8, 3]);                // key strip, left front
    add(lit(6), [14, 5, -5], [0.1, 6, 4]);                 // rim, right back
    add(lit(2.4), [0, 3, 14.6], [12, 4, 0.1]);             // fill from the viewer
    var pm = new T.PMREMGenerator(renderer);
    var tex = pm.fromScene(s, 0.035).texture;
    pm.dispose();
    return tex;
  }

  /* ── Pieces ────────────────────────────────────────────────────────── */

  function materials(rich) {
    function mk(color, rough, coat) {
      return rich
        ? new T.MeshPhysicalMaterial({ color: color, roughness: rough, metalness: 0, clearcoat: coat, clearcoatRoughness: 0.08 })
        : new T.MeshStandardMaterial({ color: color, roughness: rough * 0.8, metalness: 0 });
    }
    return {
      white: mk(0xf3f4f8, 0.3, 0.7),
      ink: mk(0x15161b, 0.22, 1),
      blue: mk(0x2541ff, 0.26, 0.9)
    };
  }

  /* deterministic so the pile composes the same way on every visit */
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  /* half white on the big desktop pile; on a phone only a dozen pieces show
     and white faces dominate face-on, so the split goes even there */
  var MAIN = ['white', 'blue', 'white', 'ink', 'white', 'blue', 'white', 'ink'];
  var MAIN_SMALL = ['blue', 'white', 'ink', 'white', 'blue', 'ink'];
  function other(main) { return main === 'white' ? (rnd() < 0.55 ? 'blue' : 'ink') : 'white'; }

  function makePiece(type, G, M, main) {
    var g = new T.Group(), sub = other(main);
    function mesh(geo, mat, x, y, z) {
      var m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0);
      m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
    }
    if (type === 'chevron') mesh(G.chevron, M[main]);
    else if (type === 'toggle') { mesh(G.pill, M[main]); mesh(G.knob, M[sub], 0.33, 0, 0.15); }
    else if (type === 'cursor') mesh(G.cursor, M[main]);
    else if (type === 'window') {
      mesh(G.slab, M[main]);
      for (var i = 0; i < 3; i++) mesh(G.dot, M[sub], -0.44 + i * 0.145, 0.3, 0.14);
      mesh(G.block, M[sub], 0.05, -0.13, 0.13);
    }
    else if (type === 'radio') { mesh(G.ring, M[main]); mesh(G.center, M[sub]); }
    else mesh(G.cap, M[main]);

    var bs = new T.Box3().setFromObject(g).getBoundingSphere(new T.Sphere());
    return { obj: g, r: bs.radius * 0.8 };
  }

  /* ── Scene ─────────────────────────────────────────────────────────── */

  function start(host, opts) {
    opts = opts || {};
    var reduced = !!opts.reduced;
    var small = Math.min(host.clientWidth, host.clientHeight) < 640 || host.clientWidth < 700;

    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    var renderer;
    try {
      renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) { return { ok: false }; }
    if (!renderer.getContext()) return { ok: false };
    host.insertBefore(canvas, host.firstChild);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.6 : 2));
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;

    var scene = new T.Scene();
    scene.environment = studio(renderer);
    var camera = new T.PerspectiveCamera(26, 1, 0.1, 200);

    var key = new T.DirectionalLight(0xffffff, 1.25);
    key.castShadow = true;
    key.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024);
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.025;
    key.shadow.radius = 5;
    scene.add(key, key.target);

    var G = buildGeometry(), M = materials(!small);
    var plan = ['chevron', 'toggle', 'cursor', 'window', 'chevron', 'radio', 'cap', 'toggle', 'cursor', 'chevron', 'window', 'radio'];
    var count = small ? 20 : 32;
    var bodies = [];
    for (var i = 0; i < count; i++) {
      var mains = small ? MAIN_SMALL : MAIN;
      var piece = makePiece(plan[i % plan.length], G, M, mains[i % mains.length]);
      var s = 0.86 + rnd() * 0.32;
      piece.obj.scale.setScalar(s);
      piece.obj.quaternion.setFromEuler(new T.Euler(rnd() * 6.28, rnd() * 6.28, rnd() * 6.28));
      scene.add(piece.obj);
      /* each piece settles facing the camera with its own roll and a small
         tilt, so a chevron reads as a chevron and a cursor as a cursor */
      var rest = new T.Quaternion().setFromEuler(new T.Euler((rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.8, rnd() * 6.28));
      bodies.push({ obj: piece.obj, r: piece.r * s, p: V(), v: V(), w: V(), q: piece.obj.quaternion, rest: rest });
    }

    /* the pile's resting radius, from the bodies' volume at loose packing */
    var vol = 0;
    bodies.forEach(function (b) { vol += Math.pow(b.r, 3); });
    var R = Math.cbrt(vol / 0.55);

    var center = V(), visH = 10, visW = 10;

    function layout() {
      var w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      var tanH = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
      var portrait = camera.aspect < 1.05;
      if (portrait) {
        visW = (2 * R) / 1.02; visH = visW / camera.aspect;
        center.set(0, visH / 2 - R - visH * 0.035, 0);
      } else {
        /* the pile owns the right half at full height and bleeds off the
           top, right and bottom edges; the name owns the bottom left */
        var fill = camera.aspect >= 1.6 ? 1.14 : 0.98;
        visH = (2 * R) / fill; visW = visH * camera.aspect;
        center.set(Math.max(visW / 2 - R * 0.8, R * 0.25), -visH * 0.01, 0);
      }
      camera.position.set(0, 0, visH / (2 * tanH));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      measureAvoid();
      key.position.set(center.x - 6, center.y + 9, 10);
      key.target.position.copy(center);
      var sc = key.shadow.camera;
      sc.left = sc.bottom = -R * 1.8; sc.right = sc.top = R * 1.8; sc.near = 1; sc.far = 40;
      sc.updateProjectionMatrix();
      wake();
    }

    /* The name and its buttons are a keep-out zone: ink type over an ink
       piece disappears, so pieces are pushed out of that box (right or up,
       back toward the pile). Measured in screen space, mapped to z = 0. */
    var avoid = null;
    function measureAvoid() {
      var els = host.querySelectorAll('.stage-copy h1, .stage-copy .hero-actions');
      if (!els.length) return;
      var hr = host.getBoundingClientRect(), l = 1e9, t = 1e9, r = -1e9, b = -1e9;
      Array.prototype.forEach.call(els, function (el) {
        var q = el.getBoundingClientRect();
        l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom);
      });
      var pad = R * 0.12;
      avoid = {
        x0: ((l - hr.left) / hr.width - 0.5) * visW - pad,
        x1: ((r - hr.left) / hr.width - 0.5) * visW + pad,
        y0: -((b - hr.top) / hr.height - 0.5) * visH - pad,
        y1: -((t - hr.top) / hr.height - 0.5) * visH + pad
      };
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measureAvoid(); wake(); });

    /* place bodies: above the stage for the drop, or already in the pile */
    function scatter(above) {
      bodies.forEach(function (b, i) {
        var a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * R;
        b.p.set(center.x + Math.cos(a) * d, center.y + Math.sin(a) * d * 0.9, (rnd() - 0.5) * R * 1.4);
        if (above) b.p.y = center.y + visH * 0.62 + i * (R * 0.06) + rnd() * R * 0.5;
        b.v.set(0, above ? -6 - rnd() * 2 : 0, 0);
        b.w.set((rnd() - 0.5) * 2, (rnd() - 0.5) * 2, (rnd() - 0.5) * 2);
        b.obj.position.copy(b.p);
      });
    }

    /* ── Physics ── */

    /* Heavy and calm: pieces move when the pointer moves them, then settle
       and stop. Contacts are solved on positions and each velocity is then
       taken from where the piece actually ended up, so a packed pile that
       is pressed toward its centre reads as still, not as endless jitter. */
    var K = 7, DAMP = 5, ANG_DAMP = 3.2, FACE = 0.7, MAXV = 14, REST = 0.03;
    var ptr = V(999, 999, 0), ptrPrev = V(999, 999, 0), ptrVel = V(), ptrOn = false;
    var tmp = V(), n = V(), rv = V(), vt = V(), dq = new T.Quaternion(), qe = new T.Quaternion(), qi = new T.Quaternion();
    var running = false, dropped = false;
    bodies.forEach(function (b) { b.prev = V(); b.u = V(); });

    function step(dt) {
      var i, j, b, c;
      for (i = 0; i < bodies.length; i++) {
        b = bodies[i];
        b.prev.copy(b.p);
        b.u.copy(b.v);     /* velocity before this step's forces, for impacts */
        tmp.subVectors(center, b.p).multiplyScalar(K * dt);
        b.v.add(tmp);
        if (ptrOn) {
          tmp.subVectors(b.p, ptr); tmp.z *= 0.35;
          var d = tmp.length(), RM = R * 0.5;
          if (d < RM && d > 1e-4) {
            var push = 1 - d / RM;
            b.v.addScaledVector(tmp.normalize(), push * 24 * dt);
            b.v.addScaledVector(ptrVel, push * 1.2 * dt);
            b.w.x += (rnd() - 0.5) * push * 4 * dt;
            b.w.y += (rnd() - 0.5) * push * 4 * dt;
          }
        }
        b.v.multiplyScalar(Math.max(0, 1 - DAMP * dt));
        if (b.v.lengthSq() > MAXV * MAXV) b.v.setLength(MAXV);
        b.p.addScaledVector(b.v, dt);
      }
      for (var it = 0; it < 4; it++) {
        for (i = 0; i < bodies.length; i++) {
          b = bodies[i];
          for (j = i + 1; j < bodies.length; j++) {
            c = bodies[j];
            n.subVectors(c.p, b.p);
            var dist = n.length(), min = b.r + c.r;
            if (dist >= min || dist < 1e-5) continue;
            n.divideScalar(dist);
            var over = (min - dist) * 0.5;
            b.p.addScaledVector(n, -over); c.p.addScaledVector(n, over);
            if (it) continue;
            /* a real impact (not a resting press) turns its sliding into a
               little spin, which is what makes them look like objects */
            rv.subVectors(c.u, b.u);
            var vn = rv.dot(n);
            if (vn < -0.4) {
              vt.copy(rv).addScaledVector(n, -vn);
              tmp.crossVectors(n, vt);
              b.w.addScaledVector(tmp, 0.2 / b.r);
              c.w.addScaledVector(tmp, 0.2 / c.r);
            }
          }
        }
      }
      /* the name's box is a hard wall, applied after contacts so nothing
         can be shoved back into it: a piece inside is moved out to the
         nearer of its right or top edge and loses its speed into the box */
      if (avoid) {
        for (i = 0; i < bodies.length; i++) {
          b = bodies[i];
          var rr = b.r * 0.9;
          if (b.p.x > avoid.x0 - rr && b.p.x < avoid.x1 + rr && b.p.y > avoid.y0 - rr && b.p.y < avoid.y1 + rr) {
            var ex = avoid.x1 + rr - b.p.x, ey = avoid.y1 + rr - b.p.y;
            if (ex < ey) b.p.x += ex; else b.p.y += ey;
          }
        }
      }
      var energy = 0;
      for (i = 0; i < bodies.length; i++) {
        b = bodies[i];
        b.v.subVectors(b.p, b.prev).divideScalar(dt);
        /* angular spring toward the resting orientation (shortest arc) */
        qe.copy(b.rest).multiply(qi.copy(b.q).invert());
        if (qe.w < 0) { qe.x = -qe.x; qe.y = -qe.y; qe.z = -qe.z; qe.w = -qe.w; }
        b.w.x += qe.x * 2 * FACE * dt * 6;
        b.w.y += qe.y * 2 * FACE * dt * 6;
        b.w.z += qe.z * 2 * FACE * dt * 6;
        b.w.multiplyScalar(Math.max(0, 1 - ANG_DAMP * dt));
        /* below a crawl, a piece is at rest: no endless micro-drift */
        if (b.v.lengthSq() < REST * REST) b.v.set(0, 0, 0);
        if (b.w.lengthSq() < REST * REST * 4) b.w.set(0, 0, 0);
        dq.set(b.w.x * dt * 0.5, b.w.y * dt * 0.5, b.w.z * dt * 0.5, 0).multiply(b.q);
        b.q.set(b.q.x + dq.x, b.q.y + dq.y, b.q.z + dq.z, b.q.w + dq.w).normalize();
        b.obj.position.copy(b.p);
        energy += b.v.lengthSq() + b.w.lengthSq() * 0.05;
      }
      return energy;
    }

    /* ── Loop: renders only while something moves ── */

    var visible = true, raf = 0, last = 0, still = 0, camX = 0, camY = 0, aimX = 0, aimY = 0;

    function frame(t) {
      raf = 0;
      if (!visible || document.hidden) return;
      var dt = Math.min(0.033, last ? (t - last) / 1000 : 0.016);
      last = t;
      var e = 0;
      if (running) { e += step(dt / 2); e += step(dt / 2); }
      ptrVel.multiplyScalar(0.85);
      camX += (aimX - camX) * 0.06; camY += (aimY - camY) * 0.06;
      camera.position.x = camX; camera.position.y = camY;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      var moving = e > 0.002 || Math.abs(aimX - camX) > 0.002 || Math.abs(aimY - camY) > 0.002;
      still = moving ? 0 : still + 1;
      if (still < 20) raf = requestAnimationFrame(frame);
      else last = 0;
    }
    function wake() { still = 0; if (!raf) raf = requestAnimationFrame(frame); }

    /* ── Pointer ── */

    var ray = new T.Raycaster(), ndc = new T.Vector2(), plane = new T.Plane(V(0, 0, 1), 0);
    function toWorld(e) {
      var rect = host.getBoundingClientRect();
      ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      return ray.ray.intersectPlane(plane, tmp) ? tmp.clone() : null;
    }
    host.addEventListener('pointermove', function (e) {
      var p = toWorld(e); if (!p) return;
      if (ptrOn) ptrVel.subVectors(p, ptrPrev).multiplyScalar(60).clampLength(0, 40);
      ptrPrev.copy(p); ptr.copy(p); ptrOn = true;
      var rect = host.getBoundingClientRect();
      if (!reduced) {
        aimX = ((e.clientX - rect.left) / rect.width - 0.5) * R * 0.05;
        aimY = -((e.clientY - rect.top) / rect.height - 0.5) * R * 0.035;
      }
      if (running) wake();
    }, { passive: true });
    host.addEventListener('pointerleave', function () { ptrOn = false; aimX = aimY = 0; wake(); });
    host.addEventListener('pointerdown', function (e) {
      var p = toWorld(e); if (!p || !running) return;
      bodies.forEach(function (b) {
        tmp.subVectors(b.p, p); var d = tmp.length(), RB = R * 1.15;
        if (d < RB && d > 1e-4) {
          b.v.addScaledVector(tmp.normalize(), (1 - d / RB) * 5);
          b.w.set((rnd() - 0.5) * 3, (rnd() - 0.5) * 3, (rnd() - 0.5) * 3);
        }
      });
      wake();
    }, { passive: true });

    /* ── Lifecycle ── */

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting; if (visible) wake();
      }).observe(host);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(host);
    else addEventListener('resize', layout, { passive: true });

    var lost = false;
    canvas.addEventListener('webglcontextlost', function (e) {
      e.preventDefault(); lost = true;
      if (opts.onLost) opts.onLost();
    });

    layout();
    scatter(!reduced);
    if (reduced) {
      running = true;
      for (var k = 0; k < 900; k++) step(1 / 120);
    }

    var ready = new Promise(function (resolve) {
      /* compile every shader up front, so the first visible frame does not hitch */
      try { renderer.compile(scene, camera); } catch (e) {}
      renderer.render(scene, camera);
      requestAnimationFrame(function () { resolve(); });
    });

    return {
      ok: true,
      ready: ready,
      drop: function () {
        if (dropped || lost) return;
        dropped = true; running = true; wake();
      }
    };
  }

  window.Hero3D = { start: start };
})();
