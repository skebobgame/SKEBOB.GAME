(() => {
  const search = document.querySelector('#gameSearch');
  const cards = [...document.querySelectorAll('.game-card')];
  const filters = [...document.querySelectorAll('.filter')];
  const count = document.querySelector('#gameCount');
  const empty = document.querySelector('#emptyState');
  const menuToggle = document.querySelector('#menuToggle');
  const nav = document.querySelector('#mainNav');
  let activeFilter = 'all';

  function applyFilters() {
    const query = (search?.value || '').trim().toLocaleLowerCase('ru');
    let visible = 0;
    cards.forEach(card => {
      const matchesText = (card.dataset.name || '').toLocaleLowerCase('ru').includes(query);
      const matchesStatus = activeFilter === 'all' || card.dataset.status === activeFilter;
      const show = matchesText && matchesStatus;
      card.hidden = !show;
      if (show) visible++;
    });
    if (count) count.textContent = String(visible).padStart(2, '0');
    if (empty) empty.hidden = visible !== 0;
  }

  search?.addEventListener('input', applyFilters);
  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filters.forEach(item => item.classList.toggle('active', item === button));
    applyFilters();
  }));

  menuToggle?.addEventListener('click', () => {
    const isOpen = nav?.classList.toggle('open') || false;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      search?.focus();
    }
    if (event.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      applyFilters();
      search.blur();
    }
  });

  applyFilters();
})();