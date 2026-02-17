// ── PARTICLES ──
(function() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (6 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = p.style.height = (Math.random() > 0.7 ? '3px' : '2px');
    p.style.opacity = Math.random() * 0.5;
    if (Math.random() > 0.6) p.style.background = '#e8001c';
    container.appendChild(p);
  }
})();

// ── MOBILE MENU ──
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ── SCROLL REVEAL ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // stagger children
      const children = e.target.querySelectorAll('.player-card, .stat-card, .media-card');
      children.forEach((c, i) => {
        c.style.transitionDelay = (i * 0.08) + 's';
      });
    }
  });
}, { threshold: 0.08 });
reveals.forEach(r => observer.observe(r));

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ── FORMS ──
function handleTryout(e) {
  e.preventDefault();
  showToast('✓ Application submitted! We\'ll review within 5–7 days.');
  e.target.reset();
}
function handleContact(e) {
  e.preventDefault();
  showToast('✓ Message sent! We\'ll get back to you soon.');
  e.target.reset();
}

// ── NAV HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  const pos = window.scrollY + 90;
  sections.forEach(sec => {
    if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
      if (active) active.style.color = 'var(--neon)';
    }
  });
  // Navbar bg
  document.getElementById('navbar').style.background =
    window.scrollY > 60 ? 'rgba(3,5,8,0.97)' : 'rgba(3,5,8,0.92)';
});

// ── MERCH CART ──
let cartCount = 0;
function addToCart(item) {
  cartCount++;
  const info = document.getElementById('cartInfo');
  const count = document.getElementById('cartCount');
  info.style.display = 'block';
  count.textContent = cartCount;
  showToast(`✓ "${item}" added to cart!`);
}
// Size chip toggle
document.querySelectorAll('.size-chip').forEach(chip => {
  chip.addEventListener('click', function() {
    const siblings = this.closest('.merch-sizes').querySelectorAll('.size-chip');
    siblings.forEach(s => s.classList.remove('active'));
    this.classList.add('active');
  });
});

// ── STREAM PLACEHOLDER ──
// Hide placeholder if Twitch loads; shown by default since cross-origin may block
document.getElementById('streamPlaceholder').style.display = 'flex';
