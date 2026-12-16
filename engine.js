// Motion engine. The whole deck is one timeline: paint(T) is a pure function of T, so any beat can be
// jumped to, rewound or rushed and always lands on the same picture. `now` drives only looping things.
(() => {
  'use strict';
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), mix = (a, b, p) => a + (b - a) * p;
  function bez(x1, y1, x2, y2) {
    const N = 256, tab = new Float32Array(N + 1);
    const f = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
    for (let i = 0; i <= N; i++) {
      let lo = 0, hi = 1; const x = i / N;
      for (let k = 0; k < 26; k++) { const m = (lo + hi) / 2; if (f(x1, x2, m) < x) lo = m; else hi = m; }
      tab[i] = f(y1, y2, (lo + hi) / 2);
    }
    return (p) => { if (p <= 0) return 0; if (p >= 1) return 1; const q = p * N, i = q | 0; return tab[i] + (tab[i + 1] - tab[i]) * (q - i); };
  }
  const E = {
    out: bez(.16, 1, .3, 1), soft: bez(.22, .8, .24, 1), cam: bez(.66, 0, .18, 1), io: bez(.5, 0, .2, 1),
    in: bez(.5, 0, .86, .5), ui: bez(.3, 0, .15, 1), lin: (p) => p
  };
  const DEF = { x: 0, y: 0, z: 0, yp: 0, s: 1, sx: 1, sy: 1, r: 0, rx: 0, ry: 0, o: 1, cx: 960, cy: 540, k: 0, ct: 0, cr: 0, cb: 0, cl: 0, crad: 0, p: 0 };
  const hex = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mixHex = (a, b, q) => { const x = hex(a), y = hex(b); return '#' + [0, 1, 2].map((i) => Math.round(mix(x[i], y[i], q)).toString(16).padStart(2, '0')).join(''); };
  const els = new Map(), list = [], fxs = [], flags = [], shows = [], lives = [], swaps = new Map();
  let B = 0, beatEnd = 0;
  const $ = (q) => (typeof q === 'string' ? document.querySelector(q) : q);
  const $$ = (q) => (typeof q === 'string' ? [...document.querySelectorAll(q)] : Array.isArray(q) ? q.map($) : [q]);
  function need(q, who) { const a = $$(q); if (!a.length || a.some((e) => !e)) throw new Error(who + ': nothing matches ' + q); return a; }

  function rec(el) {
    let r = els.get(el);
    if (!r) { r = { el, base: {}, tr: {}, cam: el.hasAttribute('data-cam'), last: {} }; els.set(el, r); list.push(r); }
    return r;
  }
  function val(r, p, T) {
    const a = r.tr[p], v = p in r.base ? r.base[p] : DEF[p];
    if (!a) return v;
    let s = null;
    for (let i = a.length - 1; i >= 0; i--) if (a[i].t0 <= T) { s = a[i]; break; }
    if (!s) return v;
    if (T >= s.t1) return s.to;
    const q = s.e((T - s.t0) / (s.t1 - s.t0));
    return typeof s.to === 'string' ? mixHex(s.from, s.to, q) : mix(s.from, s.to, q);
  }
  // set(el, props): value before anything moves it. to(el, props, at, dur, ease): `at` is seconds into this beat.
  function set(q, props) { for (const el of need(q, 'set')) { const r = rec(el); for (const p in props) if (r.tr[p]) throw new Error('set after to: ' + q + '.' + p); Object.assign(r.base, props); } }
  function to(q, props, at = 0, d = .9, e = 'out') {
    const ease = typeof e === 'function' ? e : E[e];
    if (!ease) throw new Error('no ease ' + e);
    for (const el of need(q, 'to')) {
      const r = rec(el), t0 = B + at;
      for (const p in props) {
        const a = r.tr[p] || (r.tr[p] = []), prev = a[a.length - 1];
        if (prev && prev.t0 > t0 + 1e-6) throw new Error('out of order: ' + (el.id || el.className) + '.' + p + ' at ' + t0.toFixed(2));
        const from = val(r, p, t0); if (d > 0 && typeof from !== typeof props[p]) throw new Error('no start value: ' + (el.id || el.className) + '.' + p);
        a.push({ t0, t1: t0 + d, from, to: props[p], e: ease });
      }
    }
    beatEnd = Math.max(beatEnd, B + at + d);
  }
  const jump = (q, props, at = 0) => to(q, props, at, 0, 'lin');
  // fx(fn, at, dur, ease): fn(progress 0..1) whenever progress changes
  function fx(fn, at, d, e = 'lin') { fxs.push({ fn, t0: B + at, t1: B + at + d, e: typeof e === 'function' ? e : E[e], last: -1 }); beatEnd = Math.max(beatEnd, B + at + d); }
  function flag(q, cls, at, until) { for (const el of need(q, 'flag')) flags.push({ el, cls, t0: B + at, t1: until == null ? Infinity : B + until }); beatEnd = Math.max(beatEnd, B + at); }
  function unflag(q, cls, at) { for (const el of need(q, 'unflag')) { const f = flags.filter((x) => x.el === el && x.cls === cls).pop(); f.t1 = B + at; } }
  function text(q, str, at) {
    const el = need(q, 'text')[0]; let s = swaps.get(el);
    if (!s) swaps.set(el, s = { el, base: el.innerHTML, a: [], last: el.innerHTML });
    s.a.push({ t: B + at, str }); beatEnd = Math.max(beatEnd, B + at);
  }
  function show(q, at, until) {
    for (const el of need(q, 'show')) {
      let s = shows.find((x) => x.el === el); if (!s) shows.push(s = { el, a: [], on: null });
      s.a.push([B + at, until == null ? Infinity : B + until]);
    }
  }
  function hide(q, at) { for (const el of need(q, 'hide')) { const s = shows.find((x) => x.el === el); if (!s) throw new Error('hide before show ' + q); s.a[s.a.length - 1][1] = B + at; } }
  function live(q, fn) { for (const el of need(q, 'live')) lives.push({ el, fn }); }

  const beats = [];
  function beat(id, fn, pad = .05) {
    const start = beatEnd; B = start; fn();
    const end = Math.max(beatEnd + pad, start + .1); beatEnd = end; beats.push({ id, start, end: end - .002 });   // hold just short of the next beat, so its first changes never show early
  }

  function progress(f, T) { if (f.t1 === f.t0) return T >= f.t0 ? 1 : 0; return clamp((T - f.t0) / (f.t1 - f.t0)); }
  const SIZES = [['w', 'width', 'px'], ['h', 'height', 'px'], ['rad', 'borderRadius', 'px'], ['bg', 'backgroundColor', ''], ['col', 'color', '']];
  function paint(T, now) {
    for (const s of shows) { const on = s.a.some((w) => T >= w[0] - 1e-6 && T < w[1]); if (on !== s.on) { s.on = on; s.el.style.display = on ? '' : 'none'; } }
    for (const s of swaps.values()) { let v = s.base; for (const x of s.a) if (x.t <= T + 1e-6) v = x.str; if (v !== s.last) { s.last = v; s.el.innerHTML = v; } }
    const want = new Map();
    for (const f of flags) { let m = want.get(f.el); if (!m) want.set(f.el, m = {}); m[f.cls] = m[f.cls] || (T >= f.t0 - 1e-6 && T < f.t1); }
    for (const [el, m] of want) for (const c in m) if (el.classList.contains(c) !== m[c]) el.classList.toggle(c, m[c]);
    for (const f of fxs) { const p = progress(f, T); if (p !== f.last) { f.last = p; f.fn(f.e(p), p); } }
    for (const r of list) {
      const v = {}, st = r.el.style, L = r.last;
      for (const p in r.base) v[p] = val(r, p, T);
      for (const p in r.tr) if (!(p in v)) v[p] = val(r, p, T);
      let tf = '';
      if (r.cam) {
        const z = Math.exp(v.k || 0), x = 'cx' in v ? v.cx : 960, y = 'cy' in v ? v.cy : 540;
        tf = 'translate(' + (960 - x * z + (v.x || 0)).toFixed(2) + 'px,' + (540 - y * z + (v.y || 0)).toFixed(2) + 'px) scale(' + z.toFixed(5) + ')';
      } else {
        if (v.rx || v.ry || v.z) tf = 'translate3d(' + (v.x || 0).toFixed(2) + 'px,' + (v.y || 0).toFixed(2) + 'px,' + (v.z || 0).toFixed(2) + 'px)';
        else if (v.x || v.y) tf = 'translate(' + (v.x || 0).toFixed(2) + 'px,' + (v.y || 0).toFixed(2) + 'px)';
        if (v.yp) tf += ' translateY(' + v.yp.toFixed(2) + '%)';
        if (v.rx) tf += ' rotateX(' + v.rx.toFixed(3) + 'deg)';
        if (v.ry) tf += ' rotateY(' + v.ry.toFixed(3) + 'deg)';
        if (v.r) tf += ' rotate(' + v.r.toFixed(3) + 'deg)';
        const s0 = 's' in v ? v.s : 1, sx = s0 * ('sx' in v ? v.sx : 1), sy = s0 * ('sy' in v ? v.sy : 1);
        if (sx !== 1 || sy !== 1) tf += ' scale(' + sx.toFixed(5) + ',' + sy.toFixed(5) + ')';
      }
      tf = tf || 'none';
      if (L.tf !== tf) { L.tf = tf; st.transform = tf; }
      if ('o' in v) { const o = v.o <= .002 ? 0 : v.o >= .998 ? 1 : +v.o.toFixed(3); if (L.o !== o) { L.o = o; st.opacity = o; st.visibility = o === 0 ? 'hidden' : ''; } }
      for (const a of SIZES) if (a[0] in v) { const t = typeof v[a[0]] === 'number' ? v[a[0]].toFixed(2) + a[2] : v[a[0]]; if (L[a[0]] !== t) { L[a[0]] = t; st[a[1]] = t; } }
      if ('cl' in v || 'ct' in v || 'cr' in v || 'cb' in v) {
        const t = 'inset(' + [v.ct, v.cr, v.cb, v.cl].map((n) => (n || 0).toFixed(1) + 'px').join(' ') + ' round ' + (v.crad || 0).toFixed(1) + 'px)';
        if (L.clip !== t) { L.clip = t; st.clipPath = t; }
      }
      if ('p' in v && L.p !== v.p) { L.p = v.p; st.setProperty('--p', v.p.toFixed(4)); }
    }
    for (const l of lives) if (l.el.offsetParent !== null) l.fn(now, T, l.el);
  }
  const read = (q, p, T) => val(rec($(q)), p, T);
  // layout position of a point in an element, relative to an ancestor, ignoring every transform
  function at(q, anc, fx_ = .5, fy = .5) {
    let e = $(q); const a = $(anc); if (!e || !a) throw new Error('at: ' + q + ' / ' + anc);
    let x = e.offsetWidth * fx_, y = e.offsetHeight * fy;
    while (e && e !== a) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    if (e !== a) throw new Error('at: ' + q + ' is not inside ' + anc);
    return [x, y];
  }
  window.M = {
    E, $, $$, set, to, jump, fx, flag, unflag, text, show, hide, live, beat, beats, paint, read, at, clamp, mix,
    extend(t) { beatEnd = Math.max(beatEnd, B + t); }, get total() { return beatEnd; }, get B() { return B; }, rec
  };
})();
