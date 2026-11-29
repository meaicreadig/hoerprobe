import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ansagen, zusammenfassung } from '../src/vorlesen.mjs';

test('Schaltfläche ohne Namen wird als stumm erkannt', () => {
  const l = ansagen('- button\n- link "Kontakt"\n- heading "Willkommen" [level=1]');
  assert.deepEqual(l.map((e) => e.ansage), ['Schaltfläche', 'Link, Kontakt', 'Überschrift Ebene 1, Willkommen']);
  assert.deepEqual(zusammenfassung(l), { elemente: 2, ohneName: 1 });
});
