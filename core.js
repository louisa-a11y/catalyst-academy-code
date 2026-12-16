// Catalyst Academy: core loader
// Runs on every page. Loads an exercise file only when its lesson is open.
// To add a tool: upload its file to the tools folder and add a line to MANIFEST.
// adminOnly: true keeps an unfinished tool hidden from participants.

(function () {
  if (window.CAHub) return;

  const script = document.currentScript;
  const BASE = script && script.src ? script.src.replace(/[^/]*$/, '') : '';

  const MANIFEST = {
    // 'section:ID' loads files on every lesson in that section.
    // 'path:/address' loads files on that page (the course home, for example).
    // A list of files is allowed. adminOnly keeps a file hidden from participants.
    'section:1263534': [
      { file: 'tools/week2-activities.js' },
      { file: 'tools/week2-interview-planner.js' },
      { file: 'tools/week-celebration.js' }
    ],
    // Week 2 Deep Dive lesson only (lesson 5027971).
    '5027971': { file: 'tools/week2-deep-dive.js' },
    'section:1277330': { file: 'tools/week-celebration.js' },
    'path:/c/self-foundation': [
      { file: 'tools/course-home-marks.js' },
      { file: 'tools/week-celebration.js' }
    ]
  };

  // Change this number whenever you edit any file. It makes browsers fetch fresh copies.
  const VERSION = '12';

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
    const path = location.pathname.replace(/\/$/, '') || '/';
    const match = path.match(/\/sections\/(\d+)\/lessons\/(\d+)$/);

    const keys = ['path:' + path];
    if (match) keys.push(match[2], 'section:' + match[1]);

    keys.forEach(key => {
      [].concat(MANIFEST[key] || []).forEach(entry => {
        if (requested.has(entry.file)) return;

        if (entry.adminOnly && !(window.circleUser && window.circleUser.isAdmin)) return;

        requested.add(entry.file);

        const tag = document.createElement('script');
        tag.src = BASE + entry.file + '?v=' + VERSION;
        tag.async = true;
        tag.onerror = () => console.warn('[CA] could not load ' + entry.file);
        document.head.appendChild(tag);
      });
    });
  }

  window.CAHub = {
    version: VERSION,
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
