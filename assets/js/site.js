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
    document.querySelectorAll('[data-href-id][data-href-en]').forEach((el) => {
      const href = el.getAttribute('data-href-' + lang);
      if (href) el.setAttribute('href', href);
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

    const header = document.querySelector('.site-header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 12);
      if (progressBar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        progressBar.style.width = pct.toFixed(1) + '%';
      }
      if (backToTop) {
        backToTop.classList.toggle('visible', y > 400);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Mobile Works Carousel Dots
    const worksGrid = document.querySelector('#works .grid-3');
    const worksDots = document.getElementById('works-dots');
    if (worksGrid && worksDots) {
      const cards = Array.from(worksGrid.querySelectorAll('.glass-card'));
      worksDots.innerHTML = '';
      const dots = cards.map((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Slide ' + (idx + 1));
        dot.addEventListener('click', () => {
          const target = cards[idx];
          if (target) {
            worksGrid.scrollTo({
              left: target.offsetLeft - 18,
              behavior: 'smooth',
            });
          }
        });
        worksDots.appendChild(dot);
        return dot;
      });

      let ticking = false;
      const syncDots = () => {
        ticking = false;
        if (!cards.length) return;
        const scrollLeft = worksGrid.scrollLeft;
        let activeIdx = 0;
        let minDiff = Infinity;
        cards.forEach((card, idx) => {
          const diff = Math.abs(card.offsetLeft - 18 - scrollLeft);
          if (diff < minDiff) {
            minDiff = diff;
            activeIdx = idx;
          }
        });
        dots.forEach((d, idx) => d.classList.toggle('active', idx === activeIdx));
      };
      worksGrid.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(syncDots);
        }
      }, { passive: true });
    }

    const menuBtn = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (menuBtn && mobileNav) {
      const setMenuOpen = (open) => {
        mobileNav.classList.toggle('open', open);
        menuBtn.textContent = open ? '✕' : '☰';
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!mobileNav.classList.contains('open'));
      });
      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
      });
      document.addEventListener('click', (e) => {
        if (mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && e.target !== menuBtn) {
          setMenuOpen(false);
        }
      });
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
