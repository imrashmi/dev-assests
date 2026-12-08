/* Global interaction layer v1 — keep generic so other pages can reuse it. */
(() => {
  'use strict';

  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');

  try {
    const savedTheme = localStorage.getItem('ds-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;
  } catch (_) {}

  themeButton?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('ds-theme', next); } catch (_) {}
  });

  document.addEventListener('click', async (event) => {
    const button = event.target.closest('.copy-button');
    if (!button) return;
    const code = button.closest('.code-card')?.querySelector('pre');
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.innerText);
      const previous = button.textContent;
      button.textContent = 'Copied';
      button.dataset.copied = 'true';
      window.setTimeout(() => {
        button.textContent = previous;
        delete button.dataset.copied;
      }, 1300);
    } catch (_) {
      button.textContent = 'Copy unavailable';
    }
  });

  const search = document.getElementById('doc-search');
  search?.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase();
    document.querySelectorAll('.docs-main .doc-section').forEach(section => {
      section.hidden = Boolean(query) && !section.textContent.toLocaleLowerCase().includes(query);
    });
  });

  const links = [...document.querySelectorAll('.toc a')];
  const targets = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: '-12% 0px -72% 0px' });
    targets.forEach(target => observer.observe(target));
  }
})();
