/* ============================================================
   SARTHAK SHISHODIA — PORTFOLIO INTERACTIONS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- GitHub link (no automated handle, point to LinkedIn-derived contact) ---------- */
  // No public GitHub URL was provided in source materials — link gracefully falls back to email.
  const githubLink = document.getElementById('https://github.com/sarthak3106');
  if (githubLink) {
    githubLink.href = 'mailto:sarthakshishodia06@gmail.com?subject=Could you share your GitHub?';
    githubLink.querySelector('.contact-card-value').textContent = 'Sarthak Shishodia Github';
  }

  /* ---------- Custom cursor (desktop only) ---------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const hasHover = window.matchMedia('(hover: hover)').matches;
  if (cursorDot && hasHover) {
    window.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
      cursorDot.style.opacity = '1';
    });
    document.querySelectorAll('a, button, [data-frame]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.style.width = '34px';
        cursorDot.style.height = '34px';
        cursorDot.style.background = 'rgba(255,90,54,0.12)';
      });
      el.addEventListener('mouseleave', () => {
        cursorDot.style.width = '18px';
        cursorDot.style.height = '18px';
        cursorDot.style.background = 'transparent';
      });
    });
  }

  /* ---------- Typed status line in hero ---------- */
  const typedEl = document.getElementById('typedStatus');
  const statusLines = [
    'system: scanning portfolio…',
    'status: actively building',
    'role: AI/ML engineer, software developer',
    'location: Meerut, India'
  ];
  if (typedEl) {
    let lineIndex = 0, charIndex = 0, deleting = false;

    function typeTick() {
      const current = statusLines[lineIndex];
      if (!deleting) {
        typedEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(typeTick, 1800);
          return;
        }
        setTimeout(typeTick, 38);
      } else {
        typedEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          lineIndex = (lineIndex + 1) % statusLines.length;
          setTimeout(typeTick, 300);
          return;
        }
        setTimeout(typeTick, 18);
      }
    }
    typeTick();
  }

  /* ---------- Animated stat counters ---------- */
  const statEls = document.querySelectorAll('.hero-stat-num');
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    statEls.forEach(el => {
      const target = parseFloat(el.dataset.count);
      const isDecimal = el.dataset.decimal === 'true';
      const suffix = el.dataset.suffix || '';
      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = (isDecimal ? value.toFixed(2) : Math.round(value)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = (isDecimal ? target.toFixed(2) : target) + suffix;
      }
      requestAnimationFrame(tick);
    });
  }

  const heroStatsBlock = document.querySelector('.hero-stats');
  if (heroStatsBlock) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.4 });
    statsObserver.observe(heroStatsBlock);
  }

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.project-card, .skill-block, .timeline-item, .award-row, .cert-chip, .edu-row, .section-head, .contact-inner'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), (i % 4) * 70);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- Nav: hide on scroll down, show on scroll up ---------- */
  const nav = document.getElementById('nav');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > lastScroll && current > 140) {
      nav.style.transform = 'translateY(-100%)';
    } else {
      nav.style.transform = 'translateY(0)';
    }
    lastScroll = current;
  }, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  const burger = document.getElementById('navBurger');
  const navMobile = document.getElementById('navMobile');
  if (burger && navMobile) {
    burger.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('open');
      burger.classList.toggle('active', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Active section highlight in nav ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.style.color = '');
        link.style.color = 'var(--signal)';
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

});