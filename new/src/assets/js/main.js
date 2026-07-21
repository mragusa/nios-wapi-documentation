(function () {
  var navToggle = document.querySelector('.nav-toggle');
  var sidebar = document.querySelector('#site-sidebar');
  if (navToggle && sidebar) {
    navToggle.addEventListener('click', function () {
      var open = sidebar.dataset.open !== 'true';
      sidebar.dataset.open = open ? 'true' : 'false';
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var toc = document.querySelector('[data-toc]');
  if (toc) {
    var headings = Array.from(document.querySelectorAll('.doc-page h2, .doc-page h3')).map(function (heading) {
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
}());
