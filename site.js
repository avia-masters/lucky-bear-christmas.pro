'use strict';

// База данных для поиска (Страницы, Игры, Вопросы)
const DIRECTORY = [
  ["Главная", "/", "лаки бир lucky bear гид обзор"],
  ["Каталог игр", "/games/", "слоты live быстрые игры игровые автоматы"],
  ["Бонусы и Акции", "/bonus/", "бонус депозит фриспины кэшбэк промокод"],
  ["Приложение", "/app/", "скачать андроид ios apk мобильная версия"],
  ["Зеркало и Вход", "/mirror/", "зеркало вход официальный сайт блокировка"],
  ["Частые вопросы", "/faq/", "вопросы ответы помощь поддержка"],
  ["Новогодние Подарки", "/christmas/", "новый год подарки акция бонус 40%"],
  
  // Игры
  ["Mines", "/games/#mines", "мины минёр сапёр 100HP Gaming быстрые"],
  ["Crazy Time", "/games/#crazy-time", "крейзи тайм колесо эволюция live"],
  ["Anubis Wrath", "/games/#anubis-wrath", "анубис египет слот pg soft"],
  ["Tower Rush", "/games/#tower-rush", "башня тауэр галаксис быстрые"],
  ["Wild Bounty", "/games/#wild-bounty-showdown", "вестерн ковбой слот каскады"],
  ["Speed Roulette", "/games/#speed-roulette", "рулетка быстрая лайв дилер"],

  // Вопросы (для поиска по FAQ)
  ["Это официальный сайт?", "/faq/#site", "официальный сайт лаки бир lucky bear"],
  ["Как войти в аккаунт?", "/faq/#entry", "вход личный кабинет пароль логин"],
  ["Как скачать приложение?", "/faq/#download", "скачать apk андроид айфон приложение"],
  ["Есть ли промокод?", "/faq/#code", "промокод бонус код купон"],
  ["Как вывести деньги?", "/faq/#support", "вывод средств карта сбп крипта"]
];

(() => {
  const id = name => document.getElementById(name);
  const all = (query, root = document) => Array.from(root.querySelectorAll(query));
  const one = (query, root = document) => root.querySelector(query);

  // --- 1. Мобильное меню ---
  const menu = id('menu'), toggle = id('hamburger');
  if(toggle) {
      toggle.addEventListener('click', () => {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !isExpanded);
        menu.classList.toggle('expanded');
      });
  }

  // --- 2. Логика Избранного (Сердечки) ---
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

  // --- 3. Поиск по сайту ---
  const searchBtn = id('search-btn');
  const searchDialog = id('search');
  const searchInput = id('q');
  const resultsDiv = id('results');

  if(searchBtn && searchDialog) {
    // Открытие модалки
    searchBtn.addEventListener('click', () => {
        searchDialog.showModal();
        if(searchInput) {
            searchInput.value = '';
            searchInput.focus();
            renderResults(''); // Показать всё при открытии
        }
    });

    // Закрытие по клику на фон
    searchDialog.addEventListener('click', (e) => {
      if (e.target === searchDialog) searchDialog.close();
    });

    // Логика поиска
    function clean(text) {
        return text.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, ' ').trim();
    }

    function renderResults(query) {
        if(!resultsDiv) return;
        resultsDiv.innerHTML = '';
        
        const q = clean(query);
        const matches = DIRECTORY.filter(item => {
            if(!q) return true; // Если пусто, показываем всё
            const title = clean(item[0]);
            const keys = clean(item[2]);
            return title.includes(q) || keys.includes(q);
        });

        if(matches.length === 0) {
            resultsDiv.innerHTML = '<p style="padding:1rem;color:#8a93a6">Ничего не найдено. Попробуйте «слоты», «бонус» или «вход».</p>';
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

  // --- 4. Яндекс Метрика (ID 115669576) ---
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
