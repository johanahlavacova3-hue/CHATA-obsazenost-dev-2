/**
 * Galerie: velká fotka, šipky, náhledy.
 * Ovládání: šipky, náhledy, klávesy ← →, swipe. Fotky se berou z CHATA.GALERIE (config).
 * Fotky, které na webu nejsou, se vynechají (zkouší se i přípony .jpeg/.JPG/.png/.webp).
 */
(function () {
  'use strict';
  var seznam = (window.CHATA && window.CHATA.GALERIE) || [];
  var okno = document.getElementById('galerieOkno');
  var nahledy = document.getElementById('galerieNahledy');
  if (!okno || !seznam.length) return;
  var galerie = okno.parentElement;
  var PRIPONY = ['.jpg', '.jpeg', '.JPG', '.JPEG', '.png', '.webp'];

  // existuje soubor? (HEAD dotaz – nic se nestahuje)
  function najdi(f) {
    if (!/^https?:/.test(location.protocol)) return Promise.resolve(f);
    var zaklad = f.src.replace(/\.[a-z0-9]+$/i, '');
    var pokusy = [f.src].concat(PRIPONY.map(function (p) { return zaklad + p; }).filter(function (u) { return u !== f.src; }));
    return pokusy.reduce(function (pred, url) {
      return pred.then(function (nalez) {
        if (nalez) return nalez;
        return fetch(url, { method: 'HEAD', cache: 'no-cache' }).then(function (r) { return r.ok ? { src: url, popis: f.popis } : null; }).catch(function () { return null; });
      });
    }, Promise.resolve(null));
  }

  var aktivni = -1, velke = [], male = [];

  function postav(fotky) {
    if (!fotky.length) { galerie.parentElement.hidden = true; return; }
    document.getElementById('galerieCelkem').textContent = fotky.length;
    fotky.forEach(function (f, i) {
      var img = document.createElement('img');
      img.className = 'galerie__foto';
      img.src = f.src; img.alt = f.popis || '';
      img.loading = i === 0 ? 'eager' : 'lazy';
      img.decoding = 'async';
      okno.appendChild(img); velke.push(img);

      var b = document.createElement('button');
      b.type = 'button'; b.className = 'nahled';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', 'Fotka ' + (i + 1) + (f.popis ? ': ' + f.popis : ''));
      var m = document.createElement('img');
      m.src = f.src; m.alt = ''; m.loading = 'lazy'; m.decoding = 'async';
      b.appendChild(m);
      b.addEventListener('click', function () { var k = male.indexOf(b); ukaz(k, k > aktivni ? 1 : -1); });
      nahledy.appendChild(b); male.push(b);
    });
    ukaz(0, 1);
  }

  function ukaz(i) {
    if (!male.length) return;
    i = (i + male.length) % male.length;
    aktivni = i;
    velke.forEach(function (el, j) { el.classList.toggle('galerie__foto--aktivni', j === i); });
    male.forEach(function (el, j) { el.setAttribute('aria-selected', String(j === i)); });
    document.getElementById('galerieCislo').textContent = i + 1;
    var n = male[i];
    if (nahledy.scrollWidth > nahledy.clientWidth) nahledy.scrollTo({ left: n.offsetLeft - (nahledy.clientWidth - n.offsetWidth) / 2, behavior: 'smooth' });
  }

  document.getElementById('galeriePred').addEventListener('click', function () { ukaz(aktivni - 1, -1); });
  document.getElementById('galerieDal').addEventListener('click', function () { ukaz(aktivni + 1, 1); });
  galerie.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') ukaz(aktivni - 1, -1);
    if (e.key === 'ArrowRight') ukaz(aktivni + 1, 1);
  });
  var sx = null;
  galerie.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  galerie.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) ukaz(aktivni + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    sx = null;
  });

  Promise.all(seznam.map(najdi)).then(function (v) { postav(v.filter(Boolean)); });
})();
