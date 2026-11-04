(() => {
  'use strict';

  const contact = document.querySelector('.contact-popover');
  if (contact) {
    const trigger = contact.querySelector('summary');
    document.addEventListener('click', event => {
      if (contact.open && !contact.contains(event.target)) contact.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && contact.open) {
        contact.open = false;
        trigger.focus({preventScroll: true});
      }
    });
    contact.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', () => {
        contact.open = false;
        trigger.focus({preventScroll: true});
      });
    });
  }

  // Keep the navigation legible as the visitor moves through longer pages.
  let scrollPending = false;
  function updateHeader() {
    document.body.classList.toggle('has-scrolled', window.scrollY > 16);
    scrollPending = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollPending) {
      scrollPending = true;
      window.requestAnimationFrame(updateHeader);
    }
  }, {passive: true});
  updateHeader();

  // Optional entrance effects; content stays visible if this API is absent.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.06, rootMargin: '0px 0px -20px 0px'});
    document.querySelectorAll('.reveal').forEach(element => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) {
        element.classList.add('is-visible');
      } else observer.observe(element);
    });
    document.documentElement.classList.add('motion-ready');
    document.addEventListener('focusin', event => {
      event.target.closest?.('.reveal')?.classList.add('is-visible');
    });
  }
  reducedMotion.addEventListener('change', event => {
    if (event.matches) document.documentElement.classList.remove('motion-ready');
  });
})();
