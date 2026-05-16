/* ===========================
   script.js – Portfolio Interactions
=========================== */

// ── Navbar scroll effect & active link ──
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // Back to top button
  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 400);

  // Active nav highlight
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });

  // Trigger AOS animations
  animateOnScroll();

  // Trigger progress bars
  triggerProgress();
});

// ── Hamburger Menu ──
const hamburger = document.getElementById('hamburger');
const navLinksUl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksUl.classList.toggle('open');
});

// Close menu on link click (mobile)
navLinksUl.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksUl.classList.remove('open');
  });
});

// ── Back to Top ──
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Stars Generator ──
function generateStars() {
  const container = document.getElementById('stars');
  if (!container) return;
  const count = 80;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.cssText = `
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      --dur: ${2 + Math.random() * 4}s;
      --delay: ${Math.random() * 4}s;
      width: ${Math.random() > 0.7 ? 3 : 2}px;
      height: ${Math.random() > 0.7 ? 3 : 2}px;
    `;
    container.appendChild(star);
  }
}

// ── AOS – Animate On Scroll ──
function animateOnScroll() {
  document.querySelectorAll('[data-aos]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('aos-animate');
    }
  });
}

// ── Progress Bars ──
let progressDone = false;
function triggerProgress() {
  if (progressDone) return;
  const section = document.querySelector('.skills-progress');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight - 80) {
    progressDone = true;
    document.querySelectorAll('.progress-fill').forEach(bar => {
      const target = bar.getAttribute('data-width');
      bar.style.width = target + '%';
    });
  }
}

// ── Download CV button ──
const downloadBtn = document.getElementById('downloadCV');
if (downloadBtn) {
  downloadBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // Simulate download alert; replace href with real CV file when ready
    showToast('CV download started! 📄');
  });
}

// ── Toast Notification ──
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position: fixed; bottom: 5rem; left: 50%; transform: translateX(-50%) translateY(20px);
      background: #7c3aed; color: #fff; padding: 0.75rem 1.5rem;
      border-radius: 30px; font-size: 0.9rem; font-family: 'Poppins', sans-serif;
      font-weight: 600; z-index: 9999; opacity: 0;
      transition: opacity 0.3s ease, transform 0.3s ease;
      white-space: nowrap; box-shadow: 0 8px 24px rgba(124,58,237,0.5);
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2800);
}

// ── Smooth hover effect on project cards ──
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});

// ── Cursor glow effect ──
const cursor = document.createElement('div');
cursor.id = 'cursor-glow';
cursor.style.cssText = `
  position: fixed; pointer-events: none; z-index: 9999;
  width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: left 0.1s ease, top 0.1s ease;
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// ── View All Projects link ──
document.querySelector('.view-all')?.addEventListener('click', (e) => {
  e.preventDefault();
  showToast('Showing all projects! 🚀');
  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 0.1}s`;
  });
});

// ── Contact form mailto shortcut ──
document.querySelectorAll('.contact-item').forEach(item => {
  item.style.cursor = 'pointer';
});

// ── INIT ──
(function init() {
  generateStars();
  animateOnScroll();
  triggerProgress();
})();