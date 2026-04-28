/**
 * START OUT ESG — Programa Global de Internacionalização
 * script.js — Main JavaScript
 *
 * Features:
 * - Navbar scroll behavior
 * - Mobile menu toggle
 * - Scroll reveal animations
 * - Cycle step animations
 * - Counter animations
 * - Progress bar animation
 */

/* ============================================================
   NAVBAR — Scroll-based styling
============================================================ */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();


/* ============================================================
   MOBILE MENU — Toggle
============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Fechar ao clicar num link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// Fechar ao clicar fora
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  }
});


/* ============================================================
   INTERSECTION OBSERVER — Scroll Reveal
   CORRIGIDO: "querySelectsorAll" → "querySelectorAll"
              "oberve"           → "observe"
============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {  // ← CORRIGIDO
  revealObserver.observe(el);                          // ← CORRIGIDO
});


/* ============================================================
   CYCLE STEPS — Staggered reveal
   CORRIGIDO: threshold 0.1 → 0 para disparar sempre
============================================================ */
const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const steps = entry.target.querySelectorAll('.cycle-step');
      steps.forEach((step, i) => {
        setTimeout(() => {
          step.classList.add('visible');
        }, i * 200);
      });

      // Animar barra de progresso
      const fill = entry.target.querySelector('.cycle-progress-fill');
      if (fill) {
        setTimeout(() => {
          fill.style.height = '100%';
        }, 200);
      }

      stepObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0,       // ← CORRIGIDO: dispara assim que 1px aparecer
  rootMargin: '0px'
});

const cycleTrack = document.querySelector('.cycle-track');
if (cycleTrack) stepObserver.observe(cycleTrack);

// Segurança: se o ciclo já está visível ao carregar, mostra imediatamente
window.addEventListener('load', () => {
  const track = document.querySelector('.cycle-track');
  if (!track) return;
  const rect = track.getBoundingClientRect();
  if (rect.top < window.innerHeight) {
    track.querySelectorAll('.cycle-step').forEach((step, i) => {
      setTimeout(() => step.classList.add('visible'), i * 200);
    });
    const fill = track.querySelector('.cycle-progress-fill');
    if (fill) fill.style.height = '100%';
  }
});


/* ============================================================
   GENERIC CARD REVEAL — stagger children
============================================================ */
function staggerObserve(containerSelector, childSelector, delay = 120) {
  const containers = document.querySelectorAll(containerSelector);
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.querySelectorAll(childSelector);
        children.forEach((child, i) => {
          child.style.transitionDelay = `${i * delay}ms`;
          child.classList.add('reveal', 'visible');
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  containers.forEach(c => obs.observe(c));
}

staggerObserve('.about-right',      '.problem-card',  100);
staggerObserve('.hub-poles',        '.hub-pole',      120);
staggerObserve('.methodology-grid', '.method-card',   100);
staggerObserve('.criteria-grid',    '.criteria-card',  80);
staggerObserve('.governance-grid',  '.gov-card',      100);
staggerObserve('.cta-cards',        '.cta-card',      120);
staggerObserve('.roadmap-timeline', '.roadmap-item',   80);


/* ============================================================
   COUNTER ANIMATION — Números do hero
============================================================ */
function animateCounter(el, target, duration = 1500) {
  const isInfinity = el.textContent.includes('∞');
  const isPercent  = el.textContent.includes('%');
  if (isInfinity) return;

  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start) + (isPercent ? '%' : '');
  }, 16);
}

const heroStatsObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => {
        const raw = el.textContent.replace('%', '');
        const num = parseInt(raw, 10);
        if (!isNaN(num)) animateCounter(el, num);
      });
      heroStatsObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroStatsObs.observe(heroStats);


/* ============================================================
   ACTIVE NAV LINK — Destaca secção atual
============================================================ */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, {
  threshold: 0.3,
  rootMargin: '-80px 0px 0px 0px'
});

sections.forEach(s => sectionObserver.observe(s));

const style = document.createElement('style');
style.textContent = `.nav-link.active { color: var(--white) !important; }
.nav-link.active::after { width: 100% !important; }`;
document.head.appendChild(style);


/* ============================================================
   SMOOTH SCROLL — Scroll suave para secções
============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ============================================================
   PARALLAX ORBS — Movimento suave com o rato
============================================================ */
const orb1 = document.querySelector('.hero-orb-1');
const orb2 = document.querySelector('.hero-orb-2');

document.addEventListener('mousemove', (e) => {
  if (!orb1 || !orb2) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  orb1.style.transform = `translate(${x * 0.8}px, ${y * 0.8}px)`;
  orb2.style.transform = `translate(${-x * 0.5}px, ${-y * 0.5}px)`;
});


/* ============================================================
   HUB CENTER — Anel giratório
============================================================ */
const hubCenter = document.querySelector('.hub-center-inner');
if (hubCenter) {
  const ring = document.createElement('div');
  ring.style.cssText = `
    position: absolute;
    inset: -20px;
    border-radius: 50%;
    border: 1px solid rgba(127, 255, 0, 0.15);
    animation: ringRotate 6s linear infinite;
    pointer-events: none;
  `;

  const ringInner = document.createElement('div');
  ringInner.style.cssText = `
    position: absolute;
    top: 10%;
    left: -4px;
    width: 8px;
    height: 8px;
    background: var(--green, #7FFF00);
    border-radius: 50%;
    box-shadow: 0 0 12px rgba(127, 255, 0, 0.8);
  `;

  ring.appendChild(ringInner);
  hubCenter.style.position = 'relative';
  hubCenter.appendChild(ring);

  const keyframes = `
    @keyframes ringRotate {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
  `;
  const ks = document.createElement('style');
  ks.textContent = keyframes;
  document.head.appendChild(ks);
}


/* ============================================================
   MATRIX TABLE — Hover highlight nas linhas
============================================================ */
document.querySelectorAll('.matrix-row').forEach(row => {
  row.addEventListener('mouseenter', () => {
    row.style.background = 'rgba(127, 255, 0, 0.03)';
  });
  row.addEventListener('mouseleave', () => {
    row.style.background = '';
  });
});


/* ============================================================
   PAGE LOAD — Fade in da página
============================================================ */
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.4s ease';

window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});