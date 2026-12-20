(() => {
  for (const button of document.querySelectorAll('[data-link]')) {
    const key = button.dataset.link;
    const value = window.handipalLinks?.[key]?.trim();

    if (value) {
      button.href = value;
    }

    button.target = '_blank';
    button.rel = 'noopener noreferrer';
    button.removeAttribute('role');
    button.removeAttribute('tabindex');
    button.removeAttribute('title');
  }
})();
