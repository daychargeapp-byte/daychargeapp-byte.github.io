// Язык страницы: ?lang=ru|en|lv → язык браузера → английский. Кнопки RU / EN / LV переключают.
(function () {
  var ok = ['ru', 'en', 'lv'];
  var q = (location.search.match(/lang=(\w+)/) || [])[1];
  var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  var lang = ok.indexOf(q) >= 0 ? q : ok.indexOf(nav) >= 0 ? nav : 'en';
  function set(l) {
    document.body.className = l;
    document.documentElement.lang = l;
    var b = document.querySelectorAll('.langs button');
    for (var i = 0; i < b.length; i++) b[i].className = b[i].getAttribute('data-set') === l ? 'on' : '';
  }
  document.addEventListener('DOMContentLoaded', function () {
    set(lang);
    var b = document.querySelectorAll('.langs button');
    for (var i = 0; i < b.length; i++) b[i].onclick = function () { set(this.getAttribute('data-set')); };
  });
})();
