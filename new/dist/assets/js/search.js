(function () {
  var input = document.querySelector('#site-search');
  var results = document.querySelector('#site-search-results');
  var scriptUrl = document.currentScript ? document.currentScript.src : new URL('assets/js/search.js', document.baseURI).href;
  var docsRoot = new URL('../../', scriptUrl);
  var pagefindBase = new URL('pagefind/', docsRoot);
  var pagefind;
  if (!input || !results) return;

  function fallback(message) {
    results.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    results.innerHTML = '<p class="search-result"><strong>Search unavailable</strong><span>' + message + '</span></p>';
  }

  function closeResults() {
    results.hidden = true;
    input.setAttribute('aria-expanded', 'false');
  }

  function resultUrl(url) {
    if (/^(https?:)?\/\//.test(url)) return url;
    var normalized = url.charAt(0) === '/' ? url.slice(1) : url;
    if (normalized.endsWith('/')) normalized += 'index.html';
    return new URL(normalized, docsRoot).href;
  }

  async function getPagefind() {
    if (pagefind) return pagefind;
    if (window.location.protocol === 'file:') {
      throw new Error('Search requires a local static web server because browsers block Pagefind index loading from file:// URLs.');
    }
    var module = window.pagefind || await import(new URL('pagefind.js', pagefindBase).href);
    if (module && module.options) {
      await module.options({ basePath: pagefindBase.href });
    }
    pagefind = module;
    return pagefind;
  }

  input.addEventListener('input', async function () {
    var query = input.value.trim();
    results.innerHTML = '';
    results.hidden = query.length < 2;
    input.setAttribute('aria-expanded', query.length >= 2 ? 'true' : 'false');
    if (query.length < 2) return;
    try {
      var pf = await getPagefind();
      var search = await pf.search(query);
      var items = await Promise.all(search.results.slice(0, 8).map(function (result) { return result.data(); }));
      if (!items.length) {
        results.innerHTML = '<p class="search-result"><strong>No results</strong><span>Try a different query.</span></p>';
        return;
      }
      items.forEach(function (item) {
        var link = document.createElement('a');
        link.className = 'search-result';
        link.setAttribute('role', 'option');
        link.tabIndex = -1;
        link.href = resultUrl(item.url);
        link.innerHTML = '<strong>' + item.meta.title + '</strong><span>' + item.excerpt + '</span>';
        results.appendChild(link);
      });
    } catch (error) {
      fallback(error.message || 'Serve the documentation through the recommended local preview command to enable search.');
    }
  });

  document.addEventListener('click', function (event) {
    if (!results.contains(event.target) && event.target !== input) closeResults();
  });
  input.addEventListener('keydown', function (event) {
    var links = Array.from(results.querySelectorAll('[role="option"]'));
    if (event.key === 'Escape') {
      closeResults();
      return;
    }
    if (!links.length || !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    var current = links.indexOf(document.activeElement);
    var next = event.key === 'ArrowDown' ? (current + 1) % links.length : (current - 1 + links.length) % links.length;
    links[next].focus();
  });
}());
