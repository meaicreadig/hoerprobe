// Klartext-Erklärungen für häufige axe-core-Regeln, sortiert nach Wirkung.
// „wer“ beschreibt, wer an dieser Stelle nicht weiterkommt.

export const KLARTEXT = {
  'button-name': {
    gewicht: 10,
    was: 'Schaltflächen ohne Namen',
    wer: 'Screenreader sagen nur „Schaltfläche“. Niemand weiß, was passiert, wenn man sie drückt.',
    tun: 'Jede Schaltfläche braucht sichtbaren Text oder ein aria-label, z. B. <button aria-label="Menü öffnen">.',
  },
  'link-name': {
    gewicht: 10,
    was: 'Links ohne Namen',
    wer: 'Screenreader sagen nur „Link“. Das Ziel bleibt ein Rätsel.',
    tun: 'Linktext ergänzen oder bei Symbol-Links ein aria-label setzen, z. B. aria-label="Instagram".',
  },
  label: {
    gewicht: 9,
    was: 'Formularfelder ohne Beschriftung',
    wer: 'Man hört „Eingabefeld“, aber nicht, was man eintragen soll. Anfragen und Buchungen scheitern hier.',
    tun: 'Jedem Feld ein <label for="…"> geben. Ein Platzhalter allein reicht nicht.',
  },
  'image-alt': {
    gewicht: 7,
    was: 'Bilder ohne Alternativtext',
    wer: 'Der Inhalt des Bildes fehlt für blinde Menschen ganz, oft wird der Dateiname vorgelesen.',
    tun: 'Aussagekräftigen alt-Text ergänzen. Reine Schmuckbilder bekommen alt="".',
  },
  'html-has-lang': {
    gewicht: 6,
    was: 'Keine Sprache angegeben',
    wer: 'Der Screenreader liest deutschen Text womöglich mit englischer Aussprache vor.',
    tun: '<html lang="de"> setzen.',
  },
  'color-contrast': {
    gewicht: 6,
    was: 'Zu wenig Kontrast',
    wer: 'Menschen mit Sehschwäche und alle bei Sonnenlicht können den Text kaum lesen.',
    tun: 'Text dunkler oder Hintergrund heller machen (mindestens 4,5 : 1).',
  },
  'document-title': {
    gewicht: 4,
    was: 'Seite ohne Titel',
    wer: 'Beim Wechseln zwischen Tabs weiß man nicht, wo man ist.',
    tun: 'Einen eindeutigen <title> setzen.',
  },
  'heading-order': {
    gewicht: 3,
    was: 'Überschriften springen',
    wer: 'Wer über Überschriften navigiert, verliert die Orientierung.',
    tun: 'Überschriften der Reihe nach verwenden (h1, dann h2, dann h3).',
  },
  region: {
    gewicht: 2,
    was: 'Inhalte außerhalb von Bereichen',
    wer: 'Sprungnavigation zu „Hauptbereich“ oder „Navigation“ funktioniert nicht.',
    tun: 'Inhalte in <header>, <nav>, <main> und <footer> gliedern.',
  },
};

export function erklaeren(verstoesse) {
  return verstoesse
    .map((v) => {
      const k = KLARTEXT[v.id];
      return {
        id: v.id,
        anzahl: v.nodes.length,
        gewicht: k ? k.gewicht : 1,
        was: k ? k.was : v.help,
        wer: k ? k.wer : v.description,
        tun: k ? k.tun : `Mehr dazu: ${v.helpUrl}`,
      };
    })
    .sort((a, b) => b.gewicht - a.gewicht || b.anzahl - a.anzahl);
}
