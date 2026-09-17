(function () {
  var status = document.querySelector('#interaction-status');
  document.querySelectorAll('pre').forEach(function (pre) {
    if (!pre.hasAttribute('tabindex')) pre.setAttribute('tabindex', '0');
    if (pre.parentElement && pre.parentElement.classList.contains('code-wrapper')) return;
    var wrapper = document.createElement('div');
    wrapper.className = 'code-wrapper';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);
    var languageMatch = (pre.className || '').match(/language-([^\s]+)/);
    if (languageMatch) {
      var label = document.createElement('span');
      label.className = 'code-language-label';
      label.textContent = ({ bash: 'Bash', go: 'Go', python: 'Python', powershell: 'PowerShell', rust: 'Rust', json: 'JSON', markup: 'XML', http: 'HTTP', text: 'Text' })[languageMatch[1]] || languageMatch[1].toUpperCase();
      wrapper.appendChild(label);
    }
    var button = document.createElement('button');
    button.className = 'copy-button';
    button.type = 'button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy code');
    wrapper.appendChild(button);
    button.addEventListener('click', function () {
      navigator.clipboard.writeText(pre.innerText).then(function () {
        button.textContent = 'Copied';
        if (status) status.textContent = 'Code copied to the clipboard.';
        setTimeout(function () { button.textContent = 'Copy'; }, 1600);
      }).catch(function () {
        button.textContent = 'Failed';
        if (status) status.textContent = 'Copy failed. Select the code manually.';
        setTimeout(function () { button.textContent = 'Copy'; }, 1600);
      });
    });
  });
}());
