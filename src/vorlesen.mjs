// Wandelt einen ARIA-Snapshot (Playwright) in die Ansage-Reihenfolge um,
// wie ein Screenreader beim Durchgehen mit der Tab-/Pfeiltaste sie typischerweise spricht.
// Bewusst vereinfacht: Hörprobe simuliert die Wirkung, sie ersetzt keinen echten Screenreader.

const ROLLEN = {
  link: 'Link',
  button: 'Schaltfläche',
  img: 'Grafik',
  image: 'Grafik',
  heading: 'Überschrift',
  textbox: 'Eingabefeld',
  searchbox: 'Suchfeld',
  checkbox: 'Kontrollkästchen',
  radio: 'Optionsfeld',
  combobox: 'Auswahlliste',
  navigation: 'Navigation',
  main: 'Hauptbereich',
  banner: 'Kopfbereich',
  contentinfo: 'Fußbereich',
  form: 'Formular',
  dialog: 'Dialog',
  list: 'Liste',
};

// Rollen, bei denen ein fehlender Name eine echte Barriere ist
const BRAUCHT_NAMEN = new Set(['link', 'button', 'img', 'image', 'textbox', 'searchbox', 'checkbox', 'radio', 'combobox']);

const ZEILE = /^\s*-\s+([a-z]+)(?:\s+"((?:[^"\\]|\\.)*)")?(?:\s+\[([^\]]*)\])?:?\s*(.*)$/;

export function ansagen(ariaSnapshot) {
  const ergebnis = [];
  for (const roh of ariaSnapshot.split('\n')) {
    const m = roh.match(ZEILE);
    if (!m) continue;
    const [, rolle, name = '', attribute = ''] = m;
    if (!(rolle in ROLLEN)) continue;
    let wort = ROLLEN[rolle];
    if (rolle === 'heading') {
      const ebene = attribute.match(/level=(\d)/);
      if (ebene) wort += ` Ebene ${ebene[1]}`;
    }
    const sauber = name.replace(/\\"/g, '"').trim();
    const ohneName = BRAUCHT_NAMEN.has(rolle) && !sauber;
    ergebnis.push({ rolle, name: sauber, ohneName, ansage: sauber ? `${wort}, ${sauber}` : wort });
  }
  return ergebnis;
}

export function zusammenfassung(liste) {
  const interaktiv = liste.filter((e) => BRAUCHT_NAMEN.has(e.rolle));
  const stumm = interaktiv.filter((e) => e.ohneName);
  return { elemente: interaktiv.length, ohneName: stumm.length };
}
