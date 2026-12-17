// Highlights the section you are reading in the side menu. The links work without this script.
(function () {
  var menu = document.querySelector('.side');
  if (!menu) return;
  var links = [].slice.call(menu.querySelectorAll('a'));
  var heads = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
  var picked = null; // a clicked section stays highlighted until the reader scrolls again

  function show(i) {
    links.forEach(function (a, n) {
      a.classList.toggle('on', n === i);
      if (n === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    var a = links[i];
    if (a.offsetTop < menu.scrollTop) menu.scrollTop = a.offsetTop - 8;
    else if (a.offsetTop + a.offsetHeight > menu.scrollTop + menu.clientHeight) menu.scrollTop = a.offsetTop + a.offsetHeight - menu.clientHeight + 8;
  }
  function update() {
    if (picked !== null) return show(picked);
    var now = 0;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top <= window.innerHeight * 0.52) now = i; });
    show(now);
  }
  links.forEach(function (a, i) { a.addEventListener('click', function () { picked = i; show(i); }); });
  ['wheel', 'touchmove', 'keydown'].forEach(function (e) {
    window.addEventListener(e, function (ev) { if (ev.key !== 'Enter' && ev.key !== 'Tab') picked = null; }, { passive: true });
  });
  window.addEventListener('pointerdown', function (e) { if (!menu.contains(e.target)) picked = null; });
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
