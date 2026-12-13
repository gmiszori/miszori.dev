(function () {
  let savedTheme;
  try {
    savedTheme = localStorage.getItem('portfolio-theme-v2');
  } catch {
    // Storage may be disabled by browser privacy settings.
  }

  const theme =
    savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  // The browser bar matches the page background (--bg in theme.css)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
})();
