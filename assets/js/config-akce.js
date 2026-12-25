/**
 * NASTAVENÍ STRÁNEK AKTUALITY · VÝPRAVY · AKCE – vše, co se mění, je tady.
 * Obsah (slidy, výpravy) se píše do Google Tabulky „Poutníci – aktuality a výpravy“ (skript Akce.gs),
 * ne sem.
 */
window.AKCE = {
  // Apps Script webová aplikace z tabulky aktualit (končí /exec). Prázdné = ukázková data níže.
  API_URL: '',
  OBNOVA_S: 120,          // jak často se data obnovují, když je stránka otevřená (s)
  MINULYCH_VYPRAV: 5,     // kolik proběhlých výprav ukázat (šedě) nad budoucími
  AUTOPLAY_S: 8,          // slider se sám posune po N sekundách (0 = vypnuto)

  // Záloha, kdyby tabulka neposílala adresu kalendáře (doplní se samo po synchronizaci v tabulce).
  KALENDAR: { google: '', apple: '' },

  // Ukázková data – jen dokud není vyplněné API_URL
  UKAZKA: {
    aktuality: [
      { id: 'zebracky-vandr', nadpis: 'Žebrácký vandr', sablona: 'ikona', ikona: 'pila', barva: 'modra',
        text: 'Přijďte na senzační pochod a užijte si super zábavu a super buřty a super pivo a super atmosféru a super muffiny a super limonádu.',
        tlacitka: [{ text: 'Více', odkaz: 'akce?id=zebracky-vandr' }, { text: 'Minitábor', odkaz: 'minitabor' }],
        termin: '22.–24. 11. 2027', misto: 'Žebrák, sraz u nádraží',
        popis: 'Tady bude podrobný popis akce – co nás čeká, co si vzít s sebou, kdy a kde je sraz.\n\nVšechno důležité vám včas pošleme e-mailem.' },
      { id: 'zebracky-vandr-2', nadpis: 'Žebrácký vandr', sablona: 'fotka', fotka: 'assets/img/minitabor/o-minitabore.jpg', barva: 'modra',
        text: 'Přijďte na senzační pochod a užijte si super zábavu a super buřty a super pivo a super atmosféru a super muffiny a super limonádu.',
        tlacitka: [{ text: 'Více', odkaz: 'akce?id=zebracky-vandr-2' }, { text: 'Minitábor', odkaz: 'minitabor' }],
        termin: '', misto: '', popis: '' },
      { id: 'jednodenni-vyprava', nadpis: 'Jednodenní výprava', sablona: 'ikona', ikona: 'toaletak', barva: 'oranz',
        text: 'Přijďte na senzační pochod a užijte si super zábavu a super buřty a super pivo a super atmosféru a super muffiny a super limonádu.',
        tlacitka: [{ text: 'Více', odkaz: 'akce?id=jednodenni-vyprava' }, { text: 'Minitábor', odkaz: 'minitabor' }],
        termin: '', misto: '', popis: '' },
      { id: 'vicedenni-vyprava', nadpis: 'Vícedenní výprava', sablona: 'ikona', ikona: 'toaletak', barva: 'oranz',
        text: 'Přijďte na senzační pochod a užijte si super zábavu a super buřty a super pivo a super atmosféru a super muffiny a super limonádu.',
        tlacitka: [{ text: 'Více', odkaz: 'akce?id=vicedenni-vyprava' }, { text: 'Minitábor', odkaz: 'minitabor' }],
        termin: '', misto: '', popis: '' },
    ],
    vypravy: [
      { od: '2026-09-18', do: '', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2026-10-02', do: '2026-10-04', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2026-10-16', do: '', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2026-11-06', do: '', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2026-11-20', do: '', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2027-01-15', do: '2027-01-17', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2027-02-05', do: '', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2027-03-12', do: '2027-03-14', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2027-04-09', do: '', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2027-05-07', do: '', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
      { od: '2027-06-11', do: '2027-06-13', kam: 'Kolín', vedouci: 'Jóža', asistent: 'Vojta' },
    ],
  },
};
