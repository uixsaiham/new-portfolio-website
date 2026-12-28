/* Hero test: one question, asked twice on fresh fictional data. Round 1 is a plain
   table, round 2 groups the same kind of records by what needs doing.
   Times are the visitor's own. Nothing is stored or sent. */
(function () {
  const $ = (name) => document.querySelector(`[data-${name}]`);
  const body = $('body');
  const title = $('title');
  const note = $('note');
  const clock = $('clock');
  const QUESTION = 'Which blocked application is due first?';
  const NAMES = ['Amina Yusuf', 'Ben Carter', 'Chidi Obi', 'Dina Haddad', 'Elif Kaya', 'Farhan Ali', 'Grace Lim', 'Hugo Silva', 'Ines Costa', 'Jonas Berg', 'Kavya Nair', 'Leo Martin', 'Maya Roy', 'Noor Aziz', 'Omar Said', 'Priya Das', 'Quinn Hart', 'Rosa Diaz', 'Sami Khan', 'Tara Bose', 'Uma Sen', 'Victor Cruz', 'Wei Zhang', 'Zara Malik'];
  const STAGES = ['Submitted', 'Offer', 'Visa', 'Contacted'];
  const OWNERS = ['Lena', 'Marc', 'Tariq'];
  const MONTHS = ['Feb', 'Mar', 'Apr', 'May'];
  const times = [];
  let names = [];
  let startedAt = 0;
  let frame = 0;
  let timer = 0;
  let gaveUp = false;
  const PATIENCE = 15000; // ms before round 1 offers a way out

  const shuffle = (list) => {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* 8 records: 3 blocked, 2 unassigned, 3 on track, each with a different date.
     The earliest date never belongs to a blocked one, so status must be read too. */
  function records() {
    const days = shuffle(Array.from({ length: 112 }, (_, i) => i)).slice(0, 8).sort((a, b) => a - b);
    const early = days.shift();
    const rest = shuffle(days);
    const status = ['On track', ...Array(3).fill('Blocked'), ...Array(2).fill('Unassigned'), ...Array(2).fill('On track')];
    const list = status.map((s, i) => {
      const day = i === 0 ? early : rest[i - 1];
      return {
        name: names.pop(), status: s, day,
        due: `${(day % 28) + 1} ${MONTHS[Math.floor(day / 28)]}`,
        stage: STAGES[Math.floor(Math.random() * STAGES.length)],
        owner: s === 'Unassigned' ? 'None' : OWNERS[Math.floor(Math.random() * OWNERS.length)],
      };
    });
    const answer = list.filter((r) => r.status === 'Blocked').sort((a, b) => a.day - b.day)[0];
    return { list: shuffle(list), answer };
  }

  const HEAD = '<thead><tr><th scope="col">Student</th><th scope="col" class="opt">Stage</th><th scope="col">Status</th><th scope="col" class="opt">Owner</th><th scope="col">Due</th></tr></thead>';

  function table(list) {
    const rows = list.map((r, i) => `<tr data-pick="${i}"><td><button type="button">${r.name}</button></td><td class="opt">${r.stage}</td><td>${r.status}</td><td class="opt">${r.owner}</td><td>${r.due}</td></tr>`);
    return `<table class="sheet">${HEAD}<tbody>${rows.join('')}</tbody></table><p class="giveup" hidden><button type="button" class="more">Too slow? See my layout</button></p>`;
  }

  function covered(label) {
    const widths = [62, 78, 50, 70, 58, 84, 66, 74];
    const cell = (w, cls = '') => `<td class="${cls}"><span class="bar" style="width:${w}%"></span></td>`;
    const rows = widths.map((w, i) => `<tr>${cell(w)}${cell(widths[(i + 3) % 8], 'opt')}${cell(widths[(i + 5) % 8])}${cell(widths[(i + 7) % 8], 'opt')}${cell(widths[(i + 2) % 8])}</tr>`);
    return `<table class="sheet is-hidden" aria-hidden="true">${HEAD}<tbody>${rows.join('')}</tbody></table><div class="start"><button type="button" class="btn">${label}</button></div>`;
  }

  function groups(list) {
    const block = (status, heading, hint) => {
      const items = list.map((r, i) => ({ r, i })).filter(({ r }) => r.status === status).sort((a, b) => a.r.day - b.r.day)
        .map(({ r, i }) => `<li><button type="button" data-pick="${i}"><span>${r.name}</span><span>Due ${r.due}</span></button></li>`);
      return `<section><h3>${heading}</h3><p>${hint}</p><ul>${items.join('')}</ul></section>`;
    };
    return `<div class="groups">${block('Blocked', 'Blocked', 'Act on these first, soonest at the top')}${block('Unassigned', 'Unassigned', 'Needs an owner')}${block('On track', 'On track', 'Nothing to do today')}</div>`;
  }

  const show = (seconds) => `${seconds.toFixed(1)}s`;
  const tick = () => {
    clock.textContent = show((performance.now() - startedAt) / 1000);
    frame = requestAnimationFrame(tick);
  };

  function play(round) {
    const { list, answer } = records();
    body.innerHTML = round === 1 ? table(list) : groups(list);
    note.textContent = round === 1 ? 'Round 1 of 2. Find the rows marked Blocked, then pick the earliest date.' : 'Round 2 of 2: new names, same question, my layout.';
    title.focus({ preventScroll: true });
    startedAt = performance.now();
    tick();
    if (round === 1) {
      const out = body.querySelector('.giveup');
      timer = setTimeout(() => { out.hidden = false; }, PATIENCE);
      out.querySelector('button').addEventListener('click', (e) => {
        e.stopPropagation();
        cancelAnimationFrame(frame);
        times[0] = (performance.now() - startedAt) / 1000;
        gaveUp = true;
        play(2);
      });
    }
    body.onclick = (e) => {
      const hit = e.target.closest('[data-pick]');
      if (!hit) return;
      const picked = list[Number(hit.dataset.pick)];
      if (picked !== answer) {
        note.textContent = picked.status === 'Blocked' ? `${picked.name} is blocked, but another one is due sooner.` : `${picked.name} isn’t blocked. Keep looking.`;
        return;
      }
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      times[round - 1] = (performance.now() - startedAt) / 1000;
      clock.textContent = show(times[round - 1]);
      if (round === 1) ready(2);
      else finish();
    };
  }

  function ready(round) {
    if (round === 1) {
      names = shuffle(NAMES);
      gaveUp = false;
      title.textContent = QUESTION;
      clock.textContent = show(0);
      note.textContent = 'Round 1 of 2. Find the rows marked Blocked, then pick the earliest date.';
    } else {
      note.textContent = `Correct, in ${show(times[0])}. Now the same question in a layout I’d design.`;
    }
    body.innerHTML = covered(round === 1 ? 'Start the clock' : 'Start round 2');
    body.onclick = null;
    const button = body.querySelector('button');
    button.addEventListener('click', (e) => { e.stopPropagation(); play(round); });
    if (round === 2) button.focus({ preventScroll: true });
  }

  function finish() {
    const [a, b] = times;
    const max = Math.max(a, b);
    const ratio = a / b;
    let verdict = 'About the same this time';
    if (ratio >= 1.15) verdict = `You were ${ratio.toFixed(1)} times faster in round 2`;
    else if (ratio <= 0.87) verdict = 'The plain table won this time';
    if (gaveUp) verdict = `You gave up on the table after ${Math.round(a)} seconds`;
    title.textContent = verdict;
    clock.textContent = '';
    note.textContent = gaveUp ? `In my layout, you had the answer in ${show(b)}.` : 'These are your own times, measured just now.';
    const row = (label, t) => `<div><dt>${label}</dt><dd><i style="--part:${(t / max).toFixed(3)}"></i>${show(t)}</dd></div>`;
    body.innerHTML = `<div class="result"><dl class="times">${row(gaveUp ? 'Plain table, not finished' : 'Plain table', a)}${row('My layout', b)}</dl>
      <p>What changed: records are grouped by what needs doing, with the most urgent at the top. I used the same idea in the BHE UNI CRM.</p>
      <p>You’d also had practice by round 2, so treat this as a demo. A real usability test needs more people.</p>
      <p class="hero-links"><a class="btn" href="work/bhe-crm.html">See the CRM</a><button type="button" class="more">Try again</button></p></div>`;
    body.onclick = null;
    body.querySelector('button').addEventListener('click', () => { ready(1); body.querySelector('button').focus({ preventScroll: true }); });
    title.focus({ preventScroll: true });
  }

  ready(1);
})();
