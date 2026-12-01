/**
 * NASTAVENÍ STRÁNKY MINITÁBOR – vše, co se mění, je tady.
 */
window.MINITABOR = {
  ZACATEK: '2027-07-31',          // první den tábora (odpočet běží do tohoto dne)
  KONEC: '2027-08-08',            // poslední den
  PRIHLASKA_URL: 'https://forms.gle/EDHBgMK3LBi7hWQQ7',   // předběžná přihláška (Google Form) – z něj se vytvoří QR kód a tlačítko
  ZAVAZNA_URL: '#prihlaseni',     // tlačítko „Závazně se přihlásit“ (zatím skočí na 4 kroky níže)
  DOKUMENTY_URL: '',               // odkaz na dokumenty ke stažení (PDF / Google Drive) – tlačítko „Stáhnout dokumenty“
  MAPA_IFRAME: 'https://frame.mapy.cz/turisticka?x=13.2833231&y=50.0531928&z=15&source=coor&id=13.2833231%2C50.0531928',   // mapa v Kontaktech
  MAPY_URL: 'https://mapy.cz/zakladni?source=coor&id=13.2833231%2C50.0531928&x=13.2833231&y=50.0531928&z=16',   // 50.0531928N, 13.2833231E
};

// Fotky v galerii – 23 míst. Fotky nahraj do assets/img/minitabor/ jako galerie-01.jpg … galerie-23.jpg
// (funguje i .jpeg, .JPG, .png, .webp). Která fotka chybí, ta se v galerii prostě nezobrazí.
window.CHATA = {
  GALERIE: Array.from({ length: 23 }, function (_, i) {
    var n = String(i + 1).padStart(2, '0');
    return { src: 'assets/img/minitabor/galerie-' + n + '.jpg', popis: 'Minitábor – fotka ' + (i + 1) };
  }),
};
