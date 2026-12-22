// Day / Night theme toggle, Pillo-style scroll navbar transition, and active TOC link state
(function () {
  var root = document.documentElement;
  var theme = null;
  try {
    theme = localStorage.getItem('theme');
  } catch (e) {}

  if (theme !== 'dark' && theme !== 'light') {
    theme = 'dark';
  }
  root.setAttribute('data-theme', theme);

  function syncThemeButton() {
    var btn = document.getElementById('theme');
    if (btn) {
      btn.setAttribute('aria-pressed', root.getAttribute('data-theme') === 'dark' ? 'true' : 'false');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncThemeButton();

    // Pillo-style navbar: deep navy over hero, transitions to crisp surface once scrolled
    var header = document.querySelector('header.top[data-hero-nav]');
    if (header) {
      var hero = document.querySelector('.hero');
      function updateNav() {
        var threshold = hero ? Math.max(hero.offsetHeight - 96, 80) : 80;
        header.classList.toggle('is-scrolled', window.scrollY > threshold);
      }
      updateNav();
      window.addEventListener('scroll', updateNav, { passive: true });
      window.addEventListener('resize', updateNav, { passive: true });
    }

    // Active link highlighting on Legal TOC
    var tocLinks = document.querySelectorAll('.toc a');
    if (tocLinks.length) {
      tocLinks[0].classList.add('active');
      tocLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          tocLinks.forEach(function (item) {
            item.classList.remove('active');
          });
          link.classList.add('active');
        });
      });
    }

    // Pillo-style sticky QR label collapse on scroll down, expand on scroll up
    var stickyQr = document.querySelector('[data-sticky-qr]');
    if (stickyQr) {
      var lastScrollY = window.scrollY;
      var delta = 8;
      function updateStickyQr() {
        var currentY = window.scrollY;
        var diff = currentY - lastScrollY;
        if (currentY < 50) {
          stickyQr.classList.remove('is-label-hidden');
        } else if (diff > delta) {
          stickyQr.classList.add('is-label-hidden');
        } else if (diff < -delta) {
          stickyQr.classList.remove('is-label-hidden');
        }
        if (Math.abs(diff) > delta) {
          lastScrollY = currentY;
        }
      }
      updateStickyQr();
      window.addEventListener('scroll', updateStickyQr, { passive: true });
    }
  });

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest ? e.target.closest('#theme') : null;
    if (!trigger) return;
    theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    syncThemeButton();
    try {
      localStorage.setItem('theme', theme);
    } catch (err) {}
  });
})();