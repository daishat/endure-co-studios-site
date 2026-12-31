(() => {
  'use strict';
  const path = location.pathname;
  const nav = document.querySelector('.studio-nav');
  if (nav) {
    const links = [...nav.querySelectorAll('a')];
    links.forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href.includes('#')) return;
      const current =
        href === '/'
          ? path === '/' || path === '/index.html'
          : path === href || path.startsWith(href);
      if (current) link.setAttribute('aria-current', 'page');
    });
  }
  if (path === '/' || path === '/index.html') {
    if (location.hash === '#contact' || location.hash === '#about') {
      location.replace('/about/' + (location.hash === '#contact' ? '#contact' : ''));
    }
  }
})();
