(function () {
  function preferredLanguage() {
    try { return localStorage.getItem('wapi-docs-language') || 'curl'; } catch (error) { return 'curl'; }
  }

  function saveLanguage(language) {
    try { localStorage.setItem('wapi-docs-language', language); } catch (error) {}
  }

  function selectTab(group, language) {
    var tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    var panels = Array.from(group.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.some(function (tab) { return tab.dataset.language === language; })) language = tabs[0] && tabs[0].dataset.language;
    tabs.forEach(function (tab) {
      var active = tab.dataset.language === language;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach(function (panel) { panel.hidden = panel.dataset.language !== language; });
  }

  document.querySelectorAll('.code-tabs').forEach(function (group, groupIndex) {
    var tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        saveLanguage(tab.dataset.language);
        document.querySelectorAll('.code-tabs').forEach(function (otherGroup) { selectTab(otherGroup, tab.dataset.language); });
      });
      tab.addEventListener('keydown', function (event) {
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        var nextIndex = index;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        tabs[nextIndex].focus();
        tabs[nextIndex].click();
      });
    });
    selectTab(group, preferredLanguage());
  });
}());
