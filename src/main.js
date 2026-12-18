import './styles.css';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');
if (!prefersReduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  reveals.forEach((el) => observer.observe(el));
} else reveals.forEach((el) => el.classList.add('visible'));

const scene = document.querySelector('.orbit-scene');
if (scene && !prefersReduced && window.matchMedia('(pointer:fine)').matches) {
  scene.addEventListener('pointermove', (event) => {
    const rect = scene.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - .5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - .5) * 2;
    scene.style.transform = `rotate(-12deg) perspective(800px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
  });
  scene.addEventListener('pointerleave', () => { scene.style.transform = ''; });
}

const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 40), { passive: true });

document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', (event) => {
  const target = document.querySelector(link.getAttribute('href'));
  if (target) { event.preventDefault(); target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' }); }
}));
