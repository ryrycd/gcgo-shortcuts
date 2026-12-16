// The 41 beats. Times are seconds from the tap. Each beat first clears what was there, then brings in the new thing.
window.buildScenes = () => {
  'use strict';
  const { set, to, jump, fx, flag, unflag, text, show, hide, live, beat, read, at, clamp, E, $, $$ } = M, U = window.UI;
  $('#stage').innerHTML = U.html;
  const el = () => document.createElement('i'), GREEN = '#006341', GOLD = '#f6b42c', INK = '#13201a', GINK = '#2e2100', INK3 = '#8d9891', WHITE = '#ffffff', RED = '#c93a2c';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

  // ---------- small helpers ----------
  $$('.sRep .v, #sRep .v').forEach((e) => { e.innerHTML = U.words(e.textContent); });
  set('.w > i', { yp: 125 });
  const W = (q) => (typeof q === 'string' ? $$(q) : [q]).flatMap((e) => [...e.querySelectorAll('.w > i')]);
  const rise = (q, t, st = .055, d = 1.05) => W(q).forEach((e, i) => { try { jump(e, { yp: 125 }, 0); } catch (_) { /* already moving in this beat */ } jump(e, { yp: 125 }, t); to(e, { yp: 0 }, t + i * st, d, 'out'); });
  const leave = (q, t, st = .018, d = .42) => W(q).forEach((e, i) => to(e, { yp: -125 }, t + i * st, d, 'in'));
  const come = (q, t, y = 70, d = 1.0, st = 0) => $$(q).forEach((e, i) => { try { jump(e, { o: 0 }, 0); } catch (_) { /* already cued earlier in this beat */ } jump(e, { y, o: 0 }, t); to(e, { y: 0 }, t + i * st, d, 'out'); to(e, { o: 1 }, t + i * st, d * .45, 'soft'); });
  const gone = (q, t, y = -60, d = .4, st = 0) => $$(q).forEach((e, i) => { to(e, { y }, t + i * st, d, 'in'); to(e, { o: 0 }, t + i * st, d * .9, 'in'); });
  const R = (q, cx, cy, w, h, rad, t, d, e = 'cam') => to(q, { x: cx - w / 2, y: cy - h / 2, w, h, rad }, t, d, e);
  const FULL = [960, 540, 2900, 1900, 150];
  const cam = (cx, cy, k, t, d = 1.1, e = 'cam') => to('#world', { cx, cy, k }, t, d, e);
  const camNow = (t) => { const T = M.B + t; return { cx: read('#world', 'cx', T), cy: read('#world', 'cy', T), z: Math.exp(read('#world', 'k', T)) }; };
  const toStage = (p, t) => { const c = camNow(t); return [960 + (p[0] - c.cx) * c.z, 540 + (p[1] - c.cy) * c.z]; };

  // the student's cursor. It lives in page coordinates while the camera is on the page, in screen coordinates elsewhere
  const C = el(); set(C, { wx: 960, wy: 540, wm: 1, s: 1, o: 0 });
  live('#cur', (now, T, e) => {
    const o = read(C, 'o', T), s = read(C, 's', T); let x = read(C, 'wx', T), y = read(C, 'wy', T);
    if (read(C, 'wm', T)) { const z = Math.exp(read('#world', 'k', T)); x = 960 + (x - read('#world', 'cx', T)) * z; y = 540 + (y - read('#world', 'cy', T)) * z; }
    e.style.opacity = o; e.style.transform = `translate(${(x - 6).toFixed(1)}px,${(y - 4).toFixed(1)}px) scale(${s.toFixed(3)})`;
  });
  const curOn = (p, t, wm = 1) => { jump(C, { wx: p[0], wy: p[1], wm }, t); to(C, { o: 1 }, t, .25, 'soft'); };
  const curOff = (t) => to(C, { o: 0 }, t, .25, 'soft');
  const move = (p, t, d = .85) => { to(C, { wx: p[0] }, t, d, 'ui'); to(C, { wy: p[1] }, t, d, 'io'); };
  const press = (t, target, s = .965) => { to(C, { s: .84 }, t - .1, .1, 'ui'); to(C, { s: 1 }, t + .03, .4, 'out'); if (target) { to(target, { s }, t - .06, .08, 'ui'); to(target, { s: 1 }, t + .05, .45, 'out'); } };

  // every click a student makes leaves a gold dot that flies down and gets counted
  const DOT = $$('.dot'); set('.dot', { o: 0 });
  const fly = (i, from, dest, t, d = .75) => { jump(DOT[i], { x: from[0], y: from[1], s: .2, o: 1 }, t); to(DOT[i], { s: 1.7 }, t, .18, 'out'); to(DOT[i], { x: dest[0] }, t + .12, d, 'io'); to(DOT[i], { y: dest[1] }, t + .12, d, 'cam'); to(DOT[i], { s: 1 }, t + .4, .5, 'io'); };
  const T1 = { x: 530, y: 964 }, slot1 = (i) => [T1.x + 303 + i * 36, T1.y + 44];
  const T2 = { x: 650, y: 964 }, slot2 = [T2.x + 409, T2.y + 44];
  const click1 = (i, p, t, target) => { press(t, target); const T = M.B + t; fly(i, toStage([read(C, 'wx', T), read(C, 'wy', T)], t), slot1(i), t); };

  // the green status pill: what the extension is doing right now
  const ST = $('#status'), STX = $('#status .tx'), stW = {}; set(ST, { x: 960, y: 48, w: 84, h: 84, rad: 42, o: 0 }); set(STX, { y: 0, o: 1 });
  const stHTML = (s) => `<b></b><span>${s}</span>`;
  const measure = (s) => { if (!stW[s]) { STX.innerHTML = stHTML(s); stW[s] = STX.offsetWidth; STX.innerHTML = ''; } return stW[s]; };
  const status = (s, t, first) => {
    const w = measure(s);
    if (first) { text(STX, stHTML(s), t); jump(ST, { x: 960 - 42, w: 84, o: 0, y: 8 }, t); jump(STX, { y: 0, o: 0 }, t); to(ST, { o: 1, y: 48 }, t, .5, 'out'); to(ST, { x: 960 - w / 2, w }, t + .08, .7, 'out'); to(STX, { o: 1 }, t + .2, .3, 'soft'); return; }
    to(STX, { y: -50, o: 0 }, t - .2, .2, 'in'); text(STX, stHTML(s), t); jump(STX, { y: 46 }, t); to(STX, { y: 0, o: 1 }, t, .5, 'out'); to(ST, { x: 960 - w / 2, w }, t - .08, .6, 'ui');
  };
  const statusOff = (t) => { to(ST, { y: -160 }, t, .5, 'in'); to(ST, { o: 0 }, t + .3, .2, 'in'); };

  // ---------- the line: one wave for everything we hear ----------
  function wave(cv, n, tr, o = {}) {
    const cw = cv.offsetWidth, ch = cv.offsetHeight, q = o.q || 1.5; cv.width = cw * q; cv.height = ch * q; const g = cv.getContext('2d'), gap = cw / n, bw = gap * (o.fill || .46);
    let lastKey = '';
    live(cv, (now, T) => {
      const ring = read(tr, 'ring', T), voice = read(tr, 'voice', T), amp = read(tr, 'amp', T), col = read(tr, 'col', T), alpha = read(tr, 'al', T);
      const key = ring + voice + amp < .003 ? col + alpha : ''; if (key && key === lastKey) return; lastKey = key;
      g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, cw, ch); g.fillStyle = col; g.globalAlpha = alpha;
      const rt = (now % 2.7), ron = clamp(rt / .18) * clamp((1.45 - rt) / .25);
      const syl = .3 + .7 * Math.pow(.5 + .5 * Math.sin(now * 4.3 + Math.sin(now * 1.55) * 2.2), 1.4);
      for (let i = 0; i < n; i++) {
        const u = (i + .5) / n, tp = Math.pow(Math.sin(Math.PI * u), .8);
        const a = ring * ron * (.42 + .2 * Math.sin(i * .95) + .16 * Math.sin(now * 10 - i * .6)) + voice * syl * (.16 + .9 * Math.abs(Math.sin(i * .47 + now * 3.1) * Math.sin(i * .19 - now * 1.9 + 1)));
        const h = Math.max(bw, ch * .94 * amp * a * tp);
        g.beginPath(); g.roundRect(i * gap + (gap - bw) / 2, (ch - h) / 2, bw, h, bw / 2); g.fill();
      }
      g.globalAlpha = 1;
    });
  }
  const WV = el(); set(WV, { ring: 0, voice: 0, amp: 1, al: 1, col: GREEN }); set('#wave', { y: 530, o: 0 }); wave($('#wave'), 76, WV);

  // signature of each kind of answer, drawn left to right as it plays
  const KIND = {
    vm(u, r) { return u < .7 ? .25 + .7 * r : u > .8 && u < .9 ? -1 : 0; },
    cut(u, r) { return u < .46 ? .25 + .7 * r : 0; },
    bad(u, r) { return u < .12 ? .45 : u < .15 ? 0 : u < .27 ? .66 : u < .3 ? 0 : u < .42 ? .9 : u < .5 ? 0 : u < .86 ? .2 + .4 * r : 0; },
    screen(u, r) { const k = (u * 7) % 1; return u < .72 && k < .72 ? .34 + .3 * (Math.floor(u * 7) % 2) : 0; },
    none(u) { const k = (u * 4) % 1; return k < .5 ? .5 : 0; },
    person(u, r) { return u < .13 ? .35 + .6 * r : u > .34 && u < .52 ? .3 + .65 * r : u > .72 && u < .94 ? .3 + .6 * r : 0; },
    step(u, r) { return u < .34 ? .22 + .55 * r : u > .41 && u < .47 ? -1 : u > .54 && u < .97 ? .25 + .7 * r : 0; }
  };
  function sig(cv, kind, colour) {
    const cw = cv.offsetWidth, ch = cv.offsetHeight, q = 1.6, n = Math.round(cw / 15), gap = cw / n, bw = 7; cv.width = cw * q; cv.height = ch * q;
    const g = cv.getContext('2d'), r = rnd(kind.length * 977 + 31), A = Array.from({ length: n }, (_, i) => KIND[kind]((i + .5) / n, .35 + .65 * Math.abs(Math.sin(i * .62 + 1)) * (.55 + .45 * r())));
    return (p) => {
      g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, cw, ch); const head = p * (n + 8);
      for (let i = 0; i < n; i++) {
        const on = clamp((head - i) / 5), a = A[i] === -1 ? .62 : A[i], e = 1 - Math.pow(1 - on, 3), h = Math.max(bw, ch * .95 * a * e), u = (i + .5) / n;
        g.fillStyle = on > 0 ? (typeof colour === 'function' ? colour(u, A[i]) : colour) : '#cdd6d0';
        g.beginPath(); g.roundRect(i * gap + (gap - bw) / 2, (ch - h) / 2, bw, h, bw / 2); g.fill();
      }
    };
  }

  // ---------- starting positions ----------
  const P = (q) => at(q, '#world');
  for (const p of ['#pA', '#pB', '#pC']) { set(p + ' .drop', { o: 0, sy: .96 }); }
  set('#world', { cx: 960, cy: 522, k: -.105 }); set('#tilt', { rx: 46, y: 1500 }); set('#veil', { o: 0 }); set('#startcall', { o: 0, s: .95 });
  set('#fgr', { o: 0 }); set('#fg', { o: 0 }); for (const q of ['#fg', '#fgr']) set(q, { x: 960 - 280, y: 890 - 52, w: 560, h: 104, rad: 52 }); set('#fg', { bg: WHITE });
  set('#ty1', { x: T1.x, y: 1300 }); set('#mk', { x: 680, y: 1300 }); set('#ty2', { x: T2.x, y: 1300 }); set('.ts', { o: 0, y: 24 }); set('.tile', { o: 0, s: .5 });

  const ph1 = P('#pA .p1'), shotPh = [915, ph1[1] + 14, .42];
  const sc = $('#startcall'); sc.style.left = (shotPh[0] - 250) + 'px'; sc.style.top = (shotPh[1] - 62) + 'px';
  const dl = $('#dialer'); dl.style.left = (shotPh[0] - 380) + 'px'; dl.style.top = (shotPh[1] - 256) + 'px';
  const tplI = P('#pA .tpl .inp'), ttlI = P('#pA .ttl .inp'), finB = P('#pA .fin');
  const shotForm = [915, (tplI[1] + finB[1]) / 2 + 22, .42];
  const dockH = $('#dC').offsetHeight, shotDock = [1262, 300 + dockH / 2 + 26, .4], dialC = P('#dC .dial'), dialB = P('#dB .dial');
  $('#dB').style.top = (dialC[1] - dialB[1] + 300) + 'px'; const dialB2 = P('#dB .dial');

  // ================================================================== 0 title
  beat('title', () => {
    rise('.ti', .25, .09, 1.2); to('.ts', { o: 1, y: 0 }, .85, 1, 'out');
    to('#fg', { o: 1 }, 1.15, .4, 'soft'); flag('#fg', 'sh', 0); rise('#fT .tc', 1.3);
    to('#wave', { o: 1 }, 1.0, .5, 'soft'); to(WV, { ring: 1 }, 1.0, .5, 'soft');
  });
  // ================================================================== 1 she picks up
  beat('answer', () => {
    unflag('#fg', 'sh', .3);
    leave('#fT .tc', 0); leave('.ti', .05); to('.ts', { o: 0 }, 0, .25, 'in');
    to(WV, { ring: 0 }, 0, .25, 'soft'); to('#fg', { bg: GOLD }, .1, .25, 'soft'); R('#fg', ...FULL, .28, 1.15);
    to(WV, { col: GINK }, .5, .3, 'soft'); to('#wave', { y: 560 }, .4, 1.1, 'cam'); to(WV, { voice: 1 }, 1.05, .6, 'soft');
    rise('.qm', .95, .1, 1.15);
  });
  // ================================================================== 2 the shift
  for (const r of $$('#wall .row')) if (r.dataset.r !== '3') { const d = r.firstElementChild, k = +r.dataset.r, dir = k % 2 ? 1 : -1; live(d, (now) => { d.style.transform = `translateX(calc(-50% + ${(dir * 110 * Math.sin(now * .09 + k)).toFixed(2)}px))`; }); }
  beat('shift', () => {
    show('#sWall', 0); jump('#wall', { s: 3.4, o: 0 }, 0); to('#wall', { s: 1 }, 0, 1.5, 'cam'); to('#wall', { o: 1 }, .3, .45, 'soft');
    to(WV, { voice: 0 }, 0, .3, 'soft'); to('#wave', { o: 0 }, .05, .3, 'in'); to('.qm', { s: .3, y: 110 }, 0, .9, 'cam'); to('.qm', { o: 0 }, .1, .4, 'in');
    R('#fg', 960, 540, 470, 100, 50, 0, 1.5); rise('.tw', 1.05);
  });
  // ================================================================== 3 the promise
  beat('promise', () => {
    $$('#wall .row').forEach((r) => { const k = +r.dataset.r; if (k === 3) { to(r.children[0], { x: -1500 }, .05, .8, 'in'); to(r.children[1], { x: 1500 }, .05, .8, 'in'); } else to(r, { x: (k % 2 ? 1 : -1) * 2600 }, Math.abs(k - 3) * .05, .85, 'in'); });
    hide('#sWall', 1.1); leave('.tw', .15);
    jump('#fgr', { x: 725, y: 490, w: 470, h: 100, rad: 50, o: 1 }, .4); R('#fgr', 960, 407, 1260, 204, 102, .45, 1.1); R('#fg', 960, 673, 1260, 204, 102, .45, 1.1);
    rise('.pr1', 1.15, .05); rise('.pr2', 1.5, .05);
  });

  // ================================================================== 4 the page today
  beat('page', () => {
    const up = -1150; to('#fgr', { y: 305 + up }, 0, .75, 'in'); to('.pr1', { y: up }, 0, .75, 'in'); to('#fg', { y: 571 + up }, .05, .75, 'in'); to('.pr2', { y: up }, .05, .75, 'in');
    show('#pA', 0); to('#tilt', { y: 0, rx: 0 }, .45, 1.8, 'soft'); to('#mk', { y: T1.y }, 1.7, .9, 'out');
  });
  beat('dial-today', () => {
    cam(...shotPh, 0, 1.25); to('#mk', { y: 1300 }, 0, .5, 'in'); to('#ty1', { y: T1.y }, .5, .9, 'out'); curOn([shotPh[0] + 420, shotPh[1] + 250], .55); move([ph1[0] + 40, ph1[1] + 8], .85, 1.0); click1(0, ph1, 2.0, '#pA .p1');
    to('#veil', { o: .5 }, 2.1, .4, 'soft'); to('#startcall', { o: 1 }, 2.15, .22, 'soft'); to('#startcall', { s: 1 }, 2.15, .55, 'out');
    const y = P('#startcall .yes'); move([y[0] + 10, y[1] + 6], 2.7, .85); click1(1, y, 3.75, '#startcall .yes'); to('#startcall', { o: 0, s: .97 }, 3.95, .22, 'in'); to('#veil', { o: 0 }, 3.95, .35, 'soft');
  });
  const WD = el(); set(WD, { ring: 0, voice: 0, amp: 1, al: 1, col: '#55625b' }); wave($('#dialer canvas'), 58, WD, { q: 2 });
  const GREET = 'Hi, you’ve reached Maya Collins. I can’t come to the phone right now, so please leave me a message and I’ll call you back.'.split(' ');
  beat('listen-today', () => {
    show('#dialer', 0); jump('#dialer', { x: 1250 }, 0); to('#veil', { o: .72 }, 0, .6, 'soft'); to('#dialer', { x: 0 }, 0, 1.0, 'out'); move([shotPh[0] + 455, shotPh[1] + 200], .1, 1.0);
    to(WD, { ring: 1 }, .5, .3, 'soft'); to(WD, { ring: 0 }, 2.7, .2, 'soft'); text('#dialer .st', 'Connected', 2.8); to(WD, { voice: 1 }, 2.9, .3, 'soft');
    fx((p) => { const s = Math.round(p * 31); $('#dialer .tm').textContent = '0:' + String(s).padStart(2, '0'); }, 1.0, 6.9);
    fx((p) => { $('#dialer .cp').textContent = GREET.slice(0, Math.round(p * GREET.length)).join(' '); }, 3.0, 4.5);
    const h = P('#dialer .hu'), x = P('#dialer .x'); move([h[0] + 8, h[1] + 8], 6.7, .9); click1(2, h, 7.9, '#dialer .hu');
    to(WD, { voice: 0 }, 7.95, .25, 'soft'); text('#dialer .st', 'Call ended', 8.0); move([x[0] + 2, x[1] + 4], 8.3, .85); click1(3, x, 9.35, '#dialer .x');
    move([shotPh[0] + 450, shotPh[1] + 190], 9.7, .9); to('#dialer', { x: 1250 }, 9.55, .7, 'in'); hide('#dialer', 10.3); to('#veil', { o: 0 }, 9.7, .6, 'soft');
  });
  // a person typing: uneven, a little slower at numbers and dashes
  const R1 = rnd(88), cum = [0]; for (const ch of U.TITLE) cum.push(cum[cum.length - 1] + .65 + .7 * R1() + (/[\d:\-]/.test(ch) ? .7 : 0) + (ch === ' ' ? .25 : 0));
  const typed = (p) => { const v = p * cum[cum.length - 1]; let i = 0; while (i < U.TITLE.length && cum[i + 1] <= v + 1e-9) i++; return i; };
  beat('title-today', () => {
    cam(...shotForm, 0, 1.2); move([ttlI[0] - 330, ttlI[1] + 8], .35, 1.0); click1(4, [ttlI[0] - 330, ttlI[1]], 1.5); flag('#pA .ttl .inp', 'gold', 1.5, 9.3); move([ttlI[0] - 200, ttlI[1] + 130], 2.0, .9);
    fx((p) => { const k = typed(p); $('#pA .tt').innerHTML = U.TITLE.slice(0, k) + (p > 0 && p < 1 ? '<span class="caret"></span>' : ''); $('#ty1 .b').textContent = k + ' characters'; }, 1.9, 7.3);
  });
  beat('template-today', () => {
    const drop = '#pA .drop', o = (i) => { const q = at('#pA .o' + i, '#world'); return [q[0] - 260 + i * 12, q[1] + 8]; };
    move([tplI[0] - 180, tplI[1] + 8], 0, .8); click1(5, [tplI[0] - 180, tplI[1]], .95, null); flag('#pA .tpl .inp', 'gold', .95, 4.9);
    to(drop, { o: 1 }, 1.0, .18, 'soft'); to(drop, { sy: 1 }, 1.0, .4, 'out');
    move(o(1), 1.35, .6); flag('#pA .o1', 'hov', 1.7, 2.3); move(o(2), 2.1, .4); flag('#pA .o2', 'hov', 2.3, 2.9); move(o(5), 2.7, .55); flag('#pA .o5', 'hov', 3.0, 3.75); move(o(4), 3.55, .45); flag('#pA .o4', 'hov', 3.75, 5);
    click1(6, o(4), 4.4, null); text('#pA .tv', `<span style="color:#26302c">${U.TP[4]}</span>`, 4.5); to(drop, { o: 0, sy: .97 }, 4.55, .2, 'in'); text('#pA .ta', 'Called to ask for support of Madison Hall. No answer.', 4.7);
    move([finB[0] + 20, finB[1] + 10], 4.85, 1.0); click1(7, finB, 6.1, '#pA .fin'); text('#pA .fl1', 'Finalized', 6.3); curOff(6.7);
  });
  beat('count-today', () => {
    to('#tilt', { y: 1500, rx: 26 }, 0, 1.1, 'cam'); hide('#pA', 1.15); to('#ty1', { y: 1300 }, .35, .55, 'in'); show('#sCount', 0);
    for (let i = 0; i < 8; i++) { to(DOT[i], { x: 240 + 54 + i * 142 }, .15 + i * .04, 1.05, 'cam'); to(DOT[i], { y: 270 }, .15 + i * .04, 1.05, 'cam'); to(DOT[i], { s: 4.9 }, .15 + i * .04, 1.05, 'cam'); }
    rise('#sCount .l1', 1.0); rise('#sCount .l2', 2.5); rise('#sCount .l3', 4.6);
  });

  // ================================================================== where it breaks
  set('#sRep .v', { col: INK });
  beat('flaw-repeat', () => {
    for (const i of [1, 2, 3]) leave('#sCount .l' + i, (i - 1) * .05); for (let i = 0; i < 8; i++) { to(DOT[i], { y: -200 }, .1 + i * .025, .55, 'in'); jump(DOT[i], { o: 0 }, .9); } hide('#sCount', .9);
    show('#sRep', .35); come('#sRep .a .k', .6, 30); rise('#sRep .a .v', .65, .08, 1.1); come('#sRep .b .k', .95, 30); rise('#sRep .b .v', 1.0, .08, 1.1);
    to('#sRep .b', { y: -310 }, 2.4, 1.2, 'cam'); to('#sRep .b .k', { o: 0 }, 2.4, .3, 'in'); text('#sRep .a .k', 'Preferred and Cell', 3.3); to('#sRep .v', { col: RED }, 3.35, .35, 'soft');
    rise('#sRep .c', 3.5);
  });
  beat('flaw-template', () => {
    for (const q of ['.a .v', '.b .v', '.c']) leave('#sRep ' + q, 0); to('#sRep .k', { o: 0 }, 0, .25, 'in'); hide('#sRep', .6);
    show('#sCarry', .3); jump('#sCarry .q2', { x: 2000 }, .3); jump('#sCarry .q1, #sCarry .tc0', { y: 1100 }, .3); to('#sCarry .q1', { y: 0 }, .35, 1.1, 'out'); to('#sCarry .tc0', { y: 0 }, .42, 1.1, 'out');
    to('#sCarry .q1', { x: -2000 }, 2.0, 1.25, 'cam'); to('#sCarry .q2', { x: 0 }, 2.0, 1.25, 'cam'); set('#sCarry .tc0', { bg: '#eaf2fa', col: '#0b5ca8' });
    to('#sCarry .tc0', { bg: '#fbe3df', col: RED }, 3.35, .35, 'soft'); to('#sCarry .em', { p: 1 }, 3.5, .6, 'out'); rise('#sCarry .c', 3.6);
  });
  beat('flaw-gift', () => {
    to('#sCarry .q2, #sCarry .tc0', { y: -1000 }, 0, .65, 'in'); leave('#sCarry .c', 0); hide('#sCarry', .7);
    show('#sGift', .4); jump('#sGift .note', { y: -500 }, .4); jump('#sGift .gc', { y: 700 }, .4); $$('#sGift .gc').forEach((g, i) => to(g, { y: 0 }, .5 + i * .1, 1.05, 'out'));
    to('#sGift .note', { y: 0 }, 1.7, 1.0, 'out'); rise('#sGift .c1', 2.7);
  });

  // ================================================================== the reveal
  { const pg = $('#pA').cloneNode(true); pg.removeAttribute('id'); pg.style.cssText = 'transform:scale(.625);transform-origin:0 0;border-radius:0;box-shadow:none'; const d = pg.querySelector('.drop'); d.remove(); $('.exP').appendChild(pg);
    const L = $$('.exL > div'), put = (d2, q) => { const c = at(q, '#world'), e = $(q), k = .625, m = 7; d2.style.left = (c[0] - e.offsetWidth / 2) * k - m + 'px'; d2.style.top = (c[1] - e.offsetHeight / 2) * k - m + 'px'; d2.style.width = e.offsetWidth * k + 2 * m + 'px'; d2.style.height = e.offsetHeight * k + 2 * m + 'px'; };
    put(L[0], '#pA .tpl .inp'); put(L[1], '#pA .ttl .inp'); put(L[2], '#pA .phones'); L[2].style.width = '430px'; }
  beat('layer', () => {
    leave('#sGift .c1', 0); to('#sGift .note', { y: -500 }, 0, .55, 'in'); $$('#sGift .gc').forEach((g, i) => to(g, { y: 700 }, i * .05, .6, 'in')); hide('#sGift', .75);
    jump('#fgr', { x: 840, y: 420, w: 240, h: 240, rad: 58, o: 0, s: .5 }, .55); to('#fgr', { o: 1 }, .55, .2, 'soft'); to('#fgr', { s: 1 }, .55, .8, 'out'); to('.tile', { o: 1 }, .55, .2, 'soft'); to('.tile', { s: 1 }, .55, .8, 'out');
    R('#fgr', ...FULL, 1.5, 1.1); to('.tile', { s: 1.5 }, 1.5, .5, 'cam'); to('.tile', { o: 0 }, 1.6, .28, 'in'); rise('.rv', 2.15, .1, 1.2);
    leave('.rv', 4.1); to('#fgr', { y: -2300 }, 4.2, 1.15, 'cam');
    show('#sEx', 3.6); set('.exw', { rx: 56, r: -40, x: 80, y: 30, s: .94 }); jump('.exL', { z: 620, o: 0 }, 3.6); to('.exw', { rx: 52, r: -27 }, 4.2, 3.2, 'soft'); to('.exL', { o: 1 }, 4.9, .4, 'soft'); to('.exL', { z: 5 }, 5.1, 1.9, 'cam');
    rise('.t1', 5.0); rise('.t2', 6.1); come('#sEx .t3', 6.8, 30);
  });
  beat('gold-green', () => {
    to('.exw', { x: 1500 }, 0, .8, 'in'); leave('#sEx .t1', 0); leave('#sEx .t2', .05); to('#sEx .t3', { o: 0 }, 0, .3, 'in'); hide('#sEx', .85);
    show('#sSplit', .4);
    // start as one tidy block of jobs, all the same white, then split into the student's and the extension's
    const all = $$('#sSplit .pill'), order = [4, 0, 7, 10, 5, 2, 11, 8, 1, 6, 13, 9, 3, 12, 14].filter((i) => i < all.length).map((i) => all[i]), rows = [[]]; let w = 0;
    const size = (p) => { const k = p.classList.contains('sj') ? 100 / p.offsetHeight : 1; return { k, w: p.offsetWidth * k }; };
    for (const p of order) { const q = size(p).w; if (w + q > 1480) { rows.push([]); w = 0; } rows[rows.length - 1].push(p); w += q + 26; }
    rows.forEach((row, ri) => { const tot = row.reduce((s, p) => s + size(p).w, 0) + 26 * (row.length - 1); let x = 960 - tot / 2; const y = 540 + (ri - (rows.length - 1) / 2) * 130;
      row.forEach((p, ci) => { const c = at(p, '#sSplit'), q = size(p), g = p.classList.contains('sj'), sx = x + q.w / 2 - c[0], i = all.indexOf(p); x += q.w + 26; set(p, { bg: WHITE, col: '#55625b' });
        jump(p, { x: sx, y: y - c[1] + 1000, s: q.k }, .4); to(p, { y: y - c[1] }, .5 + ri * .1 + ci * .03, 1.05, 'out');
        const t = g ? 3.0 + i * .08 : 3.0 + (i - 4) * .025; to(p, { x: 0, s: 1 }, t, 1.15, 'cam'); to(p, { y: 0 }, t, 1.15, 'cam'); to(p, { bg: g ? GOLD : GREEN, col: g ? GINK : WHITE }, g ? t + .1 : 5.7 + (i - 4) * .06, .35, 'soft'); }); });
    rise('#sSplit .h1', 3.7); rise('#sSplit .h2', 5.6);
  });

  // ================================================================== the same call, with shortcuts
  for (const e of $$('#pC .rail, #pB .rail')) e.style.visibility = 'hidden';
  set('#dC, #dB', { x: 1100 }); for (const d of ['#dC', '#dB']) { set(d + ' .l2', { y: 120, o: 0 }); set(d + ' em', { o: 0, x: 30 }); }
  beat('ready', () => {
    leave('#sSplit .h1', 0); leave('#sSplit .h2', 0); $$('#sSplit .sj').forEach((p, i) => to(p, { x: -1100 }, i * .04, .6, 'in')); $$('#sSplit .ej').forEach((p, i) => to(p, { x: 1300 }, i * .018, .6, 'in')); hide('#sSplit', .85);
    show('#pC', .4); show('#dC', .4); jump('#tilt', { rx: 40, y: 1500 }, .4); jump('#world', { cx: 960, cy: 522, k: -.105 }, .4); to('#tilt', { rx: 0, y: 0 }, .5, 1.5, 'soft');
    cam(...shotDock, 1.6, 1.4); to('#dC', { x: 0 }, 1.9, 1.15, 'out'); to('#veil', { o: .84 }, 1.9, .9, 'soft'); to('#dC .ok1', { o: 1, x: 0 }, 3.1, .6, 'out');
    to('#dC .rn, #dC .rep s', { o: .34 }, 3.6, .35, 'soft'); to('#dC .ok2', { o: 1, x: 0 }, 3.7, .6, 'out');
  });
  beat('press', () => {
    cam(1440, 300 + dockH / 2 + 32, .5, 0, 1.4); to('#ty2', { y: T2.y }, .5, .9, 'out'); curOn([dialC[0] + 330, dialC[1] + 190], .6); move([dialC[0] + 60, dialC[1] + 14], 1.0, 1.1); press(2.5, '#dC .dial', .97); fly(8, toStage([dialC[0] + 60, dialC[1] + 14], 2.5), slot2, 2.5);
    to('#dC .l1', { y: -120, o: 0 }, 2.6, .3, 'in'); to('#dC .l2', { y: 0, o: 1 }, 2.8, .6, 'out'); text('#ty2 .b', '1 click', 3.3); curOff(3.2);
  });
  const LN = $$('.lane'), sigs = LN.map((l, i) => sig(l.querySelector('canvas'), U.LANES[i][0], i === 4 ? GOLD : GREEN));
  LN.forEach((l) => { set(l.querySelector('.nm'), { col: '#a3ada7' }); set(l.querySelector('.do'), { o: 0, x: -24 }); });
  beat('detect', () => {
    show('#sLanes', 0); jump('#sLanes .sheet', { y: 1520 }, 0); to('#sLanes .sheet', { y: 0 }, 0, 1.0, 'cam'); to('#ty2', { y: 1300 }, 0, .5, 'in'); to(DOT[8], { y: 1400 }, 0, .5, 'in'); hide('#pC', 1.05); hide('#dC', 1.05); jump('#veil', { o: 0 }, 1.1);
    rise('#sLanes .hd', .75); const at5 = [3.4, 4.9, 6.9, 9.4, 10.9];
    LN.forEach((l, i) => { jump(l, { y: 70, o: 0 }, 0); to(l, { y: 0 }, .8 + i * .07, 1, 'out'); to(l, { o: 1 }, .8 + i * .07, .5, 'soft'); const t = at5[i]; fx(sigs[i], t, 1.15, 'io'); to(l.querySelector('.nm'), { col: INK }, t, .35, 'soft'); to(l.querySelector('.do'), { o: 1 }, t + .75, .3, 'soft'); to(l.querySelector('.do'), { x: 0 }, t + .75, .7, 'out'); });
    come('#sLanes .nr', 14, 24);
  });
  const vmA = sig($('#sVm .a1'), 'cut', GREEN), vmB = sig($('#sVm .b1'), 'step', (u) => (u < .37 ? '#8d9891' : u < .5 ? GREEN : GOLD)); set('#sVm .a2, #sVm .b2', { o: 0, x: -30 }); set('#sVm .b3', { o: 0 });
  beat('voicemail', () => {
    leave('#sLanes .hd', 0); to('#sLanes .nr', { o: 0 }, 0, .3, 'in'); LN.forEach((l, i) => gone(l, i * .03, i ? 90 : -90, .4)); show('#sVm', .2); rise('#sVm .a0', .4); come('#sVm .a1', .4, 50); fx(vmA, .9, 3.2, 'lin'); to('#sVm .a2', { o: 1 }, 2.7, .25, 'soft'); to('#sVm .a2', { x: 0 }, 2.7, .8, 'out');
    rise('#sVm .b0', 4.7); come('#sVm .b1', 4.8, 50); fx(vmB, 5.5, 6.6, 'lin'); to('#sVm .b3', { o: 1 }, 8.2, .3, 'soft'); to('#sVm .b2', { o: 1 }, 9.6, .3, 'soft'); to('#sVm .b2', { x: 0 }, 9.6, .8, 'out');
  });
  { const t = $('#pC .tt'); t.innerHTML = U.TITLE_H; set(t, { cr: 1200, ct: -20, cb: -20 }); t.style.display = 'block'; }
  $('#pC .tv').innerHTML = '<span style="color:#26302c">' + U.TP[5] + '</span>'; set('#bl', { o: 0 });
  beat('report', () => {
    show('#pC', 0); jump('#world', { cx: shotForm[0], cy: shotForm[1] - 34, k: shotForm[2] }, 0); hide('#sVm', 1.0); to('#sVm', { y: 1520 }, 0, 1.05, 'cam'); to('#sLanes .sheet', { y: 1520 }, 0, 1.05, 'cam'); hide('#sLanes', 1.05);
    status('Filling in the title', 1.5, true); flag('#pC .ttl .inp', 'green', 2.0, 3.8); to('#pC .tt', { cr: 0 }, 2.1, 1.4, 'io');
    status('Wrong template left over', 4.1); text('#pC .tv', `<span style="color:var(--red)">${U.TP[5]}</span>`, 4.1);
    status('Finding the right one', 5.4); flag('#pC .tpl .inp', 'green', 5.4, 9.9);
    // BLDG lifts out of the title, the list opens under it, and it lands on BUILDING
    const b0 = at('#pC .bld', '#world'), bw = $('#pC .bld').offsetWidth, mk = $('#pC .o4 mark'), m0 = at(mk, '#world'), mw = mk.offsetWidth;
    flag('#pC .bld', 'lit', 5.4, 10); jump('#bl', { x: b0[0] - bw / 2, y: b0[1] - 17, w: bw, s: 1, o: 0 }, 5.6); jump('#bl', { o: 1 }, 5.7); to('#bl', { y: b0[1] - 17 - 22, s: 1.5 }, 5.7, .6, 'out');
    to('#pC .drop', { o: 1 }, 6.0, .18, 'soft'); to('#pC .drop', { sy: 1 }, 6.0, .45, 'out'); [0, 1, 2, 3].forEach((i) => flag('#pC .o' + i, 'scan', 6.4 + i * .17, 6.4 + (i + 1) * .17)); flag('#pC .o4', 'scan', 7.08, 12);
    to('#bl', { x: m0[0] - mw / 2, y: m0[1] - 17, w: mw, s: 1 }, 7.0, .95, 'cam'); text('#bl', 'BUILDING', 7.62); flag('#pC .o4', 'lit', 7.95, 9.0); jump('#bl', { o: 0 }, 8.0); status('BLDG matches BUILDING', 7.8);
    flag('#pC .o4', 'pick', 9.0, 12); text('#pC .tv', `<span style="color:#26302c">${U.TP[4]}</span>`, 9.2); to('#pC .drop', { o: 0, sy: .97 }, 9.25, .22, 'in'); text('#pC .ta', 'Called to ask for support of Madison Hall. No answer.', 9.5);
    status('Finalizing', 9.9); to('#pC .fin', { s: .965 }, 10.2, .1, 'ui'); to('#pC .fin', { s: 1 }, 10.35, .45, 'out'); set('#pC .fin', { bg: '#0b5ca8' }); to('#pC .fin', { bg: GREEN }, 10.25, .25, 'soft'); text('#pC .fl1', `<span style="display:flex;align-items:center;gap:10px">${U.check(24, 3)}Finalized</span>`, 10.4); status('Contact report filed', 10.9);
  });
  beat('next-person', () => {
    status('Opening the next task', .2); show('#pB', 0); show('#dB', 0); jump('#pB', { y: 1600 }, 0); to('#pB', { y: 0 }, .35, 1.3, 'cam'); cam(...shotDock, .35, 1.3); hide('#pC', 1.7);
    to('#dB', { x: 0 }, 1.35, 1.1, 'out'); to('#veil', { o: .84 }, 1.35, .9, 'soft'); to('#dB .ok1', { o: 1, x: 0 }, 2.2, .6, 'out'); statusOff(2.3); jump('#ty2', { y: 1300 }, 0); jump(DOT[8], { x: slot2[0], y: slot2[1] + 348, o: 1, s: 1 }, 0); to('#ty2', { y: T2.y }, 1.9, .9, 'out'); to(DOT[8], { y: slot2[1] }, 1.9, .9, 'out');
  });

  // ================================================================== a person
  beat('person', () => {
    to('#ty2', { y: 1300 }, 0, .5, 'in'); to(DOT[8], { y: slot2[1] + 348 }, 0, .5, 'in'); jump(DOT[8], { o: 0 }, .6);
    cam(1440, 300 + dockH / 2 + 10, .5, 0, 1.2); curOn([dialB2[0] + 330, dialB2[1] + 190], .2); move([dialB2[0] + 60, dialB2[1] + 14], .5, .9); press(1.6, '#dB .dial', .97); to('#dB .l1', { y: -120, o: 0 }, 1.7, .3, 'in'); to('#dB .l2', { y: 0, o: 1 }, 1.9, .6, 'out'); curOff(2.1); 
    const c = toStage(dialB2, 3.9), z = camNow(3.9).z, w = $('#dB .dial').offsetWidth * z, h = $('#dB .dial').offsetHeight * z;
    jump('#fg', { x: c[0] - w / 2, y: c[1] - h / 2, w, h, rad: h / 2, o: 1, bg: GOLD }, 3.9); R('#fg', ...FULL, 3.9, 1.1); hide('#pB', 5); hide('#dB', 5); jump('#veil', { o: 0 }, 5.1); jump('#tilt', { y: 1500 }, 5.1);
    jump('#wave', { y: 560 }, 3.9); jump(WV, { col: GINK, voice: 0 }, 3.9); to('#wave', { o: 1 }, 4.5, .4, 'soft'); to(WV, { voice: 1 }, 4.5, .5, 'soft'); rise('.qp', 4.45, .1, 1.15);
    status('Checking for a person', 4.9, true); status('It’s a person', 8.0); status('Check is off', 10.8); statusOff(13.4); rise('.nvr', 15.6, .05);
  });
  const NOTE = 'Great talk with Priya. She started a food company in Austin and wants to hear about alumni events there. She asked us to check back in January.';
  beat('own-report', () => {
    leave('.nvr', 0); show('#sOwn', 0); $('#sOwn').style.zIndex = 22; jump('.own', { x: 300, y: 150, o: 0 }, 0); leave('.qp', 0); to(WV, { voice: 0 }, 0, .3, 'soft'); to('#wave', { o: 0 }, .1, .3, 'in');
    R('#fg', 960, 500, 1320, 700, 60, .1, 1.2); to('#fg', { bg: WHITE }, .75, .5, 'soft'); flag('#fg', 'sh', .9); to('.own', { o: 1 }, 1.0, .4, 'soft');
    const r = rnd(5), cu = [0]; for (const ch of NOTE) cu.push(cu[cu.length - 1] + .7 + .6 * r() + (/[.,]/.test(ch) ? 2.4 : 0)); const tot = cu[cu.length - 1];
    fx((p) => { let i = 0; const v = p * tot; while (i < NOTE.length && cu[i + 1] <= v + 1e-9) i++; $('.own .note').innerHTML = NOTE.slice(0, i) + (p > 0 && p < 1 ? `<span class="caret" style="width:5px;background:${GOLD}"></span>` : ''); }, 1.5, 5.4);
    const f = at('.own .fin', '.own'); curOn([1500, 1010], 6.6, 0); move([300 + f[0] + 20, 150 + f[1] + 12], 6.8, .95); press(8.0, '.own .fin', .965); text('.own .fin', `<span style="display:flex;align-items:center;gap:16px">${U.check(40, 3)}Finalized</span>`, 8.15); curOff(8.6); status('Opening the next task', 8.7, true);
  });

  // ================================================================== texts, emails, gifts
  const BL = $$('#sMsg .blank').map((b) => { const u = b.querySelector('.u0'), v = b.querySelector('.v'); const wu = b.offsetWidth; v.style.right = 'auto'; const wv = v.offsetWidth; v.style.right = ''; set(b, { w: wu }); set(u, { o: 1 }); return { b, u, v, wv }; });
  const fill = (i, t) => { const { b, u, v, wv } = BL[i]; to(u, { o: 0 }, t, .18, 'in'); to(b, { w: wv + 2 }, t, .55, 'io'); rise(v, t + .05, 0, .75); };
  const pop = (q, t) => { jump(q, { y: 46, o: 0, s: .94 }, t); to(q, { y: 0, s: 1 }, t, .75, 'out'); to(q, { o: 1 }, t, .22, 'soft'); };
  beat('text', () => {
    set('#sMsg .k1, #sMsg .k2', { o: 0 }); show('#sMsg', 0); jump('#sMsg .m2', { y: 1100 }, 0); jump('#sMsg .m1', { y: 1100 }, 0); to('.own', { y: -1000 }, 0, .7, 'in'); to('#fg', { y: -1000 }, 0, .7, 'in'); unflag('#fg', 'sh', .75); hide('#sOwn', .75); status('Writing the text', .5); to('#sMsg .m1', { y: 0 }, .45, 1.1, 'out'); fill(0, 1.75); fill(1, 2.15); status('Sending', 3.0);
    to('#sMsg .m1', { s: .985 }, 3.15, .12, 'ui'); to('#sMsg .m1', { s: 1 }, 3.3, .5, 'out'); pop('#sMsg .k1', 3.4); pop('#sMsg .k2', 3.85);
    to('#sMsg .m1', { y: -1000 }, 5.0, .7, 'in'); gone('#sMsg .k1, #sMsg .k2', 5.0, 40, .3); status('Writing the email', 5.3); to('#sMsg .m2', { y: 0 }, 5.35, 1.1, 'out'); fill(2, 6.5); fill(3, 6.95); status('Sending', 7.8); to('#sMsg .m2', { s: .985 }, 7.95, .12, 'ui'); to('#sMsg .m2', { s: 1 }, 8.1, .5, 'out'); pop('#sMsg .k1', 8.2); pop('#sMsg .k2', 8.65); status('All set', 9.0);
  });
  beat('skip', () => {
    to('#sMsg .m2', { y: -1000 }, 0, .65, 'in'); gone('#sMsg .k1, #sMsg .k2', 0, 40, .3); statusOff(.05); hide('#sMsg', .7);
    show('#sSkip', .3); jump('#sSkip .s1', { x: -1100 }, .3); jump('#sSkip .s2w', { x: 1100 }, .3); to('#sSkip .s1', { x: 0 }, .4, 1.1, 'out'); to('#sSkip .s2w', { x: 0 }, .55, 1.1, 'out');
    to('#sSkip .s2', { rx: -90 }, 2.3, .8, 'in'); to('#sSkip .s2', { o: 0 }, 2.85, .2, 'in'); jump('#sSkip .s4, #sSkip .s3 .lab', { o: 0 }, .3); to('#sSkip .s4', { o: 1 }, 2.9, .4, 'soft'); to('#sSkip .s3 .lab', { o: 1 }, 2.95, .4, 'soft'); rise('#sSkip .s3', 3.0); rise('#sSkip .c', 3.35, .04);
  });
  beat('gift', () => {
    leave('#sSkip .s3', 0); to('#sSkip .s4, #sSkip .s3 .lab', { o: 0 }, 0, .3, 'in'); leave('#sSkip .c', 0); to('#sSkip .s1', { x: -1200 }, 0, .6, 'in'); hide('#sSkip', .65);
    show('#sGift', .35); jump('#sGift .note', { y: -500 }, .35); jump('#sGift .gc', { y: 700 }, .35); $$('#sGift .gc').forEach((g, i) => to(g, { y: 0 }, .45 + i * .08, 1.0, 'out')); to('#sGift .note', { y: 0 }, 1.9, 1.0, 'out');
    status('Found the gift', 3.7, true); $$('#sGift .gc').forEach((g, i) => { const t = 5.6 + i * .6; to(g, { y: -150, x: (1 - i) * 250, s: .5 }, t, .65, 'in'); to(g, { o: 0 }, t + .35, .3, 'in'); });
    to('#sGift .note', { y: 140 }, 7.3, 1.1, 'cam'); rise('#sGift .c2', 7.8); status('Cadence closed: Made a Gift', 10.6);
  });

  // ================================================================== side by side
  set('.rd', { s: 0 }); set('#sRace .nL, #sRace .nR', { o: 0, s: .7 });
  const ML = $$('#rL .rr[data-i="0"] .rd'), MR = $$('#rR .rr[data-i="0"] .rd'), listAt = (d, k) => { const r = d.offsetParent; return { x: (r.offsetLeft > 900 ? 1040 : 120) - r.offsetLeft - d.offsetLeft, y: 297 + k * 80 - r.offsetTop - d.offsetTop }; };
  beat('race-set', () => {
    statusOff(0); leave('#sGift .c2', 0); to('#sGift .note', { y: -500 }, .05, .55, 'in'); show('#sRace', .3); jump('#sRace .sheet', { y: 1520 }, .3); jump('#rbg', { y: 1500 }, .3); to('#sRace .sheet', { y: 0 }, .35, 1.0, 'cam'); to('#rbg', { y: 0 }, .5, 1.1, 'cam'); hide('#sGift', 1.4);
    jump('#sRace .simu, #sRace .rr > div:not(.rd)', { o: 0 }, .3); rise('#sRace .hL', 1.1); rise('#sRace .hR', 1.3); set('.sL8, .sR8', { col: '#8f9a94' });
    for (let k = 0; k < 8; k++) { come(`.sL8[data-k="${k}"]`, 1.5 + k * .06, 40, .9); come(`.sR8[data-k="${k}"]`, 1.65 + k * .06, 40, .9); jump(ML[k], listAt(ML[k], k), .3); jump(MR[k], listAt(MR[k], k), .3); }
    const tL = [5.2, 6.0, 8.3, 9.1, 10.6, 11.8, 12.6, 13.4], tR = [8.4, 8.75, 10.2, 10.35, 10.55, 10.75, 10.95, 11.2];
    for (let k = 0; k < 8; k++) { to(ML[k], { s: 1 }, tL[k], .45, 'out'); to(`.sL8[data-k="${k}"]`, { col: INK }, tL[k], .25, 'soft'); to(MR[k], { s: 1 }, tR[k], .45, 'out'); to(`.sR8[data-k="${k}"]`, { col: INK }, tR[k], .25, 'soft'); }
    curOn([700, 700], 4.0, 0); tL.forEach((t, k) => { move([152, 326 + k * 80], Math.max(4.2, t - .72), Math.min(.66, t - Math.max(4.2, t - .72))); press(t, null); }); curOff(13.9);
  });
  beat('race', () => {
    for (let k = 0; k < 8; k++) { gone(`.sL8[data-k="${k}"]`, k * .02, 0, .3); gone(`.sR8[data-k="${k}"]`, k * .02, 0, .3); to(ML[k], { x: 0, y: 0 }, .1 + k * .025, 1.0, 'cam'); to(MR[k], { x: 0, y: 0 }, .1 + k * .025, 1.0, 'cam'); }
    $$('#sRace .rr').forEach((r, i) => [...r.children].filter((e) => !e.classList.contains('rd')).forEach((e) => to(e, { o: 1 }, .75 + (i % 5) * .08, .5, 'soft'))); to('#sRace .simu', { o: 1 }, 1.6, .5, 'soft');
    const run = (side, t0, gap, wait, quick) => { let t = t0; U.RACE.forEach((r, i) => { if (!i) return; $$(`${side} .rr[data-i="${i}"] .rd`).forEach((d, k) => { to(d, { s: 1 }, t, .42, 'out'); t += (r[1] === 'Call' && k === 1) ? wait : quick ? (k === 0 && r[1] === 'Call' ? .1 : gap) : gap; }); t += quick ? .14 : .1; }); return t; };
    run('#rL', 2.4, .225, 1.1, false); run('#rR', 2.4, .05, .75, true);
  });
  beat('race-end', () => {
    to('#sRace .simu', { o: 0 }, 0, .3, 'in'); to('#sRace .rs', { o: 0 }, 0, .3, 'in'); let kL = 0, kR = 0;
    for (const side of ['#rL', '#rR']) $$(side + ' .rr').forEach((r, i) => { [...r.children].slice(0, 2).forEach((e) => to(e, { o: 0 }, 0, .3, 'in'));
      r.querySelectorAll('.rd').forEach((d, k) => { const gold = side === '#rL' || (k === 0 && i < 3); if (!gold) { to(d, { s: 0 }, .05 + k * .02, .35, 'in'); return; }
        const n = side === '#rL' ? kL++ : kR++, x0 = side === '#rL' ? 120 : 1040, px = x0 + (n % 13) * 56, py = 806 + Math.floor(n / 13) * 56, t = .2 + n * .012; to(d, { x: px - r.offsetLeft - d.offsetLeft }, t, 1.0, 'io'); to(d, { y: py - r.offsetTop - d.offsetTop }, t, 1.0, 'cam'); }); });
    for (const [n, u, t] of [['.nL', '.uL', 1.0], ['.nR', '.uR', 1.9]]) { to('#sRace ' + n, { s: 1 }, t, .9, 'out'); to('#sRace ' + n, { o: 1 }, t, .25, 'soft'); rise('#sRace ' + u, t + .25); }
  });
  beat('estimate', () => {
    for (const q of ['.hL', '.hR', '.uL', '.uR']) leave('#sRace ' + q, 0); gone('#sRace .nL, #sRace .nR', 0, -120, .45, .05); for (const d of $$('#sRace .rd')) to(d, { s: 0 }, .05, .35, 'in'); to('#rbg', { x: 1100 }, .1, .9, 'cam'); hide('#sRace', 1.1);
    show('#sEst', .4); rise('#sEst .e1', .7, .11, 1.2); rise('#sEst .e2', 1.4, .035); come('#sEst .e3', 2.4, 30);
  });

  // ================================================================== trust
  beat('trust', () => {
    leave('#sEst .e1', 0); leave('#sEst .e2', 0); to('#sEst .e3', { o: 0 }, 0, .3, 'in'); hide('#sEst', .75); show('#sTrust', .4); jump('#sTrust .t1, #sTrust .t2, #sTrust .t3', { o: 0 }, .4); set('#sTrust .pz', { o: 0, x: -26 });
    const slash = (a, b) => (p) => { for (const q of [a, b]) { const e = $('#sTrust ' + q); e.style.strokeDashoffset = 1 - p; e.style.opacity = p > 0 ? 1 : 0; } }, s1 = slash('.rsl1', '.rsl2'), s2 = slash('.lsl1', '.lsl2');
    come('#sTrust .t1', 1.6, 80); fx((p) => { s1(p); $('#sTrust .rdot').setAttribute('fill', p > .5 ? '#b9c3bd' : '#c93a2c'); }, 4.4, .55, 'io'); rise('#sTrust .x1', 3.6);
    come('#sTrust .t2', 14.6, 80); fx((p) => { s2(p); $$('#sTrust .tb').forEach((e) => e.setAttribute('fill', p > .5 ? '#b9c3bd' : GREEN)); }, 17.6, .55, 'io'); rise('#sTrust .x2', 15.4);
    come('#sTrust .t3', 20.6, 80); rise('#sTrust .x3', 21); to('#sTrust .kp', { y: 8 }, 22.4, .1, 'ui'); to('#sTrust .kp', { y: 0 }, 22.65, .4, 'out'); to('#sTrust .pz', { o: 1 }, 22.55, .2, 'soft'); to('#sTrust .pz', { x: 0 }, 22.55, .7, 'out');
  });
  set('#sLimit .lr', { o: 0, x: -30 });
  set('#sLimit .stk', { sx: 0 });
  beat('limits', () => {
    gone('#sTrust .t1, #sTrust .t2, #sTrust .t3', 0, -70, .4, .04); for (const i of [1, 2, 3]) leave('#sTrust .x' + i, i * .03); hide('#sTrust', .75);
    show('#sLimit', .4); jump('#sLimit .l1, #sLimit .l2', { y: 1000 }, .4); to('#sLimit .l1', { y: 0 }, .8, 1.1, 'out'); const b = at('#sLimit .nb', '#sLimit'); curOn([b[0] + 420, b[1] + 260], 4.6, 0); move([b[0] + 20, b[1] + 14], 5.0, 1.2); press(6.9, '#sLimit .nb', .965);
    to('#sLimit .nb', { o: 0 }, 7.1, .2, 'in'); to('#sLimit .lr', { o: 1, x: 0 }, 7.3, .7, 'out'); to('#sLimit .stk', { sx: 1 }, 7.1, .5, 'io'); to('#sLimit .q', { o: .42 }, 7.3, .4, 'soft'); rise('#sLimit .vmx', 7.4); curOff(7.6); to('#sLimit .l2', { y: 0 }, 10.0, 1.1, 'out'); rise('#sLimit .c', 13.2, .04);
  });
  beat('practice', () => {
    to('#sLimit .l1', { y: -1000 }, 0, .6, 'in'); to('#sLimit .l2', { y: -1000 }, .06, .6, 'in'); leave('#sLimit .c', 0); hide('#sLimit', .75);
    show('#sPrac', .4); set('#sPrac .sw', { bg: '#d3dad5' }); rise('#sPrac .p1', .6); come('#sPrac .sw', .8, 60); to('#sPrac .kn', { x: 130 }, 1.9, .55, 'ui'); to('#sPrac .sw', { bg: GREEN }, 1.95, .4, 'soft'); jump('#sPrac .pr', { o: 0 }, .4); $$('#sPrac .pr').forEach((p, i) => come(p, 2.3 + i * .12 + (i > 1 ? .5 : 0), 44));
  });

  // ================================================================== the beta
  beat('beta', () => {
    leave('#sPrac .p1', 0); gone('#sPrac .sw', 0, -60); gone('#sPrac .pr', 0, -40, .35, .03); hide('#sPrac', .7); show('#sBeta', .4); rise('#sBeta .h', .55, .08); jump('#sBeta .lg', { o: 0 }, .4); jump('#sBeta .nmr', { o: 0 }, .4);
    $$('#sBeta .br').forEach((r, i) => { come(r.querySelector('.nmr'), 1.2 + i * .1, 40); r.querySelectorAll('.sh').forEach((s, c) => { jump(s, { s: .5, o: 0 }, .4); const t = s.dataset.g === '1' ? 2.6 + c * .1 + i * .06 : 1.5 + c * .08 + i * .06; to(s, { s: 1 }, t, .75, 'out'); to(s, { o: 1 }, t, .2, 'soft'); }); }); come('#sBeta .lg', 3.4, 30); come('#sBeta .wk', 1.3, 24, .9, .15);
  });
  beat('measure', () => {
    leave('#sBeta .h', 0); gone('#sBeta .br', 0, -50, .4, .03); gone('#sBeta .lg', 0, -30); gone('#sBeta .wk', 0, -30); hide('#sBeta', .8); show('#sMeas', .45); jump('#sMeas .mh1, #sMeas .mh2, #sMeas .mr, #sMeas .bx', { o: 0 }, .45); come('#sMeas .mh1', .9, 30); come('#sMeas .mh2', 1.0, 30); come('#sMeas .mf', 4.2, 24);
    $$('#sMeas .mr').forEach((r, i) => { const t = .8 + i * .5; to(r, { o: 1 }, t, .3, 'soft'); rise(r, t); r.querySelectorAll('.bx').forEach((b, k) => { to(b, { o: 1 }, t + .3 + k * .12, .4, 'soft'); jump(b, { s: .9 }, .45); to(b, { s: 1 }, t + .3 + k * .12, .7, 'out'); }); });
  });
  beat('ask', () => {
    $$('#sMeas .mr').forEach((r, i) => leave(r, i * .02)); gone('#sMeas .mr', .1, 0, .35); gone('#sMeas .mh1, #sMeas .mh2, #sMeas .mf', 0, -30); hide('#sMeas', .75); show('#sAsk', .4);
    jump('#fg', { x: 150, y: 180, w: 1290, h: 196, rad: 98, o: 0, bg: GOLD, s: .8 }, 1.5); to('#fg', { o: 1 }, 1.5, .2, 'soft'); to('#fg', { s: 1 }, 1.5, .9, 'out'); rise('.a1', 1.75, .045); rise('#sAsk .a2', 5.2, .04); rise('#sAsk .a3', 9.8, .04);
  });
  beat('close', () => {
    curOn([1500, 620], 0, 0); move([860, 292], .1, .85); press(1.15, '#fg', .97); curOff(1.5); leave('#sAsk .a2', .9); leave('#sAsk .a3', .95); leave('.a1', 1.25); hide('#sAsk', 1.8);
    R('#fg', 960, 890, 560, 104, 52, 1.35, 1.05); rise('#fT .tc', 2.1); jump('#wave', { y: 360 }, .6); jump(WV, { col: GREEN, ring: 0, voice: 0 }, .6); to('#wave', { o: 1 }, 2.0, .4, 'soft'); to(WV, { ring: 1 }, 2.0, .4, 'soft');
    jump('.qm', { s: 1, y: 0, o: 1 }, .6); leave('#fT .tc', 4.5); to(WV, { ring: 0 }, 4.5, .25, 'soft'); R('#fg', ...FULL, 4.7, 1.15); to(WV, { col: GINK }, 4.95, .3, 'soft'); to('#wave', { y: 560 }, 4.8, 1.1, 'cam'); to(WV, { voice: 1 }, 5.45, .6, 'soft'); rise('.qm', 5.3, .1, 1.15);
  });
  beat('questions', () => {
    leave('.qm', 0); to(WV, { voice: 0 }, 0, .3, 'soft'); to('#wave', { o: 0 }, .1, .3, 'in'); jump('.pr1', { y: 206 }, 0); jump('.pr2', { y: 176 }, 0);
    jump('#fgr', { x: 330, y: 747, w: 1260, h: 204, rad: 102, o: 1, s: 1 }, .9); R('#fg', 960, 849, 1260, 204, 102, .1, 1.3); R('#fgr', 960, 613, 1260, 204, 102, 1.25, 1.0); rise('.qq', 1.1, 0, 1.2); rise('.pr2', 1.35, .04); rise('.pr1', 1.9, .04);
  });

  // ================================================================== backup
  beat('b-privacy', () => { leave('.qq', 0); leave('.pr1', 0); leave('.pr2', 0); to('#fg', { y: 1300 }, 0, .6, 'in'); to('#fgr', { y: -400 }, 0, .6, 'in'); jump('#fg', { o: 0 }, .7); jump('#fgr', { o: 0 }, .7); show('#sBk1', .4); jump('#sBk1 .bl', { o: 0 }, .4); rise('#sBk1 .h', .6); $$('#sBk1 .bl').forEach((b, i) => come(b, .9 + i * .12, 40)); });
  beat('b-keys', () => { leave('#sBk1 .h', 0); gone('#sBk1 .bl', 0, -30, .35); hide('#sBk1', .6); show('#sBk2', .4); jump('#sBk2 .bl', { o: 0 }, .4); rise('#sBk2 .h', .6); $$('#sBk2 .bl').forEach((b, i) => come(b, .9 + i * .12, 40)); });
  beat('b-setup', () => { leave('#sBk2 .h', 0); gone('#sBk2 .bl', 0, -30, .35); hide('#sBk2', .6); show('#sBk3', .4); jump('#sBk3 .bl', { o: 0 }, .4); rise('#sBk3 .h', .6); $$('#sBk3 .bl').forEach((b, i) => come(b, .9 + i * .12, 40)); });

  // anything not shown by a beat yet stays hidden
  for (const s of $$('#stage > .scene, #pA, #pB, #pC, #dC, #dB, #dialer')) { if (!s.id) continue; try { show(s, 1e9); } catch (e) {} }
};
