// Everything that can be on screen. All people, numbers and campaigns here are made up.
(() => {
  'use strict';
  const PHONE = 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z';
  const svg = (d, s, w = 2, extra = '') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}><path d="${d}"/></svg>`;
  const phone = (s, w) => svg(PHONE, s, w), check = (s, w = 2.6) => svg('M5 12.5l4.6 4.6L19 7.5', s, w), xmark = (s, w = 2.4) => svg('M6 6l12 12M18 6L6 18', s, w);
  const bell = (s, w = 2) => svg('M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0', s, w), gift = (s, w = 2) => svg('M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z', s, w);
  const ico = (s, r) => `<div class="ico" style="width:${s}px;height:${s}px;border-radius:${r || s * .24}px">${phone(s * .52, 2)}</div>`;
  const words = (t) => t.split(' ').map((w) => `<span class="w"><i>${w}</i></span>`).join(' ');

  const TITLE = 'FY27 MADISON HALL BLDG SET INCENTIVE ALUM LYBUNT CALL - Step 1: Call 1st Attempt';   // 80 characters
  const TITLE_H = 'FY27 MADISON HALL <span class="hl bld">BLDG</span> SET INCENTIVE ALUM LYBUNT CALL - Step 1: Call 1st Attempt';
  const TP = ['MADISON HALL BUILDING - ALUM LYBUNT - TEXT', 'MADISON HALL BUILDING - ALUM SYBUNT - CALL', 'MADISON HALL BUILDING - PARENT LYBUNT - CALL', 'MADISON HALL ANNUAL FUND - ALUM LYBUNT - CALL', 'MADISON HALL BUILDING - ALUM LYBUNT - CALL', 'MADISON HALL BUILDING - ALUM LYBUNT - EMAIL', 'MADISON HALL BUILDING - YOUNG ALUM LYBUNT - CALL'];
  const P = {
    maya: { nm: 'Maya Collins', yr: '2009', a: '(617) 555-0142', b: '(617) 555-0142', loc: 'Boston, MA', em: 'Harbor & Pine' },
    priya: { nm: 'Priya Shah', yr: '2014', a: '(512) 555-0168', b: '', loc: 'Austin, TX', em: 'Juniper Foods' }
  };

  function page(id, p) {
    return `<div class="page" id="${id}">
      <div class="hd"><div class="logo">BABSON COLLEGE</div><div class="hi"><span style="color:#6d7a75">${bell(28)}</span><b></b>HI RYAN!</div></div>
      <div class="side"><h5>Gift Officer</h5><p>Home</p><p>Analytics</p><p class="on">Tasks</p><p>Contact Reports</p><p>Communications</p><p>My Settings</p><small>Everyone in this demo is made up.</small></div>
      <div class="main">
        <div class="acts"><span>‹ Portfolio</span><em>Previous</em><em>Mark as Complete</em><em>Postpone</em><em>Next</em></div>
        <div class="card task"><h3>${TITLE}</h3><div class="meta"><div><span>Constituent</span><a>${p.nm}</a></div><div><span>Due Date</span><b style="color:var(--red);font-weight:600">Today</b></div><div><span>Task Type</span>Call</div><div><span>Connected to</span>Cadence</div></div></div>
        <div class="btns"><div class="btn">Email Constituent</div><div class="btn">Call Constituent</div><div class="btn">Text Constituent</div><div class="btn o">Contact Report</div></div>
        <div class="phones"><div class="ph p1">${phone(24)} <s>Preferred</s> ${p.a}</div>${p.b ? `<div class="ph p2">${phone(24)} <s>Cell</s> ${p.b}</div>` : ''}</div>
        <div class="card form"><h4>New Contact Report</h4>
          <div class="fld tpl"><span class="fl">Contact Report Template</span><div class="inp sel"><span class="ph0 tv">Choose a template</span></div>
            <div class="drop">${TP.map((t, i) => `<p class="o${i}"><span>${t.replace('BUILDING', '<mark>BUILDING</mark>')}</span></p>`).join('')}</div></div>
          <div class="fld ttl"><span class="fl">Contact Report Title*</span><div class="inp"><span class="tt"></span></div></div>
          <div class="two"><div class="fld"><span class="fl">Contact Method*</span><div class="inp sel">Phone</div></div><div class="fld"><span class="fl">Date of Interaction*</span><div class="inp">12/16/2026</div></div></div>
          <div class="fld" style="margin-bottom:22px"><span class="fl">Contact Report Content*</span><div class="ta tc"></div></div>
          <div class="btns" style="margin:0"><div class="btn fin"><span class="fl1">Finalize Contact Report</span></div><div class="btn o">Save as Draft</div></div>
        </div>
      </div>
      <div class="rail"><div class="card"><h3>${p.nm}</h3><div class="kv"><span>Class Year</span>${p.yr}</div><div class="kv"><span>Location</span>${p.loc}</div><div class="kv"><span>Employer</span>${p.em}</div><div class="btn" style="width:100%;margin-top:26px">Record a Gift</div></div></div>
    </div>`;
  }
  function dock(id, p) {
    return `<div class="dock" id="${id}"><div class="top">${ico(40, 11)}GC GO Shortcuts</div><div class="nm">${p.nm}</div><div class="sb">Class of ${p.yr} · Call 1st Attempt</div>
      <div class="nums"><div><s>Preferred</s>${p.a}<em class="ok1">Ready</em></div>${p.b ? `<div class="rep"><s>Cell</s><span class="rn">${p.b}</span><em class="ok2">Repeat, skipped</em></div>` : ''}</div>
      <div class="dial"><div class="lb l1">${phone(58, 2.3)}<span>Dial</span></div><div class="lb l2"><span>Calling…</span></div></div></div>`;
  }

  // the wall of small jobs (scene 3)
  const JOBS = ['Click the number', 'Confirm the call', 'Wait', 'Listen to the greeting', 'Hang up', 'Close the tab', 'Type the title', 'Pick the template', 'Finalize', 'Next task', 'Wait', 'Fill in the blanks', 'Send the text', 'Check the number', 'Copy', 'Paste', 'Reload the page', 'Wait', 'Open the draft', 'Click the next task'];
  const wall = () => [0, 1, 2, 3, 4, 5, 6].map((r) => {
    const y = 540 + (r - 3) * 132 - 50, pick = (o, c) => Array.from({ length: c }, (_, i) => `<div class="pill">${JOBS[(o + i * 3) % JOBS.length]}</div>`).join('');
    return r === 3 ? `<div class="row" data-r="3" style="top:${y}px"><div class="L">${pick(5, 4)}</div><div class="R">${pick(1, 4)}</div></div>` : `<div class="row" data-r="${r}" style="top:${y}px"><div>${pick(r * 7 + 2, 9)}</div></div>`;
  }).join('');

  const LANES = [['vm', 'Voicemail', 'Hangs up', 'g'], ['bad', 'Not in service', 'Hangs up', 'g'], ['screen', 'Call screener', 'Waits to see if they pick up', 'g'], ['none', 'No answer', 'Hangs up', 'g'], ['person', 'A real person', 'Hands it to you', 'y']];
  const RACE = [['Maya', 'Call', 8], ['Owen', 'Call', 8], ['Grace', 'Call', 8], ['Daniel', 'Text', 7], ['Lena', 'Email', 7]];
  const raceCol = (side, x) => RACE.map((r, i) => `<div class="abs rr" data-i="${i}" style="left:${x}px;top:${300 + i * 118}px;width:780px;height:118px"><div class="abs" style="top:33px;font-size:38px;font-weight:600;letter-spacing:-.03em">${r[0]}</div><div class="abs" style="left:150px;top:39px;font-size:30px;color:var(--ink3)">${r[1]}</div>${Array.from({ length: r[2] }, (_, d) => `<div class="abs rs" style="left:${290 + d * 58}px;top:39px;width:38px;height:38px;border-radius:19px;background:${side === 'L' ? '#e1e6e2' : '#d2dfd7'}"></div><div class="abs rd" data-d="${d}" style="left:${290 + d * 58}px;top:39px;width:38px;height:38px;border-radius:19px;background:var(--${side === 'L' || (d === 0 && r[1] === 'Call') ? 'gold' : 'green'});color:#fff;display:grid;place-items:center"></div>`).join('')}</div>`).join('');

  const giftCard = (i, k, when, body) => `<div class="obj gc" data-i="${i}" style="left:${150 + i * 550}px;top:560px;width:520px;height:280px;padding:36px 40px;border-radius:30px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:40px;font-weight:640;letter-spacing:-.03em">${k}</b><span class="lab">${when}</span></div><div style="font-size:34px;line-height:1.36;letter-spacing:-.02em;color:var(--ink2);margin-top:26px">${body}</div></div>`;
  const blank = (u, v) => `<span class="blank"><span class="u0">${u}</span><span class="v"><span class="w"><i>${v}</i></span></span></span>`;
  const GOLDJOBS = ['Dial', 'Talk', 'Write up real conversations'];
  const GREENJOBS = ['Find the number', 'Skip repeats', 'Spot voicemails', 'Hang up', 'Fill in the title', 'Match the template', 'Finalize', 'Send the text', 'Send the email', 'Stop after a gift', 'Open the next task'];

  window.UI = {
    TITLE, TITLE_H, TP, P, RACE, LANES, check, phone, words,
    html: `
    <div id="bg"></div><div id="persp"><div id="tilt"><div id="world" data-cam>
      ${page('pA', P.maya)}${page('pC', P.maya)}${page('pB', P.priya)}
      <div id="veil"></div>
      <div class="pop" id="startcall"><h4>Start call?</h4><p>Maya Collins · (617) 555-0142</p><div class="r"><div class="btn o">Cancel</div><div class="btn yes">Call</div></div></div>
      <div class="pop" id="dialer"><div class="tabs"><div class="tab">GiveCampus</div><div class="tab on">Dialer <span class="x">${xmark(19)}</span></div></div><div class="nm">Maya Collins</div><div class="st">Ringing…</div><div class="tm num">0:00</div><canvas></canvas><div class="cp"></div><div class="hu">Hang up</div></div>
      ${dock('dC', P.maya)}${dock('dB', P.priya)}
    </div></div></div>

    <div class="scene" id="sWall"><div id="wall" class="abs" style="width:1920px;height:1080px;transform-origin:960px 540px">${wall()}</div></div>

    <div class="scene" id="sCount"><div class="abs big l1" style="left:240px;top:400px">${words('8 clicks.')}</div><div class="abs big l2" style="left:240px;top:570px">${words('80 characters.')}</div><div class="abs big l3" style="left:240px;top:740px;color:var(--ink3)">${words('Nobody picked up.')}</div></div>

    <div class="scene" id="sRep"><div class="abs a" style="left:250px;top:210px"><div class="lab k" style="font-size:40px">Preferred</div><div class="v" style="font-size:196px;font-weight:620;letter-spacing:-.045em;line-height:1.16;white-space:nowrap">(617) 555-0142</div></div><div class="abs b" style="left:250px;top:520px"><div class="lab k" style="font-size:40px">Cell</div><div class="v" style="font-size:196px;font-weight:620;letter-spacing:-.045em;line-height:1.16;white-space:nowrap">(617) 555-0142</div></div><div class="abs big c" style="left:250px;top:660px;font-size:112px">${words('Same number, listed twice.')}</div></div>

    <div class="scene" id="sCarry">
      ${[['q1', 'Email'], ['q2', 'Phone']].map((q) => `<div class="obj ${q[0]}" style="left:310px;top:150px;width:1300px;height:590px;padding:52px 60px"><div style="font-size:44px;font-weight:640;letter-spacing:-.03em">${q[0] === 'q1' ? 'Last report' : 'New report'}</div><div class="lab" style="margin-top:38px">Contact Method</div><div style="font-size:60px;font-weight:600;letter-spacing:-.035em;margin-top:6px">${q[1]}</div><div class="lab" style="margin-top:34px">Contact Report Template</div></div>`).join('')}
      <div class="abs tc0" style="left:366px;top:548px;height:104px;padding:0 34px;border-radius:20px;background:#eaf2fa;color:var(--blue);font-size:38px;font-weight:600;letter-spacing:-.018em;display:flex;align-items:center;white-space:nowrap">MADISON HALL BUILDING - ALUM LYBUNT -&nbsp;<span class="u em">EMAIL</span></div>
      <div class="abs big ctr c" style="top:830px;font-size:112px">${words('The wrong template came along.')}</div></div>

    <div class="scene" id="sGift"><div class="obj note" style="left:460px;top:170px;width:1000px;height:190px;border-radius:44px;display:flex;align-items:center;gap:36px;padding:0 50px"><div style="width:104px;height:104px;border-radius:30px;background:var(--greentint);color:var(--green);display:grid;place-items:center">${gift(54)}</div><div><div style="font-size:54px;font-weight:640;letter-spacing:-.035em">Maya made a gift</div><div class="sub" style="font-size:32px">Online, just now</div></div></div>
      ${giftCard(0, 'Text', 'Tomorrow', '“Would you consider making a gift?”')}${giftCard(1, 'Email', 'Friday', '“There’s still time to give.”')}${giftCard(2, 'Call', 'Monday', 'Ask for her support')}
      <div class="abs cap ctr c1" style="top:910px">${words('She already gave. The asks keep coming.')}</div>
      <div class="abs cap ctr c2" style="top:640px;font-size:112px">${words('She gave, so it stops asking.')}</div></div>

    <div class="scene" id="sEx"><div class="abs" style="left:880px;top:70px;width:1200px;height:900px;perspective:3000px"><div class="abs exw" style="width:1200px;height:900px;transform-style:preserve-3d;transform-origin:50% 50%"><div class="abs exP" style="width:1200px;height:800px;border-radius:26px;overflow:hidden;box-shadow:0 60px 120px rgba(16,40,28,.22);background:#f7f8f8"></div><div class="abs exL" style="width:1200px;height:800px;border-radius:26px;background:rgba(0,99,65,.07);border:3px solid var(--green)">
        <div class="abs" style="left:206px;top:374px;width:732px;height:44px;border-radius:8px;border:4px solid var(--green);background:rgba(0,99,65,.12)"></div><div class="abs" style="left:206px;top:462px;width:732px;height:44px;border-radius:8px;border:4px solid var(--green);background:rgba(0,99,65,.12)"></div><div class="abs" style="left:206px;top:196px;width:470px;height:44px;border-radius:8px;border:4px solid var(--green);background:rgba(0,99,65,.12)"></div>
        <div class="abs" style="left:700px;top:60px;width:440px;height:330px;border-radius:28px;background:#fff;border:3px solid var(--green);padding:30px 32px;box-shadow:var(--sh)"><div style="display:flex;align-items:center;gap:12px;font-size:21px;font-weight:620;color:var(--green)">${ico(38, 10)}GC GO Shortcuts</div><div style="font-size:38px;font-weight:650;letter-spacing:-.035em;margin-top:20px">Maya Collins</div><div style="margin-top:30px;height:112px;border-radius:56px;background:var(--gold);color:var(--goldink);display:flex;align-items:center;justify-content:center;gap:16px;font-size:50px;font-weight:680;letter-spacing:-.04em">${phone(46, 2.3)}Dial</div></div></div></div></div>
      <div class="abs mid t1" style="left:130px;top:352px;font-size:84px">${words('Same GiveCampus.')}</div><div class="abs mid t2" style="left:130px;top:452px;font-size:84px;color:var(--green)">${words('One layer on top.')}</div><div class="abs sub t3" style="left:134px;top:580px;line-height:1.4">It’s a Chrome extension, so there’s<br>no new system to learn.</div></div>

    <div class="scene" id="sSplit">
      <div class="abs cap h1" style="left:140px;top:150px">${words('The student')}</div><div class="abs cap h2" style="left:980px;top:150px">${words('The extension')}</div>
      <div class="abs g1" style="left:140px;top:290px;width:700px;display:flex;flex-direction:column;align-items:flex-start;gap:26px">${GOLDJOBS.map((t, i) => `<div class="pill sj" style="height:${i < 2 ? 164 : 128}px;border-radius:82px;font-size:${i < 2 ? 88 : 50}px;font-weight:640;padding:0 ${i < 2 ? 68 : 52}px;letter-spacing:-.035em;color:var(--goldink)">${t}</div>`).join('')}</div>
      <div class="abs g2" style="left:980px;top:290px;width:860px;display:flex;flex-wrap:wrap;gap:22px">${GREENJOBS.map((t) => `<div class="pill ej" style="font-weight:570">${t}</div>`).join('')}</div></div>

    <div class="scene" id="sLanes"><div class="sheet"></div><div class="abs cap hd" style="left:120px;top:96px">${words('Who picked up?')}</div>
      ${LANES.map((l, i) => `<div class="lane" data-i="${i}" style="top:${226 + i * 150}px"><div class="nm">${l[1]}</div><canvas></canvas><div class="do"><span class="chip ${l[3]}">${l[2]}</span></div><div class="ru"></div></div>`).join('')}</div>

    <div class="scene" id="sVm"><div class="abs cap a0" style="left:120px;top:150px">${words('Voicemail')}</div><canvas class="a1 abs" style="left:120px;top:262px;width:1240px;height:170px"></canvas><div class="abs a2" style="left:1420px;top:314px"><span class="chip g">${check(30)}Hung up</span></div>
      <div class="abs b0 cap" style="left:120px;top:590px">${words('Voicemail step')}</div><canvas class="b1 abs" style="left:120px;top:702px;width:1240px;height:170px"></canvas><div class="abs b2" style="left:1420px;top:754px"><span class="chip y">You leave the message</span></div><div class="abs lab b3" style="left:606px;top:884px;width:120px;text-align:center">beep</div></div>

    <div class="scene" id="sOwn"><div class="abs own" style="width:1320px;height:700px"><div class="abs in" style="left:70px;top:58px;width:1180px;height:600px"><div style="font-size:60px;font-weight:650;letter-spacing:-.04em">Priya Shah</div><div class="lab" style="font-size:32px;margin-top:6px">Contact report, in Ryan’s words</div><div class="note" style="font-size:47px;line-height:1.42;letter-spacing:-.026em;margin-top:44px;height:272px"></div><div class="abs fin" style="left:auto;top:auto;right:0;bottom:0;height:100px;padding:0 48px;border-radius:50px;background:var(--gold);color:var(--goldink);display:flex;align-items:center;font-size:40px;font-weight:650;letter-spacing:-.03em">Finalize</div></div></div></div>

    <div class="scene" id="sMsg">
      <div class="abs m1" style="left:310px;top:190px;width:1300px"><div class="bub" style="background:#fff;border-radius:60px 60px 18px 60px;padding:60px 70px 64px;box-shadow:var(--sh);font-size:62px;line-height:1.4;letter-spacing:-.032em;font-weight:500">Hi Daniel! I’m ${blank('______', 'Ryan')}, and I’m in the Class of ${blank('______', '2027')} at Babson. Would you help us reach our Madison Hall goal this week?</div></div>
      <div class="abs m2" style="left:310px;top:190px;width:1300px"><div style="background:#fff;border-radius:40px;padding:50px 70px 60px;box-shadow:var(--sh);letter-spacing:-.03em"><div style="display:flex;gap:26px;font-size:36px;color:var(--ink3);border-bottom:2px solid var(--line);padding-bottom:30px">To <b style="color:var(--ink);font-weight:560">Lena Fischer</b></div><div style="font-size:54px;line-height:1.42;font-weight:500;margin-top:36px">Hi Lena, I’m ${blank('______', 'Ryan')}, a student in the Class of ${blank('______', '2027')}. Thank you for everything you’ve done for Babson.</div></div></div>
      <div class="abs ctr" style="top:820px;display:flex;justify-content:center;gap:28px"><div class="k1"><span class="chip g" style="height:88px;border-radius:44px;font-size:38px;padding:0 42px">${check(38)}Sent</span></div><div class="k2"><span class="chip g" style="height:88px;border-radius:44px;font-size:38px;padding:0 42px">${check(38)}Contact report filed</span></div></div></div>

    <div class="scene" id="sSkip"><div class="obj s1" style="left:160px;top:260px;width:770px;height:420px;border-radius:44px;background:var(--gold);box-shadow:none;padding:56px 60px;color:var(--goldink)"><div style="font-size:36px;font-weight:560;letter-spacing:-.02em;opacity:.72">Today</div><div style="font-size:76px;font-weight:650;letter-spacing:-.042em;line-height:1.1;margin-top:16px">Talked with<br>Priya</div></div>
      <div class="abs s2w" style="left:990px;top:260px;width:770px;height:420px;perspective:1800px"><div class="obj s2" style="width:770px;height:420px;border-radius:44px;padding:56px 60px;transform-origin:50% 0"><div class="lab" style="font-size:36px">Next step</div><div style="font-size:76px;font-weight:650;letter-spacing:-.042em;line-height:1.1;margin-top:16px">Follow-up<br>text</div></div></div>
      <div class="abs s4" style="left:990px;top:260px;width:770px;height:420px;border-radius:44px;border:4px dashed #8bbba5"></div><div class="abs s3" style="left:1050px;top:316px"><div class="lab" style="font-size:36px;color:var(--green)">Follow-up text</div><div style="color:var(--green);font-size:76px;font-weight:650;letter-spacing:-.042em;line-height:1.1;margin-top:16px">${words('Skipped')}</div></div>
      <div class="abs cap ctr c" style="top:800px">${words('They already talked, so it doesn’t text her.')}</div></div>

    <div class="scene" id="sRace"><div class="sheet"></div><div class="abs" style="left:960px;top:-200px;width:1500px;height:1500px;background:#e8f1eb" id="rbg"></div>
      <div class="abs cap hL" style="left:120px;top:170px">${words('Today')}</div><div class="abs cap hR" style="left:1040px;top:170px;color:var(--green)">${words('With Shortcuts')}</div>
      <div id="rL">${raceCol('L', 120)}</div><div id="rR">${raceCol('R', 1040)}</div>
      <div class="abs lab simu" style="left:120px;top:960px;font-size:26px">Simulated with made-up alumni. Every dot is one step.</div>
      <div class="abs nL num" style="left:120px;top:290px;font-size:430px;line-height:1;font-weight:660;letter-spacing:-.06em">38</div><div class="abs nR num" style="left:1040px;top:290px;font-size:430px;line-height:1;font-weight:660;letter-spacing:-.06em">3</div>
      <div class="abs cap uL" style="left:132px;top:730px">${words('clicks')}</div><div class="abs cap uR" style="left:1052px;top:730px">${words('clicks')}</div></div>

    <div class="scene" id="sEst"><div class="abs e1" style="left:130px;top:230px;font-size:400px;line-height:1;font-weight:660;letter-spacing:-.06em;word-spacing:.03em;white-space:nowrap">${words('2 to 3×')}</div><div class="abs cap e2" style="left:150px;top:690px">${words('the calls, texts and emails I get through')}</div><div class="abs sub e3" style="left:152px;top:800px;font-size:40px">My own estimate from my shifts. A beta would measure it.</div></div>

    <div class="scene" id="sTrust">
      <div class="abs t1" style="left:130px;top:300px;width:520px"><div class="gl" style="height:250px;position:relative"><div class="abs" style="left:20px;top:10px;width:330px;height:200px;border-radius:22px 22px 6px 6px;border:10px solid var(--ink);background:#fff"></div><div class="abs" style="left:-20px;top:214px;width:410px;height:18px;border-radius:4px 4px 16px 16px;background:var(--ink)"></div><canvas class="abs" style="left:46px;top:50px;width:278px;height:120px"></canvas></div></div>
      <div class="abs t2" style="left:730px;top:300px;width:520px"><div class="gl" style="height:250px;position:relative"><canvas class="abs" style="left:0;top:40px;width:420px;height:160px"></canvas></div></div>
      <div class="abs t3" style="left:1330px;top:300px;width:520px"><div class="gl" style="height:250px;display:flex;align-items:center;gap:26px"><div class="key">Alt</div><div class="key kp">P</div><div class="pz"><span class="chip g" style="gap:16px"><span style="display:flex;gap:6px"><i style="width:8px;height:26px;border-radius:3px;background:#fff"></i><i style="width:8px;height:26px;border-radius:3px;background:#fff"></i></span>Paused</span></div></div></div>
      ${[['x1', 130, 'Call audio stays', 'on this computer.'], ['x2', 730, 'It stops listening', 'when you’re talking.'], ['x3', 1330, 'One shortcut', 'pauses everything.']].map((t) => `<div class="abs ${t[0]}" style="left:${t[1]}px;top:624px;font-size:58px;line-height:1.16;font-weight:620;letter-spacing:-.036em;white-space:nowrap"><div>${words(t[2])}</div><div style="color:var(--ink2)">${words(t[3])}</div></div>`).join('')}</div>

    <div class="scene" id="sLimit"><div class="obj l1" style="left:160px;top:240px;width:770px;height:500px;border-radius:44px;padding:56px 60px"><div class="q" style="font-size:72px;font-weight:650;letter-spacing:-.042em;line-height:1.1">Live person?</div><div class="lab" style="font-size:36px;margin-top:16px">It was a recording.</div><div class="abs nb" style="left:60px;top:auto;bottom:56px;height:120px;padding:0 56px;border-radius:60px;background:var(--gold);color:var(--goldink);font-size:48px;font-weight:660;letter-spacing:-.034em;display:flex;align-items:center">Not live</div><div class="abs lr" style="left:60px;top:auto;bottom:56px;height:120px;display:flex;align-items:center;gap:20px;font-size:52px;font-weight:640;letter-spacing:-.036em;color:var(--green)">${check(52)}Got it. Learned.</div></div>
      <div class="obj l2" style="left:990px;top:240px;width:770px;height:500px;border-radius:44px;padding:56px 60px"><div style="font-size:72px;font-weight:650;letter-spacing:-.042em;line-height:1.1">This page looks<br>different.</div><div class="abs" style="left:60px;top:auto;bottom:56px;height:120px;display:flex;align-items:center;gap:26px;font-size:52px;font-weight:640;letter-spacing:-.036em;color:var(--green)"><span style="display:flex;gap:11px"><i style="width:15px;height:50px;border-radius:5px;background:var(--green)"></i><i style="width:15px;height:50px;border-radius:5px;background:var(--green)"></i></span>Paused. Your turn.</div></div>
      <div class="abs cap ctr c" style="top:838px">${words('When it isn’t sure, it stops and asks.')}</div></div>

    <div class="scene" id="sPrac"><div class="abs big p1" style="left:150px;top:200px">${words('Practice mode')}</div><div class="abs sw" style="left:1390px;top:214px;width:270px;height:140px;border-radius:70px;background:#d3dad5"><div class="abs kn" style="left:12px;top:12px;width:116px;height:116px;border-radius:58px;background:#fff;box-shadow:0 6px 16px rgba(16,40,28,.2)"></div></div>
      ${[['Fills in the title', 1], ['Matches the template', 1], ['Calls', 0], ['Sends', 0], ['Finalizes', 0]].map((r, i) => `<div class="abs pr" data-i="${i}" data-y="${r[1]}" style="left:150px;top:${430 + i * 104}px;width:1510px;height:104px;border-top:2px solid var(--line);display:flex;align-items:center;font-size:50px;font-weight:580;letter-spacing:-.032em;color:${r[1] ? 'var(--ink)' : 'var(--ink3)'}"><span>${r[0]}</span><span style="margin-left:auto;color:${r[1] ? 'var(--green)' : 'var(--ink3)'}">${r[1] ? 'Yes' : 'Never'}</span></div>`).join('')}</div>

    <div class="scene" id="sBeta"><div class="abs big h" style="left:150px;top:120px;font-size:128px">${words('Four callers. Two weeks.')}</div>
      ${[0, 1, 2, 3].map((r) => `<div class="abs br" data-r="${r}" style="left:150px;top:${340 + r * 124}px;width:1620px;height:124px"><div class="abs nmr" style="top:30px;font-size:42px;font-weight:580;letter-spacing:-.03em">Caller ${r + 1}</div>${[0, 1, 2, 3, 4, 5].map((c) => { const g = (r + c) % 2; return `<div class="abs sh" data-g="${g}" style="left:${300 + c * 222}px;top:10px;width:202px;height:96px;border-radius:24px;background:${g ? 'var(--green)' : '#fff'};box-shadow:${g ? 'none' : 'var(--sh2)'}"></div>`; }).join('')}</div>`).join('')}
      <div class="abs lg" style="left:450px;top:872px;display:flex;gap:56px;font-size:38px;font-weight:540;letter-spacing:-.025em;color:var(--ink2)"><span style="display:flex;align-items:center;gap:18px"><i style="width:56px;height:38px;border-radius:12px;background:#fff;box-shadow:var(--sh2)"></i>Regular shift</span><span style="display:flex;align-items:center;gap:18px"><i style="width:56px;height:38px;border-radius:12px;background:var(--green)"></i>Shift with Shortcuts</span></div></div>

    <div class="scene" id="sMeas"><div class="abs lab mh1" style="left:1110px;top:150px;width:300px;text-align:center;font-size:38px;color:var(--ink2)">Regular</div><div class="abs lab mh2" style="left:1470px;top:150px;width:300px;text-align:center;font-size:38px;color:var(--green);font-weight:620">With Shortcuts</div>
      ${['Calls per hour', 'Real conversations', 'Contact report mistakes', 'Gifts', 'What callers think'].map((t, i) => `<div class="abs mr" data-i="${i}" style="left:150px;top:${226 + i * 144}px;width:1620px;height:144px;border-top:2px solid var(--line)"><div class="abs" style="top:36px;font-size:60px;font-weight:610;letter-spacing:-.036em;white-space:nowrap">${words(t)}</div><div class="abs bx" style="left:960px;top:22px;width:300px;height:100px;border-radius:24px;border:3px dashed #c3ccc6"></div><div class="abs bx" style="left:1320px;top:22px;width:300px;height:100px;border-radius:24px;border:3px dashed #8bbba5"></div></div>`).join('')}</div>

    <div class="scene" id="sAsk">${['A yes to try it with four callers.', 'Help getting it looked over, starting with IT.', 'One person to send updates to.'].map((t, i) => `<div class="abs ak" data-i="${i}" style="left:150px;top:${210 + i * 236}px"><div class="mid" style="font-size:${84}px">${words(t)}</div></div>`).join('')}</div>

    <div class="scene" id="sBk1"><div class="abs big h" style="left:150px;top:150px;font-size:112px">${words('What happens to the audio')}</div>${['It’s processed on the computer itself.', 'It’s only used to tell who picked up.', 'It turns off once a person is on the line.'].map((t, i) => `<div class="abs bl" style="left:150px;top:${400 + i * 150}px;width:1620px;height:150px;border-top:2px solid var(--line);display:flex;align-items:center;font-size:60px;font-weight:560;letter-spacing:-.034em">${t}</div>`).join('')}</div>
    <div class="scene" id="sBk2"><div class="abs big h" style="left:150px;top:130px;font-size:112px">${words('Shortcuts')}</div>${[['P', 'Pause and resume'], ['E', 'Hang up'], ['S', 'Skip this task'], ['G', 'Somebody gave']].map((t, i) => `<div class="abs bl" style="left:150px;top:${330 + i * 166}px;display:flex;align-items:center;gap:26px;font-size:60px;font-weight:580;letter-spacing:-.034em"><div class="key">Alt</div><div class="key">${t[0]}</div><span style="margin-left:34px">${t[1]}</span></div>`).join('')}</div>
    <div class="scene" id="sBk3"><div class="abs big h" style="left:150px;top:130px;font-size:112px">${words('Setting up a computer')}</div>${['Add it to Chrome.', 'Enter your first name and class year.', 'Allow pop-ups for GiveCampus.', 'Start in practice mode.'].map((t, i) => `<div class="abs bl" style="left:150px;top:${350 + i * 140}px;width:1620px;height:140px;border-top:2px solid var(--line);display:flex;align-items:center;font-size:60px;font-weight:560;letter-spacing:-.034em">${t}</div>`).join('')}</div>

    <div class="field" id="fgr" style="z-index:20;background:var(--green)"></div><div class="field" id="fg" style="z-index:21"></div>
    <div class="abs" id="fT" style="z-index:24;width:1920px;height:1080px">
      <div class="abs big ctr ti" style="top:250px;font-size:188px">${words('GC GO Shortcuts')}</div><div class="abs sub ctr ts" style="top:478px;font-size:42px">Ryan Cokerdem-DePriest, student caller at the Digital Engagement Hub</div>
      <div class="abs ctr tc" style="top:866px;font-size:38px;font-weight:560;letter-spacing:-.022em">${words('Calling Maya Collins…')}</div>
      <div class="abs big ctr qm" style="top:330px;font-size:176px;color:var(--goldink)">${words('“Hello? This is Maya.”')}</div>
      <div class="abs big ctr qp" style="top:330px;font-size:176px;color:var(--goldink)">${words('“Hi, this is Priya.”')}</div>
      <div class="abs ctr tw" style="top:514px;font-size:40px;font-weight:620;letter-spacing:-.025em;color:var(--goldink)">${words('Talking with Maya')}</div>
      <div class="abs ctr pr1" style="top:340px;font-size:112px;line-height:1.2;font-weight:640;letter-spacing:-.045em;color:#fff">${words('It does the clicking.')}</div><div class="abs ctr pr2" style="top:606px;font-size:112px;line-height:1.2;font-weight:640;letter-spacing:-.045em;color:var(--goldink)">${words('We do the talking.')}</div>
      <div class="abs tile" style="left:840px;top:420px;width:240px;height:240px;display:grid;place-items:center;color:#fff">${phone(130, 1.9)}</div>
      <div class="abs big ctr rv" style="top:400px;font-size:208px;color:#fff">${words('GC GO Shortcuts')}</div>
      <div class="abs big ctr qq" style="top:200px;font-size:200px">${words('Questions?')}</div></div>
    <canvas id="wave" class="abs" style="z-index:25;width:1800px;height:360px;left:60px;top:0"></canvas>

    <div class="tally" id="ty1" style="width:860px"><div class="abs a" style="left:40px;top:25px">One call today</div><div class="slots" style="left:292px">${'<i></i>'.repeat(8)}</div><div class="abs b num" style="left:auto;right:40px;top:25px;color:#b9c5be">0 characters</div></div>
    <div class="tally" id="ty2" style="width:620px"><div class="abs a" style="left:40px;top:25px">One call with Shortcuts</div><div class="slots" style="left:398px"><i></i></div><div class="abs b num" style="left:auto;right:40px;top:25px;color:#b9c5be">0 clicks</div></div>
    ${'<div class="dot"></div>'.repeat(9)}
    <div id="status"><div class="tx"></div></div>
    <svg id="cur" viewBox="0 0 28 32"><path d="M3 2.2v22.4c0 .9 1.1 1.3 1.7.7l5.2-5.3 3.6 8.2c.2.5.8.7 1.3.5l3-1.3c.5-.2.7-.8.5-1.3L14.7 18h7.2c.9 0 1.3-1.1.7-1.7L4.7 1.5C4.1.9 3 1.3 3 2.2z" fill="#13201a" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></svg>`
  };
})();
