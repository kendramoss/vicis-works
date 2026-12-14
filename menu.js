// Opens and closes the site menu on phones.
(function () {
  document.documentElement.classList.add('js');
  var button = document.querySelector('.menu');
  var menu = document.getElementById('site-menu');
  function set(open) {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  }
  button.addEventListener('click', function () { set(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); button.focus(); }
  });
})();
