(() => {
  const search = document.querySelector('#gameSearch');
  const cards = [...document.querySelectorAll('.game-card')];
  const filters = [...document.querySelectorAll('.filter')];
  const count = document.querySelector('#gameCount');
  const empty = document.querySelector('#emptyState');
  const menuToggle = document.querySelector('#menuToggle');
  const nav = document.querySelector('#mainNav');
  let activeFilter = 'all';
  const modal = document.querySelector('#downloadModal');
  const modalTitle = document.querySelector('#downloadTitle');
  const modalSubtitle = document.querySelector('#downloadSubtitle');
  const downloadOptions = document.querySelector('#downloadOptions');

  const release = 'https://github.com/skebobgame/SKEBOB.GAME/releases/latest/download/';
  const games = {
    president: {
      title: 'Save the President',
      subtitle: 'Выберите платформу для своей версии игры.',
      options: [
        { icon: '▣', name: 'Android', detail: 'APK · Смартфоны', file: 'Save.the.president.to.APK.apk' },
        { icon: '▰', name: 'Windows x64', detail: 'EXE · Компьютеры', file: 'Save.the.president.exe' }
      ]
    },
    apex: {
      title: 'Apex Drive',
      subtitle: 'Версия для компьютеров Windows.',
      options: [
        { icon: '▰', name: 'Windows x64', detail: 'EXE · Компьютеры', file: 'Apex.Drive.exe' }
      ]
    }
  };

  function openDownload(key) {
    const game = games[key];
    if (!game || !modal || !downloadOptions) return;
    modalTitle.textContent = game.title;
    modalSubtitle.textContent = game.subtitle;
    downloadOptions.innerHTML = game.options.map(option => `
      <a class="download-option" href="${release + option.file}" download>
        <span class="download-option-icon">${option.icon}</span>
        <span class="download-option-copy"><strong>${option.name}</strong><small>${option.detail}</small></span>
        <span class="download-option-arrow">↓</span>
      </a>`).join('');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeDownload() {
    modal?.classList.remove('is-open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-download-game]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      openDownload(link.dataset.downloadGame);
    });
  });
  modal?.querySelectorAll('[data-close-download]').forEach(el => el.addEventListener('click', closeDownload));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeDownload();
  });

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