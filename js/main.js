/* ==========================================================
   Site behaviour. Runs on every page.
   ========================================================== */

(function () {
  'use strict';

  var site = window.SITE || {};
  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lets the CSS know JavaScript is running (used by the scroll animation).
  document.documentElement.classList.add('js');

  // Footer year.
  document.querySelectorAll('[data-site="year"]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Email link, filled from js/config.js.
  document.querySelectorAll('[data-site="email"]').forEach(function (el) {
    if (site.email) {
      el.href = 'mailto:' + site.email;
      el.querySelector('.value').textContent = site.email;
    }
  });

  // GitHub link, filled from js/config.js.
  document.querySelectorAll('[data-site="github"]').forEach(function (el) {
    if (site.github) {
      el.href = site.github;
      el.target = '_blank';
      el.rel = 'noopener';
      el.querySelector('.value').textContent = site.github.replace(/^https?:\/\//, '');
    }
  });

  // Fade sections in as they scroll into view.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Typing effect in the hero terminal.
  // The text is written in index.html; this only animates it.
  // Change TYPE_SPEED (milliseconds per letter) to type faster or slower.
  var TYPE_SPEED = 55;
  var body = document.querySelector('.terminal-body');

  if (body && !reduceMotion) {
    var rows = Array.prototype.slice.call(body.children);
    var cursor = body.querySelector('.cursor');
    var texts = rows.map(function (row) {
      var cmd = row.querySelector('.cmd');
      return cmd ? cmd.textContent : null;
    });

    // Hide everything first (the space stays reserved, so nothing jumps).
    rows.forEach(function (row, i) {
      row.style.visibility = 'hidden';
      if (texts[i] !== null) row.querySelector('.cmd').textContent = '';
    });

    var step = 0;
    var next = function () {
      if (step >= rows.length) return;
      var index = step++;
      var row = rows[index];
      var text = texts[index];
      row.style.visibility = 'visible';

      // Output lines and the final prompt appear instantly.
      if (text === null) {
        if (index === rows.length - 1) row.appendChild(cursor);
        setTimeout(next, 250);
        return;
      }

      // Command lines are typed one letter at a time.
      var cmd = row.querySelector('.cmd');
      row.insertBefore(cursor, cmd.nextSibling);
      var n = 0;
      var tick = function () {
        n++;
        cmd.textContent = text.slice(0, n);
        if (n < text.length) {
          setTimeout(tick, TYPE_SPEED);
        } else {
          setTimeout(next, 350);
        }
      };
      setTimeout(tick, 400);
    };
    next();
  }
})();
