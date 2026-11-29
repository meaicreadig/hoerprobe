#!/usr/bin/env node
// Hörprobe · Prototyp 0.1
// Aufruf: hoerprobe <adresse oder datei> [--sprechen] [--json]

import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ansagen, zusammenfassung } from '../src/vorlesen.mjs';
import { erklaeren } from '../src/klartext.mjs';

const args = process.argv.slice(2);
const ziel = args.find((a) => !a.startsWith('--'));
const sprechen = args.includes('--sprechen');
const alsJson = args.includes('--json');

if (!ziel) {
  console.log('Aufruf: hoerprobe <https://… oder datei.html> [--sprechen] [--json]');
  process.exit(1);
}

const url = existsSync(ziel) ? pathToFileURL(resolve(ziel)).href : ziel.startsWith('http') ? ziel : `https://${ziel}`;

const browser = await chromium.launch();
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(1000);

  const liste = ansagen(await page.locator('body').ariaSnapshot());
  const stand = zusammenfassung(liste);
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  const maengel = erklaeren(axe.violations);

  if (alsJson) {
    console.log(JSON.stringify({ url, stand, ansagen: liste, maengel }, null, 2));
  } else {
    console.log(`\nHörprobe für ${url}\n`);
    console.log('So klingt die Seite (Auszug):');
    for (const e of liste.slice(0, 25)) console.log(`  ${e.ohneName ? '⚠' : ' '} „${e.ansage}.“`);
    if (liste.length > 25) console.log(`  … und ${liste.length - 25} weitere Ansagen`);
    console.log(`\n${stand.ohneName} von ${stand.elemente} Links, Schaltflächen, Bildern und Feldern haben keinen Namen.`);
    console.log('\nWichtigste Mängel, nach Wirkung sortiert:');
    if (!maengel.length) console.log('  Keine automatisch erkennbaren Mängel. Bitte trotzdem mit echten Nutzer*innen testen.');
    maengel.slice(0, 6).forEach((m, i) => {
      console.log(`\n  ${i + 1}. ${m.was} (${m.anzahl}×)`);
      console.log(`     Wer kommt nicht weiter: ${m.wer}`);
      console.log(`     So beheben: ${m.tun}`);
    });
    console.log('\nHinweis: Automatische Prüfungen finden nur einen Teil der Barrieren.\n');
  }

  if (sprechen) {
    const text = liste.slice(0, 25).map((e) => e.ansage).join('. ');
    // Prototyp: macOS-Sprachausgabe. Geplant: freie Sprachsynthese (Piper) auf allen Systemen.
    const r = spawnSync('say', ['-v', 'Anna', '-r', '210', text], { stdio: 'inherit' });
    if (r.error) console.log('Sprachausgabe ist im Prototyp nur unter macOS verfügbar.');
  }
} finally {
  await browser.close();
}
