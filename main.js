// =============================================
// DEDONIC GADGETS — MAIN JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCursor();
  initNavbar();
  initParticles();
  updateCartCount();
  initScrollAnimations();
  initFeaturedProducts();
  initFilterTabs();
  initMarquee();
  initBackToTop();
  initShowcaseTilt();
});

// ---- PRELOADER ----
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => preloader.remove(), 600);
    }, 1200);
  });
}

// ---- CUSTOM CURSOR — disabled, using default system cursor ----
function initCursor() { /* no-op */ }

// ---- NAVBAR ----
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });
}
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  links.classList.toggle('open');
  hamburger.classList.toggle('active');
}
function toggleSearch() {
  const overlay = document.getElementById('searchOverlay');
  overlay.classList.toggle('active');
  if (overlay.classList.contains('active')) {
    setTimeout(() => document.getElementById('searchInput')?.focus(), 100);
  }
}

// ---- PARTICLES ----
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      width:${Math.random() * 4 + 2}px;
      height:${Math.random() * 4 + 2}px;
      animation-delay:${Math.random() * 6}s;
      animation-duration:${Math.random() * 4 + 4}s;
    `;
    container.appendChild(p);
  }
}

// ---- FEATURED PRODUCTS (HOME) ----
function initFeaturedProducts() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = PRODUCTS.filter(p => p.badge === 'HOT' || p.badge === 'NEW').slice(0, 8);
  grid.innerHTML = featured.map(buildProductCard).join('');
  animateCards(grid);
}

// ---- FILTER TABS (HOME) ----
function initFilterTabs() {
  const tabs = document.querySelectorAll('.filter-tab');
  const grid = document.getElementById('featuredGrid');
  if (!tabs.length || !grid) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      const filtered = filter === 'all'
        ? PRODUCTS.slice(0, 8)
        : PRODUCTS.filter(p => p.category === filter).slice(0, 8);
      grid.style.opacity = '0';
      grid.style.transform = 'translateY(20px)';
      setTimeout(() => {
        grid.innerHTML = filtered.map(buildProductCard).join('');
        grid.style.opacity = '1';
        grid.style.transform = 'translateY(0)';
        animateCards(grid);
      }, 200);
    });
  });
}

function animateCards(grid) {
  const cards = grid.querySelectorAll('.product-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 80);
  });
}

// ---- MARQUEE ----
function initMarquee() {
  const track = document.querySelector('.marquee-track');
  if (!track) return;
  // CSS handles animation
}

// ---- SCROLL ANIMATIONS ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section, .category-card, .why-card, .team-card, .mv-card, .contact-info-card, .faq-item').forEach(el => {
    el.classList.add('fade-in-on-scroll');
    observer.observe(el);
  });
}

// ---- BACK TO TOP ----
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- TESTIMONIALS ----
function scrollTestimonials(dir) {
  const track = document.getElementById('testimonialTrack');
  if (!track) return;
  track.scrollBy({ left: dir * 340, behavior: 'smooth' });
}

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
  btn.style.background = '#27ae60';
  setTimeout(() => {
    btn.innerHTML = 'Subscribe <i class="fas fa-paper-plane"></i>';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}

// ---- SHOWCASE TILT ----
function initShowcaseTilt() {
  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(600px) rotateY(${x * 20}deg) rotateX(${-y * 20}deg) scale(1.04)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

// ---- ANIMATE NUMBERS (ABOUT PAGE) ----
function animateNumbers() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.count);
    let count = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count.toLocaleString() + (target >= 1000 ? '' : '');
      if (count >= target) clearInterval(timer);
    }, 25);
  });
}
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateNumbers(); statsObserver.disconnect(); } });
}, { threshold: 0.3 });
const statsSection = document.querySelector('.about-stats-section');
if (statsSection) statsObserver.observe(statsSection);
