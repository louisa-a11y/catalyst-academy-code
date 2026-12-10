// Catalyst Academy: Week completion celebration
// Fires when a participant clicks "Complete week" on the last lesson of a week.
//
// To add a week: add its section ID to SECTIONS (the number in the week's lesson
// address, after /sections/). The wording for all six weeks is already in COPY.
//
// confettiOnly: true is for the LAST week of a course. Circle shows its own
// "Congratulations" message there, so only confetti is added on top of it.
// Week 2 is the last week for now. Remove its confettiOnly line when Week 3 goes live.
//
// Preview a week that is listed in SECTIONS: add ?ca-celebrate=1 to a course page address.

(function () {
  if (window.__caWeekCelebration) return;
  window.__caWeekCelebration = 'v2';

  // Section ID -> week number
  const SECTIONS = {
    '1277330': 1,
    '1263534': 2
  };

  const COPY = {
    1: { title: 'Locate Yourself', line: "You've explored what matters to you and how you want to show up." },
    2: { title: 'Find Your Starting Point', line: "You've practiced listening and chosen where to begin.", confettiOnly: true },
    3: { line: "You've taken your first step along your chosen pathway." },
    4: { line: "You've explored your challenge or learned from trying your response." },
    5: { line: "You've shaped your next direction and brought your learning together." },
    6: { title: 'Tell the Story', headline: "You've completed the Academy!", line: "Celebrate what you've learned and the next step you'll take with your community." }
  };

  const style = document.createElement('style');

  style.textContent = `
    .ca-week-overlay {
      position: fixed;
      inset: 0;
      z-index: 2147483000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(43, 0, 71, 0.72);
      overflow: hidden;
      animation: caWeekFade 0.35s ease both;
    }

    .ca-week-card {
      position: relative;
      width: min(100%, 460px);
      box-sizing: border-box;
      background: #300746;
      border-left: 5px solid #FFB431;
      border-radius: 16px;
      padding: 32px 26px 26px;
      text-align: center;
      color: #FFFFFF;
      font-family: Arial, sans-serif;
      animation: caWeekPop 0.6s cubic-bezier(.2,1.2,.4,1) both;
    }

    .ca-week-eyebrow {
      margin: 0 0 6px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.3px;
      text-transform: uppercase;
      color: #DFCDE8;
    }

    .ca-week-icon { font-size: 44px; margin-bottom: 8px; }

    .ca-week-title {
      color: #FFB431;
      font-size: 28px;
      font-weight: 700;
      line-height: 1.25;
      margin: 0 0 10px;
    }

    .ca-week-message {
      font-size: 17px;
      line-height: 1.5;
      margin: 0 0 6px;
      color: #FFFFFF;
    }

    .ca-week-line {
      font-size: 14px;
      line-height: 1.6;
      margin: 0 0 22px;
      color: #DFCDE8;
    }

    .ca-week-close {
      font: inherit;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      border: 0;
      border-radius: 10px;
      padding: 12px 28px;
      background: #FFB431;
      color: #2B0047;
    }

    .ca-week-close:focus-visible {
      outline: 3px solid #FFFFFF;
      outline-offset: 3px;
    }

    .ca-week-confetti {
      position: absolute;
      top: -20px;
      width: 8px;
      height: 13px;
      pointer-events: none;
      animation: caWeekFall 3.2s ease-in both;
    }

    .ca-week-layer {
      position: fixed;
      inset: 0;
      z-index: 2147483000;
      overflow: hidden;
      pointer-events: none;
    }

    @keyframes caWeekFade { from { opacity: 0; } to { opacity: 1; } }

    @keyframes caWeekPop {
      from { opacity: 0; transform: translateY(18px) scale(0.9); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes caWeekFall {
      0% { opacity: 0; transform: translateY(0) rotate(0); }
      10% { opacity: 1; }
      85% { opacity: 1; }
      100% { opacity: 0; transform: translateY(105vh) rotate(540deg); }
    }

    @media (max-width: 600px) {
      .ca-week-title { font-size: 23px; }
    }

    @media (prefers-reduced-motion: reduce) {
      .ca-week-overlay, .ca-week-card { animation: none; }
      .ca-week-confetti { display: none; }
    }
  `;

  document.head.appendChild(style);

  const shown = new Set();

  function celebrate(number, force) {
    const week = COPY[number];

    if (!week || document.querySelector('.ca-week-overlay')) return;

    const user = window.circleUser;
    const key = 'ca-week-celebrated-' + number + '-' +
      (user?.publicUid || 'current-session');

    let seen = shown.has(key);

    if (!seen && user?.publicUid) {
      try { seen = localStorage.getItem(key) === 'yes'; } catch (error) {}
    }

    if (seen && !force) return;

    shown.add(key);

    if (user?.publicUid) {
      try { localStorage.setItem(key, 'yes'); } catch (error) {}
    }

    const colors = ['#FFB431', '#FFFFFF', '#39BBA3', '#F17A43', '#C7A2EC'];

    if (week.confettiOnly) {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const layer = document.createElement('div');
      layer.className = 'ca-week-layer';
      layer.setAttribute('aria-hidden', 'true');

      for (let i = 0; i < 90; i++) {
        const piece = document.createElement('span');
        piece.className = 'ca-week-confetti';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[i % colors.length];
        piece.style.animationDelay = Math.random() * 1.2 + 's';
        piece.style.animationDuration = 2.6 + Math.random() * 1.6 + 's';
        layer.appendChild(piece);
      }

      document.body.appendChild(layer);
      setTimeout(() => layer.remove(), 6000);
      return;
    }

    const name =
      typeof user?.firstName === 'string' ? user.firstName.trim()
      : typeof user?.name === 'string' ? user.name.trim().split(/\s+/)[0]
      : '';

    const overlay = document.createElement('div');
    overlay.className = 'ca-week-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Week ' + number + ' complete');

    const card = document.createElement('div');
    card.className = 'ca-week-card';

    const eyebrow = document.createElement('p');
    eyebrow.className = 'ca-week-eyebrow';
    eyebrow.textContent = 'Week ' + number + (week.title ? ' \u00B7 ' + week.title : '');

    const icon = document.createElement('div');
    icon.className = 'ca-week-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '🎉';

    const title = document.createElement('h2');
    title.className = 'ca-week-title';
    title.textContent = name ? 'Well done, ' + name + '!' : 'Well done!';

    const message = document.createElement('p');
    message.className = 'ca-week-message';
    message.textContent = week.headline || "You've completed Week " + number + '!';

    const line = document.createElement('p');
    line.className = 'ca-week-line';
    line.textContent = week.line;

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'ca-week-close';
    close.textContent = 'Continue';

    card.append(eyebrow, icon, title, message, line, close);
    overlay.appendChild(card);

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i = 0; i < 70; i++) {
        const piece = document.createElement('span');
        piece.className = 'ca-week-confetti';
        piece.setAttribute('aria-hidden', 'true');
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[i % colors.length];
        piece.style.animationDelay = Math.random() * 0.9 + 's';
        piece.style.animationDuration = 2.6 + Math.random() * 1.6 + 's';
        overlay.appendChild(piece);
      }
    }

    const previous = document.activeElement;

    function dismiss() {
      document.removeEventListener('keydown', onKey, true);
      overlay.remove();
      if (previous && previous.focus) previous.focus({ preventScroll: true });
    }

    function onKey(event) {
      if (event.key === 'Escape') dismiss();
    }

    close.addEventListener('click', dismiss);
    overlay.addEventListener('click', event => {
      if (event.target === overlay) dismiss();
    });
    document.addEventListener('keydown', onKey, true);

    document.body.appendChild(overlay);
    close.focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    const button = event.target.closest && event.target.closest('button');

    if (!button || button.closest('.ca-week-overlay')) return;

    const label = button.querySelector('span.truncate') || button;

    if (label.textContent.trim() !== 'Complete week') return;

    const match = location.pathname.match(/\/sections\/(\d+)\/lessons\//);

    if (!match || !SECTIONS[match[1]]) return;

    setTimeout(() => celebrate(SECTIONS[match[1]], false), 600);
  }, true);

  // Preview: add ?ca-celebrate=1 or ?ca-celebrate=2 to any page address.
  try {
    const wanted = Number(new URLSearchParams(location.search).get('ca-celebrate'));

    if (COPY[wanted] && Object.values(SECTIONS).includes(wanted)) {
      const start = () => setTimeout(() => celebrate(wanted, true), 500);
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
      } else {
        start();
      }
    }
  } catch (error) {}
})();
