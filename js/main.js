(function () {
  'use strict';

  // Плавное появление блоков при скролле
  (function initScrollAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var els = document.querySelectorAll('section, .hero__content > *, .about-hero__inner, .about-approach__grid, .about-topics__grid');
    if (!els.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    els.forEach(function (el) {
      el.classList.add('animate-on-scroll');
      observer.observe(el);
    });
  })();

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
