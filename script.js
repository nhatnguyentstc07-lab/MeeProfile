// ═══════════════════════════════════════
//  HÀ MI — Portfolio Script
// ═══════════════════════════════════════
(function () {
  'use strict';

  /* ── CURSOR ── */
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursorRing');
  let mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    ring.style.left = mx + 'px';
    ring.style.top  = my + 'px';
  });

  (function tickCursor() {
    cx += (mx - cx) * 0.13;
    cy += (my - cy) * 0.13;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
    requestAnimationFrame(tickCursor);
  }());

  /* ── NAV ON SCROLL ── */
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ── MOBILE MENU ── */
  var burger   = document.getElementById('burger');
  var mob      = document.getElementById('mob');
  var mobLinks = document.querySelectorAll('.mob-link');

  burger.addEventListener('click', function () {
    var isOpen = mob.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  mobLinks.forEach(function (l) {
    l.addEventListener('click', function () {
      mob.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ── SKILL BARS ── */
  var fills = document.querySelectorAll('.skill-fill');
  var barObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.pct + '%';
        barObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  fills.forEach(function (f) { barObs.observe(f); });

  /* ── SCROLL REVEAL ── */
  var revEls = document.querySelectorAll('.sk, .sc, .pc, .tl, .cc, .vlist li');
  revEls.forEach(function (el) { el.classList.add('rev'); });

  var revObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var siblings = Array.from(entry.target.parentElement.children);
        var idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (idx * 0.055) + 's';
        entry.target.classList.add('visible');
        revObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revEls.forEach(function (el) { revObs.observe(el); });

  /* ── ACTIVE NAV ── */
  var sections = document.querySelectorAll('section[id]');
  var navAs    = document.querySelectorAll('.nav-links a');
  var secObs   = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navAs.forEach(function (a) {
          a.style.color = (a.getAttribute('href') === '#' + entry.target.id)
            ? 'var(--brown)' : '';
        });
      }
    });
  }, { threshold: 0.45 });
  sections.forEach(function (s) { secObs.observe(s); });

  /* ── BADGE PARALLAX ── */
  var badge = document.getElementById('floatBadge');
  if (badge) {
    window.addEventListener('scroll', function () {
      badge.style.transform = 'translateY(calc(-50% + ' + (window.scrollY * 0.07) + 'px))';
    }, { passive: true });
  }

  console.log('%c H·M %c ready ✦',
    'background:#6b4c38;color:#f6f2ec;padding:3px 8px;border-radius:4px;font-family:serif;',
    'color:#6b4c38;');
}());
