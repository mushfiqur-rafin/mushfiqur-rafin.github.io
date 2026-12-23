(() => {
  'use strict';
  const root = document.documentElement;
  const themeKey = 'academic-theme';
  const themeButton = document.querySelector('[data-theme-toggle]');
  const themeStatus = document.createElement('span');
  themeStatus.className = 'visually-hidden';
  themeStatus.setAttribute('role', 'status');
  themeStatus.setAttribute('aria-live', 'polite');
  document.body.append(themeStatus);
  function applyTheme(theme, announce = false, save = false) {
    theme = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    themeButton?.setAttribute('aria-label', label);
    themeButton?.setAttribute('title', label);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#1c5d63' : '#ffffff';
    if (save) { try { localStorage.setItem(themeKey, theme); } catch {} }
    if (announce) themeStatus.textContent = theme === 'dark' ? 'Dark theme enabled.' : 'Light theme enabled.';
  }
  applyTheme(root.dataset.theme);
  themeButton?.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true, true));
  window.addEventListener('storage', event => {
    if (event.key === themeKey && ['dark', 'light'].includes(event.newValue)) applyTheme(event.newValue);
  });

  const header = document.querySelector('.site-header');
  const menu = document.querySelector('#primary-nav');
  const menuButton = document.querySelector('[data-menu-toggle]');
  function setMenu(open, restore = false) {
    if (!menu || !menuButton) return;
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    if (open) menu.querySelector('a')?.focus({preventScroll: true});
    else if (restore) menuButton.focus({preventScroll: true});
  }
  if (menu && menuButton) {
    root.classList.add('nav-ready');
    menuButton.hidden = false;
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', event => {
      if (!header.contains(event.target)) setMenu(false);
    });
    document.addEventListener('focusin', event => {
      if (!header.contains(event.target)) setMenu(false);
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', event => {
      if (event.matches) setMenu(false);
    });
  }
  function updateContactLocation() {
    if (document.body.dataset.page !== 'about' || !menu) return;
    const contact = menu.querySelector('[data-nav="contact"]');
    const about = menu.querySelector('[data-nav="about"]');
    contact?.removeAttribute('aria-current');
    about?.removeAttribute('aria-current');
    if (location.hash === '#contact') contact?.setAttribute('aria-current', 'location');
    else about?.setAttribute('aria-current', 'page');
  }
  updateContactLocation();
  window.addEventListener('hashchange', updateContactLocation);

  const contact = document.querySelector('.contact-popover');
  if (contact) {
    const trigger = contact.querySelector('summary');
    document.addEventListener('click', event => {
      if (contact.open && !contact.contains(event.target)) contact.open = false;
    });
    contact.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => {
      contact.open = false;
      trigger.focus({preventScroll: true});
    }));
  }
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (contact?.open) {
      contact.open = false;
      contact.querySelector('summary').focus({preventScroll: true});
    } else if (menuButton?.getAttribute('aria-expanded') === 'true') setMenu(false, true);
  });
  document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));

  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    const fields = contactForm.elements;
    const name = fields.namedItem('name');
    const subject = fields.namedItem('subject');
    const emailSubject = fields.namedItem('_subject');
    const submit = contactForm.querySelector('[type="submit"]');
    const submitLabel = contactForm.querySelector('[data-submit-label]');
    const cleanLine = value => value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
    const parameters = new URLSearchParams(location.search);
    const projectSubject = parameters.get('subject');
    if (projectSubject) subject.value = cleanLine(projectSubject).slice(0, subject.maxLength);
    function updateSubject() {
      const topic = cleanLine(subject.value) || 'New message';
      const sender = cleanLine(name.value);
      emailSubject.value = `Portfolio: ${topic}${sender ? ' — ' + sender : ''}`;
    }
    contactForm.addEventListener('input', event => {
      if (typeof event.target.setCustomValidity === 'function') event.target.setCustomValidity('');
      updateSubject();
    });
    contactForm.addEventListener('submit', event => {
      if (event.defaultPrevented) return;
      [name, subject, fields.namedItem('message')].forEach(field => {
        field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.');
      });
      if (!contactForm.checkValidity()) {
        event.preventDefault();
        contactForm.reportValidity();
        return;
      }
      updateSubject();
      submit.disabled = true;
      submitLabel.textContent = 'Continuing…';
    });
    window.addEventListener('pageshow', () => {
      submit.disabled = false;
      submitLabel.textContent = 'Send message';
    });
    updateSubject();
    if (parameters.get('submitted') === '1') {
      document.querySelector('[data-contact-card]').hidden = true;
      const status = document.querySelector('#message-status');
      status.hidden = false;
      status.focus({preventScroll: true});
    }
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const viewport = gallery.querySelector('.research-viewport');
    const controls = gallery.querySelector('.gallery-controls');
    const previous = gallery.querySelector('[data-gallery-prev]');
    const next = gallery.querySelector('[data-gallery-next]');
    function update() {
      const limit = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      controls.hidden = limit < 4;
      previous.disabled = viewport.scrollLeft <= 4;
      next.disabled = viewport.scrollLeft >= limit - 4;
    }
    function step(direction) {
      const card = viewport.querySelector('.research-card');
      const gap = parseFloat(getComputedStyle(viewport).columnGap) || 18;
      const width = card?.getBoundingClientRect().width || viewport.clientWidth * 0.88;
      viewport.scrollBy({left: direction * (width + gap), behavior: reducedMotion.matches ? 'auto' : 'smooth'});
    }
    previous.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    viewport.addEventListener('scroll', update, {passive: true});
    viewport.addEventListener('keydown', event => {
      if (event.target !== viewport || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'ArrowLeft') step(-1);
      else if (event.key === 'ArrowRight') step(1);
      else viewport.scrollTo({left: event.key === 'Home' ? 0 : viewport.scrollWidth, behavior: reducedMotion.matches ? 'auto' : 'smooth'});
    });
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(viewport);
    else window.addEventListener('resize', update);
    update();
  });

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), {threshold: 0.03});
    document.querySelectorAll('.section-block').forEach(element => {
      element.classList.add('reveal');
      if (element.getBoundingClientRect().top < innerHeight * 0.95) element.classList.add('is-visible');
      else observer.observe(element);
    });
    root.classList.add('motion-ready');
    document.addEventListener('focusin', event => event.target.closest?.('.reveal')?.classList.add('is-visible'));
  }
  reducedMotion.addEventListener('change', event => {
    if (event.matches) root.classList.remove('motion-ready');
  });
})();
