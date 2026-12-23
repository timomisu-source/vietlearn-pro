// Runs before the first paint so dark mode never flashes light.
(function () {
  var theme = 'system';
  try {
    theme = JSON.parse(localStorage.getItem('vlp-settings')).state.theme;
  } catch {
    // No saved settings yet: follow the device.
  }
  var dark = theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
