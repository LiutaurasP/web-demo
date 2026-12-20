(() => {
  const feedback = document.querySelector('#feedback');
  let dismiss;

  function clearMessage() {
    clearTimeout(dismiss);
    feedback.textContent = '';
  }

  for (const button of document.querySelectorAll('[data-link]')) {
    const key = button.dataset.link;
    const value = window.handipalLinks?.[key]?.trim();
    if (value && /^https:\/\//i.test(value)) {
      button.href = value;
      button.target = '_blank';
      button.rel = 'noopener noreferrer';
      button.removeAttribute('role');
      button.removeAttribute('tabindex');
      continue;
    }

    // Until a link is supplied, keep visitors here and explain on activation.
    button.removeAttribute('href');
    button.setAttribute('role','button');
    button.tabIndex = 0;
    const label = key === 'brightlands' ? 'voting' : button.textContent.trim();
    const message = 'Our ' + label + ' link isn’t available yet.';
    button.title = message;
    button.addEventListener('click', () => {
      clearMessage();
      feedback.textContent = message;
      dismiss = setTimeout(clearMessage, 3200);
    });
    button.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.click();
      }
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') clearMessage();
  });
})();
