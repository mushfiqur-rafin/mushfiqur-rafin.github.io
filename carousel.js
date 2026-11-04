(() => {
  'use strict';

  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const viewport = carousel.querySelector('.carousel-viewport');
  const track = carousel.querySelector('.carousel-track');
  const slides = [...carousel.querySelectorAll('.carousel-slide')];
  const tabs = [...carousel.querySelectorAll('[data-slide]')];
  const playButton = carousel.querySelector('.carousel-play');
  const status = carousel.querySelector('.carousel-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !reducedMotion.matches;
  let hovered = false;
  let timer;
  let touchStart;
  let lastSwipe = 0;

  carousel.classList.add('carousel-enhanced');
  carousel.querySelector('.carousel-toolbar').hidden = false;

  function schedule() {
    window.clearTimeout(timer);
    if (playing && !hovered && !document.hidden) {
      timer = window.setTimeout(() => showSlide(current + 1), 10000);
    }
  }

  function syncPlayback() {
    playButton.textContent = playing ? 'Pause' : 'Play';
    playButton.setAttribute('aria-label', playing ? 'Pause automatic slides' : 'Play automatic slides');
    status.setAttribute('aria-live', playing ? 'off' : 'polite');
    schedule();
  }

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translate3d(-${current * 100}%, 0, 0)`;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.inert = !active;
      slide.setAttribute('aria-hidden', String(!active));
    });
    tabs.forEach((tab, i) => {
      if (i === current) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
    status.textContent = `${slides[current].dataset.title}, slide ${current + 1} of ${slides.length}`;
    const position = carousel.querySelector('.carousel-position');
    if (position) position.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    schedule();
  }

  function navigate(index) {
    playing = false;
    syncPlayback();
    if (slides[current].contains(document.activeElement)) viewport.focus({preventScroll: true});
    showSlide(index);
  }

  carousel.querySelector('.carousel-prev').addEventListener('click', () => navigate(current - 1));
  carousel.querySelector('.carousel-next').addEventListener('click', () => navigate(current + 1));
  tabs.forEach(tab => tab.addEventListener('click', () => navigate(Number(tab.dataset.slide))));
  playButton.addEventListener('click', () => {
    playing = !playing;
    syncPlayback();
  });

  viewport.addEventListener('keydown', event => {
    const destination = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: slides.length - 1
    }[event.key];
    if (destination !== undefined) {
      event.preventDefault();
      navigate(destination);
    }
  });

  carousel.addEventListener('mouseenter', () => {
    hovered = true;
    schedule();
  });
  carousel.addEventListener('mouseleave', () => {
    hovered = false;
    schedule();
  });
  carousel.addEventListener('focusin', event => {
    if (event.target !== playButton) {
      playing = false;
      syncPlayback();
    }
  });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      playing = false;
      syncPlayback();
    }
  });

  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') return;
    touchStart = {x: event.clientX, y: event.clientY};
    window.clearTimeout(timer);
  });
  viewport.addEventListener('pointerup', event => {
    if (event.pointerType !== 'touch' || !touchStart) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      lastSwipe = Date.now();
      navigate(current + (dx < 0 ? 1 : -1));
    } else schedule();
  });
  viewport.addEventListener('pointercancel', () => {
    touchStart = undefined;
    schedule();
  });
  viewport.addEventListener('click', event => {
    if (Date.now() - lastSwipe < 350) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  showSlide(0);
  syncPlayback();
})();
