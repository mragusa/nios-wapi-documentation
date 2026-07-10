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
    var headings = Array.from(document.querySelectorAll('.doc-page h2, .doc-page h3')).filter(function (heading) { return heading.id; });
    headings.slice(0, 30).forEach(function (heading) {
      var link = document.createElement('a');
      link.href = '#' + heading.id;
      link.textContent = heading.textContent.replace('#', '').trim();
      link.dataset.level = heading.tagName === 'H3' ? '3' : '2';
      toc.appendChild(link);
    });
    if (!headings.length) toc.parentElement.hidden = true;
  }
}());
