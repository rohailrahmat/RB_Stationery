/* ---- NAVBAR ---- */
const nav = document.getElementById('nav');
const toggle = document.getElementById('nav-toggle');
const drawer = document.getElementById('nav-drawer');
let drawerOpen = false;

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
  document.getElementById('back-top').classList.toggle('show', window.scrollY > 400);
}, { passive: true });

toggle.addEventListener('click', () => {
  drawerOpen = !drawerOpen;
  toggle.classList.toggle('open', drawerOpen);
  drawer.classList.toggle('open', drawerOpen);
  toggle.setAttribute('aria-expanded', drawerOpen);
  document.body.style.overflow = drawerOpen ? 'hidden' : '';
});

function closeDrawer() {
  drawerOpen = false;
  toggle.classList.remove('open');
  drawer.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// Close drawer on outside click
document.addEventListener('click', (e) => {
  if (drawerOpen && !nav.contains(e.target) && !drawer.contains(e.target)) closeDrawer();
});

// Close on Escape
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawerOpen) closeDrawer(); });

/* ---- SMOOTH SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 70;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- ACTIVE NAV ---- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const drawerLinks = document.querySelectorAll('.nav-drawer-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#'+id));
      drawerLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#'+id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => sectionObserver.observe(s));

/* ---- SCROLL REVEAL ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

/* ---- COUNTER ANIMATION ---- */
function animateCounter(el, target, suffix='') {
  const dur = 2000;
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / dur, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    const val = Math.round(ease * target);
    el.textContent = val >= 1000 ? (val >= 10000 ? '10K+' : val.toLocaleString()) : val + (suffix || '');
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target >= 10000 ? '10K+' : target + (suffix||'');
  };
  requestAnimationFrame(step);
}

const counterEls = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      animateCounter(el, parseInt(el.dataset.count));
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counterEls.forEach(el => counterObserver.observe(el));

/* ---- CATALOG FILTER ---- */
function filterCatalog(cat, btn) {
  document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.p-card').forEach(card => {
    const show = cat === 'all' || card.dataset.cat === cat;
    card.style.transition = 'opacity .3s, transform .3s';
    if (show) {
      card.style.display = '';
      setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
    } else {
      card.style.opacity = '0';
      card.style.transform = 'scale(0.95)';
      setTimeout(() => { card.style.display = 'none'; }, 300);
    }
  });
}