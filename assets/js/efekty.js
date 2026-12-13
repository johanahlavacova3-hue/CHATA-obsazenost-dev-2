/**
 * Chování stránky: mobilní menu, stín hlavičky po odscrollování, rok v patičce.
 */
(function () {
  'use strict';

  /* po načtení (i po obnovení stránky) začít nahoře – Safari jinak vrací starou pozici a horní nápisy pak schová lišta */
  if (!location.hash && 'scrollRestoration' in history) { history.scrollRestoration = 'manual'; window.scrollTo(0, 0); }

  /* ---- vedoucí a patička z assets/js/udaje.js (vyplňuje se jen tam) ---- */
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var telHref = function (t) { return 'tel:' + String(t).replace(/[^\d+]/g, ''); };
  // fotka: co je v udaje.js u „foto“; když tam není (nebo soubor chybí), zkusí se assets/img/vedouci/<id>.jpg
  var foto = function (v, trida) {
    var zaloha = v.id ? 'assets/img/vedouci/' + v.id + '.jpg' : '';
    var src = v.foto || zaloha;
    var zalohaJs = zaloha && zaloha !== src ? "if(!this.dataset.z){this.dataset.z=1;this.src='" + esc(zaloha) + "';return}" : '';
    return '<span class="' + trida + ' ramecek">' + (src ? '<img src="' + esc(src) + '" alt="' + esc(v.jmeno) + '" loading="lazy" onerror="' + zalohaJs + 'this.remove()">' : '') + '</span>';
  };
  var seznam = window.VEDOUCI || [];
  Array.prototype.forEach.call(document.querySelectorAll('[data-vedouci]'), function (kam) {
    var co = kam.getAttribute('data-vedouci');
    var vyber = co === 'vsichni' ? seznam : co.split(',').map(function (id) {
      id = id.trim(); return seznam.filter(function (v) { return v.id === id; })[0];
    }).filter(Boolean);
    var sRoli = !kam.hasAttribute('data-bez-role');
    var polePole = kam.getAttribute('data-funkce');   // např. data-funkce="funkceMinitabor" = funkce ze zvláštního sloupce
    var funkce = function (v) { return (polePole && v[polePole]) || v.role; };
    kam.innerHTML = vyber.map(function (v) {
      var kontakt = (v.tel ? '<a href="' + telHref(v.tel) + '">' + esc(v.tel.replace(/^\+/, '+ ')) + '</a>' : '') +
                    (v.mail ? '<a href="mailto:' + esc(v.mail) + '">' + esc(v.mail) + '</a>' : '');
      if (kam.getAttribute('data-sablona') === 'kontakt') {
        return '<div class="kontakt">' + foto(v, 'kontakt__foto') + '<div class="kontakt__text"><h3 class="titulek">' + esc(v.jmeno) + '</h3>' +
          (sRoli && funkce(v) ? '<p class="kontakt__role">' + esc(funkce(v)) + '</p>' : '') + kontakt + '</div></div>';
      }
      return '<li class="vedouci">' + foto(v, 'vedouci__foto') + '<div class="vedouci__text"><h3 class="titulek">' + esc(v.jmeno) + '</h3>' +
        (v.prezdivka ? '<p class="vedouci__prezdivka">' + esc(v.prezdivka) + '</p>' : '') +
        (v.role ? '<p class="vedouci__role">' + esc(v.role) + '</p>' : '') + kontakt + '</div></li>';
    }).join('');
  });

  var pat = document.getElementById('paticka'), O = window.ODDIL;
  if (pat && O) {
    // odkazy v patičce = stejné stránky jako v menu (co není v menu, není ani tady)
    var odkazy = Array.prototype.map.call(document.querySelectorAll('.menu a'), function (a) {
      return '<p><a href="' + esc(a.getAttribute('href')) + '">' + esc(a.textContent.trim()) + '</a></p>';
    }).join('');
    var r = function (t, pre) { return t ? '<p>' + (pre || '') + esc(t) + '</p>' : ''; };
    pat.innerHTML =
      '<div class="paticka__obsah">' +
        '<div class="paticka__sl paticka__sl--logo"><a class="paticka__logo" href="./">' + esc(O.nazev) + '</a>' + r(O.podtitul) + '</div>' +
        '<div class="paticka__sl"><h2 class="paticka__nadpis">Provozovatel</h2>' + r(O.provozovatel) + r(O.sidlo) + r(O.ico, 'IČO: ') + r(O.datovka, 'Datová schránka: ') + r(O.rejstrik) + r(O.ucet, 'Účet: ') + '</div>' +
        '<div class="paticka__sl"><h2 class="paticka__nadpis">Kontakt</h2>' +
          (O.mail ? '<p><a href="mailto:' + esc(O.mail) + '">' + esc(O.mail) + '</a></p>' : '') +
          (O.tel ? '<p><a href="' + telHref(O.tel) + '">' + esc(O.tel.replace(/^\+/, '+ ')) + '</a></p>' : '') +
          r(O.schuzky) + r(O.klubovna) +
          (O.facebook ? '<p><a class="paticka__fb" href="' + esc(O.facebook) + '" target="_blank" rel="noopener">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>' +
            'Facebook</a></p>' : '') + '</div>' +
        '<nav class="paticka__sl" aria-label="Odkazy v patičce"><h2 class="paticka__nadpis">Stránky</h2>' +
          odkazy + '<p><a href="ochrana-udaju">Ochrana osobních údajů</a></p></nav>' +
      '</div>' +
      '<div class="paticka__spodek"><p>© <span id="rok"></span> ' + esc(O.nazev) + ' · ' + esc(O.provozovatel) + '</p>' +
      '<p>Web nepoužívá vlastní cookies. Vložená mapa (Mapy.cz) a přihláška (Google Formuláře) se řídí zásadami svých provozovatelů.</p></div>';
  }

  var tl =document.querySelector('.menu-tl');
  var menu = document.getElementById('menu');
  if (tl && menu) {
    var zavri = function () { tl.setAttribute('aria-expanded', 'false'); menu.classList.remove('menu--otevreno'); };
    tl.addEventListener('click', function () {
      var ot = tl.getAttribute('aria-expanded') === 'true';
      tl.setAttribute('aria-expanded', String(!ot));
      menu.classList.toggle('menu--otevreno', !ot);
    });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') zavri(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zavri(); });
  }

  var hl = document.querySelector('.hlavicka');
  var stin = function () { if (hl) hl.classList.toggle('hlavicka--stin', window.scrollY > 8); };
  window.addEventListener('scroll', stin, { passive: true });
  stin();

  // jemné vysunutí obsahu při posunu stránky
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var prvky = document.querySelectorAll('.list:not(.list--chata) .nadpis, .list .odstavec, .list .pilulka, .foto, .polozka, .plany, .cenik__chata, .cenik__cena, .cenik__pozn, .kontakt, .kalendar, .info__polozka, .stany, .tl-velke, .modra__text, .qr-ram, .krok, .mapa, .oddil, .odpocet__uz, .odpocet__do');
    var io = new IntersectionObserver(function (zaznamy) {
      zaznamy.forEach(function (z) { if (z.isIntersecting) { z.target.classList.add('je-videt'); io.unobserve(z.target); } });
    }, { threshold: 0.15 });
    Array.prototype.forEach.call(prvky, function (p, i) {
      p.classList.add('odhal');
      p.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(p);
    });
  }

  // barva hlavičky podle listu pod ní (data-hlavicka="oranz|modra|zelena")
  var barevne = document.querySelectorAll('[data-hlavicka]');
  if (hl && barevne.length) {
    var barvaHlavicky = function () {
      var h = hl.offsetHeight, barva = '';
      Array.prototype.forEach.call(barevne, function (s) {
        var r = s.getBoundingClientRect();
        if (r.top <= h + 2 && r.bottom > h / 2) barva = s.getAttribute('data-hlavicka');   // list hned pod hlavičkou ji obarví
      });
      ['oranz', 'modra', 'zelena'].forEach(function (b) { hl.classList.toggle('hlavicka--' + b, b === barva); });
    };
    window.addEventListener('scroll', barvaHlavicky, { passive: true });
    window.addEventListener('resize', barvaHlavicky);
    barvaHlavicky();
  }

  /* prvky jemně uhýbají kurzoru (Poutníci na úvodu, odpočet na Minitáboru) – tvar zůstává */
  var uhybej = function (prvky, maxPx, meritko) {
    if (!prvky.length || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    var stredy = [], mx = null, my = null, ceka = false;
    var zmer = function () {
      prvky.forEach(function (p) { p.style.translate = ''; });
      stredy = prvky.map(function (p) { var r = p.getBoundingClientRect(); return [r.left + r.width / 2 + scrollX, r.top + r.height / 2 + scrollY]; });
    };
    var kresli = function () {
      ceka = false;
      var m = meritko ? meritko() : 1;
      prvky.forEach(function (p, i) {
        if (mx === null) { p.style.translate = ''; return; }
        var dx = stredy[i][0] - mx, dy = stredy[i][1] - my, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var sila = maxPx * Math.exp(-d / 260);
        p.style.translate = (dx / d * sila * m).toFixed(1) + 'px ' + (dy / d * sila * m).toFixed(1) + 'px';
      });
    };
    var plan = function () { if (!ceka) { ceka = true; requestAnimationFrame(kresli); } };
    zmer();
    window.addEventListener('resize', zmer);
    window.addEventListener('load', function () { setTimeout(zmer, 1600); });   // až doběhnou úvodní animace
    document.addEventListener('mousemove', function (ev) { mx = ev.pageX; my = ev.pageY; plan(); }, { passive: true });
    document.addEventListener('mouseleave', function () { mx = null; plan(); });
  };
  var nazev = document.querySelector('.hero__nazev svg');
  if (nazev) uhybej(Array.prototype.slice.call(nazev.querySelectorAll('.pis, .tec')), 12, function () { return 1720 / nazev.getBoundingClientRect().width; });
  uhybej(['odpocetNad', 'odpocetDni', 'odpocetSlovo', 'odpocetPod'].map(function (id) { return document.getElementById(id); }).filter(Boolean), 9);

  /* favikona stromečku: houpe se ve větru (Firefox to umí sám z SVG, Chrome přes snímky) */
  var fav = document.getElementById('favicon');
  if (fav && /Chrome|Edg/.test(navigator.userAgent) && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    var vlastni = fav.getAttribute('data-barva');   // např. červený stromek na dev verzi
    var tmava = vlastni ? encodeURIComponent(vlastni) : window.matchMedia('(prefers-color-scheme: dark)').matches ? '%23F2EFE5' : '%23111';
    var snimky = [];
    for (var k = 0; k < 16; k++) {
      var uhel = (4 * Math.sin(k / 16 * 2 * Math.PI)).toFixed(2);
      snimky.push("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath transform='rotate(" + uhel +
        " 32 61)' fill='" + tmava + "' d='M32 4 L46 27 L41 27 L56 50 L36 50 L36 61 L28 61 L28 50 L8 50 L23 27 L18 27 Z'/%3E%3C/svg%3E");
    }
    var snimek = 0;
    setInterval(function () { if (!document.hidden) { fav.href = snimky[snimek = (snimek + 1) % 16]; } }, 150);
  }

  var rok = document.getElementById('rok');
  if (rok) rok.textContent = new Date().getFullYear();
})();
