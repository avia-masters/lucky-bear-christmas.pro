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

  // Яндекс Метрика (ID 115669576)
  const analyticsId = 115669576;
  const production = location.protocol === 'https:';
  
  function startAnalytics(){
    if(!production) return;
    const ym = window.ym = window.ym || function(){(ym.a=ym.a||[]).push(arguments);};
    ym.l = Date.now();
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + analyticsId;
    document.head.appendChild(s);
    ym(analyticsId, 'init', {
        webvisor: false,
        trackLinks: true,
        clickmap: true,
        accurateTrackBounce: true
    });
  }
  
  // Запуск метрики
  startAnalytics();

})();
