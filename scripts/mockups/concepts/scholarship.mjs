import { tick, bang, arrow } from './kit.mjs';
export const meta = { id: 'sc', name: 'Scholarship platform', title: 'From first look to sent', note: 'Self-initiated concept, not the live platform. Sample data.', font: 'Familjen Grotesk' };
export const css = `:root{--bg:#fff7ef;--ink:#2a0f00;--c:#ff8426;--onc:#2a0f00;--tint:#ffe0c4;--acc:#a62a0c;--mut:#70503c;--line:#a07d67;--r:14px}
.steps{display:flex;gap:5px;align-items:flex-end;height:96px;margin:22px 0 10px}
.steps i{flex:1;border-radius:6px;background:var(--ink)}.steps i.t{background:var(--c)}.steps i.n{background:var(--tint)}
.why{display:grid;gap:10px;margin-top:14px}.why span{display:flex;gap:8px;align-items:center;font-size:16px}
.todo{display:flex;align-items:center;gap:14px;padding:22px 0;border-top:1.5px solid var(--tint)}.todo:first-child{border:0}
.todo .n{width:34px;height:34px;border-radius:10px;background:var(--tint);display:grid;place-items:center;font-weight:700}
.todo em{margin-left:auto;font-style:normal;color:var(--mut)}
.write{background:#fff;border-radius:14px;padding:18px;font-size:18px;line-height:1.5;box-shadow:inset 0 0 0 2px var(--ink)}
.caret{display:inline-block;width:3px;height:1.1em;background:var(--c);vertical-align:-3px;margin-left:2px}
.meter{height:10px;border-radius:9px;background:var(--tint);overflow:hidden}.meter i{display:block;height:100%;background:var(--c)}`;
const bars = (n) => `<div class="steps">${[...Array(8)].map((_, i) => `<i class="${i < n ? '' : i === n ? 't' : 'n'}" style="height:${30 + i * 9.4}px"></i>`).join('')}</div>`;
const why = (t, ok = true) => `<span><span class="${ok ? 'ok' : 'bad'}">${ok ? tick() : bang()}</span>${t}</span>`;
export const screens = {
  match: ['phone', `<div class="row"><span class="brand">Scholarships</span><span class="mut sm">Nadia</span></div>
    <h1 style="margin:22px 0 6px">One is ready for you now</h1><p class="mut">Checked against your grades, subject and country.</p>
    <div class="card" style="margin-top:20px;background:var(--c)"><div class="row"><h2>Bright Start Award</h2></div><p style="font-size:84px;font-weight:700;letter-spacing:-.05em;line-height:1.1;margin:6px 0 10px">£3,000</p>
    <div class="why" style="font-weight:600">${['Your grades fit', 'Your subject fits', 'Open to Bangladesh'].map((t) => `<span>${tick()}${t}</span>`).join('')}</div><p class="sm" style="margin-top:12px;font-weight:600">Closes 28 February 2027</p></div>
    <div class="card" style="margin-top:12px"><div class="row"><h2>Future Business Award</h2><b>£2,000</b></div><div class="why">${why('One thing missing: English test result', false)}</div></div>
    <a class="btn push" style="background:var(--ink);color:#fff">Start the £3,000 award ${arrow()}</a>`],
  left: ['phone', `<div class="row"><span class="brand">Bright Start Award</span><span class="ok sm gap"><b>Saved</b>${tick(16)}</span></div>
    ${bars(5)}<h1>3 steps left,<br>about 12 minutes</h1><p class="mut" style="margin-top:8px">Do them in any order. Stop whenever you like.</p>
    <div class="card" style="margin-top:18px;padding:4px 16px"><div class="todo"><span class="n">1</span><b>Passport photo page</b><em>2 min</em></div><div class="todo"><span class="n">2</span><b>Your story</b><em>8 min</em></div><div class="todo"><span class="n">3</span><b>Check and send</b><em>2 min</em></div></div>
    <div class="row" style="margin-top:16px;padding:0 4px"><span class="gap"><span class="dot">${tick(15)}</span><b>5 steps done</b></span><u class="sm">See them</u></div>
    <a class="btn push">Do the 2 minute one</a>`],
  story: ['phone', `<div class="row"><span class="brand">Your story</span><span class="ok sm gap"><b>Saved 10:42</b>${tick(16)}</span></div>
    <div class="row" style="margin:18px 0 20px;gap:6px"><div class="meter" style="flex:1"><i style="width:100%"></i></div><div class="meter" style="flex:1"><i style="width:55%"></i></div><div class="meter" style="flex:1"></div></div>
    <p class="mut">Question 2 of 3</p><h1 style="margin:4px 0 16px">What made you choose this subject?</h1>
    <div class="write" style="min-height:320px">My family runs a small shop. When I was 16 I started keeping the stock list, and we stopped running out of rice. I want to learn how<span class="caret"></span></div>
    <div class="row sm" style="margin-top:12px"><span class="mut">28 words. 60 to 100 is plenty.</span></div>
    <div class="card" style="margin-top:16px;background:var(--tint)"><b>If you’re stuck</b><p style="margin-top:3px">Finish with one thing you want to be able to do.</p></div>
    <div class="row push"><a class="btn alt" style="flex:1">Stop here</a><a class="btn" style="flex:1">Next</a></div>`],
  back: ['desk', `<div style="display:grid;grid-template-columns:350px 1fr;height:100%"><aside style="background:var(--c);padding:34px 32px;display:flex;flex-direction:column"><span class="brand" style="font-size:18px">Bright Start Award</span>
    <div class="steps" style="height:190px;margin:40px 0 18px;gap:7px">${[...Array(8)].map((_, i) => `<i style="height:${54 + i * 19}px;background:${i < 6 ? 'var(--ink)' : i === 6 ? '#fff' : '#ffb77f'}"></i>`).join('')}</div>
    <p style="font-size:29px;line-height:1.1;font-weight:700;letter-spacing:-.02em">2 steps left,<br>about 7 minutes</p><div style="display:grid;gap:12px;margin-top:24px;font-weight:600;font-size:17px"><span class="gap">${tick()}Passport photo page</span><span class="gap">${arrow()}Your story</span><span class="gap" style="padding-left:26px">Check and send</span></div>
    <p class="push" style="font-weight:600">Closes 28 February 2027</p></aside>
    <main style="padding:34px 60px;display:flex;flex-direction:column"><div class="row"><span class="gap" style="background:var(--tint);padding:8px 14px;border-radius:10px;font-weight:600">Picked up from your phone</span><span class="ok gap"><b>Saved</b>${tick()}</span></div>
    <h1 style="font-size:46px;margin:36px 0 6px">Welcome back, Nadia.<br>You stopped here.</h1><p class="mut" style="font-size:18px;margin-bottom:22px">Question 2 of 3: What made you choose this subject?</p>
    <div class="write" style="font-size:22px;padding:24px 26px;min-height:206px">My family runs a small shop. When I was 16 I started keeping the stock list, and we stopped running out of rice. <span style="background:var(--tint);box-shadow:0 0 0 5px var(--tint)">I want to learn how</span><span class="caret"></span></div>
    <p class="mut" style="margin-top:14px">28 words. 60 to 100 is plenty.</p><div class="row push"><a class="btn alt">Stop here, keep it saved</a><a class="btn">Next question ${arrow()}</a></div></main></div>`],
  sent: ['phone', `<div class="row"><span class="brand">Bright Start Award</span><span class="mut sm">Sent today</span></div>${bars(8)}
    <h1 style="font-size:38px">Sent. You did all 8 steps.</h1><p class="mut" style="margin-top:8px">You asked for £3,000 towards your first year.</p>
    <div class="card" style="margin-top:30px;padding:24px 18px;display:grid;gap:30px"><div class="gap"><span class="dot">${tick(15)}</span><div><b>We have it</b><p class="mut sm">12 February 2027</p></div></div><div class="gap"><span class="dot off">.</span><div><b>Someone reads it</b><p class="mut sm">By 5 March</p></div></div><div class="gap"><span class="dot off">.</span><div><b>You get an answer</b><p class="mut sm">By 12 March, yes or no</p></div></div></div>
    <a class="btn push">Add the date to my calendar</a>`],
  photo: ['phone', `<div class="row"><span class="brand">Passport photo page</span><span class="ok sm gap"><b>Rest is saved</b>${tick(16)}</span></div>
    <div style="margin-top:20px;height:248px;border-radius:14px;background:#3a2417;position:relative;overflow:hidden"><div style="position:absolute;inset:34px 40px;border-radius:8px;background:#5a3f2f;padding:18px;display:flex;gap:16px"><i style="width:76px;height:98px;background:#46301f;border-radius:4px"></i><div style="flex:1;display:grid;gap:10px;align-content:start">${[90, 70, 80, 50].map((w) => `<i style="height:9px;width:${w}%;background:#6d5140"></i>`).join('')}</div></div><b class="gap" style="position:absolute;left:14px;bottom:12px;color:#fff">${bang()}Too dark to read</b></div>
    <h1 style="margin:22px 0 8px">Let’s take that one again</h1><p class="mut">Your name and passport number have to be readable. Try this:</p><div class="why" style="gap:12px;margin-top:16px;font-weight:600">${['Stand near a window', 'Lay the passport flat', 'Turn the flash off'].map((t) => why(t)).join('')}</div>
    <div class="push" style="display:grid;gap:10px"><a class="btn">Take it again</a><a class="btn alt">Do another step first</a></div>`],
};
export const flow = [['match', 'Match', 'See only what you can really get.'], ['left', 'Steps', 'Know how much is left, in minutes.'], ['story', 'Write', 'A long essay becomes three questions.'], ['back', 'Come back', 'Carry on mid-sentence on any device.'], ['sent', 'Send', 'Get a date for the answer.'], ['photo', 'If a photo can’t be read', 'Say why, and keep the rest moving.']];
