(function () {
  'use strict';

  // При обновлении страницы всегда открывать с верха (не восстанавливать позицию скролла)
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.addEventListener('load', function () {
    window.scrollTo(0, 0);
  });

  // Переключатель языка RU / EE — подставляем ссылку на ту же страницу на другом языке
  (function initLangSwitcher() {
    var page = document.body.getAttribute('data-page');
    if (!page) return;
    var isEt = document.body.getAttribute('data-lang') === 'et';
    var linkEt = document.getElementById('lang-et');
    var linkRu = document.getElementById('lang-ru');
    if (linkEt && !isEt) linkEt.href = 'et/' + page + '.html';
    if (linkRu && isEt) linkRu.href = '../' + page + '.html';
  })();

  // Подсветка активного пункта меню при скролле
  var navLinks = document.querySelectorAll('.nav__link[href^="#"]');
  var sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    var top = window.scrollY + 80;
    sections.forEach(function (section) {
      var id = section.getAttribute('id');
      if (!id) return;
      var rect = section.getBoundingClientRect();
      var offsetTop = rect.top + window.scrollY;
      var offsetBottom = offsetTop + rect.height;
      if (top >= offsetTop && top < offsetBottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('nav__link--active');
          if (link.getAttribute('href') === '#' + id) link.classList.add('nav__link--active');
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();
})();
