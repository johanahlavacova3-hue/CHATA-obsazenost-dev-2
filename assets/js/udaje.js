/* =========================================================
   ÚDAJE WEBU – vyplňuj jen tady, projeví se na všech stránkách.

   VEDOUCÍ: každý vedoucí je zapsaný jednou. Kde se ukáže, určuje
   atribut data-vedouci v HTML:
     data-vedouci="vsichni"        → úvod, Naši vedoucí (všichni v tomhle pořadí)
     data-vedouci="tomas,bubu"     → jen vybraní (podle id), např. kontakty u Chaty a Minitábora
   funkceMinitabor: funkce, která se ukáže u kontaktů na Minitáboru
     (když je prázdná, použije se běžná „role“).
   Fotka: nahraj ji do assets/img/vedouci/ a sem napiš její jméno.
   Když fotka chybí, ukáže se šedý rámeček s panáčkem.
   ========================================================= */
window.VEDOUCI = [
  { id: 'feke',   jmeno: 'Tomáš Černý', prezdivka: 'Fekete', role: 'Hlavní vedoucí', funkceMinitabor: 'Hlavní vedoucí', tel: '+ 420 603 781 435', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/01.jpg' },
  { id: 'joza',  jmeno: 'Johana Hlaváčová',  prezdivka: 'Jóža',     role: 'Vedoucí', funkceMinitabor: 'Správce přihlášek', tel: '+420 774 431 012', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/02.jpg' },
  { id: 'bara',     jmeno: 'Bára Elgerová', prezdivka: '',     role: 'Vedoucí', funkceMinitabor: 'Programová vedoucí',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/03.jpg' },
  { id: 'honzik',     jmeno: 'Jan Šimurda', prezdivka: 'Pan učitel',     role: 'Vedoucí', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/04.jpg' },
  { id: 'stepan',     jmeno: 'Štěpán Kolář', prezdivka: '',     role: 'Vedoucí', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/05.jpg' },
  { id: 'david',     jmeno: 'David Elger', prezdivka: '',     role: 'Vedoucí', funkceMinitabor: 'Programový vedoucí',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/06.jpg' },
  { id: 'kohy',     jmeno: 'Vojta Kohout', prezdivka: 'Kohy',     role: 'Vedoucí', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/07.jpg' },
  { id: 'houska',     jmeno: 'Tomáš Houska', prezdivka: 'Houskin',     role: 'Vedoucí', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/08.jpg' },
  { id: 'anicka',     jmeno: 'Anička Sýkorová', prezdivka: 'Ta nová',     role: 'Instruktorka', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/09.jpg' },
  { id: 'bubak',    jmeno: 'Alžběta Collins', prezdivka: 'BUBU',     role: 'Vedoucí', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/11.jpg' },
  { id: 'bobik',    jmeno: 'Robin Roušal', prezdivka: 'Bobin',     role: 'Vedoucí', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/12.jpg' },
  { id: 'pety',    jmeno: 'Pety Marková', prezdivka: 'Pety',     role: 'Vedoucí', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/10.jpg' },
   { id: 'ada',    jmeno: 'Adéla Kapalová', prezdivka: 'Áďa',     role: 'Instruktorka', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/13.jpg' },
  { id: 'vojta',    jmeno: 'Vojta Valta', prezdivka: '',     role: 'Instruktor', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/14.jpg' },
   { id: 'kuba',    jmeno: 'Kuba Grajcár', prezdivka: 'Chůva',     role: 'Instruktor', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/15.jpg' },
  { id: 'katy',    jmeno: 'Katy Pelcová', prezdivka: 'Katrix',     role: 'Instruktorka', funkceMinitabor: '',        tel: '', mail: 'turistika.zebrak@seznam.cz', foto: 'assets/img/vedouci/16.jpg' }
];

/* =========================================================
   PATIČKA – povinné údaje o provozovateli webu.
   Údaje opiš z výpisu ze spolkového rejstříku (or.justice.cz).
   Řádek, který necháš prázdný (''), se nezobrazí.
   ========================================================= */
window.ODDIL = {
  nazev: 'Poutníci',
  podtitul: 'Turistický oddíl Žebrák',
  provozovatel: 'STŘELA Žebrák, z.s.',                  // údaje podle strelazebrak.cz (Kontakt, GDPR)
  sidlo: 'Vápenice 56, 267 53 Žebrák',
  ico: '228 47 499',
  rejstrik: 'Spolek zapsaný ve spolkovém rejstříku vedeném Městským soudem v Praze, oddíl L, vložka 22170',
  datovka: '6aenimk',                                   // datová schránka
  ucet: '',                                             // číslo účtu pro platby (nepovinné; spolek má 2900096887/2010)
  mail: 'turistika.zebrak@seznam.cz',
  facebook: 'https://www.facebook.com/T.O.Poutnici',        // odkaz na Facebook oddílu
  tel: '+420 603 781 435',
  schuzky: 'Osobně každý pátek 16.00–17.30 hod., Vápenice 56, Žebrák',
  klubovna: ''
};
