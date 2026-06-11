/**
 * script.js — Vikas Kumar Roy Portfolio
 * Handles: theme toggle, mobile nav, typewriter, code canvas,
 *          scroll reveal, skill bars, counters, contact form
 * ✏️ CUSTOMIZE: Search "CUSTOMIZE" to find editable values
 */

/* ============================================================
   1. THEME TOGGLE (Dark / Light)
   ============================================================ */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

// Load saved preference, default dark
const savedTheme = localStorage.getItem('vk-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('vk-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark'
    ? 'fa-solid fa-moon'
    : 'fa-solid fa-sun';
}

/* ============================================================
   2. STICKY NAVBAR + ACTIVE LINK
   ============================================================ */
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Add scrolled class for shadow
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Highlight active nav link
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });

  // Back-to-top visibility
  const backToTop = document.getElementById('backToTop');
  backToTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

/* ============================================================
   3. MOBILE HAMBURGER MENU
   ============================================================ */
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinksEl.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open.toString());
});

// Close menu on link click
navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

/* ============================================================
   4. BACK TO TOP
   ============================================================ */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   5. TYPEWRITER EFFECT
   ✏️ CUSTOMIZE: Edit the strings array below
   ============================================================ */
const typewriterEl = document.getElementById('typewriter');
const strings = [
  'Java Backend Developer',
  'Spring Boot Engineer',
  'Microservices Architect',
  'REST API Specialist',
  'Docker & CI/CD Enthusiast',
];
let strIndex  = 0;
let charIndex = 0;
let deleting  = false;
const TYPE_SPEED   = 85;   // ms per character typing
const DELETE_SPEED = 45;   // ms per character deleting
const PAUSE_END    = 1800; // ms pause after full string
const PAUSE_START  = 300;  // ms pause before retyping

function typeLoop() {
  const current = strings[strIndex];

  if (!deleting) {
    typewriterEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, PAUSE_END);
      return;
    }
    setTimeout(typeLoop, TYPE_SPEED);
  } else {
    typewriterEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting  = false;
      strIndex  = (strIndex + 1) % strings.length;
      setTimeout(typeLoop, PAUSE_START);
      return;
    }
    setTimeout(typeLoop, DELETE_SPEED);
  }
}
typeLoop();

/* ============================================================
   6. CANVAS CODE RAIN (HERO BACKDROP)
   Faint matrix-style falling characters — signature element
   ============================================================ */
(function initCodeRain() {
  const canvas  = document.getElementById('codeCanvas');
  const ctx     = canvas.getContext('2d');

  // Characters to rain — Java/backend flavour
  // ✏️ CUSTOMIZE: Change characters or remove the whole block
  const chars   = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789{}[]()<>@#$;:.=+-/*&|^%!?~';
  const fontSize = 13;
  let columns, drops;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops   = new Array(columns).fill(1);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  function draw() {
    const isDark = html.getAttribute('data-theme') !== 'light';
    ctx.fillStyle = isDark ? 'rgba(10,15,30,0.05)' : 'rgba(240,244,255,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = isDark ? '#00D4FF' : '#006B8F';
    ctx.font      = `${fontSize}px JetBrains Mono, monospace`;

    for (let i = 0; i < drops.length; i++) {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
      // Reset drop randomly after it passes the screen
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 55);
})();

/* ============================================================
   7. SCROLL REVEAL ANIMATION
   Observes .reveal elements and adds .visible class
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // animate once
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================================
   8. ANIMATED SKILL BARS
   Triggered when skill section is visible
   ============================================================ */
const skillBars = document.querySelectorAll('.skill-bar');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar   = entry.target;
      const width = bar.getAttribute('data-width');
      // Small delay so the reveal animation plays first
      setTimeout(() => { bar.style.width = width + '%'; }, 200);
      barObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => barObserver.observe(bar));

/* ============================================================
   9. NUMBER COUNTERS (Achievements Section)
   Elements with class .counter and data-target attribute
   ============================================================ */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.closest('.ach-card').querySelector('.ach-unit').textContent;
    let current  = 0;
    const step   = Math.max(1, Math.ceil(target / 40));
    const timer  = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 40);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ============================================================
   10. FOOTER YEAR
   ============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============================================================
   11. CONTACT FORM — Validation + EmailJS
   ✏️ CUSTOMIZE:
     - Replace YOUR_PUBLIC_KEY in the init call below
     - Set correct service/template IDs in index.html hidden inputs
   ============================================================ */

// Initialize EmailJS — replace with your actual public key
(function initEmailJS() {
  if (typeof emailjs !== 'undefined') {
    emailjs.init('YOUR_PUBLIC_KEY'); // ✏️ CUSTOMIZE: your EmailJS public key
  }
})();

const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

// Field references
const fields = {
  name:    { el: document.getElementById('contactName'),    errEl: document.getElementById('nameError') },
  email:   { el: document.getElementById('contactEmail'),   errEl: document.getElementById('emailError') },
  subject: { el: document.getElementById('contactSubject'), errEl: document.getElementById('subjectError') },
  message: { el: document.getElementById('contactMessage'), errEl: document.getElementById('messageError') },
};

// Real-time clear errors on input
Object.values(fields).forEach(({ el, errEl }) => {
  el.addEventListener('input', () => {
    el.classList.remove('error');
    errEl.textContent = '';
    formStatus.className = 'form-status';
    formStatus.style.display = 'none';
  });
});

/** Validate all fields, return true if valid */
function validateForm() {
  let valid = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const rules = [
    { field: 'name',    test: v => v.length >= 2,        msg: 'Name must be at least 2 characters.' },
    { field: 'email',   test: v => emailRegex.test(v),   msg: 'Please enter a valid email address.' },
    { field: 'subject', test: v => v.length >= 3,        msg: 'Subject must be at least 3 characters.' },
    { field: 'message', test: v => v.length >= 10,       msg: 'Message must be at least 10 characters.' },
  ];

  rules.forEach(({ field, test, msg }) => {
    const { el, errEl } = fields[field];
    const value = el.value.trim();
    if (!test(value)) {
      el.classList.add('error');
      errEl.textContent = msg;
      valid = false;
    }
  });

  return valid;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  // Loading state
  submitBtn.disabled  = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';

  const serviceId  = document.getElementById('emailjsServiceId').value;
  const templateId = document.getElementById('emailjsTemplateId').value;

  const templateParams = {
    from_name:    fields.name.el.value.trim(),
    from_email:   fields.email.el.value.trim(),
    subject:      fields.subject.el.value.trim(),
    message:      fields.message.el.value.trim(),
    to_name:      'Vikas Kumar Roy', // ✏️ CUSTOMIZE if needed
  };

  try {
    if (typeof emailjs === 'undefined') throw new Error('EmailJS not loaded');
    if (serviceId === 'YOUR_SERVICE_ID') throw new Error('configure_emailjs');

    await emailjs.send(serviceId, templateId, templateParams);

    showStatus('success', '✅ Message sent! I\'ll get back to you soon.');
    form.reset();
  } catch (err) {
    // Fallback: open default mail client
    if (err.message === 'configure_emailjs' || err.message === 'EmailJS not loaded') {
      const body = encodeURIComponent(
        `Name: ${templateParams.from_name}\nEmail: ${templateParams.from_email}\n\n${templateParams.message}`
      );
      const subject = encodeURIComponent(templateParams.subject);
      window.location.href = `mailto:vikasroy75638@gmail.com?subject=${subject}&body=${body}`;
      showStatus('success', '📧 Opening your email client — please send the pre-filled message.');
    } else {
      showStatus('error', '❌ Something went wrong. Please email directly: vikasroy75638@gmail.com');
    }
  } finally {
    submitBtn.disabled  = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
  }
});

function showStatus(type, message) {
  formStatus.textContent  = message;
  formStatus.className    = `form-status ${type}`;
  formStatus.style.display = 'block';
  // Auto-hide after 6s
  setTimeout(() => {
    formStatus.style.display = 'none';
    formStatus.className = 'form-status';
  }, 6000);
}

/* ============================================================
   12. SMOOTH SCROLL for anchor links (polyfill fallback)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY
                   - parseInt(getComputedStyle(document.documentElement)
                       .getPropertyValue('--nav-height'), 10) - 8;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});

/* ============================================================
   13. PROJECT CARD HOVER — subtle tilt effect
   ============================================================ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    const tiltX  = ((y - cy) / cy) * 4;
    const tiltY  = ((cx - x) / cx) * 4;
    card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
