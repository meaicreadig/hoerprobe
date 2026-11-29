# Hörprobe

**So klingt deine Website, wenn man sie nicht sieht.**

Hörprobe ist ein freies Werkzeug für kleine Organisationen: Betriebe, Praxen, Vereine und Gemeinden.
Man gibt eine Adresse ein und hört, was ein Screenreader von der Seite vorliest, zum Beispiel:

> „Link. Link. Bild. Schaltfläche. Schaltfläche.“

Danach erklärt Hörprobe die wichtigsten Mängel in einfacher Sprache und zeigt, wie man sie **an der Quelle** behebt.

> **Status:** Konzeptphase. Dieses Repository enthält Idee, Aufbau und Fahrplan. Der Code entsteht ab Juni 2027.

## Warum?

- Für blinde und sehbehinderte Menschen ist eine Website keine Fläche, sondern eine Stimme. Fehlen Beschriftungen, hören sie nur „Schaltfläche“ und kommen nicht weiter.
- Seit dem 28.06.2025 gilt in Deutschland das Barrierefreiheitsstärkungsgesetz (BFSG). Kleine Organisationen verstehen die Pflicht kaum und können keine Audits bezahlen.
- Viele greifen deshalb zu proprietären **Overlay-Widgets**, die per Zeile Code Barrierefreiheit versprechen. Diese Widgets verdecken Mängel, statt sie zu beheben. 2025 hat die US-Handelsaufsicht FTC einen der bekanntesten Anbieter wegen irreführender Versprechen zu einer Zahlung von 1 Mio. US-$ verpflichtet.

Hörprobe ist die freie Gegenbewegung: **hören, verstehen, wirklich reparieren.**

## Was Hörprobe tun soll

| Schritt | Was passiert |
|---|---|
| **Erfassen** | Ein Headless-Browser (Playwright) lädt die Seite und liest den Accessibility Tree aus, also das, was Screenreader nutzen. |
| **Hören** | Eine Vorlese-Engine erzeugt die Ansage-Reihenfolge, als Text und als Audio über freie Sprachsynthese (z. B. Piper). |
| **Verstehen** | [axe-core](https://github.com/dequelabs/axe-core) prüft automatisierbare WCAG-2.2-Kriterien. Eigene Regeln sortieren nach Wirkung („Wer kommt hier nicht weiter?“). Berichte erscheinen in einfacher Sprache auf Deutsch, Englisch und Türkisch. |
| **Reparieren** | Für jeden Mangel gibt es einen konkreten Korrekturvorschlag. Ein freies WordPress-Plugin übernimmt Korrekturen dauerhaft in die Inhalte, immer erst nach Freigabe und ohne Laufzeit-Widget. |

## Grundsätze

- **Frei:** Lizenz EUPL-1.2, für alle nutzbar.
- **Lokal:** keine Cloud-Pflicht, kein Konto, keine Telemetrie, keine Datenweitergabe.
- **Ehrlich:** Hörprobe verspricht keine „Konformität per Knopfdruck“. Automatische Prüfungen finden nur einen Teil der Barrieren; den Rest benennt Hörprobe offen.
- **Mit Betroffenen:** Die Vorlese-Simulation wird mit blinden und sehbehinderten Nutzer\*innen getestet.

## Fahrplan

Siehe [ROADMAP.md](ROADMAP.md).

## Mitmachen

Ideen, Hinweise und typische Fehlerbeispiele sind willkommen, bitte als Issue.

## Lizenz

[EUPL-1.2](LICENSE) · Initiiert von Emin Akyol
