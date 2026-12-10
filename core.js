// Catalyst Academy: core loader
// Runs on every page. Loads an exercise file only when its lesson is open.
// To add a tool: upload its file to the tools folder and add a line to MANIFEST.
// adminOnly: true keeps an unfinished tool hidden from participants.

(function () {
  if (window.CAHub) return;

  const script = document.currentScript;
  const BASE = script && script.src ? script.src.replace(/[^/]*$/, '') : '';

  const MANIFEST = {
    '5027959': { file: 'tools/week2-watch-notes.js', adminOnly: true },
    // 'section:ID' loads a file on every lesson in that section
    'section:1263534': { file: 'tools/week2-activities.js', adminOnly: true }
  };

  const jobs = [];
  const requested = new Set();
  let queued = false;

  function tick() {
    queued = false;
    const path = location.pathname.replace(/\/$/, '') || '/';

    jobs.forEach(job => {
      const on = !job.test || job.test(path);
      if (!on && !job.live) return;
      job.live = on;
      try { job.fn(); } catch (error) { console.warn('[CA]', error); }
    });
  }

  function run() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(tick);
  }

  function loadForPath() {
    const match = location.pathname.match(/\/sections\/(\d+)\/lessons\/(\d+)\/?$/);
    if (!match) return;

    [match[2], 'section:' + match[1]].forEach(key => {
      const entry = MANIFEST[key];

      if (!entry || requested.has(entry.file)) return;

      if (entry.adminOnly && !(window.circleUser && window.circleUser.isAdmin)) return;

      requested.add(entry.file);

      const tag = document.createElement('script');
      tag.src = BASE + entry.file;
      tag.async = true;
      tag.onerror = () => console.warn('[CA] could not load ' + entry.file);
      document.head.appendChild(tag);
    });
  }

  window.CAHub = {
    run,
    add(fn, test) {
      jobs.push({ fn, test, live: true });
      run();
    }
  };

  window.CAHub.add(loadForPath);

  function start() {
    run();

    new MutationObserver(run).observe(document.body, {
      childList: true,
      subtree: true
    });

    window.addEventListener('popstate', run);
    document.addEventListener('circle:route-change', run);

    // On a full page load, Circle can finish setting up the user a moment
    // after the page appears, with no visible change to trigger a check.
    // Keep checking for a few seconds, and again after each page change.
    function keepChecking() {
      let count = 0;
      const timer = setInterval(() => {
        run();
        count += 1;
        if (count >= 40) clearInterval(timer);
      }, 400);
    }

    keepChecking();
    document.addEventListener('circle:route-change', keepChecking);
    window.addEventListener('popstate', keepChecking);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
