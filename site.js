'use strict';
(() => {
  const id = name => document.getElementById(name);
  const all = (query, root = document) => Array.from(root.querySelectorAll(query));
  
  // Мобильное меню
  const menu = id('menu'), toggle = id('hamburger');
  if(toggle) {
      toggle.addEventListener('click', () => {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !isExpanded);
        menu.classList.toggle('expanded');
      });
  }

  // Логика Избранного (Сердечки)
  const catalog = id('catalog');
  if(catalog) {
    const games = all('.game');
    const keys = games.map(card => card.dataset.key);
    
    // Загрузка из localStorage
    const loadFavs = () => {
      try { return new Set(JSON.parse(localStorage.getItem('lb_favorites') || '[]').filter(k => keys.includes(k))); } 
      catch { return new Set(); }
    };
    
    let favorites = loadFavs();
    let group = 'all';

    function refresh() {
      // Обновляем кнопки фильтров
      all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(group === b.dataset.filter)));
      
      // Обновляем сердечки
      all('[data-fav]').forEach(b => {
        const selected = favorites.has(b.dataset.fav);
        b.setAttribute('aria-pressed', String(selected));
      });

      // Фильтрация игр
      let count = 0;
      games.forEach(card => {
        const show = group === 'all' || card.dataset.category === group || (group === 'liked' && favorites.has(card.dataset.key));
        card.hidden = !show;
        if(show) count++;
      });
      
      // Показываем пустой блок если ничего нет
      const empty = id('empty');
      if(empty) empty.hidden = count > 0;
    }

    // Клики по фильтрам
    all('[data-filter]').forEach(b => b.addEventListener('click', () => {
      group = b.dataset.filter;
      refresh();
    }));

    // Клики по сердечкам
    all('[data-fav]').forEach(b => b.addEventListener('click', () => {
      const key = b.dataset.fav;
      if(favorites.has(key)) favorites.delete(key);
      else favorites.add(key);
      
      localStorage.setItem('lb_favorites', JSON.stringify([...favorites]));
      refresh();
    }));

    // Кнопка "Все игры" в пустом блоке
    const allBtn = id('all');
    if(allBtn) allBtn.addEventListener('click', () => {
      group = 'all';
      refresh();
    });

    refresh();
  }

  // Поиск (простая реализация)
  const searchBtn = id('search-btn');
  const searchDialog = id('search');
  if(searchBtn && searchDialog) {
    searchBtn.addEventListener('click', () => searchDialog.showModal());
    // Закрытие по клику на фон
    searchDialog.addEventListener('click', (e) => {
      if (e.target === searchDialog) searchDialog.close();
    });
  }

  // Яндекс Метрика (ID 115669576)
  const analyticsId = 115669576;
  if(location.protocol === 'https:') {
    const ym = window.ym = window.ym || function(){(ym.a=ym.a||[]).push(arguments);};
    ym.l = Date.now();
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + analyticsId;
    document.head.appendChild(s);
    ym(analyticsId, 'init', { webvisor: false, trackLinks: true, clickmap: true, accurateTrackBounce: true });
  }

})();
