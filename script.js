/* ============================================================
   SELVASANKARI PORTFOLIO — script.js
   Typed text, smooth scroll, AOS, skill bars, cursor, etc.
   ============================================================ */

'use strict';

/* ─── CUSTOM CURSOR ──────────────────────────────── */
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

window.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  // Dot follows instantly
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

// Ring lags for smooth feel
function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

/* ─── NAVBAR: STICKY + SCROLL-BASED ACTIVE LINKS ─ */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const sections  = document.querySelectorAll('section[id]');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  // Scrolled style
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // Active nav link
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop &&
        scrollPos < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(l => l.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });

  // Back to top
  backTop.classList.toggle('visible', window.scrollY > 400);
});

/* ─── HAMBURGER MENU ─────────────────────────────── */
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close on nav link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* ─── SMOOTH SCROLL for nav links ───────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 20;
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: 'smooth'
    });
  });
});

/* ─── BACK TO TOP ────────────────────────────────── */
const backTop = document.getElementById('backTop');
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── TYPED TEXT EFFECT ──────────────────────────── */
const typedEl  = document.getElementById('typedText');
const phrases  = [
  'web experiences.',
  'Python backends.',
  'clean interfaces.',
  'full-stack apps.',
  'beautiful UIs.',
];
let phraseIdx = 0;
let charIdx   = 0;
let isDeleting = false;
let typingSpeed = 90;

function typeEffect() {
  const currentPhrase = phrases[phraseIdx];

  if (isDeleting) {
    typedEl.textContent = currentPhrase.substring(0, charIdx - 1);
    charIdx--;
    typingSpeed = 45;
  } else {
    typedEl.textContent = currentPhrase.substring(0, charIdx + 1);
    charIdx++;
    typingSpeed = 90;
  }

  if (!isDeleting && charIdx === currentPhrase.length) {
    // Pause at end
    typingSpeed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx  = (phraseIdx + 1) % phrases.length;
    typingSpeed = 300;
  }

  setTimeout(typeEffect, typingSpeed);
}

// Start typing after a short delay
setTimeout(typeEffect, 800);

/* ─── SIMPLE AOS (Animate On Scroll) ────────────── */
// A lightweight version – no external library needed
const aosEls = document.querySelectorAll('[data-aos]');

const aosObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.aosDelay
        ? parseInt(entry.target.dataset.aosDelay)
        : 0;
      setTimeout(() => {
        entry.target.classList.add('aos-animate');
      }, delay);
      aosObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

aosEls.forEach(el => aosObserver.observe(el));

/* ─── SKILL BAR ANIMATION ────────────────────────── */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const targetWidth = fill.dataset.width + '%';
      setTimeout(() => {
        fill.style.width = targetWidth;
      }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.2 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* ─── CONTACT FORM ───────────────────────────────── */
function handleContactForm() {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const success = document.getElementById('formSuccess');
  const btn     = document.getElementById('sendBtn');

  // Simple validation
  if (!name || !email || !message) {
    // Shake effect on empty fields
    [name, email, message].forEach((val, i) => {
      const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
      if (!val) {
        inputs[i].style.borderColor = 'var(--accent-3)';
        setTimeout(() => inputs[i].style.borderColor = '', 2000);
      }
    });
    return;
  }

  // Simulate send
  btn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';
  btn.disabled  = true;

  setTimeout(() => {
    btn.innerHTML = '<span>Send Message</span><i class="fa-solid fa-paper-plane"></i>';
    btn.disabled  = false;
    success.classList.add('show');

    // Reset form
    document.getElementById('name').value    = '';
    document.getElementById('email').value   = '';
    document.getElementById('message').value = '';

    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1600);
}

/* ─── CARD TILT EFFECT (subtle 3D) ──────────────── */
const tiltCards = document.querySelectorAll('.project-card');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width  / 2;
    const y = e.clientY - rect.top  - rect.height / 2;
    const rotX = -(y / rect.height) * 6;
    const rotY =  (x / rect.width)  * 6;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ─── GLOWING CURSOR INTERACTION on hero ─────────── */
const hero = document.querySelector('.hero');
if (hero) {
  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(2);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(2);
    hero.style.setProperty('--mx', x + '%');
    hero.style.setProperty('--my', y + '%');
  });
}

/* ─── NUMBER COUNTER ANIMATION ───────────────────── */
const statNums = document.querySelectorAll('.stat-num');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => counterObs.observe(el));

/* ─── NAVBAR LINK HOVER RIPPLE ───────────────────── */
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    // Create ripple
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      width:20px; height:20px;
      background:rgba(108,99,255,0.3);
      transform:scale(0); animation:rippleAnim 0.5s linear;
      pointer-events:none;
    `;
    document.head.insertAdjacentHTML('beforeend',
      '<style>@keyframes rippleAnim{to{transform:scale(4);opacity:0}}</style>'
    );
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

/* ─── PAGE LOAD ANIMATION ────────────────────────── */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 50);
});
