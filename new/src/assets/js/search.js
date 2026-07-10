(function () {
  var input = document.querySelector('#site-search');
  var results = document.querySelector('#site-search-results');
  var pagefind;
  if (!input || !results) return;

  async function getPagefind() {
    if (pagefind) return pagefind;
    if (!window.pagefind) {
      await import('/pagefind/pagefind.js');
    }
    pagefind = window.pagefind;
    return pagefind;
  }

  input.addEventListener('input', async function () {
    var query = input.value.trim();
    results.innerHTML = '';
    results.hidden = query.length < 2;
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
        link.href = item.url;
        link.innerHTML = '<strong>' + item.meta.title + '</strong><span>' + item.excerpt + '</span>';
        results.appendChild(link);
      });
    } catch (error) {
      results.innerHTML = '<p class="search-result"><strong>Search unavailable</strong><span>Build the Pagefind index to enable search.</span></p>';
    }
  });

  document.addEventListener('click', function (event) {
    if (!results.contains(event.target) && event.target !== input) results.hidden = true;
  });
}());
