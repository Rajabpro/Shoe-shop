/* Shoe Shop — script.js (small, plain JavaScript) */

// 1. Mobile menu open/close
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// 2. Product filter (All / Men / Women / Kids)
const filterButtons = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');
function filterProducts(category) {
  products.forEach(p => { p.hidden = category !== 'all' && p.dataset.category !== category; });
  filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === category));
}
filterButtons.forEach(b => b.addEventListener('click', () => filterProducts(b.dataset.filter)));
// Category cards also apply a filter before scrolling to the shop
document.querySelectorAll('a[data-filter]').forEach(a =>
  a.addEventListener('click', () => filterProducts(a.dataset.filter)));

// 3. Cart counter
const cartCount = document.getElementById('cart-count');
let count = 0;
document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', () => {
  cartCount.textContent = ++count;
}));

// 4. Highlight the menu link of the section being viewed
const links = document.querySelectorAll('.main-nav a');
const ids = ['home', 'shop', 'categories', 'about', 'contact'];
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
ids.forEach(id => observer.observe(document.getElementById(id)));

// 5. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
