(function () {
  var navToggle = document.querySelector('.nav-toggle');
  var sidebar = document.querySelector('#site-sidebar');
  var content = document.querySelector('#main-content');
  var tocAside = document.querySelector('.toc');
  if (navToggle && sidebar) {
    var focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    function isMobile() { return window.matchMedia('(max-width: 760px)').matches; }
    function syncSidebarState(open) {
      sidebar.dataset.open = open ? 'true' : 'false';
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close documentation navigation' : 'Open documentation navigation');
      if (isMobile()) {
        sidebar.setAttribute('aria-hidden', open ? 'false' : 'true');
        sidebar.inert = !open;
        if (content) content.inert = open;
        if (tocAside) tocAside.inert = open;
      } else {
        sidebar.removeAttribute('aria-hidden');
        sidebar.inert = false;
        if (content) content.inert = false;
        if (tocAside) tocAside.inert = false;
      }
    }
    function closeSidebar() {
      syncSidebarState(false);
      navToggle.focus();
    }
    navToggle.addEventListener('click', function () {
      var open = sidebar.dataset.open !== 'true';
      if (!open) {
        closeSidebar();
        return;
      }
      syncSidebarState(true);
      var firstLink = sidebar.querySelector(focusableSelector);
      if (firstLink) firstLink.focus();
    });
    sidebar.addEventListener('keydown', function (event) {
      if (!isMobile()) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeSidebar();
        return;
      }
      if (event.key !== 'Tab') return;
      var focusable = Array.from(sidebar.querySelectorAll(focusableSelector));
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    window.addEventListener('resize', function () {
      syncSidebarState(isMobile() && sidebar.dataset.open === 'true');
    });
    syncSidebarState(false);
  }

  document.querySelectorAll('table').forEach(function (table) {
    if (table.parentElement && table.parentElement.classList.contains('table-scroll')) return;
    if (/\/getting-started\/python-libraries\/(?:index\.html)?$/.test(window.location.pathname)) table.classList.add('python-library-table');
    var wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    wrapper.tabIndex = 0;
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });

  var toc = document.querySelector('[data-toc]');
  if (toc) {
    var headings = Array.from(document.querySelectorAll('.doc-page h1, .doc-page h2, .doc-page h3')).filter(function (heading) {
      return !heading.closest('.page-header');
    }).map(function (heading) {
      var section = heading.closest ? heading.closest('section[id]') : null;
      return { heading: heading, id: heading.id || (section ? section.id : '') };
    }).filter(function (item) { return item.id; });
    headings.forEach(function (item) {
      var link = document.createElement('a');
      var label = item.heading.cloneNode(true);
      label.querySelectorAll('.heading-link').forEach(function (headingLink) { headingLink.remove(); });
      link.href = '#' + item.id;
      link.textContent = label.textContent.trim();
      link.dataset.level = item.heading.tagName === 'H3' ? '3' : '2';
      toc.appendChild(link);
    });
    if (!headings.length) toc.parentElement.hidden = true;
  }

  document.querySelectorAll('.table-scroll').forEach(function (wrapper) {
    if (!wrapper.hasAttribute('aria-label')) wrapper.setAttribute('aria-label', 'Scrollable table');
  });

  var structureNav = document.querySelector('[data-structure-nav]');
  if (structureNav) {
    var structureCategories = Array.from(structureNav.querySelectorAll('[data-structure-category]'));
    var structureLinks = Array.from(structureNav.querySelectorAll('[data-structure-anchor]'));
    var expandButton = structureNav.querySelector('[data-structure-nav-expand]');
    var collapseButton = structureNav.querySelector('[data-structure-nav-collapse]');
    var storageKey = 'wapi-docs-structure-nav';

    function isStructuresPage() {
      return /\/reference\/structs\/(?:index\.html)?$/.test(window.location.pathname);
    }

    function openCategory(category, open) {
      category.open = open;
    }

    function readSavedOpenCategories() {
      try {
        return JSON.parse(localStorage.getItem(storageKey) || '[]');
      } catch (error) {
        return [];
      }
    }

    function saveOpenCategories() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(structureCategories.filter(function (category) { return category.open; }).map(function (category) { return category.dataset.structureCategory; })));
      } catch (error) {
        // Ignore storage failures so the navigation remains fully usable.
      }
    }

    function activeAnchor() {
      return window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : '';
    }

    function applyActiveStructure() {
      var anchor = activeAnchor();
      var activeLink = null;
      structureLinks.forEach(function (link) {
        var isActive = anchor && link.dataset.structureAnchor === anchor;
        link.classList.toggle('active', Boolean(isActive));
        if (isActive) {
          link.setAttribute('aria-current', 'location');
          activeLink = link;
        } else {
          link.removeAttribute('aria-current');
        }
      });
      if (activeLink) {
        var category = activeLink.closest('[data-structure-category]');
        if (category) openCategory(category, true);
      }
    }

    if (isStructuresPage()) {
      var savedCategories = readSavedOpenCategories();
      if (activeAnchor()) {
        structureCategories.forEach(function (category) { openCategory(category, false); });
      } else if (savedCategories.length) {
        structureCategories.forEach(function (category) { openCategory(category, savedCategories.indexOf(category.dataset.structureCategory) !== -1); });
      }
      applyActiveStructure();
    }

    structureCategories.forEach(function (category) {
      category.addEventListener('toggle', saveOpenCategories);
    });
    if (expandButton) {
      expandButton.addEventListener('click', function () {
        structureCategories.forEach(function (category) { openCategory(category, true); });
        saveOpenCategories();
      });
    }
    if (collapseButton) {
      collapseButton.addEventListener('click', function () {
        structureCategories.forEach(function (category) { openCategory(category, false); });
        applyActiveStructure();
        saveOpenCategories();
      });
    }
    window.addEventListener('hashchange', applyActiveStructure);
  }
}());
