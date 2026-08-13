"use client";

import { useEffect } from "react";

// Ported verbatim from the original static site's bottom <script> block,
// which was byte-identical (MD5-verified) across all three original HTML
// files. It drives: nav scroll/burger menu, the .rv/.rvs scroll-reveal
// IntersectionObserver, animated [data-n] counters, the chapter "rail",
// every diagram system (gate/pkt, wheel, streams, trunk, [data-env],
// [data-handoff], [data-fleet], [data-memmap]), the mailto-fallback/
// clipboard-copy toast, and the lead modal's open/close/focus-trap
// mechanics (its Firestore submit handler lives separately in
// LeadModal.js, mirroring the original's own script split).
//
// This is intentionally NOT rewritten into idiomatic React state - it's
// ~650 lines of imperative DOM manipulation (IK math, trig, observers,
// rAF loops) that toggles plain CSS classes globals.css already styles
// against. Reimplementing that as React state would be high effort and
// high risk of subtly breaking an animation for zero visual benefit, so
// it's mounted once here and left to run exactly as it did in the
// original <script> tag. document.querySelectorAll calls on selectors
// that don't exist on a given page are harmless no-ops, which is how one
// shared script safely supports all three pages' different diagrams.
// Module-scoped, not component state: this guards against React Strict
// Mode's dev-only double-invoke of effects without a cleanup function.
// Without it, every listener below (burger click included) gets bound
// twice, and toggle('open') firing twice per click cancels itself out -
// the menu silently fails to open. The original script ran once per page
// load; this makes that true again regardless of how many times the
// effect body runs.
let ran = false;

export default function SiteInteractions() {
  useEffect(() => {
  if (ran) return;
  ran = true;
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raf = requestAnimationFrame;

  /* ---------- reveal + stagger + activate diagrams ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.hasAttribute('data-n')) count(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  document.querySelectorAll('.rv, .rvs, [data-n], [data-anim]').forEach(function (el) { io.observe(el); });

  document.querySelectorAll('.rvs').forEach(function (g) {
    var s = +g.getAttribute('data-stagger') || 70;
    [].forEach.call(g.children, function (c, i) { c.style.transitionDelay = (i * s) + 'ms'; });
  });
  document.querySelectorAll('[data-seq]').forEach(function (g) {
    var s = +g.getAttribute('data-seq') || 70;
    [].forEach.call(g.querySelectorAll('[data-seq-i]'), function (c, i) { c.style.setProperty('--d', (i * s) + 'ms'); });
  });

  /* diagrams only animate while on screen — keeps long pages cheap */
  var vio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('live', e.isIntersecting); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.viz, .wheel, .trunk').forEach(function (el) { vio.observe(el); });

  /* ---------- counters ---------- */
  function count(el) {
    var raw = el.getAttribute('data-n'), target = parseFloat(raw);
    if (isNaN(target)) return;
    var dec = (raw.split('.')[1] || '').length;
    var pre = el.getAttribute('data-pre') || '', post = el.getAttribute('data-post') || '';
    if (RM) { el.textContent = pre + raw + post; return; }
    var t0 = null, dur = 1400;
    (function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1), v = target * (1 - Math.pow(1 - p, 4));
      el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + post;
      if (p < 1) raf(step);
    });
    raf(function (t) { t0 = t; (function loop(tt) { var p = Math.min((tt - t0) / dur, 1), v = target * (1 - Math.pow(1 - p, 4)); el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + post; if (p < 1) raf(loop); })(t); });
  }

  /* ---------- looping turn counters inside the CVS diagram ---------- */
  document.querySelectorAll('[data-turns]').forEach(function (el) {
    var max = +el.getAttribute('data-turns') || 1000, per = 8000;
    var host = el.closest('.viz') || el;
    (function tick(t) {
      if (host.classList.contains('live') && !RM) {
        var phase = (t % per) / per;                     // 0..1, matches ctxGrow
        var k = phase < .5 ? phase * 2 : (1 - phase) * 2; // triangle
        el.textContent = Math.max(1, Math.round(k * max)).toLocaleString('en-US');
      }
      raf(tick);
    })(0);
  });

  /* ---------- nav ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var burger = nav.querySelector('.burger'), last = 0;
    var darks = [].slice.call(document.querySelectorAll('.dark, .foot'));
    function onScroll() {
      var y = scrollY;
      nav.classList.toggle('stuck', y > 20);
      if (!nav.classList.contains('open')) nav.classList.toggle('hid', y > last && y > 420);
      last = y;
      // tint the nav when it sits over a dark chapter
      var probe = nav.getBoundingClientRect().bottom - 12, over = false;
      for (var i = 0; i < darks.length; i++) {
        var r = darks[i].getBoundingClientRect();
        if (r.top <= probe && r.bottom >= probe) { over = true; break; }
      }
      nav.classList.toggle('on-dark', over);
    }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    onScroll();
    if (burger) {
      burger.addEventListener('click', function () {
        var o = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', o ? 'true' : 'false');
        if (o) raf(function () { nav.classList.add('mounted'); }); else nav.classList.remove('mounted');
      });
      nav.querySelectorAll('.sheet a').forEach(function (a) {
        a.addEventListener('click', function () { nav.classList.remove('open', 'mounted'); burger.setAttribute('aria-expanded', 'false'); });
      });
    }
  }

  /* ---------- progress bar ---------- */
  var bar = document.querySelector('.bar');
  if (bar) {
    var tick2 = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    };
    addEventListener('scroll', tick2, { passive: true }); addEventListener('resize', tick2); tick2();
  }

  /* ---------- chapter rail ---------- */
  var rail = document.querySelector('.rail');
  if (rail) {
    var links = {}, secs = [];
    rail.querySelectorAll('a').forEach(function (a) {
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (t) { links[t.id] = a; secs.push(t); }
    });
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === e.target.id); });
      });
    }, { rootMargin: '-42% 0px -52% 0px' });
    secs.forEach(function (s) { ro.observe(s); });

    // retire the rail once the closing CTA / footer is on screen — there are no
    // more chapters to jump to, and it collides with the CTA's left edge
    var atEnd = false;
    var endEls = [].slice.call(document.querySelectorAll('#build, .foot'));
    if (endEls.length) {
      var eo = new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.target._vis = e.isIntersecting; });
        atEnd = endEls.some(function (el) { return el._vis; });
        show();
      }, { threshold: 0.01 });
      endEls.forEach(function (el) { eo.observe(el); });
    }
    function show() { rail.classList.toggle('show', scrollY > innerHeight * 0.7 && !atEnd); }
    addEventListener('scroll', show, { passive: true });
    show();
  }

  /* ---------- pipeline layer explorer ---------- */
  document.querySelectorAll('[data-pipe]').forEach(function (host) {
    var rows = host.querySelectorAll('[data-layer]');
    var out = document.querySelector(host.getAttribute('data-pipe'));
    function set(r) {
      rows.forEach(function (x) { x.classList.toggle('on', x === r); x.setAttribute('aria-selected', x === r ? 'true' : 'false'); });
      if (!out) return;
      out.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== r.getAttribute('data-layer'); });
    }
    rows.forEach(function (r) {
      r.addEventListener('click', function () { set(r); });
      r.addEventListener('mouseenter', function () { set(r); });
      r.addEventListener('focus', function () { set(r); });
    });
  });

  /* ---------- scroll-lit steps (generations, versions) ---------- */
  var so = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('lit', e.isIntersecting); });
  }, { threshold: 0.4, rootMargin: '-12% 0px -22% 0px' });
  document.querySelectorAll('[data-lit]').forEach(function (el) { so.observe(el); });

  /* ---------- envelopes -------------------------------------------
     Three different shapes, because they describe three different things.
     Geometry and readout are written in the same call, so they never drift. */
  var HUMAN_L = 316;                        // left edge of the person, viewBox units

  function sectorPath(cx, cy, R, halfDeg) {
    var a = halfDeg * Math.PI / 180;
    var x1 = cx + R * Math.cos(-a), y1 = cy + R * Math.sin(-a);
    var x2 = cx + R * Math.cos(a),  y2 = cy + R * Math.sin(a);
    return 'M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) +
           ' A' + R.toFixed(1) + ',' + R.toFixed(1) + ' 0 0 1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z';
  }

  document.querySelectorAll('[data-env]').forEach(function (host, idx) {
    var kind = host.getAttribute('data-env');
    var lo = parseFloat(host.getAttribute('data-lo'));
    var hi = parseFloat(host.getAttribute('data-hi'));
    var unit = host.getAttribute('data-unit') || '';
    var val = host.querySelector('[data-val]');
    var chip = host.querySelector('[data-chiptx]');
    var fan = host.querySelector('[data-fan]');
    var fanGhosts = host.querySelectorAll('[data-fanghost]');
    var rays = host.querySelectorAll('[data-ray]');
    var bound = host.querySelector('[data-bound]');
    var arm = host.querySelector('[data-tool-arm]');
    var obj = host.querySelector('[data-tool-obj]');
    var brake = host.querySelector('[data-brake]');
    var streaks = host.querySelectorAll('[data-streak]');
    var per = 6400, offset = idx * 1500, parked = false;

    function draw(p) {
      var right;

      if (kind === 'reach') {
        // a fan of candidate futures — reach AND angular spread grow with the horizon
        var R = 24 + 118 * p, half = 17 + 17 * p, ox = 178, oy = 162;
        fan.setAttribute('d', sectorPath(ox, oy, R, half));
        fanGhosts.forEach(function (g) {
          g.setAttribute('d', sectorPath(ox, oy, R * parseFloat(g.getAttribute('data-fanghost')), half));
        });
        rays.forEach(function (l, i) {
          var t = (-half + (2 * half) * (i / (rays.length - 1))) * Math.PI / 180;
          l.setAttribute('x2', (ox + R * Math.cos(t)).toFixed(1));
          l.setAttribute('y2', (oy + R * Math.sin(t)).toFixed(1));
        });
        right = ox + R;

      } else if (kind === 'tool') {
        // encloses robot + tool + payload; height is constant because reach is what changed
        var len = 18 + 46 * p, l = 120, r = 180 + len;
        bound.setAttribute('cx', ((l + r) / 2).toFixed(1));
        bound.setAttribute('rx', ((r - l) / 2 + 24).toFixed(1));
        bound.setAttribute('ry', '44');
        arm.setAttribute('width', (len * 0.55).toFixed(1));
        obj.setAttribute('x', (180 + len * 0.55).toFixed(1));
        right = (l + r) / 2 + (r - l) / 2 + 24;

      } else {
        // a straight braking corridor: stopping distance goes with the SQUARE of speed
        var d = 26 + 152 * p * p;
        brake.setAttribute('width', d.toFixed(1));
        streaks.forEach(function (s, i) {
          var len2 = 5 + 26 * p * (i === 1 ? 1 : 0.72);
          s.setAttribute('x1', (112 - len2).toFixed(1));
        });
        right = 180 + d;
      }

      val.textContent = (lo + (hi - lo) * p).toFixed(1) + unit;
      var breach = right > HUMAN_L;
      host.classList.toggle('warn', breach);
      chip.textContent = breach ? 'Limiting' : 'Clear';
    }

    if (RM) { draw(0.55); return; }
    (function tick(t) {
      if (host.classList.contains('live')) {
        var ph = ((t + offset) % per) / per;
        draw(ph < 0.5 ? ph * 2 : (1 - ph) * 2);
        parked = false;
      } else if (!parked) { draw(0.3); parked = true; }
      raf(tick);
    })(0);
  });

  /* ---------- handoff -----------------------------------------------
     A ping-pong transfer: A->B on the first half of the loop, B->A on the
     second, so the cycle closes without the cube ever jumping. During the
     exchange the cube is PINNED at the meeting point and each arm's wrist
     target is derived from it, so ownership can change with zero motion.
     Occlusion remains a segment-intersection test against arm A. */
  document.querySelectorAll('[data-handoff]').forEach(function (host) {
    var svg = host.querySelector('svg');
    if (!svg) return;
    var A = { g: svg.querySelector('[data-arm="A"]'), S: { x: 110, y: 250 }, dir: 1, dirX: 1, rest: { x: 190, y: 162 } };
    var B = { g: svg.querySelector('[data-arm="B"]'), S: { x: 410, y: 250 }, dir: -1, dirX: -1, rest: { x: 330, y: 162 } };
    [A, B].forEach(function (m) {
      m.upper = m.g.querySelector('[data-upper]');
      m.fore = m.g.querySelector('[data-fore]');
      m.elbow = m.g.querySelector('[data-elbow]');
      m.grip = svg.querySelector('[data-grip-' + (m === A ? 'a' : 'b') + ']');
    });
    var obj = svg.querySelector('[data-obj]');
    var cone = svg.querySelector('[data-cone]');
    var sight = svg.querySelector('[data-sight]');
    var xg = svg.querySelector('[data-x]');
    var xl = xg.querySelectorAll('line');
    var chips = {};
    svg.querySelectorAll('[data-ch]').forEach(function (c) { chips[c.getAttribute('data-ch')] = c; });

    var CAM = { x: +(host.getAttribute('data-cam-x') || 450), y: +(host.getAttribute('data-cam-y') || 200) };
    host._setCam = function (x, y) { CAM.x = x; CAM.y = y; };
    var MEET = { x: 260, y: 150 };
    var L1 = 92, L2 = 82;
    var CUBE = 24, JAW_LEN = 28, JAW_CLOSED = 16, JAW_OPEN = 30, SEAT = 12, JAW_BACK = 4;
    var per = 9000;

    function ease(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
    function clamp01(k) { return k < 0 ? 0 : k > 1 ? 1 : k; }
    function lerpP(p, q, k) { return { x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k }; }

    function ik(m, T) {
      var dx = T.x - m.S.x, dy = T.y - m.S.y, raw = Math.hypot(dx, dy) || 1;
      var d = Math.min(Math.max(raw, Math.abs(L1 - L2) + 1), L1 + L2 - 1);
      var base = Math.atan2(dy, dx);
      var c = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d);
      var a1 = base - m.dir * Math.acos(Math.min(1, Math.max(-1, c)));
      return {
        E: { x: m.S.x + L1 * Math.cos(a1), y: m.S.y + L1 * Math.sin(a1) },
        W: { x: m.S.x + dx * d / raw, y: m.S.y + dy * d / raw }
      };
    }

    function drawArm(m, T, open) {
      var s = ik(m, T);
      m.upper.setAttribute('d', 'M' + m.S.x + ',' + m.S.y + ' L' + s.E.x.toFixed(1) + ',' + s.E.y.toFixed(1));
      m.fore.setAttribute('d', 'M' + s.E.x.toFixed(1) + ',' + s.E.y.toFixed(1) + ' L' + s.W.x.toFixed(1) + ',' + s.W.y.toFixed(1));
      m.elbow.setAttribute('cx', s.E.x.toFixed(1)); m.elbow.setAttribute('cy', s.E.y.toFixed(1));
      var sp = JAW_CLOSED + open * (JAW_OPEN - JAW_CLOSED);
      var back = s.W.x - m.dirX * JAW_BACK, tip = s.W.x + m.dirX * JAW_LEN;
      m.grip.setAttribute('d',
        'M' + back.toFixed(1) + ',' + (s.W.y - sp).toFixed(1) + ' L' + tip.toFixed(1) + ',' + (s.W.y - sp).toFixed(1) +
        ' M' + back.toFixed(1) + ',' + (s.W.y + sp).toFixed(1) + ' L' + tip.toFixed(1) + ',' + (s.W.y + sp).toFixed(1) +
        ' M' + back.toFixed(1) + ',' + (s.W.y - sp).toFixed(1) + ' L' + back.toFixed(1) + ',' + (s.W.y + sp).toFixed(1));
      s.jawSpan = sp; s.jawBack = back; s.jawTip = tip;
      return s;
    }

    function segInt(p1, p2, p3, p4) {
      var d = (p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y);
      if (Math.abs(d) < 1e-6) return null;
      var ua = ((p4.x - p3.x) * (p1.y - p3.y) - (p4.y - p3.y) * (p1.x - p3.x)) / d;
      var ub = ((p2.x - p1.x) * (p1.y - p3.y) - (p2.y - p1.y) * (p1.x - p3.x)) / d;
      if (ua < 0 || ua > 1 || ub < 0 || ub > 1) return null;
      return { x: p1.x + ua * (p2.x - p1.x), y: p1.y + ua * (p2.y - p1.y) };
    }

    // wrist position that seats the cube exactly at MEET for a given arm
    function seatTarget(m) { return { x: MEET.x - m.dirX * SEAT, y: MEET.y }; }

    function frame(t) {
      var fwd = t < .5, u = (t * 2) % 1;
      var giver = fwd ? A : B, taker = fwd ? B : A;

      // approach 0-.34 | exchange .34-.54 | retreat .54-.88 | dwell .88-1
      var kIn = ease(clamp01(u / .34));
      var kOut = ease(clamp01((u - .54) / .34));
      var reach = kIn * (1 - kOut);
      var giverT = lerpP(giver.rest, seatTarget(giver), reach);
      var takerT = lerpP(taker.rest, seatTarget(taker), reach);

      // jaws cross over during the exchange: taker closes as giver opens
      var close = ease(clamp01((u - .36) / .16));       // taker 1 -> 0 (open -> closed)
      var release = ease(clamp01((u - .42) / .16));     // giver 0 -> 1 (closed -> open)
      var giverOpen = release * (1 - ease(clamp01((u - .80) / .18)));
      var takerOpen = 1 - close;

      var sg = drawArm(giver, giverT, giverOpen);
      var st = drawArm(taker, takerT, takerOpen);
      var sa = fwd ? sg : st, sb = fwd ? st : sg;

      // cube: carried in by the giver, pinned through the exchange, carried out by the taker
      var O;
      if (u < .34)      O = { x: sg.W.x + giver.dirX * SEAT, y: sg.W.y };
      else if (u < .54) O = { x: MEET.x, y: MEET.y };
      else              O = { x: st.W.x + taker.dirX * SEAT, y: st.W.y };
      obj.setAttribute('x', (O.x - CUBE / 2).toFixed(1));
      obj.setAttribute('y', (O.y - CUBE / 2).toFixed(1));

      var holding = u >= .34 && u < .54;

      sight.setAttribute('x1', CAM.x); sight.setAttribute('y1', CAM.y);
      sight.setAttribute('x2', O.x.toFixed(1)); sight.setAttribute('y2', O.y.toFixed(1));
      var ang = Math.atan2(O.y - CAM.y, O.x - CAM.x), sp = 8.5 * Math.PI / 180;
      var R = Math.hypot(O.x - CAM.x, O.y - CAM.y) + 26;
      cone.setAttribute('d', 'M' + CAM.x + ',' + CAM.y +
        ' L' + (CAM.x + R * Math.cos(ang - sp)).toFixed(1) + ',' + (CAM.y + R * Math.sin(ang - sp)).toFixed(1) +
        ' L' + (CAM.x + R * Math.cos(ang + sp)).toFixed(1) + ',' + (CAM.y + R * Math.sin(ang + sp)).toFixed(1) + ' Z');

      // Any manipulator between the camera and the object blocks the view.
      // At the exchange both arms cluster on the cube, which is exactly when
      // B needs to see it — so the test covers both, not just arm A.
      var hit = null;
      [sa, sb].forEach(function (s) {
        [1, -1].forEach(function (k) {
          hit = hit || segInt(CAM, O, { x: s.jawBack, y: s.W.y + s.jawSpan * k },
                                       { x: s.jawTip,  y: s.W.y + s.jawSpan * k });
        });
        hit = hit || segInt(CAM, O, s.E, s.W);
      });
      host.classList.toggle('occ', !!hit);
      if (hit) [[-9, -9, 9, 9], [9, -9, -9, 9]].forEach(function (c, i) {
        xl[i].setAttribute('x1', (hit.x + c[0]).toFixed(1)); xl[i].setAttribute('y1', (hit.y + c[1]).toFixed(1));
        xl[i].setAttribute('x2', (hit.x + c[2]).toFixed(1)); xl[i].setAttribute('y2', (hit.y + c[3]).toFixed(1));
      });

      function set(key, cls, txt) {
        var c = chips[key]; if (!c) return;
        c.setAttribute('class', 'hch' + (cls ? ' ' + cls : ''));
        c.querySelector('[data-chv]').textContent = txt;
      }
      set('vision', hit ? 'bad' : 'ok', hit ? 'Occluded' : 'Clear');
      ['contact', 'grip', 'tactile'].forEach(function (key) {
        set(key, holding ? 'ok' : '', holding ? 'Live' : '\u2014');
      });
    }

    host._frameAt = function (t) { frame(t); return host.classList.contains('occ'); };
    if (RM) { frame(.42); return; }
    (function tick(ts) {
      if (host.classList.contains('live')) frame((ts % per) / per);
      raf(tick);
    })(0);
  });

  /* ---------- fleet memory ------------------------------------------
     A unit fails, the episode travels to the shared hub, and the prior is
     pushed back out to every other unit. Each cycle a different unit fails. */
  document.querySelectorAll('[data-fleet]').forEach(function (host) {
    var svg = host.querySelector('svg');
    if (!svg) return;
    var N = svg.querySelectorAll('[data-node]').length;
    var nodes = [], spokes = [], outs = [];
    for (var i = 0; i < N; i++) {
      nodes.push(svg.querySelector('[data-node="' + i + '"]'));
      spokes.push(svg.querySelector('[data-spoke="' + i + '"]'));
      outs.push(svg.querySelector('[data-out="' + i + '"]'));
    }
    var inDot = svg.querySelector('[data-in]');
    var status = svg.querySelector('[data-status]');
    var count = svg.querySelector('[data-count]');
    var HUB = { x: 260, y: 158 };
    var pos = nodes.map(function (n) {
      var m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(n.getAttribute('transform'));
      return { x: +m[1], y: +m[2] };
    });
    var per = 6200, shared = 0, cycle = -1;

    function ease(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
    function put(dot, a, b, k) {
      dot.setAttribute('cx', (a.x + (b.x - a.x) * k).toFixed(1));
      dot.setAttribute('cy', (a.y + (b.y - a.y) * k).toFixed(1));
    }
    function reset() {
      nodes.forEach(function (n) { n.classList.remove('fail', 'learn'); });
      spokes.forEach(function (s) { s.classList.remove('hot'); });
      outs.forEach(function (d) { d.classList.remove('on'); });
      inDot.classList.remove('on');
      host.classList.remove('pulse');
    }

    function frame(t, c) {
      if (c !== cycle) { cycle = c; reset(); }
      var k = c % N;                                  // which unit fails this cycle

      if (t < .16) {                                  // 1 — the failure
        nodes[k].classList.add('fail');
        status.setAttribute('class', 'flt__st warn');
        status.textContent = 'Unit ' + (k + 1) + ' — grasp failed';
      } else if (t < .42) {                           // 2 — episode travels to the hub
        var u = ease((t - .16) / .26);
        inDot.classList.add('on');
        spokes[k].classList.add('hot');
        put(inDot, pos[k], HUB, u);
        status.setAttribute('class', 'flt__st warn');
        status.textContent = 'Pooling episode to shared memory';
      } else if (t < .52) {                           // 3 — hub absorbs it
        inDot.classList.remove('on');
        host.classList.add('pulse');
        if (!nodes[k].dataset.counted) {
          nodes[k].dataset.counted = '1'; shared++; count.textContent = shared;
        }
        status.setAttribute('class', 'flt__st');
        status.textContent = 'Prior written — episodic + motor';
      } else if (t < .82) {                           // 4 — pushed out to everyone else
        host.classList.remove('pulse');
        var v = ease((t - .52) / .30);
        for (var j = 0; j < N; j++) {
          if (j === k) continue;
          outs[j].classList.add('on');
          spokes[j].classList.add('hot');
          put(outs[j], HUB, pos[j], v);
          if (v > .92) nodes[j].classList.add('learn');
        }
        status.setAttribute('class', 'flt__st');
        status.textContent = 'Distributing to ' + (N - 1) + ' units';
      } else {                                        // 5 — the fleet has the prior
        outs.forEach(function (d) { d.classList.remove('on'); });
        spokes.forEach(function (s) { s.classList.remove('hot'); });
        for (var m = 0; m < N; m++) if (m !== k) nodes[m].classList.add('learn');
        status.setAttribute('class', 'flt__st ok');
        status.textContent = 'Fleet updated — failure will not repeat';
      }
    }

    host._frameAt = function (t) { frame(t % 1, Math.floor(t)); };
    if (RM) { frame(.9, 0); return; }
    (function tick(ts) {
      if (host.classList.contains('live')) {
        nodes.forEach(function (n) { if (Math.floor(ts / per) !== cycle) delete n.dataset.counted; });
        frame((ts % per) / per, Math.floor(ts / per));
      }
      raf(tick);
    })(0);
  });

  /* ---------- memory map --------------------------------------------
     The robot walks a closed route; reaching a place is what triggers
     recall of what is stored there. Bounds reveal as the fleet observes. */
  document.querySelectorAll('[data-memmap]').forEach(function (host) {
    var svg = host.querySelector('svg');
    if (!svg) return;
    var bot = svg.querySelector('[data-bot]');
    var status = svg.querySelector('[data-status]');
    var count = svg.querySelector('[data-count]');
    var bounds = svg.querySelectorAll('[data-bound]');
    var items = [].slice.call(svg.querySelectorAll('[data-item]')).map(function (g) {
      var m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(g.getAttribute('transform'));
      return { g: g, x: +m[1], y: +m[2], seen: false,
               name: g.querySelector('.mm__lb').textContent };
    });
    var pts = svg.querySelector('.mm__route').getAttribute('points').trim().split(/\s+/)
      .map(function (s) { var p = s.split(','); return { x: +p[0], y: +p[1] }; });

    // arc-length table so the robot moves at constant speed, not per-segment
    var segs = [], total = 0;
    for (var i = 0; i < pts.length; i++) {
      var a2 = pts[i], b2 = pts[(i + 1) % pts.length];
      var L = Math.hypot(b2.x - a2.x, b2.y - a2.y);
      segs.push({ a: a2, b: b2, L: L, at: total }); total += L;
    }
    function along(d) {
      d = ((d % total) + total) % total;
      for (var i = 0; i < segs.length; i++) {
        var s = segs[i];
        if (d <= s.at + s.L) {
          var k = (d - s.at) / s.L;
          return { x: s.a.x + (s.b.x - s.a.x) * k, y: s.a.y + (s.b.y - s.a.y) * k,
                   hx: s.b.x - s.a.x, hy: s.b.y - s.a.y };
        }
      }
      var l = segs[segs.length - 1];
      return { x: l.b.x, y: l.b.y, hx: 1, hy: 0 };
    }

    var per = 17000, RANGE = 46, entries = 0, lastLap = -1;

    function frame(t) {
      var lap = Math.floor(t);
      if (lap !== lastLap) {                 // new lap: forget the "seen" flags
        lastLap = lap;
        items.forEach(function (it) { it.seen = false; });
      }
      var u = t % 1;
      var p = along(u * total);
      bot.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ') rotate(' +
        (Math.atan2(p.hy, p.hx) * 180 / Math.PI + 90).toFixed(1) + ')');

      var near = null, best = 1e9;
      items.forEach(function (it) {
        var d = Math.hypot(it.x - p.x, it.y - p.y);
        var on = d < RANGE;
        it.g.classList.toggle('on', on);
        if (on && d < best) { best = d; near = it; }
        if (on && !it.seen) { it.seen = true; entries++; count.textContent = entries; }
      });

      if (near) {
        status.setAttribute('class', 'mm__st hit');
        status.textContent = 'Recall — ' + near.name;
      } else {
        status.setAttribute('class', 'mm__st');
        status.textContent = 'Traversing — no recall';
      }

      // learnt bounds accrue over the first lap and stay
      bounds.forEach(function (b3, i) { b3.classList.toggle('on', t > 0.12 + i * 0.16); });
    }

    host._frameAt = function (t) { frame(t); };
    if (RM) { frame(0.62); return; }
    (function tick(ts) {
      if (host.classList.contains('live')) frame(ts / per);
      raf(tick);
    })(0);
  });

  /* ---------- mail CTAs ---------------------------------------------
     mailto: only works if the OS/browser has a mail handler registered, and
     plenty don't — the click then silently does nothing. Let the mailto try
     first; if the window never loses focus, fall back to copying the address
     so the button always does something the user can see. */
  (function () {
    var mails = document.querySelectorAll('a[href^="mailto:"]');
    if (!mails.length) return;
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    var hideT;

    function say(msg, pick) {
      toast.textContent = msg;
      toast.classList.add('on');
      toast.classList.toggle('pick', !!pick);   // couldn't copy: let them select it
      clearTimeout(hideT);
      hideT = setTimeout(function () { toast.classList.remove('on', 'pick'); }, pick ? 6000 : 2600);
    }

    function copy(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(function () { return true; },
                                                        function () { return legacy(text); });
      }
      return Promise.resolve(legacy(text));
    }
    function legacy(text) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch (e) { return false; }
    }

    mails.forEach(function (a2) {
      var addr = a2.getAttribute('href').replace(/^mailto:/i, '').split('?')[0];
      if (!a2.getAttribute('title')) a2.setAttribute('title', 'Email ' + addr);
      a2.addEventListener('click', function () {
        var left = false;
        var onBlur = function () { left = true; };
        addEventListener('blur', onBlur);
        setTimeout(function () {
          removeEventListener('blur', onBlur);
          if (left || document.hidden) return;       // a mail client took over
          copy(addr).then(function (ok) {
            say(ok ? 'Copied ' + addr : addr, !ok);
          });
        }, 700);
      });
    });
  })();

  /* ---------- lead-capture modal ---------- */
  (function () {
    var modal = document.getElementById('leadModal');
    if (!modal) return;
    var form = document.getElementById('leadForm');
    var openers = document.querySelectorAll('[data-open-modal="leadModal"]');
    var closers = modal.querySelectorAll('[data-modal-close]');
    var lastFocus = null;

    function open(e) {
      lastFocus = e && e.currentTarget;
      modal.classList.add('on');
      modal.setAttribute('aria-hidden', 'false');
      document.documentElement.classList.add('no-scroll');
      var first = form.querySelector('input, textarea');
      if (first) first.focus();
    }
    function close() {
      modal.classList.remove('on');
      modal.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('no-scroll');
      if (lastFocus) lastFocus.focus();
    }

    openers.forEach(function (b) { b.addEventListener('click', open); });
    closers.forEach(function (b) { b.addEventListener('click', close); });
    addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('on')) close();
    });
    modal.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = [].filter.call(
        modal.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'),
        function (el) { return !el.disabled && el.offsetParent !== null; }
      );
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    });

    // form submit (Firestore write + mailto fallback) is wired in
    // LeadModal.js, which needs its own client-side effect for the
    // Firebase imports
  })();
  }, []);

  return null;
}
