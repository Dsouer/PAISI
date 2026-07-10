document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initCursorGlow();
  initScrollAnimations();
  initSolutionsTabs();
  initContactForm();
  initSmoothScroll();
});

function initHeader() {
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    header.classList.toggle('scrolled', currentScroll > 50);
    lastScroll = currentScroll;
  }, { passive: true });
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const links = document.getElementById('navLinks');

  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    links.classList.toggle('open');
    document.body.classList.toggle('menu-open');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('active');
      links.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
}

function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) return;

  let raf;
  document.addEventListener('mousemove', (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }, { passive: true });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

function initSolutionsTabs() {
  const items = document.querySelectorAll('.solution-item');
  const panels = document.querySelectorAll('.solution-panel');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const index = item.dataset.solution;
      items.forEach(i => i.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      item.classList.add('active');
      document.querySelector(`[data-panel="${index}"]`).classList.add('active');
    });
  });

  let current = 0;
  setInterval(() => {
    current = (current + 1) % items.length;
    items.forEach(i => i.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    items[current].classList.add('active');
    panels[current].classList.add('active');
  }, 5000);
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lang = localStorage.getItem('paisi-lang') || 'en';
    const msg = translations[lang]['contact.form.success'];
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = msg;
    btn.disabled = true;
    form.reset();
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      setLanguage(lang);
    }, 3000);
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}
