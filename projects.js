(() => {
  'use strict';
  const grid = document.querySelector('#project-grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('[data-project]')];
  const controls = document.querySelector('[data-project-controls]');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#project-search');
  const count = document.querySelector('[data-results-count]');
  const empty = document.querySelector('[data-empty]');
  const clear = document.querySelector('[data-clear-filters]');
  const validFilters = new Set(buttons.map(button => button.dataset.filter));
  const url = new URL(location.href);
  let selected = validFilters.has(url.searchParams.get('filter')) ? url.searchParams.get('filter') : 'all';
  search.value = url.searchParams.get('q') || '';
  controls.hidden = false;

  function apply(updateUrl = true) {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const categoryMatches = selected === 'all' || card.dataset.categories.split(' ').includes(selected);
      const searchMatches = !query || card.dataset.search.includes(query);
      card.hidden = !(categoryMatches && searchMatches);
      if (!card.hidden) visible++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
    count.textContent = visible + (visible === 1 ? ' project' : ' projects');
    empty.hidden = visible !== 0;
    if (updateUrl) {
      const next = new URL(location.href);
      if (selected === 'all') next.searchParams.delete('filter');
      else next.searchParams.set('filter', selected);
      if (query) next.searchParams.set('q', search.value.trim());
      else next.searchParams.delete('q');
      try { history.replaceState(null, '', next); } catch {}
    }
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    apply();
  }));
  search.addEventListener('input', () => apply());
  clear.addEventListener('click', () => {
    selected = 'all';
    search.value = '';
    apply();
    search.focus();
  });
  apply(false);
})();
