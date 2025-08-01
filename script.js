const themeSwitcher = document.getElementById('themeSwitcher');

themeSwitcher.addEventListener('change', () => {
  if (themeSwitcher.checked) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
});
