(function () {
  var root = document.documentElement;
  var theme = 'light';
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') theme = stored;
  } catch (e) {}

  root.classList.toggle('dark', theme === 'dark');
  root.classList.toggle('light', theme === 'light');

  var scheme = document.querySelector('meta[name="color-scheme"]');
  var themeColor = document.querySelector('meta[name="theme-color"]');
  if (scheme) scheme.setAttribute('content', theme);
  if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
})();
