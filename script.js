const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuButton?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const themeButton = document.querySelector('.theme-toggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('guilherme-portfolio-theme');
const setTheme = (theme) => {
  root.dataset.theme = theme;
  const isLight = theme === 'light';
  themeButton?.setAttribute('aria-label', isLight ? 'Ativar tema escuro' : 'Ativar tema claro');
  themeButton?.setAttribute('title', isLight ? 'Ativar tema escuro' : 'Ativar tema claro');
  const icon = themeButton?.querySelector('.theme-icon');
  const label = themeButton?.querySelector('.theme-label');
  if (icon) icon.textContent = isLight ? '☾' : '☼';
  if (label) label.textContent = isLight ? 'Escuro' : 'Claro';
  localStorage.setItem('guilherme-portfolio-theme', theme);
};
setTheme(savedTheme === 'light' ? 'light' : 'dark');
themeButton?.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();


const photoCards = [...document.querySelectorAll('.photo-card')];
photoCards.forEach(card => {
  const image = card.querySelector('img');
  if (image) {
    if (image.complete && image.naturalWidth > 0) card.classList.add('has-image');
    image.addEventListener('load', () => card.classList.add('has-image'));
    image.addEventListener('error', () => card.classList.remove('has-image'));
  }
});

document.querySelectorAll('.photo-filter').forEach(filter => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    document.querySelectorAll('.photo-filter').forEach(button => {
      const active = button === filter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    photoCards.forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  });
});

const lightbox = document.querySelector('.photo-lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('p');
photoCards.forEach(card => card.addEventListener('click', () => {
  const image = card.querySelector('img');
  if (!image || !card.classList.contains('has-image')) return;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = card.dataset.title || image.alt;
  lightbox?.showModal();
}));
lightbox?.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
lightbox?.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
