import './style.css'

// ──────────────────────────────────────────────────────────────
// TODOs — fill these in from the relevant dashboards.
//   EmailJS:  https://dashboard.emailjs.com/admin   (Email Services / Templates)
//   Calendly: your event link from https://calendly.com/event_types
// ──────────────────────────────────────────────────────────────
const TODO_SERVICE_ID = 'service_6x5snp9';
const TODO_TEMPLATE_ID = 'template_dzidjji';
const TODO_CALENDLY_URL = 'https://calendly.com/agmediadev/30min';

// ──────────────────────────────────────────────────────────────
// Theme toggle (FAB + footer link). data-theme is applied pre-paint
// in <head>; this only handles the click + icon/label swap.
// ──────────────────────────────────────────────────────────────
(function () {
  const root = document.documentElement;
  const fab = document.getElementById('themeToggle');
  const fabIcon = document.getElementById('themeIcon');
  const fabLabel = document.getElementById('themeLabel');
  const footerLink = document.getElementById('footerThemeToggle');
  const footerIcon = document.getElementById('footerThemeIcon');
  const footerLabel = document.getElementById('footerThemeLabel');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function apply(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    localStorage.setItem('agm-theme', theme);
    sync();
  }

  function sync() {
    const t = currentTheme();
    const targetIcon = t === 'dark' ? 'light_mode' : 'dark_mode';
    if (fabIcon) fabIcon.textContent = targetIcon;
    if (fabLabel) fabLabel.textContent = t === 'dark' ? 'Light' : 'Dark';
    if (footerIcon) footerIcon.textContent = targetIcon;
    if (footerLabel) footerLabel.textContent = t === 'dark' ? 'Switch to light' : 'Switch to dark';
  }

  function toggle(e) {
    if (e) e.preventDefault();
    apply(currentTheme() === 'dark' ? 'light' : 'dark');
  }

  sync();
  fab && fab.addEventListener('click', toggle);
  footerLink && footerLink.addEventListener('click', toggle);
})();

// ──────────────────────────────────────────────────────────────
// Sticky app bar — toggle .scrolled once the user has moved past
// the first few pixels. rAF-throttled.
// ──────────────────────────────────────────────────────────────
(function () {
  const bar = document.getElementById('topbar');
  if (!bar) return;
  let ticking = false;

  function update() {
    bar.classList.toggle('scrolled', window.scrollY > 4);
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });

  update();
})();

// ──────────────────────────────────────────────────────────────
// Reveal-on-scroll. Disabled when prefers-reduced-motion is set.
// ──────────────────────────────────────────────────────────────
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    els.forEach(el => el.classList.add('in'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(el => io.observe(el));
})();

// ──────────────────────────────────────────────────────────────
// Package card CTAs → scroll to #contact and pre-select the package
// in the dropdown via data-package on the link.
// ──────────────────────────────────────────────────────────────
(function () {
  const select = document.getElementById('package');
  document.querySelectorAll('.pkg-cta[data-package]').forEach(cta => {
    cta.addEventListener('click', () => {
      const value = cta.dataset.package;
      if (select && value) {
        // Give the smooth-scroll a tick to start before changing focus state.
        setTimeout(() => { select.value = value; }, 50);
      }
    });
  });
})();

// ──────────────────────────────────────────────────────────────
// "See our work" modal + carousel
// ──────────────────────────────────────────────────────────────
(function () {
  const backdrop  = document.getElementById('workModal');
  const closeBtn  = document.getElementById('workModalClose');
  const track     = backdrop && backdrop.querySelector('.carousel-track');
  const slides    = backdrop && [...backdrop.querySelectorAll('.carousel-slide')];
  const dots      = backdrop && [...backdrop.querySelectorAll('.carousel-dot')];
  const prevBtn   = backdrop && backdrop.querySelector('.carousel-prev');
  const nextBtn   = backdrop && backdrop.querySelector('.carousel-next');
  const titleEl   = document.getElementById('carouselTitle');
  const urlEl     = document.getElementById('carouselUrl');
  const visitLink = document.getElementById('carouselVisit');
  const countEl   = document.getElementById('carouselCount');
  if (!backdrop || !track || !slides.length) return;

  const count = slides.length;
  let current = 0;

  function goTo(index) {
    slides[current].classList.remove('is-active');
    current = (index + count) % count;
    slides[current].classList.add('is-active');
    track.style.transform = `translateX(-${current * 100}%)`;

    const s = slides[current].dataset;
    if (titleEl)   titleEl.textContent  = s.title;
    if (urlEl)     urlEl.textContent    = s.url;
    if (visitLink) visitLink.href       = s.href;
    if (countEl)   countEl.textContent  = `${current + 1} of ${count}`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
  }

  prevBtn && prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

  // Touch / pointer swipe
  let dragStartX = 0;
  let dragging = false;
  const carousel = backdrop.querySelector('.carousel');

  carousel.addEventListener('pointerdown', (e) => {
    dragStartX = e.clientX;
    dragging = true;
  });
  carousel.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 48) goTo(dx < 0 ? current + 1 : current - 1);
  });
  carousel.addEventListener('pointercancel', () => { dragging = false; });

  function openModal() {
    goTo(0);
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeBtn && closeBtn.focus();
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-work-modal').forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  closeBtn && closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!backdrop.classList.contains('is-open')) return;
    if (e.key === 'Escape')     closeModal();
    if (e.key === 'ArrowLeft')  goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });
})();

// ──────────────────────────────────────────────────────────────
// Mobile nav drawer
// ──────────────────────────────────────────────────────────────
(function () {
  const menuBtn  = document.getElementById('navMenuBtn');
  const drawer   = document.getElementById('navDrawer');
  const backdrop = document.getElementById('navDrawerBackdrop');
  const closeBtn = document.getElementById('navDrawerClose');
  if (!menuBtn || !drawer || !backdrop) return;

  function openDrawer() {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    backdrop.removeAttribute('aria-hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn && closeBtn.focus();
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuBtn.focus();
  }

  menuBtn.addEventListener('click', openDrawer);
  closeBtn && closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  drawer.querySelectorAll('.nav-drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
  });
})();

// ──────────────────────────────────────────────────────────────
// Calendly "Book a 20-min call" trigger
// ──────────────────────────────────────────────────────────────
(function () {
  const btns = document.querySelectorAll('.js-book-call');
  if (!btns.length) return;
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof Calendly === 'undefined' || !Calendly.initPopupWidget) {
        console.warn('Calendly widget not yet loaded.');
        return;
      }
      if (TODO_CALENDLY_URL.startsWith('TODO_')) {
        console.warn('Set TODO_CALENDLY_URL in src/main.js before wiring the Book a call button.');
        return;
      }
      Calendly.initPopupWidget({ url: TODO_CALENDLY_URL });
    });
  });
})();

// ──────────────────────────────────────────────────────────────
// Contact form — honeypot + fill-time + EmailJS
// ──────────────────────────────────────────────────────────────
(function () {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  const mountedAt = Date.now();
  const MIN_FILL_MS = 2000;

  function showStatus(kind, message, iconName) {
    statusEl.hidden = false;
    statusEl.classList.remove('ok', 'err');
    statusEl.classList.add(kind);
    statusEl.innerHTML = `<span class="material-symbols-rounded">${iconName}</span>${message}`;
  }

  function silentSuccess() {
    // Used for honeypot hits and (optionally) fill-time misses.
    // Show success to the bot so it doesn't retry; do not send.
    form.reset();
    showStatus('ok', "Sent — we'll be in touch.", 'check_circle');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Honeypot: any value here means a bot filled it.
    const honeypot = form.elements['website'];
    if (honeypot && honeypot.value.trim() !== '') {
      silentSuccess();
      return;
    }

    // Fill-time: humans don't submit in under 2s.
    if (Date.now() - mountedAt < MIN_FILL_MS) {
      silentSuccess();
      return;
    }

    // Real submit path
    const submitBtn = form.querySelector('.submit-btn');
    const originalLabel = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending…';
    }

    if (TODO_SERVICE_ID.startsWith('TODO_') || TODO_TEMPLATE_ID.startsWith('TODO_')) {
      console.warn('EmailJS IDs not yet configured — set TODO_SERVICE_ID and TODO_TEMPLATE_ID in src/main.js.');
      showStatus('err', "Email isn't wired up yet — set EmailJS IDs in main.js.", 'error');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }
      return;
    }

    emailjs.sendForm(TODO_SERVICE_ID, TODO_TEMPLATE_ID, form)
      .then(() => {
        form.reset();
        showStatus('ok', "Sent — we'll be in touch.", 'check_circle');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        }
      })
      .catch((err) => {
        console.error('EmailJS error:', err);
        showStatus('err', 'Couldn\'t send — please try again.', 'error');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        }
      });
  });
})();
