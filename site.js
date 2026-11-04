(() => {
  'use strict';

  const contact = document.querySelector('.contact-popover');
  if (!contact) return;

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
})();
