// Catalyst Academy — Course Home: "Week complete" marks + Self Foundation complete card
// Marks a week only when every lesson listed under it shows as completed.
// Does nothing if it cannot read the page. To add a week: add it to WEEK_SECTIONS.

(function () {
  if (window.__caCourseHome) return;
  window.__caCourseHome = 'v3';

  const WEEK_SECTIONS = { '1': '1277330', '2': '1263534' };
  const COURSE_PATH = '/c/self-foundation';
  const WEEK_RE = /^\s*(?:\[V\d+\]\s*)?Week\s+(\d+)\b/i;

  const style = document.createElement('style');

  style.textContent = `
    .ca-week-done {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin: 0 0 0 12px;
      vertical-align: middle;
      padding: 4px 12px;
      border-radius: 999px;
      background: #FFB431;
      color: #2B0047;
      font-size: 12px;
      font-weight: 700;
      line-height: 1.4;
      letter-spacing: 0.2px;
      white-space: nowrap;
    }

    #ca-course-complete {
      position: relative;
      overflow: hidden;
      box-sizing: border-box;
      width: 100%;
      background: #300746;
      border-left: 5px solid #FFB431;
      border-radius: 12px;
      padding: 28px 24px 24px;
      margin: 16px 0 24px;
      color: #FFFFFF;
      text-align: center;
    }


    #ca-course-complete .ca-cc-title {
      color: #FFB431;
      font-size: 26px;
      font-weight: 700;
      margin-bottom: 8px;
    }

    #ca-course-complete .ca-cc-message { font-size: 16px; line-height: 1.6; }

    #ca-course-complete .ca-cc-sub {
      color: #DFCDE8;
      font-size: 14px;
      line-height: 1.6;
      margin-top: 8px;
    }

    #ca-course-complete.ca-cc-play { animation: caCcReveal 0.8s ease both; }

    .ca-cc-confetti {
      position: absolute;
      top: 0;
      width: 7px;
      height: 11px;
      pointer-events: none;
      animation: caCcFall 2.6s ease-out both;
    }

    @keyframes caCcReveal {
      from { opacity: 0; transform: translateY(12px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes caCcFall {
      0% { opacity: 0; transform: translateY(-20px) rotate(0); }
      15% { opacity: 1; }
      80% { opacity: 1; }
      100% { opacity: 0; transform: translateY(280px) rotate(360deg); }
    }

    @media (max-width: 600px) {
      #ca-course-complete { padding: 18px; }
      #ca-course-complete .ca-cc-title { font-size: 22px; }
    }

    @media (prefers-reduced-motion: reduce) {
      #ca-course-complete.ca-cc-play { animation: none; }
      .ca-cc-confetti { display: none; }
    }
  `;

  document.head.appendChild(style);

  // Confetti plays every time the card appears (each page load or return to this page).
  // A 3-second pause stops it replaying when Circle quietly redraws the page.
  let lastPlayed = 0;

  function visible(element) {
    return element.getClientRects().length > 0 &&
      !element.closest('[hidden], [aria-hidden="true"]');
  }

  // Circle shows a "Complete" label on each finished lesson card.
  // A week counts as complete when its block holds one such label per activity.
  // Returns true (complete), false (not complete) or null (cannot tell).
  function weekState(week) {
    let block = week.h.parentElement;

    for (let node = block, i = 0; node && i < 10; node = node.parentElement, i++) {
      const otherWeek = Array.from(node.querySelectorAll('h6')).some(
        h => h !== week.h && WEEK_RE.test(h.textContent)
      );

      if (otherWeek) break;

      block = node;
    }

    const counted = week.h.parentElement.textContent.match(/(\d+)\s+activities/i);

    if (!counted) return null;

    // A collapsed week shows no lesson cards, so we cannot tell yet.
    if (!block.querySelector('a[href*="/lessons/"]')) return null;

    const total = Number(counted[1]);
    const isLabel = element => /^\s*Complete\s*$/i.test(element.textContent);

    const labels = Array.from(block.querySelectorAll('*')).filter(element =>
      isLabel(element) &&
      !Array.from(element.children).some(isLabel) &&
      !element.closest('.ca-week-done, .ca-week-pill')
    );

    if (labels.length > total) return null;

    return labels.length === total;
  }

  function cleanup() {
    document.querySelectorAll('.ca-week-done, #ca-course-complete').forEach(n => n.remove());
  }

  function launchConfetti(card) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    card.classList.add('ca-cc-play');

    const colors = ['#FFB431', '#FFFFFF', '#E4E6E9', '#FAB81C', '#C7A2EC'];

    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('span');
      piece.className = 'ca-cc-confetti';
      piece.setAttribute('aria-hidden', 'true');
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = Math.random() * 0.6 + 's';
      card.appendChild(piece);
      setTimeout(() => piece.remove(), 3400);
    }
  }

  function findAnchor() {
    const find = pattern => Array.from(
      document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')
    ).find(h => visible(h) && pattern.test(h.textContent.replace(/\uFE0F/g, '').trim()));

    return find(/^Completed!/) || find(/^Content$/);
  }

  function update() {
    if (location.pathname.replace(/\/$/, '') !== COURSE_PATH) {
      cleanup();
      return;
    }

    const weeks = Array.from(document.querySelectorAll('h6'))
      .filter(h => visible(h) && WEEK_RE.test(h.textContent))
      .map(h => {
        const number = h.textContent.match(WEEK_RE)[1];
        return { h, number, section: WEEK_SECTIONS[number] };
      })
      .filter(week => week.section);

    let done = 0;

    // When Circle shows its own "Completed!" heading, the whole course is done.
    // This lets us mark the weeks even while they are collapsed.
    const courseDone = Array.from(
      document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')
    ).some(h => visible(h) && /^Completed!/.test(h.textContent.replace(/\uFE0F/g, '').trim()));

    weeks.forEach(week => {
      let state = weekState(week);

      if (state === null && courseDone) state = true;

      let pill = week.h.querySelector(':scope > .ca-week-done');

      if (state === true) {
        done++;

        if (!pill) {
          pill = document.createElement('span');
          pill.className = 'ca-week-done';
          pill.textContent = '✓ Week ' + week.number + ' complete';
          week.h.appendChild(pill);
        }
      } else if (pill) {
        pill.remove();
      }
    });

    const everyWeek = Object.keys(WEEK_SECTIONS).length;
    let card = document.getElementById('ca-course-complete');
    const anchor = done === everyWeek && weeks.length === everyWeek ? findAnchor() : null;

    if (!anchor) {
      if (card) card.remove();
      return;
    }

    const user = window.circleUser;
    const name =
      typeof user?.firstName === 'string' ? user.firstName.trim()
      : typeof user?.name === 'string' ? user.name.trim().split(/\s+/)[0]
      : '';

    const isNew = !card;

    if (!card) {
      card = document.createElement('div');
      card.id = 'ca-course-complete';

      card.innerHTML = `
        <div class="ca-cc-title"></div>
        <div class="ca-cc-message">You've completed Self Foundation!</div>
        <div class="ca-cc-sub">Weeks 1 and 2 are done. You now have a clear starting point for your changemaker journey.</div>
      `;
    }

    if (anchor.nextElementSibling !== card) anchor.insertAdjacentElement('afterend', card);

    const greeting = name ? 'Well done, ' + name + '!' : 'Well done!';
    const title = card.querySelector('.ca-cc-title');

    if (title.textContent !== greeting) title.textContent = greeting;

    if (isNew && Date.now() - lastPlayed > 3000) {
      lastPlayed = Date.now();
      launchConfetti(card);
    }
  }

  let queued = false;

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  }

  function start() {
    schedule();
    new MutationObserver(schedule).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
    window.addEventListener('popstate', schedule);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
