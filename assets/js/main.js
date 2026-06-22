/* Marelenio OÜ — language switch + mobile nav */
(function () {
  'use strict';

  var root = document.documentElement;

  function setLang(lang) {
    if (lang !== 'es') { lang = 'en'; }
    root.classList.remove('lang-en', 'lang-es');
    root.classList.add('lang-' + lang);
    root.setAttribute('lang', lang);
    try { localStorage.setItem('lang', lang); } catch (e) {}

    var buttons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute('data-lang') === lang;
      buttons[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  // Language buttons
  var langButtons = document.querySelectorAll('.lang-btn');
  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener('click', function () {
      setLang(this.getAttribute('data-lang'));
    });
  }

  // Sync aria state with the class already applied by the inline <head> script.
  setLang(root.classList.contains('lang-es') ? 'es' : 'en');

  // Mobile navigation
  var header = document.querySelector('.site-header');
  var toggle = document.getElementById('nav-toggle');

  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    var navLinks = header.querySelectorAll('.site-nav a');
    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].addEventListener('click', function () {
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    }
  }
})();
