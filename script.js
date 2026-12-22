const root = document.documentElement;
root.classList.add('js');
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

// Thème clair / sombre
root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
});

// Menu mobile
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Lien actif et animation des barres DISC
const sections = document.querySelectorAll('main section');
function onScroll() {
  let current = '';
  sections.forEach(s => {
    const top = s.getBoundingClientRect().top;
    if (top < innerHeight * 0.4) current = s.id;
    if (top < innerHeight * 0.85) s.classList.add('visible');
  });
  nav.querySelectorAll('a').forEach(a =>
    a.classList.toggle('active', a.hash === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();
