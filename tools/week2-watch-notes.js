// Catalyst Academy: Week 2 Watch notes
// A simple notepad with copy-as-text. Nothing is saved or submitted.

(function () {
  const LESSON = '5027959';
  const ID = 'ca-watch-notes';

  const fields = [
    ['One idea that stood out', 'What stayed with you from the video?'],
    ['A question I still have', 'What would you like to understand better?'],
    ['How this connects to my community challenge', 'Where might this show up in your own work?']
  ];

  function build() {
    const host = document.createElement('div');
    host.id = ID;
    host.style.cssText = 'display:block;width:100%;margin:20px 0';

    const shadow = host.attachShadow({ mode: 'open' });

    shadow.innerHTML = `
      <style>
        * { box-sizing: border-box; }
        section {
          background: #E4E6E9;
          color: #2B0047;
          color-scheme: light;
          white-space: normal;
          letter-spacing: normal;
          font: 14px/1.5 Arial, sans-serif;
          padding: 20px;
          border-radius: 16px;
        }
        .eyebrow { font-size: 10px; font-weight: 800; letter-spacing: 1.4px; margin: 0 0 6px; }
        h2 { font-size: 22px; line-height: 1.3; margin: 0 0 8px; }
        .intro { color: #45414A; font-size: 13px; margin: 0 0 16px; }
        label { display: block; font-weight: 700; margin: 14px 0 6px; }
        textarea {
          white-space: pre-wrap;
          width: 100%;
          min-height: 84px;
          resize: vertical;
          font: inherit;
          color: #2B0047;
          background: #FFFFFF;
          border: 1px solid #BBB;
          border-radius: 8px;
          padding: 10px;
        }
        textarea:focus-visible, button:focus-visible { outline: 3px solid #2B0047; outline-offset: 2px; }
        .bar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 16px; }
        button {
          font: inherit;
          font-weight: 700;
          cursor: pointer;
          border: 0;
          border-radius: 8px;
          padding: 11px 18px;
          background: #FFB431;
          color: #2B0047;
        }
        button.quiet { background: #FFFFFF; border: 1px solid #BBB; }
        .status { font-size: 13px; color: #176B39; font-weight: 700; }
        .note { font-size: 12px; color: #45414A; margin: 14px 0 0; }
        @media (max-width: 600px) { section { padding: 14px; } }
      </style>

      <section aria-label="Watch notes">
        <p class="eyebrow">CATALYST ACADEMY · WEEK 2 · WATCH</p>
        <h2>Capture what stands out</h2>
        <p class="intro">Jot down your thoughts as you watch. All fields are optional.</p>

        ${fields.map((field, i) => `
          <label for="f${i}">${field[0]}</label>
          <textarea id="f${i}" placeholder="${field[1]}"></textarea>
        `).join('')}

        <div class="bar">
          <button type="button" id="copy">Copy my notes</button>
          <button type="button" class="quiet" id="clear">Clear</button>
          <span class="status" id="status" role="status"></span>
        </div>

        <p class="note">Your notes are not saved or submitted. Copy them before you leave or refresh this page.</p>
      </section>
    `;

    const boxes = Array.from(shadow.querySelectorAll('textarea'));
    const status = shadow.getElementById('status');
    let timer;

    function say(message) {
      status.textContent = message;
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ''; }, 3000);
    }

    function asText() {
      return 'Week 2 Watch notes\n\n' + fields.map((field, i) =>
        field[0] + '\n' + (boxes[i].value.trim() || '(left blank)')
      ).join('\n\n');
    }

    shadow.getElementById('copy').addEventListener('click', () => {
      const text = asText();

      const fallback = () => {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(area);
        area.select();
        let done = false;
        try { done = document.execCommand('copy'); } catch (error) {}
        area.remove();
        say(done ? 'Copied' : 'Could not copy. Select the text and copy it yourself.');
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => say('Copied'), fallback);
      } else {
        fallback();
      }
    });

    shadow.getElementById('clear').addEventListener('click', () => {
      boxes.forEach(box => { box.value = ''; });
      say('Cleared');
    });

    return host;
  }

  function findAnchor() {
    const paragraph = Array.from(document.querySelectorAll('p')).find(p =>
      /^as you watch, consider/i.test(p.textContent.trim())
    );

    if (!paragraph) return null;

    const next = paragraph.nextElementSibling;

    return next && /^(UL|OL)$/.test(next.tagName) ? next : paragraph;
  }

  let warned = false;

  function update() {
    const existing = document.getElementById(ID);
    const onLesson = location.pathname.replace(/\/$/, '').endsWith('/lessons/' + LESSON);

    if (!onLesson) {
      if (existing) existing.remove();
      return;
    }

    if (existing) return;

    const anchor = findAnchor();

    if (!anchor) {
      if (!warned) { warned = true; console.warn('[CA] watch notes: anchor text not found'); }
      return;
    }

    anchor.insertAdjacentElement('afterend', build());
  }

  window.CAHub.add(update, p => p.endsWith('/lessons/' + LESSON));
})();
