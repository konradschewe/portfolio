'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // AOS scroll animations (once: true = no replay on scroll-back)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 600,
      easing: 'ease-out',
      once: true,
      offset: 80,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }

  initTypewriter();
  initHamburger();
  initNavHighlight();
  setYear();
});

// ── Typewriter ──────────────────────────────────────────────
function initTypewriter() {
  const el = document.querySelector('.hero__typewriter');
  if (!el) return;

  let roles;
  try {
    roles = JSON.parse(el.dataset.roles || '[]');
  } catch {
    roles = [];
  }
  if (!roles.length) return;

  // Accessible fallback: show first role statically when motion is reduced
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  const TYPE_MS  = 80;
  const DEL_MS   = 45;
  const PAUSE_MS = 2000;
  const PRE_MS   = 500;

  function tick() {
    const word = roles[roleIdx];

    if (deleting) {
      charIdx--;
      el.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, PRE_MS);
        return;
      }
      setTimeout(tick, DEL_MS);
    } else {
      charIdx++;
      el.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(tick, PAUSE_MS);
        return;
      }
      setTimeout(tick, TYPE_MS);
    }
  }

  // Start after a short delay so it doesn't fire immediately on load
  setTimeout(tick, 900);
}

// ── Hamburger menu ───────────────────────────────────────────
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  function close() {
    links.classList.remove('is-open');
    btn.classList.remove('is-active');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = links.classList.toggle('is-open');
    btn.classList.toggle('is-active', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  // Close when a nav link is tapped
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', close);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) close();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

// ── Active nav section highlight ─────────────────────────────
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    // Trigger when section crosses the 45%-from-top line of the viewport
    { rootMargin: '-45% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach(s => observer.observe(s));
}

// ── Footer year ───────────────────────────────────────────────
function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}
