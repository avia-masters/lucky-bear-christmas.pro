'use strict';

// Исправленный список страниц с правильными ссылками (.html)
const DIRECTORY = [
  ["Главная", "index.html", "лаки бир lucky bear гид обзор"],
  ["Каталог игр", "games.html", "слоты live быстрые игры игровые автоматы"],
  ["Калькулятор оборота", "bonus.html#calculator", "бонус вейджер расчёт проценты"],
  ["Условия бонусов", "bonus.html#rules", "бонусы срок депозит вывод"],
  ["Проверка промокода", "promo.html", "промокоды акция код купон"],
  ["Приложение для телефона", "app.html", "андроид айфон скачать android iphone ios apk мобильный"],
  ["Вход и проверка адреса", "mirror.html", "зеркало домен официальный сайт вход"],
  ["Частые вопросы", "faq.html", "ответы faq помощь поддержка"],
  ["Отзывы", "reviews.html", "отзывы опыт игроков"],
  ["Шаблоны обращений", "contacts.html", "контакты поддержка помощь самоограничение"],
  ["Новогодние Подарки", "christmas.html", "новый год подарки акция бонус 40% марафон"],
  ["Конфиденциальность", "privacy.html", "метрика данные конфиденциальность"]
];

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

  // Логика Избранного
  const catalog = id('catalog');
  if(catalog) {
    const games = all('.game');
    const keys = games.map(card => card.dataset.key);
    
    const loadFavs = () => {
      try { return new Set(JSON.parse(localStorage.getItem('lb_favorites') || '[]').filter(k => keys.includes(k))); } 
      catch { return new Set(); }
    };
    
    let favorites = loadFavs();
    let group = 'all';

    function refresh() {
      all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(group === b.dataset.filter)));
      all('[data-fav]').forEach(b => {
        const selected = favorites.has(b.dataset.fav);
        b.setAttribute('aria-pressed', String(selected));
      });

      let count = 0;
      games.forEach(card => {
        const show = group === 'all' || card.dataset.category === group || (group === 'liked' && favorites.has(card.dataset.key));
        card.hidden = !show;
        if(show) count++;
      });
      
      const empty = id('empty');
      if(empty) empty.hidden = count > 0;
    }

    all('[data-filter]').forEach(b => b.addEventListener('click', () => {
      group = b.dataset.filter;
      refresh();
    }));

    all('[data-fav]').forEach(b => b.addEventListener('click', () => {
      const key = b.dataset.fav;
      if(favorites.has(key)) favorites.delete(key);
      else favorites.add(key);
      localStorage.setItem('lb_favorites', JSON.stringify([...favorites]));
      refresh();
    }));

    const allBtn = id('all');
    if(allBtn) allBtn.addEventListener('click', () => {
      group = 'all';
      refresh();
    });

    refresh();
  }

  // Поиск по сайту
  const searchBtn = id('search-btn');
  const searchDialog = id('search');
  const searchInput = id('q');
  const resultsDiv = id('results');

  if(searchBtn && searchDialog) {
    searchBtn.addEventListener('click', () => {
        searchDialog.showModal();
        if(searchInput) {
            searchInput.value = '';
            searchInput.focus();
            renderResults('');
        }
    });

    searchDialog.addEventListener('click', (e) => {
      if (e.target === searchDialog) searchDialog.close();
    });

    function clean(text) {
        return text.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, ' ').trim();
    }

    function renderResults(query) {
        if(!resultsDiv) return;
        resultsDiv.innerHTML = '';
        
        const q = clean(query);
        const listToShow = q ? DIRECTORY : DIRECTORY.slice(0, 7);
        
        const matches = listToShow.filter(item => {
            if(!q) return true;
            const title = clean(item[0]);
            const keys = clean(item[2]);
            return title.includes(q) || keys.includes(q);
        });

        if(matches.length === 0) {
            resultsDiv.innerHTML = '<p style="padding:1rem;color:#8a93a6">Совпадений нет. Попробуйте «вход», «бонус» или название игры.</p>';
            return;
        }

        matches.forEach(item => {
            const a = document.createElement('a');
            a.href = item[1];
            a.textContent = item[0];
            a.addEventListener('click', () => searchDialog.close());
            resultsDiv.appendChild(a);
        });
    }

    if(searchInput) {
        searchInput.addEventListener('input', (e) => renderResults(e.target.value));
    }
  }

  // Яндекс Метрика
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
