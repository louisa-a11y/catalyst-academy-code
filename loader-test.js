// Catalyst Academy: loader test
(function () {
  console.log('Catalyst Academy loader test: file loaded');

  if (!/[?&]ca-loader-test=1/.test(location.search)) return;

  function show() {
    const bar = document.createElement('div');
    bar.textContent = 'Loader test OK: this message came from GitHub';
    bar.style.cssText =
      'position:fixed;top:12px;right:12px;z-index:2147483000;' +
      'background:#2B0047;color:#FFB431;font:700 14px Arial,sans-serif;' +
      'padding:10px 16px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.3)';
    document.body.appendChild(bar);
    setTimeout(() => bar.remove(), 10000);
  }

  if (document.body) show();
  else document.addEventListener('DOMContentLoaded', show, { once: true });
})();
