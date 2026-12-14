// Catalyst Academy: Week 2 Deep Dive activity (Asili case study), decision-log layout
// Replaces the marker line [[ASILI_DEEP_DIVE]] in the Deep Dive lesson. Nothing is saved or submitted.
// Facts come from the Asili case study on designkit.org (IDEO.org and ARC, Bukavu, DRC).

(function () {
  if (window.__caWeek2DeepDive) return;
  window.__caWeek2DeepDive = 'v3-decision-log';

  const SECTION = /\/sections\/1263534\/lessons\//;
  const HOST_ID = 'ca-w2-deepdive';
  const MARKER = '[[ASILI_DEEP_DIVE]]';

  // team = index of the option that matches what the Asili team did.
  const DECISIONS = [
    {
      c: '#00A9D6', t: '#00A9D6', fg: '#2B0047',
      tab: 'Decision 1',
      title: 'What the interviews revealed',
      situation: 'Four IDEO.org designers spend weeks immersed in Bukavu and hold scores of interviews with residents. In one, a woman explains that she stopped going to prenatal care because she never knew what a visit would cost.',
      question: 'What should the team take from her story?',
      options: [
        'Run a campaign explaining why prenatal care matters.',
        'Make costs clear and reliable, so nobody is surprised.',
        'Cut all prices and hope more women come.'
      ],
      team: 1,
      did: 'The team decided that transparency and reliability had to be core to the solution.',
      why: 'The insight came from one woman’s experience, heard in an interview, not from an assumption about what women needed.',
      short: 'Make costs clear and reliable'
    },
    {
      c: '#EE7623', t: '#EE7623', fg: '#2B0047',
      tab: 'Decision 2',
      title: 'Who shapes the ideas',
      situation: 'The team now has early ideas for what the service could be, but they are still only ideas. The whole design phase lasts 12 weeks, so the team needs to learn quickly what will work for the people who would use it.',
      question: 'Who should help shape them?',
      options: [
        'The designers and staff from ARC (the American Refugee Committee), who then present a final plan.',
        'A survey sent to as many households as possible.',
        'A small group of local women in a hands-on workshop.'
      ],
      team: 2,
      did: 'They invited seven women to a two-day co-creation workshop. The women brainstormed the name and logo, role-played three service models and helped design the service.',
      why: 'The role-plays brought out local social dynamics, such as how power is balanced, and the women reinforced that control should be shared among community members.',
      short: 'Co-create with local women'
    },
    {
      c: '#2E9A48', t: '#2E9A48', fg: '#2B0047',
      tab: 'Decision 3',
      title: 'Keeping trust after launch',
      situation: 'About 11 months after the project began, Asili opens in July 2014 with clear signage and posted prices. The team wants to protect the trust it has been building with the community.',
      question: 'What could they add?',
      options: [
        'A patient’s bill of rights.',
        'Discounts for the first hundred patients.',
        'Advertising on local radio.'
      ],
      team: 0,
      did: 'ARC (the American Refugee Committee) added a patient’s bill of rights to strengthen transparency.',
      why: 'It built on what the team first heard: people wanted to know what to expect. “Asili” means “foundation” in Swahili.',
      short: 'Add a patient’s bill of rights'
    }
  ];

  const CSS = `
    * { box-sizing: border-box; }
    :host { display: block; }
    .file { --c: #00A9D6; --t: #00A9D6; --fg: #2B0047; max-width: 760px; margin: 0 auto; color: #292333; color-scheme: light; font: 15px/1.5 Arial, sans-serif; white-space: normal; letter-spacing: normal; background: #FFFFFF; border: 1px solid #D5D3DA; border-radius: 14px; overflow: hidden; }
    p { margin: 0; }
    .head { background: #2B0047; color: #FFFFFF; padding: 18px 20px 16px; }
    .eyebrow { font-size: 11px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #F9B91A; }
    h2 { margin: 4px 0 6px; font-size: 24px; line-height: 1.25; color: #FFFFFF; }
    .lead { font-size: 14px; color: #FFFFFF; }
    .aka { margin-top: 8px; font-size: 13px; color: #F9B91A; font-weight: 700; }
    .glance { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
    .glance div { padding: 8px 10px; background: #00A9D6; border-radius: 8px; font-size: 13px; color: #2B0047; }
    .glance div:nth-child(2) { background: #F9B91A; }
    .glance div:nth-child(3) { background: #EE7623; }
    .glance div:nth-child(4) { background: #2E9A48; }
    .glance b { display: block; margin-bottom: 2px; font-size: 10px; letter-spacing: 1.2px; text-transform: uppercase; color: #2B0047; }
    .tabs { display: flex; gap: 6px; padding: 12px 20px 0; background: #FFFFFF; }
    .tab { flex: 1; padding: 9px 8px 8px; border: 0; border-radius: 10px 10px 0 0; background: #E4E6E9; color: #6A6573; border: 0; font: inherit; font-size: 13px; font-weight: 700; text-align: center; cursor: default; }
    .tab.done { color: #2B0047; cursor: pointer; }
    .tab.now { color: #2B0047; font-weight: 800; cursor: default; }
    .tab.done::after { content: " ✓"; }
    .page { padding: 20px; border-top: 6px solid #2B0047; }
    h3 { margin: 0 0 10px; font-size: 19px; color: #2B0047; }
    .summary { --c: #E0197D; }
    h3:focus { outline: none; }
    .label { font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #6A6573; margin-bottom: 4px; }
    .situation { padding: 12px 14px; background: var(--c); color: var(--fg); border-left: 5px solid #2B0047; border-radius: 4px 10px 10px 4px; margin-bottom: 16px; }
    .question { font-weight: 700; margin-bottom: 10px; }
    .opts { display: grid; gap: 10px; }
    button { font: inherit; cursor: pointer; }
    .opt { display: flex; gap: 12px; align-items: flex-start; width: 100%; text-align: left; padding: 12px 14px; background: #FFFFFF; color: #292333; border: 2px solid #D5D3DA; border-radius: 10px; }
    .opt:hover { border-color: #8A8592; }
    .opt .ltr { flex: none; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--c); color: var(--fg); font-weight: 800; font-size: 13px; }
    .opt[aria-pressed="true"] { border-color: #2B0047; background: #FFFFFF; box-shadow: 0 0 0 3px #F9B91A; }
    .opt[aria-pressed="true"] .ltr { box-shadow: 0 0 0 3px #2B0047; }
    .opt:disabled { cursor: default; }
    .opt.you { border-color: #2B0047; }
    .opt.team { background: #2B0047; color: #FFFFFF; border-color: #2B0047; }
    .opt.team .ltr { background: #F9B91A; color: #2B0047; box-shadow: none; }
    .opt.faded { background: #E4E6E9; color: #45414A; border-color: #E4E6E9; }
    .tag { margin-left: auto; flex: none; align-self: center; font-size: 11px; font-weight: 800; letter-spacing: .8px; text-transform: uppercase; }
    .opt.team .tag { color: #F9B91A; }
    .opt:not(.team) .tag { color: #2B0047; }
    .btn { margin-top: 16px; padding: 11px 20px; border: 0; border-radius: 8px; background: #F9B91A; color: #2B0047; font-weight: 700; }
    .btn:disabled { background: #E4E6E9; color: #8A8592; cursor: not-allowed; }
    .btn.quiet { background: #FFFFFF; border: 1px solid #BDB9C4; color: #292333; }
    .reveal { margin-top: 16px; border: 2px solid #2B0047; border-radius: 12px; overflow: hidden; animation: rise .4s ease both; }
    .reveal .bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 8px 14px; background: #2B0047; color: #F9B91A; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; }
    .reveal .bar span:last-child { color: #E4E6E9; }
    .reveal .txt { padding: 12px 14px; }
    .reveal .txt strong { color: #2B0047; }
    .reveal .txt p + p { margin-top: 8px; }
    @keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .log { width: 100%; border-collapse: collapse; margin: 6px 0 14px; font-size: 14px; }
    .log th { text-align: left; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #6A6573; padding: 6px 8px; border-bottom: 2px solid #2B0047; }
    .log td { padding: 10px 8px; border-bottom: 1px solid #E4E6E9; vertical-align: top; }
    .log .m { font-weight: 800; color: #2B0047; white-space: nowrap; }
    .log .d { color: #6A6573; font-weight: 700; white-space: nowrap; }
    .take { padding: 12px 14px; background: #E0197D; color: #FFFFFF; border-radius: 10px; }
    .take strong { display: block; margin-bottom: 4px; color: #2B0047; }
    .note { margin-top: 12px; font-size: 12px; color: #6A6573; }
    button:focus-visible { outline: 3px solid #2B0047; outline-offset: 2px; }
    [hidden] { display: none !important; }
    @media (max-width: 600px) { .glance { grid-template-columns: 1fr 1fr; } .head { padding: 16px; } .page { padding: 14px; } .tabs { padding: 10px 12px 0; } h2 { font-size: 21px; } .tab { font-size: 12px; padding: 8px 4px; } .log { font-size: 13px; } .log td:first-child { min-width: 90px; } }
    @media (prefers-reduced-motion: reduce) { .reveal { animation: none; } }
  `;

  function build() {
    const host = document.createElement('div');
    host.id = HOST_ID;
    host.style.cssText = 'display:block;width:100%;margin:0;white-space:normal;line-height:normal';
    const root = host.attachShadow({ mode: 'open' });

    root.innerHTML = `
      <style>${CSS}</style>
      <div class="file" role="group" aria-label="Asili decision log">
        <div class="head">
          <p class="eyebrow">Case study · Bukavu, DRC</p>
          <h2>The Asili decision log</h2>
          <p class="lead">You’re on the design team. Make your call at each decision, then see what the Asili team actually did. There are no wrong answers.</p>
          <p class="lead aka">ARC is the American Refugee Committee (now Alight), the organization that asked IDEO.org to help design the service.</p>
          <div class="glance">
            <div><b>Where</b>Bukavu, Democratic Republic of the Congo</div>
            <div><b>Who</b>ARC and four IDEO.org designers</div>
            <div><b>How long</b>12 weeks of design, 11 months to launch</div>
            <div><b>Opened</b>July 2014</div>
          </div>
        </div>
        <div class="tabs" role="tablist"></div>
        <div class="page">
          <div class="entry">
            <h3 class="title" tabindex="-1"></h3>
            <p class="label">The situation</p>
            <div class="situation"></div>
            <p class="question"></p>
            <div class="opts"></div>
            <div class="out"></div>
            <button type="button" class="btn act"></button>
          </div>
          <div class="summary" hidden>
            <h3 class="sumtitle" tabindex="-1">Your case notes</h3>
            <table class="log"><thead><tr><th>Decision</th><th>Your call</th><th>The team</th></tr></thead><tbody></tbody></table>
            <div class="take"><strong>What to carry into your own work</strong>Each decision began with something people said or did, not with an assumption. Take this into the three reflection questions below and share your thinking with your peers.</div>
            <button type="button" class="btn quiet again">Start again</button>
            <p class="note">Nothing here is saved or submitted.</p>
          </div>
        </div>
      </div>
    `;
    Array.from(root.childNodes).forEach(n => { if (n.nodeType === 3) n.remove(); });
    const $ = s => root.querySelector(s);
    const tabs = $('.tabs'), entry = $('.entry'), summary = $('.summary'), opts = $('.opts'), out = $('.out'), act = $('.act'), title = $('.title');
    let step = 0, unlocked = 0, picks = [], locked = [];

    function drawTabs() {
      tabs.replaceChildren();
      DECISIONS.forEach((d, i) => {
        const t = document.createElement('button');
        t.type = 'button';
        t.className = 'tab' + (!summary.hidden ? (i <= unlocked ? ' done' : '') : (i === step ? ' now' : (locked[i] ? ' done' : '')));
        t.textContent = d.tab;
        if (t.className.indexOf('done') > -1 || t.className.indexOf('now') > -1) { t.style.background = d.c; t.style.color = d.fg; }
        t.setAttribute('role', 'tab');
        t.setAttribute('aria-selected', String(summary.hidden && i === step));
        if (locked[i] && !(summary.hidden && i === step)) t.addEventListener('click', () => { step = i; renderEntry(true); });
        else if (!(summary.hidden && i === step)) t.disabled = true;
        tabs.appendChild(t);
      });
    }

    function paint(d) { const f = $('.file'); f.style.setProperty('--c', d.c); f.style.setProperty('--t', d.t); f.style.setProperty('--fg', d.fg); }

    function renderEntry(moveFocus) {
      summary.hidden = true; entry.hidden = false;
      const d = DECISIONS[step];
      paint(d);
      title.textContent = d.title;
      $('.situation').textContent = d.situation;
      $('.question').textContent = d.question;
      opts.replaceChildren(); out.replaceChildren();
      d.options.forEach((text, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'opt'; b.setAttribute('aria-pressed', 'false');
        const l = document.createElement('span'); l.className = 'ltr'; l.textContent = 'ABC'[i];
        const s = document.createElement('span'); s.textContent = text;
        b.append(l, s);
        b.addEventListener('click', () => {
          if (locked[step]) return;
          picks[step] = i;
          Array.from(opts.children).forEach(c => c.setAttribute('aria-pressed', String(c === b)));
          act.disabled = false;
        });
        opts.appendChild(b);
      });
      if (locked[step]) showReveal(); else { act.textContent = 'Lock in my call'; act.disabled = picks[step] === undefined; act.hidden = false; if (picks[step] !== undefined) opts.children[picks[step]].setAttribute('aria-pressed', 'true'); }
      drawTabs();
      if (moveFocus) title.focus();
    }

    function showReveal() {
      const d = DECISIONS[step];
      Array.from(opts.children).forEach((b, i) => {
        b.disabled = true; b.setAttribute('aria-pressed', 'false');
        const tag = document.createElement('span'); tag.className = 'tag';
        if (i === d.team) { b.classList.add('team'); tag.textContent = i === picks[step] ? 'The team · your call' : 'The team'; b.appendChild(tag); }
        else if (i === picks[step]) { b.classList.add('you'); tag.textContent = 'Your call'; b.appendChild(tag); }
        else b.classList.add('faded');
      });
      out.replaceChildren();
      const r = document.createElement('div'); r.className = 'reveal'; r.setAttribute('role', 'status');
      const bar = document.createElement('div'); bar.className = 'bar';
      const a = document.createElement('span'); a.textContent = 'What the team did';
      const c = document.createElement('span'); c.textContent = picks[step] === d.team ? 'You matched the team' : 'You went a different way';
      bar.append(a, c);
      const txt = document.createElement('div'); txt.className = 'txt';
      const p1 = document.createElement('p'); const s1 = document.createElement('strong'); s1.textContent = d.did; p1.appendChild(s1);
      const p2 = document.createElement('p'); p2.textContent = d.why;
      txt.append(p1, p2); r.append(bar, txt); out.appendChild(r);
      act.textContent = step === DECISIONS.length - 1 ? 'See my case notes' : 'Next decision';
      act.disabled = false; act.hidden = false;
    }

    function renderSummary() {
      entry.hidden = true; summary.hidden = false;
      const tb = $('tbody'); tb.replaceChildren();
      DECISIONS.forEach((d, i) => {
        const tr = document.createElement('tr');
        const t1 = document.createElement('td'); t1.className = 'd'; t1.textContent = d.tab;
        const t2 = document.createElement('td'); t2.textContent = d.options[picks[i]];
        const t3 = document.createElement('td'); t3.textContent = d.short;
        const mark = document.createElement('div'); mark.className = 'm'; mark.textContent = picks[i] === d.team ? 'Matched' : 'Different';
        t3.appendChild(mark);
        tr.append(t1, t2, t3); tb.appendChild(tr);
      });
      unlocked = DECISIONS.length - 1;
      paint({ c: '#E0197D', t: '#E0197D', fg: '#FFFFFF' });
      drawTabs();
      $('.sumtitle').focus();
    }

    act.addEventListener('click', () => {
      if (act.disabled) return;
      if (!locked[step]) { locked[step] = true; showReveal(); drawTabs(); act.focus(); return; }
      if (step < DECISIONS.length - 1) { step = locked[step + 1] ? step + 1 : step + 1; renderEntry(true); }
      else renderSummary();
    });
    $('.again').addEventListener('click', () => { step = 0; unlocked = 0; picks = []; locked = []; renderEntry(true); });

    renderEntry(false);
    return host;
  }

  function findMarker() {
    for (const el of document.querySelectorAll('p, li, div, span')) {
      if (el.textContent.trim() !== MARKER) continue;
      let t = el;
      while (t.parentElement && t.parentElement !== document.body && t.parentElement.textContent.trim() === MARKER) t = t.parentElement;
      return t;
    }
    return null;
  }

  function isBlank(el) {
    if (!el || el.id === HOST_ID) return false;
    if (el.textContent.trim() !== '') return false;
    return !el.querySelector('img, video, iframe, svg, canvas, audio, input, button, textarea');
  }

  function closeGaps(host) {
    ['previousElementSibling', 'nextElementSibling'].forEach(side => {
      let n = host[side];
      while (isBlank(n)) { const f = n[side]; n.style.display = 'none'; n = f; }
    });
  }

  function update() {
    if (document.getElementById(HOST_ID)) return;
    const spot = findMarker();
    if (!spot) return;
    const host = build();
    spot.replaceWith(host);
    closeGaps(host);
  }

  window.CAHub.add(update, path => SECTION.test(path + '/'));
})();
