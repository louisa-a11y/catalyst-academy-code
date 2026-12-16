// Catalyst Academy: Week 2 Apply It, 5W1H prep chat
// Replaces the marker line [[INTERVIEW_PLANNER]] in the Apply It lesson. Nothing is saved or submitted.
// The coach is a simple script, not AI. The content follows the Week 2 Apply It task, in friendlier words:
// before the interviews: prepare with 5W1H, then the fieldwork guidelines.
// After the interviews: a short reflection that becomes the comment to share (most surprising insight, how it shaped understanding).

(function () {
  if (window.__caWeek2Planner) return;
  window.__caWeek2Planner = 'v4-5w1h-reflect';

  const SECTION = /\/sections\/1263534\/lessons\//;
  const HOST_ID = 'ca-w2-planner';
  const MARKER = '[[INTERVIEW_PLANNER]]';

  const DAY_ITEMS = [
    ['safe', 'Make it a safe space: say I’m there to learn about their experiences, not to sell or fix anything.'],
    ['consent', 'Get consent: explain how I’ll use my notes, and respect anyone who wants to stay anonymous.'],
    ['open', 'Ask open-ended questions: invite their story in their own words, such as “Can you describe your experience with this issue?”, “What challenges do you face when…?”, “How do you currently deal with this challenge?” and “What would make this experience better for you?”'],
    ['listen', 'Listen actively: let pauses happen, repeat back what I heard, and never suggest answers or push my opinions.'],
    ['document', 'Write it down straight away: exact quotes, emotions, what I noticed around me, and anything that surprised me.']
  ];
  const WHO_BANK = ['Youth', 'Farmers', 'Business owners', 'Other community members or local stakeholders'];

  const STEPS = [
    { id: 'who', w: 'WHO', c: '#00A9D6', type: 'chips', bank: WHO_BANK, ph: 'Or type who, e.g. 3 local youth, 2 business owners',
      ask: 'This is Part 1 of your Final Output worksheet: Fieldwork Preparation (5W1H). First, who will you interview? You’ll hold 3 to 5 conversations. Tap a group, or type it with numbers, for example 3 local youth and 2 business owners.',
      reply: 'Good. Keep that in mind as you prepare the rest.' },
    { id: 'what', w: 'WHAT', c: '#F9B91A', type: 'text', min: 25, max: 300, ph: 'Describe the core issue you will explore…',
      ask: 'What core issue will you explore? Be specific: a sentence or two is perfect.',
      reply: 'Got it. Like the Asili team in Bukavu, you’re there to understand it, not to fix it.' },
    { id: 'wherewhen', w: 'WHERE & WHEN', c: '#EE7623', type: 'text', min: 12, max: 150, ph: 'Where and when will the interviews take place…',
      ask: 'Where and when will the interviews take place? Think about the location or context (in person, by phone) and the timeframe (after work, for example).',
      reply: 'Noted.' },
    { id: 'why', w: 'WHY', c: '#E0197D', type: 'text', min: 25, max: 400, ph: 'Explain why this issue matters to you and the community…',
      ask: 'Why does this issue matter deeply to you and to the community? Use your own words, in a sentence or two.',
      reply: 'Thanks. That completes Part 1 of your worksheet. A heads-up on the “how”: it isn’t decided yet. After your interviews and your synthesis (Parts 2 and 3), you’ll draft it as your Challenge or Opportunity Statement in Part 4: “How might we help [specific community/users] address [root challenge/need] so that [desired outcome/impact]?”' },
    { id: 'day', w: 'ON INTERVIEW DAY', c: '#2E9A48', type: 'check',
      ask: 'Great, that’s Part 1 of your worksheet. Now a few habits for interview day. Tap the ones you’ll follow.',
      reply: 'Good. That completes your preparation. Here it is, ready to copy. After your interviews, come back for a short reflection that turns into your comment.' }
  ];

  const REFLECT = [
    { id: 'surprise', w: 'MOST SURPRISING', c: '#E0197D', type: 'text', min: 25, max: 400, ph: 'Share the insight that surprised you most…',
      ask: 'Welcome back! What was the most surprising insight from your community interviews? A sentence or two is great.',
      reply: 'That is worth sharing.' },
    { id: 'shaped', w: 'HOW IT SHAPED YOU', c: '#1F38DE', type: 'text', min: 25, max: 400, ph: 'Explain how this changed your understanding of the challenge…',
      ask: 'And how has it shaped your understanding of the challenge you are exploring?',
      reply: 'Thanks. Here is your comment, ready to copy.' }
  ];

  const CSS = `
    * { box-sizing: border-box; }
    :host { display: block; }
    .wrap { max-width: 640px; margin: 0 auto; color: #292333; color-scheme: light; font: 15px/1.45 Arial, sans-serif; white-space: normal; letter-spacing: normal; border: 1px solid #D5D3DA; border-radius: 18px; overflow: hidden; background: #FFFFFF; }
    p { margin: 0; }
    .top { display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: #2B0047; color: #FFFFFF; }
    .av { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: #F9B91A; color: #2B0047; font-weight: 800; font-size: 15px; letter-spacing: -.3px; }
    .top b { display: block; font-size: 16px; }
    .top span { font-size: 12px; color: #E4E6E9; }
    .prog { height: 6px; background: #E4E6E9; }
    .prog i { display: block; height: 100%; width: 0; background: #F9B91A; transition: width .4s ease; }
    .log { height: 430px; overflow-y: auto; padding: 16px; background: #E4E6E9; display: flex; flex-direction: column; gap: 10px; scroll-behavior: smooth; }
    .log > * { flex: none; }
    .row { display: flex; gap: 8px; max-width: 100%; animation: pop .25s ease both; }
    .row.me { justify-content: flex-end; }
    .mini { flex: none; align-self: flex-end; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #2B0047; color: #F9B91A; font-size: 10px; font-weight: 800; letter-spacing: -.2px; }
    .bub { max-width: 82%; padding: 10px 14px; border-radius: 16px; background: #FFFFFF; border-bottom-left-radius: 4px; overflow-wrap: anywhere; }
    .tag { display: inline-block; margin-bottom: 4px; padding: 2px 8px; border-radius: 99px; font-size: 11px; font-weight: 800; letter-spacing: 1px; background: var(--c); color: var(--fg, #2B0047); }
    .me .bub { background: #F9B91A; color: #2B0047; border-radius: 16px; border-bottom-right-radius: 4px; font-weight: 600; white-space: pre-wrap; }
    .typing { display: inline-flex; gap: 4px; padding: 14px; }
    .typing i { width: 7px; height: 7px; border-radius: 50%; background: #6A6573; animation: blink 1s infinite; }
    .typing i:nth-child(2) { animation-delay: .15s; } .typing i:nth-child(3) { animation-delay: .3s; }
    .card { align-self: stretch; max-width: 100%; border: 3px solid #2B0047; border-radius: 14px; overflow: hidden; background: #FFFFFF; animation: pop .3s ease both; }
    .card .ph { padding: 10px 14px; background: #2B0047; color: #F9B91A; font-weight: 800; }
    .card .pb { padding: 12px 14px; }
    .card dl { margin: 0; }
    .card dt { margin-top: 10px; display: inline-block; padding: 1px 8px; border-radius: 99px; font-size: 11px; font-weight: 800; letter-spacing: 1px; background: var(--c); color: var(--fg, #2B0047); }
    .card dt:first-child { margin-top: 0; }
    .card dd { margin: 3px 0 0; white-space: pre-wrap; }
    .card ol { margin: 3px 0 0; padding-left: 20px; }
    .sub { margin: 14px 0 8px; padding-top: 10px; border-top: 2px solid #E4E6E9; font-size: 12px; font-weight: 800; letter-spacing: .8px; text-transform: uppercase; color: #45414A; }
    .cm { margin-top: 14px; padding: 10px 12px; background: #E4E6E9; border-left: 5px solid #2B0047; border-radius: 4px 10px 10px 4px; }
    .cm strong { display: block; margin-bottom: 3px; color: #2B0047; font-size: 13px; }
    .btns { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    button { font: inherit; cursor: pointer; }
    .btn { padding: 10px 16px; border: 0; border-radius: 8px; background: #F9B91A; color: #2B0047; font-weight: 700; }
    .btn.quiet { background: #FFFFFF; border: 1px solid #BDB9C4; color: #292333; }
    .btn:disabled { background: #E4E6E9; color: #8A8592; cursor: not-allowed; }
    .note { margin-top: 10px; font-size: 12px; color: #45414A; }
    .comp { padding: 12px 16px 14px; background: #FFFFFF; border-top: 1px solid #D5D3DA; min-height: 74px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
    .chip { padding: 7px 12px; border-radius: 99px; border: 2px solid #2B0047; background: #FFFFFF; color: #2B0047; font-size: 13px; font-weight: 700; text-align: left; }
    .chip:hover { background: #E4E6E9; }
    .chip[aria-pressed="true"] { background: #2B0047; color: #FFFFFF; }
    .chips.long .chip { border-radius: 14px; }
    .send { display: flex; gap: 8px; }
    .send input, .own { flex: 1; min-width: 0; padding: 10px 14px; border: 2px solid #BDB9C4; border-radius: 99px; font: inherit; color: #292333; background: #FFFFFF; }
    .own { width: 100%; margin-bottom: 10px; }
    .send input:focus, .own:focus { outline: 3px solid #F9B91A; border-color: #2B0047; }
    .send button { padding: 10px 18px; border: 0; border-radius: 99px; background: #2B0047; color: #FFFFFF; font-weight: 700; }
    .send button:disabled { background: #BDB9C4; cursor: not-allowed; }
    .ta { display: block; width: 100%; min-height: 68px; padding: 10px 14px; border: 2px solid #BDB9C4; border-radius: 14px; font: inherit; color: #292333; background: #FFFFFF; resize: none; }
    .ta:focus { outline: 3px solid #F9B91A; border-color: #2B0047; }
    .meter { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 8px; }
    .meter .go { padding: 10px 18px; border: 0; border-radius: 99px; background: #2B0047; color: #FFFFFF; font-weight: 700; }
    .meter .go:disabled { background: #BDB9C4; cursor: not-allowed; }
    .hint { font-size: 12px; color: #45414A; }
    .hint.ok { color: #1F7A37; font-weight: 700; }
    .wait { font-size: 13px; color: #6A6573; }
    button:focus-visible { outline: 3px solid #2B0047; outline-offset: 2px; }
    [hidden] { display: none !important; }
    @keyframes pop { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
    @keyframes blink { 0%, 80%, 100% { opacity: .25; } 40% { opacity: 1; } }
    @media (max-width: 600px) { .log { height: 400px; padding: 12px; } .bub { max-width: 88%; } .comp { padding: 10px 12px 12px; } }
    @media (prefers-reduced-motion: reduce) { .row, .card { animation: none; } .typing i { animation: none; opacity: .6; } .log { scroll-behavior: auto; } .prog i { transition: none; } }
  `;

  const dark = c => c === '#2B0047' || c === '#E0197D' || c === '#1F38DE';

  function build() {
    const host = document.createElement('div');
    host.id = HOST_ID;
    host.style.cssText = 'display:block;width:100%;margin:0;white-space:normal;line-height:normal';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>${CSS}</style>
      <div class="wrap" role="group" aria-label="5W1H preparation chat">
        <div class="top"><div class="av" aria-hidden="true">CA</div><div><b>Interview prep coach</b><span>Prepare for your interviews, then reflect</span></div></div>
        <div class="prog" aria-hidden="true"><i></i></div>
        <div class="log" role="log" aria-live="polite" aria-label="Conversation"></div>
        <div class="comp"></div>
      </div>`;
    Array.from(root.childNodes).forEach(n => { if (n.nodeType === 3) n.remove(); });
    const $ = s => root.querySelector(s);
    const log = $('.log'), comp = $('.comp'), bar = $('.prog i');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = {};
    let session = 0;
    let flow = STEPS;

    const toEnd = () => { log.scrollTop = log.scrollHeight; };
    const progress = n => { bar.style.width = Math.round((n / flow.length) * 100) + '%'; };
    function lock(msg) { comp.replaceChildren(); const p = document.createElement('p'); p.className = 'wait'; p.textContent = msg || ''; comp.appendChild(p); }

    function tagEl(step, label) {
      const t = document.createElement('span'); t.className = 'tag'; t.style.setProperty('--c', step.c); t.style.setProperty('--fg', dark(step.c) ? '#FFFFFF' : '#2B0047'); t.textContent = label || step.w; return t;
    }

    function coach(text, step, after) {
      const my = session;
      const typing = document.createElement('div'); typing.className = 'row';
      typing.innerHTML = '<div class="mini" aria-hidden="true">CA</div><div class="bub"><span class="typing"><i></i><i></i><i></i></span></div>';
      log.appendChild(typing); toEnd();
      setTimeout(() => {
        if (my !== session) return;
        typing.remove();
        const row = document.createElement('div'); row.className = 'row';
        const mini = document.createElement('div'); mini.className = 'mini'; mini.setAttribute('aria-hidden', 'true'); mini.textContent = 'CA';
        const bub = document.createElement('div'); bub.className = 'bub';
        if (step) { bub.appendChild(tagEl(step)); bub.appendChild(document.createElement('br')); }
        bub.appendChild(document.createTextNode(text));
        row.append(mini, bub); log.appendChild(row); toEnd();
        if (after) after();
      }, reduce ? 0 : 550);
    }

    function me(text) {
      const row = document.createElement('div'); row.className = 'row me';
      const bub = document.createElement('div'); bub.className = 'bub'; bub.textContent = text;
      row.appendChild(bub); log.appendChild(row); toEnd();
    }

    const dayLines = () => DAY_ITEMS.filter(d => state.day.indexOf(d[0]) > -1).map(d => d[1]);

    function worksheetText() {
      return [
        'FIELDWORK PREPARATION (5W1H)',
        'Who: ' + state.who, 'What: ' + state.what, 'Where & When: ' + state.wherewhen, 'Why: ' + state.why,
        '',
        'ON INTERVIEW DAY'
      ].concat(dayLines().map(l => '• ' + l)).join('\n');
    }

    function copyTo(btn, text, label) {
      const ok = () => { btn.textContent = 'Copied'; setTimeout(() => { btn.textContent = label; }, 2000); };
      const fb = () => { const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0'; root.appendChild(ta); ta.select(); let d = false; try { d = document.execCommand('copy'); } catch (e) { d = false; } ta.remove(); if (d) ok(); else btn.textContent = 'Select the text and copy it'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fb); else fb();
    }

    function planCard() {
      const card = document.createElement('div'); card.className = 'card';
      const ph = document.createElement('div'); ph.className = 'ph'; ph.textContent = 'Part 1 of your worksheet: Fieldwork Preparation (5W1H)';
      const pb = document.createElement('div'); pb.className = 'pb';
      const mk = () => document.createElement('dl');
      const add = (dl, step, label, text, list) => {
        const dt = document.createElement('dt'); dt.style.setProperty('--c', step.c); dt.style.setProperty('--fg', dark(step.c) ? '#FFFFFF' : '#2B0047'); dt.textContent = label;
        const dd = document.createElement('dd');
        if (list) { const ol = document.createElement('ol'); list.forEach(q => { const li = document.createElement('li'); li.textContent = q; ol.appendChild(li); }); dd.appendChild(ol); } else dd.textContent = text;
        dl.append(dt, dd);
      };
      const dl1 = mk();
      add(dl1, STEPS[0], 'WHO', state.who); add(dl1, STEPS[1], 'WHAT', state.what); add(dl1, STEPS[2], 'WHERE & WHEN', state.wherewhen); add(dl1, STEPS[3], 'WHY', state.why);
      const sub = document.createElement('p'); sub.className = 'sub'; sub.textContent = 'For interview day';
      const dl2 = mk();
      add(dl2, STEPS[4], 'HABITS TO FOLLOW', dayLines().map(l => '• ' + l).join('\n'));
      const btns = document.createElement('div'); btns.className = 'btns';
      const mkb = (t, c) => { const b = document.createElement('button'); b.type = 'button'; b.className = c; b.textContent = t; return b; };
      const c1 = mkb('Copy my plan', 'btn'), refl = mkb('I’ve done my interviews: write my comment', 'btn'), again = mkb('Start again', 'btn quiet');
      btns.append(c1, refl, again);
      const note = document.createElement('p'); note.className = 'note'; note.textContent = 'Nothing here is saved or submitted. You’ll add this to your Final Output worksheet after the Compass Check, so for now paste your plan into a doc or your phone’s notes app, or write it down, and keep it with you for your interviews. After your interviews, the second button helps you write the comment to share below the lesson.';
      const how = document.createElement('p'); how.className = 'sub'; how.textContent = 'When is the “how” decided? After your interviews and synthesis (Parts 2 and 3), you’ll draft your Challenge or Opportunity Statement in Part 4: “How might we help [specific community/users] address [root challenge/need] so that [desired outcome/impact]?”';
      pb.append(dl1, sub, dl2, how, btns, note); card.append(ph, pb);
      c1.addEventListener('click', () => copyTo(c1, worksheetText(), 'Copy my plan'));
      refl.addEventListener('click', () => { refl.disabled = true; beginReflection(); });
      again.addEventListener('click', start);
      log.style.height = 'min(640px, 80vh)'; log.appendChild(card); log.scrollTop = Math.max(0, card.offsetTop - 12);
    }

    const commentText = () => state.surprise + '\n\n' + state.shaped;

    function commentCard() {
      const card = document.createElement('div'); card.className = 'card';
      const ph = document.createElement('div'); ph.className = 'ph'; ph.textContent = 'Your comment: Share your fieldwork discoveries';
      const pb = document.createElement('div'); pb.className = 'pb';
      const tx = document.createElement('p'); tx.style.whiteSpace = 'pre-wrap'; tx.textContent = commentText();
      const btns = document.createElement('div'); btns.className = 'btns';
      const c = document.createElement('button'); c.type = 'button'; c.className = 'btn'; c.textContent = 'Copy my comment';
      const again = document.createElement('button'); again.type = 'button'; again.className = 'btn quiet'; again.textContent = 'Start again';
      btns.append(c, again);
      const note = document.createElement('p'); note.className = 'note'; note.textContent = 'Nothing here is saved or submitted. Paste your comment below the lesson, then read what other participants found. You may spot patterns across communities.';
      pb.append(tx, btns, note); card.append(ph, pb);
      c.addEventListener('click', () => copyTo(c, commentText(), 'Copy my comment'));
      again.addEventListener('click', start);
      log.appendChild(card); log.scrollTop = Math.max(0, card.offsetTop - 12);
    }

    function finish() {
      progress(flow.length); lock('');
      const prep = flow === STEPS;
      if (prep) planCard(); else commentCard();
      comp.replaceChildren(); const p = document.createElement('p'); p.className = 'wait'; p.textContent = prep ? 'Preparation done. Copy your plan above before you leave, and come back after your interviews.' : 'All done. Copy your comment above, or start again.'; comp.appendChild(p);
    }

    function beginReflection() {
      session += 1; flow = REFLECT; state.surprise = ''; state.shaped = '';
      me('I’ve done my interviews'); progress(0); lock('Coach is typing…');
      coach('Great. Remember how the Asili team’s turning point came from what one woman told them? Two quick questions, about 5 minutes in all, will turn what you heard into the comment you share below the lesson.', null, () => next(0));
    }

    function next(i) {
      if (i >= flow.length) { finish(); return; }
      progress(i); lock('Coach is typing…');
      coach(flow[i].ask, flow[i], () => composer(i));
    }

    function answered(i, text) {
      me(text); lock('Coach is typing…');
      const last = i === flow.length - 1;
      coach(flow[i].reply, null, () => { if (last) finish(); else next(i + 1); });
    }

    function textBox(cfg, onSubmit) {
      comp.replaceChildren();
      const ta = document.createElement('textarea'); ta.className = 'ta'; ta.rows = 2; ta.maxLength = cfg.max; ta.placeholder = cfg.ph; ta.setAttribute('aria-label', cfg.ask);
      const meter = document.createElement('div'); meter.className = 'meter';
      const hint = document.createElement('span'); hint.className = 'hint'; hint.setAttribute('aria-live', 'polite');
      const go = document.createElement('button'); go.type = 'button'; go.className = 'go'; go.textContent = 'Send'; go.disabled = true;
      const upd = () => {
        const n = ta.value.trim().length; const ok = n >= cfg.min;
        go.disabled = !ok; hint.classList.toggle('ok', ok);
        hint.textContent = ok ? 'Nice detail · ' + n + ' / ' + cfg.max : 'Add a little more detail · ' + n + ' / ' + cfg.min + ' minimum';
      };
      const submit = () => { const v = ta.value.trim(); if (v.length < cfg.min) return; onSubmit(v); };
      ta.addEventListener('input', upd);
      ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } });
      go.addEventListener('click', submit);
      if (cfg.chip && cfg.chip[1]) {
        const chips = document.createElement('div'); chips.className = 'chips';
        const c = document.createElement('button'); c.type = 'button'; c.className = 'chip'; c.textContent = cfg.chip[0];
        c.addEventListener('click', () => { ta.value = cfg.chip[1].slice(0, cfg.max); upd(); ta.focus({ preventScroll: true }); });
        chips.appendChild(c); comp.appendChild(chips);
      }
      meter.append(hint, go); comp.append(ta, meter); upd(); if (!reduce) ta.focus({ preventScroll: true });
    }

    function composer(i) {
      const s = flow[i];
      comp.replaceChildren();
      if (s.type === 'text') { textBox({ ask: s.ask, ph: s.ph, min: s.min, max: s.max }, v => { state[s.id] = v; answered(i, v); }); return; }
      const picked = [];
      const chips = document.createElement('div'); chips.className = 'chips' + (s.type === 'check' ? ' long' : '');
      const items = s.type === 'check' ? DAY_ITEMS : s.bank.map(q => [q, q]);
      let inp = null;
      const send = document.createElement('button'); send.type = 'button'; send.className = 'btn'; send.textContent = 'Send'; send.disabled = true;
      const valid = () => picked.length > 0 || (inp && inp.value.trim() !== '');
      const sync = () => { send.disabled = !valid(); };
      items.forEach(it => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = it[1]; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { const k = picked.indexOf(it[0]); if (k > -1) picked.splice(k, 1); else picked.push(it[0]); b.setAttribute('aria-pressed', String(k === -1)); sync(); });
        chips.appendChild(b);
      });
      comp.appendChild(chips);
      if (s.type === 'chips') {
        inp = document.createElement('input'); inp.type = 'text'; inp.className = 'own'; inp.maxLength = 150; inp.placeholder = s.ph; inp.setAttribute('aria-label', 'Your own answer'); inp.addEventListener('input', sync); comp.appendChild(inp);
      }
      send.addEventListener('click', () => {
        if (!valid()) return;
        if (s.type === 'check') { state.day = picked.slice(); answered(i, dayLines().map(l => '• ' + l.split(':')[0]).join('\n')); return; }
        const list = picked.slice(); if (inp && inp.value.trim()) list.push(inp.value.trim());
        state.who = list.join(', '); answered(i, state.who);
      });
      comp.appendChild(send);
      if (s.type === 'check') { const n = document.createElement('p'); n.className = 'note'; n.textContent = 'Tap at least one, ideally all five.'; comp.appendChild(n); }
    }

    function start() {
      session += 1; flow = STEPS; Object.keys(state).forEach(k => delete state[k]); state.day = [];
      log.replaceChildren(); log.style.height = ''; progress(0); lock('Coach is typing…');
      coach('Hi! In the Asili case study, one woman’s story about never knowing what a prenatal visit would cost changed the whole design. Now it’s your turn to listen to your own community the same way.', null, () => {
        coach('This chat helps you prepare your fieldwork with the 5W1H framework. It takes about 10 minutes, and what you write becomes Part 1 of your Final Output worksheet, which you’ll add after the Compass Check. We’ll cover who, what, where and when, and why, then a few habits for interview day. The “how” comes later, once you’ve done your interview notes and synthesis. After your interviews, come back for a 5-minute reflection that becomes your comment. Where are you right now?', null, () => {
          comp.replaceChildren();
          const chips = document.createElement('div'); chips.className = 'chips';
          const go = document.createElement('button'); go.type = 'button'; go.className = 'chip'; go.textContent = 'I’m preparing for my interviews';
          go.addEventListener('click', () => { me('I’m preparing for my interviews'); next(0); });
          const back = document.createElement('button'); back.type = 'button'; back.className = 'chip'; back.textContent = 'I’ve done my interviews';
          back.addEventListener('click', () => { beginReflection(); });
          chips.append(go, back); comp.appendChild(chips);
        });
      });
    }

    start();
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
