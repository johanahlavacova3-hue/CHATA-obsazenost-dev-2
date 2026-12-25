/**
 * AKTUALITY (slider) · VÝPRAVY (tabulka + kalendář) · AKCE (stránka jedné akce)
 * Data: Google Tabulka „Poutníci – aktuality a výpravy“ (Akce.gs) → API_URL v config-akce.js.
 * Bez API_URL se ukážou ukázková data z config-akce.js.
 */
(function () {
  'use strict';
  var cfg = window.AKCE || {};
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var dvoj = function (n) { return (n < 10 ? '0' : '') + n; };
  var DNY = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
  var MALO_POHYBU = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var elSlider = $('[data-aktuality]'), elVypravy = $('[data-vypravy]'), elDetail = $('[data-akce-detail]');
  if (!elSlider && !elVypravy && !elDetail) return;

  /* ---------------- pomocné ---------------- */
  function dnesKlic() { var d = new Date(); return d.getFullYear() + '-' + dvoj(d.getMonth() + 1) + '-' + dvoj(d.getDate()); }
  function platny(k) { return typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k); }
  function zKlice(k) { return new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)); }
  function datum(k) { var d = zKlice(k); return d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear(); }
  function denTydne(k) { return DNY[zKlice(k).getDay()]; }
  function slug(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function barva(b) { b = slug(b); return b.indexOf('oran') === 0 ? 'oranz' : b.indexOf('zel') === 0 ? 'zelena' : 'modra'; }
  // odkaz z tabulky: stránka webu (minitabor), kotva (#…) nebo celá adresa – nic jiného (javascript: apod.) nepustí
  function odkaz(h) {
    h = String(h || '').trim();
    if (/^https?:\/\//i.test(h) || /^mailto:/i.test(h)) return h;
    if (/^[\w.\/#?=&%-]*$/.test(h) && !/^\/\//.test(h)) return h || './';
    return './';
  }
  function obrazek(u) {
    u = String(u || '').trim();
    return (/^https:\/\//i.test(u) || /^[\w.\/%-]+\.(jpe?g|png|webp|gif|avif)$/i.test(u)) ? u : '';
  }
  function odstavce(t) {
    return String(t || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean)
      .map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
  }

  /* ---------------- data ---------------- */
  var KLIC = 'poutnici-akce-v1';
  function zPameti() { try { return JSON.parse(localStorage.getItem(KLIC) || 'null'); } catch (e) { return null; } }
  function doPameti(d) { try { localStorage.setItem(KLIC, JSON.stringify(d)); } catch (e) { /* nevadí */ } }

  function jsonp(url) {
    return new Promise(function (ok, chyba) {
      var jmeno = 'akceCb' + Date.now(), sc = document.createElement('script');
      function uklid() { try { delete window[jmeno]; } catch (e) { window[jmeno] = undefined; } if (sc.parentNode) sc.parentNode.removeChild(sc); }
      var t = setTimeout(function () { uklid(); chyba(new Error('timeout')); }, 15000);
      window[jmeno] = function (d) { clearTimeout(t); uklid(); ok(d); };
      sc.onerror = function () { clearTimeout(t); uklid(); chyba(new Error('jsonp')); };
      sc.src = url + '&callback=' + jmeno;
      document.head.appendChild(sc);
    });
  }
  function nacti() {
    if (!cfg.API_URL) {
      var u = cfg.UKAZKA || {};
      return Promise.resolve({ ukazka: true, dnes: dnesKlic(), aktuality: u.aktuality || [], vypravy: u.vypravy || [], kalendar: null });
    }
    var url = cfg.API_URL + '?data=akce&_=' + Date.now();
    return fetch(url, { cache: 'no-store', credentials: 'omit' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(function () { return jsonp(url); });
  }

  /* ---------------- ikona / fotka ---------------- */
  var IKONY = ['pila', 'toaletak', 'hrnec', 'kamna', 'kytka', 'lopata', 'spacak', 'chata', 'slunce', 'usmev', 'penize', 'spendlik'];
  var svgPila = null;
  function ikonaSpan(ik) {
    var u = 'url(assets/img/akce/' + ik + '.svg)';
    return '<span class="slide__ikona slide__ikona--' + ik + '" style="-webkit-mask-image:' + u + ';mask-image:' + u + '"></span>';
  }
  function obrazHtml(a) {
    if (a.sablona === 'fotka') {
      var src = obrazek(a.fotka);
      return '<div class="slide__obraz slide__obraz--fotka">' + (src ? '<img src="' + esc(src) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '') + '</div>';
    }
    var ik = slug(a.ikona);
    if (IKONY.indexOf(ik) === -1) ik = 'pila';
    if (ik === 'pila') return '<div class="slide__obraz slide__obraz--ikona slide__obraz--pila" data-pila></div>';
    return '<div class="slide__obraz slide__obraz--ikona">' + ikonaSpan(ik) + '</div>';
  }
  // velká pila z úvodu (řeže, hoblinky odskakují) – vložená přímo, aby šla přebarvit
  function vlozPily(kde) {
    var mista = kde.querySelectorAll('[data-pila]');
    if (!mista.length) return;
    var vloz = function (svg) { Array.prototype.forEach.call(mista, function (m) { m.innerHTML = svg; }); };
    if (svgPila) { vloz(svgPila); return; }
    fetch('assets/img/uvod/pila-velka.svg').then(function (r) { return r.text(); }).then(function (t) {
      svgPila = t.replace(/<\?xml[^>]*>/, '').replace(/fill="#001962"/g, 'fill="currentColor"').replace(/<svg /, '<svg aria-hidden="true" focusable="false" ');
      vloz(svgPila);
    }).catch(function () {
      Array.prototype.forEach.call(mista, function (m) { m.innerHTML = ikonaSpan('pila'); });
    });
  }

  /* ---------------- nadpis: 1. slovo na 1. řádek, zbytek na 2. (jako v návrhu) ---------------- */
  function nadpisHtml(t) {
    var slova = String(t || '').trim().split(/\s+/);
    var r1 = slova.shift() || '', r2 = slova.join(' ');
    return '<span class="slide__radek">' + esc(r1) + '</span>' + (r2 ? ' <span class="slide__radek slide__radek--2">' + esc(r2) + '</span>' : '');
  }
  // dlouhý nadpis se zmenší, aby nevlezl do obrázku
  function prizpusobNadpisy(kde) {
    Array.prototype.forEach.call(kde.querySelectorAll('.slide__nazev'), function (h) {
      h.style.removeProperty('--zmensit');
      var max = h.clientWidth;
      if (!max) return;
      var nej = 0;
      Array.prototype.forEach.call(h.querySelectorAll('.slide__radek'), function (r) { nej = Math.max(nej, r.scrollWidth + r.offsetLeft); });
      if (nej > max) h.style.setProperty('--zmensit', (max / nej).toFixed(3));
    });
  }

  function tlacitkaHtml(a, bezPrvniho) {
    var tl = (a.tlacitka || []).slice(0, 2);
    if (bezPrvniho) tl = tl.slice(1);
    return tl.map(function (t, i) {
      return '<a class="tl-velke slide__tl slide__tl--' + (i + 1) + '" href="' + esc(odkaz(t.odkaz)) + '">' + esc(t.text || 'Více') + '</a>';
    }).join('');
  }

  function slideHtml(a, i, n, detail) {
    var b = barva(a.barva), s = a.sablona === 'fotka' ? 'fotka' : 'ikona';
    var tl = tlacitkaHtml(a, detail);
    var pocet = (tl.match(/<a /g) || []).length;
    return '<article class="slide slide--' + b + ' slide--' + s + '" data-barva="' + b + '" data-sablona="' + s + '"' +
      (detail ? '' : ' role="group" aria-roledescription="snímek" aria-label="' + (i + 1) + ' z ' + n + ': ' + esc(a.nadpis) + '"') + '>' +
      '<' + (detail ? 'h1' : 'h2') + ' class="slide__nazev">' + nadpisHtml(a.nadpis) + '</' + (detail ? 'h1' : 'h2') + '>' +
      (a.text ? '<p class="slide__text">' + esc(a.text) + '</p>' : '') +
      (tl ? '<div class="slide__tlacitka slide__tlacitka--' + pocet + '">' + tl + '</div>' : '') +
      obrazHtml(a) +
      '</article>';
  }

  /* ================= SLIDER (úvod, hned pod „Poutníci“) ================= */
  var slider = null;
  // pevné slidy přímo v HTML (Makáme na tom!) zůstávají první, slidy z tabulky se přidají za ně
  var pevne = elSlider ? Array.prototype.map.call(elSlider.querySelectorAll('[data-pevny]'), function (e) {
    var k = e.cloneNode(true);
    k.classList.remove('aktivni');
    [k].concat(Array.prototype.slice.call(k.querySelectorAll('.odhal'))).forEach(function (x) { x.classList.remove('odhal', 'je-videt'); });
    return { html: k.outerHTML, nazev: e.getAttribute('data-nazev') || 'Snímek' };
  }) : [];
  function sestavSlider(aktuality) {
    var podpis = JSON.stringify(aktuality);
    if (slider && slider.podpis === podpis) return;
    var stary = slider ? slider.i : 0;
    if (slider) slider.zrus();

    var p = pevne.length, n = p + aktuality.length;
    var drz = elSlider.querySelector('.slider__snimky');
    var ovl = elSlider.querySelector('.slider__ovladani');
    if (!n) {
      drz.innerHTML = '<article class="slide slide--modra slide--ikona slide--prazdny aktivni"><h2 class="slide__nazev"><span class="slide__radek">Brzy</span> <span class="slide__radek slide__radek--2">něco chystáme</span></h2>' +
        '<p class="slide__text">Zrovna nemáme žádnou novinku. Mrkněte na přehled výprav nebo na Minitábor.</p>' +
        '<div class="slide__tlacitka slide__tlacitka--2"><a class="tl-velke slide__tl slide__tl--1" href="vypravy">Výpravy</a><a class="tl-velke slide__tl slide__tl--2" href="minitabor">Minitábor</a></div>' +
        '<div class="slide__obraz slide__obraz--ikona">' + ikonaSpan('slunce') + '</div></article>';
      ovl.hidden = true;
      elSlider.setAttribute('data-hlavicka', 'modra');
      elSlider.setAttribute('data-barva', 'modra');
      prizpusobNadpisy(drz);
      window.dispatchEvent(new Event('scroll'));
      slider = { podpis: podpis, i: 0, zrus: function () {} };
      return;
    }
    drz.innerHTML = pevne.map(function (x) { return x.html; }).join('') +
      aktuality.map(function (a, i) { return slideHtml(a, p + i, n); }).join('');
    vlozPily(drz);
    var snimky = drz.querySelectorAll('.slide');
    ovl.hidden = n < 2;
    var tecky = ovl.querySelector('.slider__tecky');
    var nazvy = pevne.map(function (x) { return x.nazev; }).concat(aktuality.map(function (a) { return a.nadpis; }));
    tecky.innerHTML = nazvy.map(function (t, i) {
      return '<button class="slider__tecka" type="button" aria-label="Snímek ' + (i + 1) + ': ' + esc(t) + '"></button>';
    }).join('');
    var tlTecky = tecky.querySelectorAll('.slider__tecka');

    var s = { podpis: podpis, i: Math.min(stary, n - 1), casovac: null, pauza: false };
    function ukaz(i, smer) {
      s.i = (i + n) % n;
      elSlider.style.setProperty('--smer', smer < 0 ? -1 : 1);
      elSlider.classList.toggle('slider--pohyb', smer !== 0);
      Array.prototype.forEach.call(snimky, function (el, j) {
        var akt = j === s.i;
        el.classList.toggle('aktivni', akt);
        el.setAttribute('aria-hidden', akt ? 'false' : 'true');
        if ('inert' in el) el.inert = !akt;
      });
      Array.prototype.forEach.call(tlTecky, function (t, j) { t.setAttribute('aria-current', j === s.i ? 'true' : 'false'); });
      var sn = snimky[s.i];
      var b = sn.getAttribute('data-barva'), fotka = sn.getAttribute('data-sablona') === 'fotka';
      elSlider.setAttribute('data-barva', b);
      elSlider.setAttribute('data-sablona', fotka ? 'fotka' : 'ikona');
      elSlider.setAttribute('data-hlavicka', fotka ? '' : b);   // hlavička nad slidem má jeho barvu (efekty.js)
      window.dispatchEvent(new Event('scroll'));
    }
    function dalsi() { ukaz(s.i + 1, 1); }
    function predchozi() { ukaz(s.i - 1, -1); }
    function plan() {
      clearInterval(s.casovac);
      if (MALO_POHYBU || !(cfg.AUTOPLAY_S > 0) || n < 2) return;
      s.casovac = setInterval(function () { if (!s.pauza && !document.hidden) dalsi(); }, cfg.AUTOPLAY_S * 1000);
    }
    var naPred = function () { predchozi(); plan(); };
    var naDal = function () { dalsi(); plan(); };
    var tlPred = ovl.querySelector('.slider__sipka--pred'), tlDal = ovl.querySelector('.slider__sipka--dal');
    tlPred.onclick = naPred; tlDal.onclick = naDal;
    Array.prototype.forEach.call(tlTecky, function (t, j) { t.onclick = function () { ukaz(j, j > s.i ? 1 : -1); plan(); }; });
    var stop = function () { s.pauza = true; }, jed = function () { s.pauza = false; };
    elSlider.onmouseenter = stop; elSlider.onmouseleave = jed;
    elSlider.onfocusin = stop; elSlider.onfocusout = jed;
    elSlider.onkeydown = function (e) {
      if (e.key === 'ArrowLeft') { naPred(); e.preventDefault(); }
      if (e.key === 'ArrowRight') { naDal(); e.preventDefault(); }
    };
    // tažení prstem
    var sx = null, sy = null;
    drz.ontouchstart = function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
    drz.ontouchend = function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? naDal : naPred)();
      sx = null;
    };
    s.zrus = function () { clearInterval(s.casovac); };
    slider = s;
    ukaz(s.i, 0);
    plan();
    prizpusobNadpisy(drz);
  }

  /* ================= VÝPRAVY (vypravy.html) ================= */
  function sestavVypravy(d) {
    var dnes = platny(d.dnes) ? d.dnes : dnesKlic();
    var list = (d.vypravy || []).filter(function (v) { return platny(v.od); })
      .map(function (v, i) { return { id: v.id || i + 1, od: v.od, do: platny(v.do) && v.do > v.od ? v.do : '', kam: v.kam, vedouci: v.vedouci, asistent: v.asistent }; })
      .sort(function (a, b) { return a.od < b.od ? -1 : a.od > b.od ? 1 : 0; });
    list.forEach(function (v) { v.minula = (v.do || v.od) < dnes; });
    var minule = list.filter(function (v) { return v.minula; });
    var max = cfg.MINULYCH_VYPRAV == null ? 5 : cfg.MINULYCH_VYPRAV;
    var vidim = minule.slice(Math.max(0, minule.length - max)).concat(list.filter(function (v) { return !v.minula; }));

    var bunkaDatum = function (k) { return k ? '<span class="vyp__datum">' + datum(k) + '</span><span class="vyp__den">' + denTydne(k) + '</span>' : ''; };
    var radky = vidim.map(function (v) {
      return '<li class="vyp__radek' + (v.minula ? ' vyp__radek--minula' : ' vyp__radek--budouci') + '">' +
        '<span class="vyp__b vyp__b--id"><span class="vyp__popis">ID</span>' + esc(v.id) + '</span>' +
        '<span class="vyp__b vyp__b--od"><span class="vyp__popis">Od</span>' + bunkaDatum(v.od) + '</span>' +
        '<span class="vyp__b vyp__b--do"><span class="vyp__popis">Do</span>' + bunkaDatum(v.do) + '</span>' +
        '<span class="vyp__b vyp__b--kam"><span class="vyp__popis">Kam?</span>' + esc(v.kam) + '</span>' +
        '<span class="vyp__b vyp__b--ved"><span class="vyp__popis">Hlavní vedoucí</span>' + esc(v.vedouci) + '</span>' +
        '<span class="vyp__b vyp__b--asi"><span class="vyp__popis">Asistent</span>' + esc(v.asistent) + '</span>' +
        '</li>';
    }).join('');
    elVypravy.querySelector('.vyp__telo').innerHTML = radky ||
      '<li class="vyp__prazdno">Zatím tu nejsou žádné výpravy. Brzy je doplníme.</li>';

    // tlačítka kalendáře
    var kal = d.kalendar || cfg.KALENDAR || {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-kalendar]'), function (a) {
      var k = a.getAttribute('data-kalendar'), url = kal[k];
      if (url) { a.href = url; a.removeAttribute('aria-disabled'); a.title = ''; }
      else { a.href = '#'; a.setAttribute('aria-disabled', 'true'); a.title = 'Kalendář se teprve připravuje'; }
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-kalendar][aria-disabled="true"]');
    if (a) e.preventDefault();
  });

  /* ================= AKCE (akce.html?id=…) ================= */
  function sestavDetail(d) {
    var id = new URLSearchParams(location.search).get('id') || '';
    var a = (d.aktuality || []).filter(function (x) { return x.id === id; })[0];
    var hero = elDetail.querySelector('.akce__hero'), info = elDetail.querySelector('.akce__info');
    if (!a) {
      hero.innerHTML = slideHtml({ nadpis: 'Akce nenalezena', sablona: 'ikona', ikona: 'spendlik', barva: 'modra',
        text: 'Tuhle akci už jsme z webu stáhli, nebo je v odkazu překlep. Všechny novinky najdete v Aktualitách.',
        tlacitka: [{}, { text: 'Aktuality', odkaz: './#aktuality' }] }, 0, 1, true);
      info.hidden = true;
      hero.setAttribute('data-hlavicka', 'modra');
    } else {
      document.title = a.nadpis + ' – Poutníci, turistický oddíl Žebrák';
      hero.innerHTML = slideHtml(a, 0, 1, true);
      hero.setAttribute('data-hlavicka', a.sablona === 'fotka' ? '' : barva(a.barva));
      var polozky = '';
      if (a.termin) polozky += '<li class="info__polozka info__polozka--termin"><img class="ikona" src="assets/img/ikony/termin.svg" alt=""><div><h3 class="titulek">Termín</h3><p class="maly-text">' + esc(a.termin) + '</p></div></li>';
      if (a.misto) polozky += '<li class="info__polozka info__polozka--misto"><img class="ikona" src="assets/img/ikony/misto.svg" alt=""><div><h3 class="titulek">Místo</h3><p class="maly-text">' + esc(a.misto) + '</p></div></li>';
      info.querySelector('.akce__polozky').innerHTML = polozky;
      info.querySelector('.akce__polozky').hidden = !polozky;
      info.querySelector('.akce__popis').innerHTML = odstavce(a.popis);
      info.hidden = false;
    }
    hero.firstElementChild && hero.firstElementChild.classList.add('aktivni');
    vlozPily(hero);
    prizpusobNadpisy(hero);
    window.dispatchEvent(new Event('scroll'));
  }

  /* ================= spuštění ================= */
  var posledni = null;
  function vykresli(d) {
    if (!d) return;
    posledni = d;
    if (elSlider) sestavSlider(d.aktuality || []);
    if (elVypravy) sestavVypravy(d);
    if (elDetail) sestavDetail(d);
    var stav = $('[data-akce-stav]');
    if (stav) stav.textContent = d.ukazka ? 'Ukázková data – v assets/js/config-akce.js doplň API_URL.' : '';
  }
  function obnov() {
    nacti().then(function (d) {
      if (!d || !Array.isArray(d.aktuality) || !Array.isArray(d.vypravy)) throw new Error('data');
      if (!d.ukazka) doPameti(d);
      if (!posledni || JSON.stringify(d) !== JSON.stringify(posledni)) vykresli(d);
    }).catch(function () {
      if (!posledni) vykresli(zPameti() || { dnes: dnesKlic(), aktuality: [], vypravy: [], chyba: true });
    });
  }

  if (cfg.API_URL) { var ulozena = zPameti(); if (ulozena) vykresli(ulozena); }   // hned z minula, pak čerstvá data
  obnov();
  setInterval(function () { if (!document.hidden) obnov(); }, Math.max(30, cfg.OBNOVA_S || 120) * 1000);
  var cekej = null;
  window.addEventListener('resize', function () { clearTimeout(cekej); cekej = setTimeout(function () { prizpusobNadpisy(document); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { prizpusobNadpisy(document); });
})();
