// Runs before first paint so a stored theme never flashes the other one; external so the CSP can forbid inline scripts
try {
  var t = localStorage.getItem('ng-theme');
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
} catch (e) {}
