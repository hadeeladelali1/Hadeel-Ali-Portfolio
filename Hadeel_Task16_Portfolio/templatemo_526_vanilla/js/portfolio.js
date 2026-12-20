// Hadeel Ali Portfolio interactions
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
let loadProgress = 0;
const loaderTimer = setInterval(() => {
  loadProgress = Math.min(100, loadProgress + 8 + Math.random() * 13);
  loaderBar.style.width = `${loadProgress}%`;
  if (loadProgress >= 100) {
    clearInterval(loaderTimer);
    setTimeout(() => loader.classList.add('hide'), 220);
  }
}, 65);
window.addEventListener('load', () => {
  loaderBar.style.width = '100%';
  setTimeout(() => loader.classList.add('hide'), 250);
});

// Typing headline
const roleElement = document.getElementById('typed-role');
const roles = ['Junior Front-End Developer', 'Computer Science Graduate', 'Full-Stack Learner'];
let roleIndex = 0, letterIndex = 0, deleting = false;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function typeRole() {
  if (reduceMotion) { roleElement.textContent = roles[0]; return; }
  const current = roles[roleIndex];
  roleElement.textContent = current.slice(0, letterIndex);
  if (!deleting && letterIndex < current.length) {
    letterIndex++;
    setTimeout(typeRole, 78);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 38);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1250 : 280);
  }
}
typeRole();

// Reveal elements and count-up stats
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    entry.target.querySelectorAll('.counter').forEach(counter => animateCounter(counter));
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal, .stats-grid').forEach(el => revealObserver.observe(el));

function animateCounter(element) {
  if (element.dataset.done) return;
  element.dataset.done = 'true';
  const target = Number(element.dataset.count);
  const decimals = Number(element.dataset.decimals || 0);
  const duration = 1300;
  const start = performance.now();
  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = (target * eased).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Mobile navigation
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navLinks.classList.toggle('open', !isOpen);
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

// Active navigation state
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navItems.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Scroll progress
const progressBar = document.getElementById('scroll-progress');
function updateScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// Subtle 3D tilt for skill cards
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });
}

// Ambient particle network background
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let pointer = { x: -1000, y: -1000 };
function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(75, Math.max(24, Math.floor(window.innerWidth / 18)));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    radius: Math.random() * 1.2 + 0.6
  }));
}
function drawParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
    if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;
    const dx = particle.x - pointer.x, dy = particle.y - pointer.y;
    const distanceToPointer = Math.hypot(dx, dy);
    if (distanceToPointer < 170) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(217, 119, 249, ${(1 - distanceToPointer / 170) * 0.2})`;
      ctx.moveTo(particle.x, particle.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.stroke();
    }
    for (let j = index + 1; j < particles.length; j++) {
      const other = particles[j];
      const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
      if (distance < 115) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(168, 85, 247, ${(1 - distance / 115) * 0.16})`;
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.fillStyle = 'rgba(216, 180, 254, .62)';
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fill();
  });
  if (!reduceMotion) requestAnimationFrame(drawParticles);
}
if (!reduceMotion) {
  resizeCanvas();
  drawParticles();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', event => { pointer.x = event.clientX; pointer.y = event.clientY; }, { passive: true });
} else {
  canvas.style.display = 'none';
}

// Contact form: opens the visitor's email application (no backend is connected)
document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  document.getElementById('form-note').textContent = 'Opening your email app…';
  window.location.href = `mailto:hadeel.adel.ali1@gmail.com?subject=${subject}&body=${body}`;
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
