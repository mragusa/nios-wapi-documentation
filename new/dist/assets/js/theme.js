(function () {
  var button = document.querySelector('[data-theme-toggle]');
  var themes = ['system', 'light', 'dark'];

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    if (button) {
      button.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
      button.setAttribute('aria-label', 'Color theme: ' + theme + '. Activate to change theme.');
    }
  }

  function stored() {
    try { return localStorage.getItem('wapi-docs-theme') || 'system'; } catch (error) { return 'system'; }
  }

  apply(stored());
  if (!button) return;

  button.addEventListener('click', function () {
    var current = stored();
    var next = themes[(themes.indexOf(current) + 1) % themes.length];
    try { localStorage.setItem('wapi-docs-theme', next); } catch (error) {}
    apply(next);
  });
}());
