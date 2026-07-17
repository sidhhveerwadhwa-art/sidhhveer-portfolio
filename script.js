/* =============================================================
   PORTFOLIO SCRIPT — Theme, Nav, Scroll Reveals, Canvas BG
   ============================================================= */

/* ── 1. THEME TOGGLE ─────────────────────────────────────── */
const body        = document.body;
const themeToggle = document.getElementById('theme-toggle');
const savedTheme  = localStorage.getItem('theme');

if (savedTheme === 'light') body.classList.add('light-mode');

themeToggle?.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
  // Re-read accent colour so particles update
  initParticleColors();
});

/* ── 2. MOBILE HAMBURGER NAV ─────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const siteNav   = document.getElementById('site-nav');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  siteNav.classList.toggle('open');
});

siteNav?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    siteNav.classList.remove('open');
  });
});

/* ── 3. ACTIVE NAV HIGHLIGHT ON SCROLL ───────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observerNav = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observerNav.observe(s));

/* ── 4. SCROLL-REVEAL FADE-UP ────────────────────────────── */
const fadeEls = document.querySelectorAll('.fade-up');

const observerFade = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observerFade.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observerFade.observe(el));

/* ── 5. CONTACT FORM MOCK SUBMIT ─────────────────────────── */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  formSuccess.classList.add('show');
  contactForm.reset();
  setTimeout(() => formSuccess.classList.remove('show'), 4000);
});

/* ── 6. DOWNLOAD CV BUTTON ───────────────────────────────── */
document.getElementById('download-cv-btn')?.addEventListener('click', e => {
  e.preventDefault();
  alert('CV download coming soon! Please reach out via the contact form.');
});

/* ═══════════════════════════════════════════════════════════
   7. CANVAS PARTICLE / STAR SYSTEM
   ═══════════════════════════════════════════════════════════ */
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');

let W, H, particles, mouse = { x: null, y: null };
let accentRGB  = [108, 99, 255];   // default purple
let isLight    = false;

function hexToRgb(cssVar) {
  const val = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  // parse "r g b" or "#rrggbb"
  if (val.startsWith('#')) {
    const r = parseInt(val.slice(1,3),16);
    const g = parseInt(val.slice(3,5),16);
    const b = parseInt(val.slice(5,7),16);
    return [r, g, b];
  }
  return [108, 99, 255]; // fallback
}

function initParticleColors() {
  isLight = body.classList.contains('light-mode');
  if (isLight) {
    accentRGB = [229, 62, 62];   // red
  } else {
    accentRGB = [108, 99, 255];  // purple
  }
  // Rebuild particles so colour is refreshed
  if (particles) {
    particles.forEach(p => {
      p.r = accentRGB[0] + Math.floor(Math.random() * 40 - 20);
      p.g = accentRGB[1] + Math.floor(Math.random() * 40 - 20);
      p.b = accentRGB[2] + Math.floor(Math.random() * 40 - 20);
    });
  }
}

/* Particle class */
class Particle {
  constructor() { this.reset(true); }

  reset(initial = false) {
    this.x     = Math.random() * W;
    this.y     = initial ? Math.random() * H : H + 10;
    this.size  = Math.random() * 1.5 + 0.4;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = -(Math.random() * 0.5 + 0.15);
    this.opacity = 0;
    this.maxOpacity = Math.random() * 0.45 + 0.08;
    this.fadeIn  = true;
    this.fadeOut = false;
    // colour near accent
    const offset = () => Math.floor(Math.random() * 50 - 25);
    this.r = Math.min(255, Math.max(0, accentRGB[0] + offset()));
    this.g = Math.min(255, Math.max(0, accentRGB[1] + offset()));
    this.b = Math.min(255, Math.max(0, accentRGB[2] + offset()));
    // pulse
    this.pulseSpeed = Math.random() * 0.02 + 0.005;
    this.pulsePhase = Math.random() * Math.PI * 2;
  }

  update(t) {
    this.x += this.speedX + Math.sin(t * 0.0008 + this.pulsePhase) * 0.3;
    this.y += this.speedY;

    // Subtle mouse attraction
    if (mouse.x !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 140) {
        this.x += (dx / dist) * 0.25;
        this.y += (dy / dist) * 0.25;
      }
    }

    // Opacity pulse
    const pulse = Math.sin(t * this.pulseSpeed + this.pulsePhase) * 0.12;

    if (this.fadeIn) {
      this.opacity += 0.004;
      if (this.opacity >= this.maxOpacity) { this.opacity = this.maxOpacity; this.fadeIn = false; }
    } else if (this.y < H * 0.15) {
      this.fadeOut = true;
    }

    if (this.fadeOut) {
      this.opacity -= 0.005;
      if (this.opacity <= 0) this.reset();
    }

    this.currentOpacity = Math.max(0, this.opacity + pulse);
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.r},${this.g},${this.b},${this.currentOpacity})`;
    ctx.fill();
  }
}

/* Shooting star / streak class */
class Streak {
  constructor() { this.reset(); }

  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H * 0.5;
    this.len = Math.random() * 80 + 40;
    this.speed = Math.random() * 4 + 3;
    this.opacity = Math.random() * 0.3 + 0.1;
    this.angle = (Math.random() * 30 + 20) * Math.PI / 180;
    this.active = false;
    this.delay = Math.random() * 8000;
    this.born = performance.now();
  }

  update(now) {
    if (!this.active) {
      if (now - this.born > this.delay) this.active = true;
      return;
    }
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.opacity -= 0.008;
    if (this.opacity <= 0 || this.x > W + 100 || this.y > H + 100) this.reset();
  }

  draw() {
    if (!this.active || this.opacity <= 0) return;
    const ex = this.x - Math.cos(this.angle) * this.len;
    const ey = this.y - Math.sin(this.angle) * this.len;
    const grad = ctx.createLinearGradient(ex, ey, this.x, this.y);
    grad.addColorStop(0, `rgba(${accentRGB[0]},${accentRGB[1]},${accentRGB[2]},0)`);
    grad.addColorStop(1, `rgba(${accentRGB[0]},${accentRGB[1]},${accentRGB[2]},${this.opacity})`);
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(this.x, this.y);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

/* Connection lines between close particles */
function drawConnections() {
  const maxDist = 90;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.08;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(${accentRGB[0]},${accentRGB[1]},${accentRGB[2]},${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

let streaks = [];
let ripples = [];

class Ripple {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 0;
    this.opacity = 1;
    this.active = true;
  }

  update() {
    this.radius += 3;
    this.opacity -= 0.015;
    if (this.opacity <= 0) this.active = false;
  }

  draw() {
    if (!this.active) return;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${accentRGB[0]},${accentRGB[1]},${accentRGB[2]},${this.opacity * 0.5})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

function initCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;

  const COUNT = Math.min(Math.floor((W * H) / 12000), 100);
  particles = Array.from({ length: COUNT }, () => new Particle());
  streaks   = Array.from({ length: 4 }, () => new Streak());
  initParticleColors();
}

function animate(t) {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, W, H);

  drawConnections();

  particles.forEach(p => { p.update(t); p.draw(); });
  streaks.forEach(s   => { s.update(t); s.draw();  });
  
  ripples.forEach(r => { r.update(); r.draw(); });
  ripples = ripples.filter(r => r.active);
}

window.addEventListener('resize', initCanvas);

window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;

  // Set CSS variables for Aura and Parallax
  const nx = (e.clientX / window.innerWidth) * 2 - 1;
  const ny = (e.clientY / window.innerHeight) * 2 - 1;
  document.documentElement.style.setProperty('--mouse-x', e.clientX);
  document.documentElement.style.setProperty('--mouse-y', e.clientY);
  document.documentElement.style.setProperty('--mouse-nx', nx);
  document.documentElement.style.setProperty('--mouse-ny', ny);
});

window.addEventListener('click', e => {
  ripples.push(new Ripple(e.clientX, e.clientY));
});

window.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

initCanvas();
requestAnimationFrame(animate);
