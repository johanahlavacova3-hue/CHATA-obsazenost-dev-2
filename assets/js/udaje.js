/* =========================================================
   ÚDAJE WEBU – vyplňuj jen tady, projeví se na všech stránkách.

   VEDOUCÍ: každý vedoucí je zapsaný jednou. Kde se ukáže, určuje
   atribut data-vedouci v HTML:
     data-vedouci="vsichni"        → úvod, Naši vedoucí (všichni v tomhle pořadí)
     data-vedouci="tomas,bubu"     → jen vybraní (podle id), např. kontakty u Chaty a Minitábora
   Fotka: nahraj ji do assets/img/vedouci/ a sem napiš její jméno.
   Když fotka chybí, ukáže se šedý rámeček s panáčkem.
   ========================================================= */
window.VEDOUCI = [
  { id: 'bubu',   jmeno: 'Bubu Collins', prezdivka: 'Bubu', role: 'Hlavní vedoucí', tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/01.jpg' },
  { id: 'tomas',  jmeno: 'Tomáš Černý',  prezdivka: '',     role: 'Hlavní vedoucí', tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/02.jpg' },
  { id: 'v3',     jmeno: 'Bubu Collins', prezdivka: '',     role: 'Vedoucí',        tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/03.jpg' },
  { id: 'v4',     jmeno: 'Bubu Collins', prezdivka: '',     role: 'Vedoucí',        tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/04.jpg' },
  { id: 'v5',     jmeno: 'Bubu Collins', prezdivka: '',     role: 'Vedoucí',        tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/05.jpg' },
  { id: 'v6',     jmeno: 'Bubu Collins', prezdivka: '',     role: 'Vedoucí',        tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/06.jpg' },
  { id: 'v7',     jmeno: 'Bubu Collins', prezdivka: '',     role: 'Vedoucí',        tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/07.jpg' },
  { id: 'v8',     jmeno: 'Bubu Collins', prezdivka: '',     role: 'Vedoucí',        tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/08.jpg' },
  { id: 'v9',     jmeno: 'Bubu Collins', prezdivka: '',     role: 'Vedoucí',        tel: '+420 333 444 555', mail: 'turistika@zebrak.cz', foto: 'assets/img/vedouci/09.jpg' }
];

/* =========================================================
   PATIČKA – povinné údaje o provozovateli webu.
   Údaje opiš z výpisu ze spolkového rejstříku (or.justice.cz).
   Řádek, který necháš prázdný (''), se nezobrazí.
   ========================================================= */
window.ODDIL = {
  nazev: 'Poutníci',
  podtitul: 'Turistický oddíl Žebrák',
  provozovatel: 'DOPLŇ: název spolku, z. s.',          // přesný název z rejstříku
  sidlo: 'DOPLŇ: ulice č. p., PSČ Žebrák',
  ico: 'DOPLŇ',
  rejstrik: 'Spolek zapsaný ve spolkovém rejstříku u Krajského soudu v Praze, oddíl L, vložka DOPLŇ',
  ucet: '',                                             // číslo účtu pro platby (nepovinné)
  mail: 'turistikazebrak@email.cz',
  tel: '+420 333 444 555',
  schuzky: 'Každý pátek 16.00–17.30',
  klubovna: 'Vápenice 56, Žebrák'
};
