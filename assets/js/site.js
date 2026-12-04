/* ronal.id — Theme (Light default), Bilingual (ID default / EN), Filters & Scroll Reveal */
(function () {
  const THEME_KEY = 'ronal_theme';
  const LANG_KEY = 'ronal_lang';

  function isMobile() {
    return window.matchMedia('(max-width: 680px)').matches;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      if (isMobile()) {
        btn.textContent = theme === 'dark' ? '☀' : '☾';
      } else {
        btn.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
      }
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('[data-id][data-en]').forEach((el) => {
      const val = el.getAttribute('data-' + lang);
      if (val !== null) el.innerHTML = val;
    });
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      if (isMobile()) {
        btn.textContent = lang.toUpperCase();
      } else {
        btn.textContent = lang === 'id' ? 'ID / en' : 'id / EN';
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    const savedLang = localStorage.getItem(LANG_KEY) || 'id';
    applyTheme(savedTheme);
    applyLang(savedLang);

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('lang') === 'en' ? 'id' : 'en';
        localStorage.setItem(LANG_KEY, next);
        applyLang(next);
      });
    }

    const menuBtn = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', () => mobileNav.classList.toggle('open'));
    }

    // Project filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        projectCards.forEach((card) => {
          card.hidden = cat !== 'all' && card.getAttribute('data-cat') !== cat;
        });
      });
    });

    // Smooth scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('visible');
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('visible'));
    }
  });
})();
