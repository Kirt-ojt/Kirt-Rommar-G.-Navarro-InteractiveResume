AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: false,
  offset: 100,
  mirror: true
});

const root = document.documentElement;
const themeBtn = document.getElementById('btn-theme');
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  root.setAttribute('data-theme', savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
  root.setAttribute('data-theme', 'light');
}
themeBtn?.addEventListener('click', () => {
  const t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
});

document.getElementById('year').textContent = new Date().getFullYear();

const typingEl = document.getElementById('typing');
const words = [
  "Computer Engineering Student",
  "Aspiring Software Developer",
  "Frontend Enthusiast",
];
let wi = 0, ci = 0, deleting = false;
function typeLoop() {
  if (!typingEl) return;
  const word = words[wi];
  typingEl.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) { ci++; }
  else if (deleting && ci > 0) { ci--; }
  else {
    if (!deleting) { setTimeout(() => deleting = true, 900); }
    else { deleting = false; wi = (wi + 1) % words.length; }
  }
  setTimeout(typeLoop, deleting ? 35 : 55);
}
typeLoop();

function addInteractiveGlow(selector) {
  document.querySelectorAll(selector).forEach(el => {
    const add = () => el.classList.add('glow');
    const rm = () => el.classList.remove('glow');
    el.addEventListener('mouseenter', add);
    el.addEventListener('mouseleave', rm);
    el.addEventListener('focus', add);
    el.addEventListener('blur', rm);
    el.addEventListener('touchstart', () => el.classList.toggle('glow'), { passive: true });
  });
}

addInteractiveGlow('.chips li');
addInteractiveGlow('.lang-pills .pill');
addInteractiveGlow('.social-links-big a');
addInteractiveGlow('.actions .btn');
addInteractiveGlow('.btn-download-cv');
addInteractiveGlow('.btn-submit-big');

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#projects .project').forEach(card => {
    card.style.minHeight = Math.max(150, card.offsetHeight) + 'px';
  });
});

(function () {
  const canvas = document.getElementById('bg-bubbles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, bubbles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const COUNT = Math.min(50, Math.floor(W / 30));
    bubbles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 5 + 2,
      s: Math.random() * 0.5 + 0.15,
      a: Math.random() * 360
    }));
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const b of bubbles) {
      b.y -= b.s * 0.55;
      b.x += Math.sin((b.a += 0.008)) * 0.2;
      if (b.y < -10) { b.y = H + 10; b.x = Math.random() * W; }
      const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 2.2);
      grad.addColorStop(0, 'rgba(110,201,255,0.16)');
      grad.addColorStop(1, 'rgba(184,136,255,0.03)');
      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.arc(b.x, b.y, b.r * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG') {
    e.target.style.display = 'none';
  }
}, true);