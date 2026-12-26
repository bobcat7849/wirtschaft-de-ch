# Wirtschaft im Vergleich: Deutschland & Schweiz

Statische Website mit Kennzahlen 2015–2025 für Deutschland und die Schweiz: Wachstum, Inflation, Arbeitslosigkeit, Geldpolitik, Staatshaushalt, Sektoren, Außenhandel (Warengruppen und Handelsbilanz), Beschäftigung nach Branche und Steuern. Eine Seite, kein Build-Schritt.

## Daten

- `data/de.json` und `data/ch.json` enthalten je Land die Kennzahlen mit Zeitreihe, Quelle und Hinweisen; seit Dezember 2026 auch Außenhandel nach Warengruppen mit Detailaufschlüsselung (Metalle/Gold, Chemie/Pharma) und Top-10-Gütertabellen, Beschäftigung nach Branche, direkte Bundessteuer (CH) und steuerbare Umsätze.
- Die Struktur: `{ country, countryCode, indicators: [{ id, name, unit, series: [{ year, value }], source, sourceUrl, note }] }`.
- Fehlende Werte stehen als `null` und erscheinen im Chart als Lücke.
- `data/de-quellen.md` und `data/ch-quellen.md` dokumentieren Definitionen, Quellen und Brüche. Die Seite bettet sie im Fußbereich ein.

Die bestehenden Werte wurden am 6. und 7. Dezember 2026 bei den Primärquellen abgerufen, die neuen Reihen zu Außenhandel, Beschäftigung und Steuern am 26. Dezember 2026.

## Aktualisieren

1. Werte in `data/de.json` bzw. `data/ch.json` ergänzen oder korrigieren; fehlende Jahre als `null` eintragen und Abgrenzungsunterschiede in `note` festhalten.
2. Die passende Quelldatei `data/*-quellen.md` nachführen und das Abrufdatum nennen.
3. Auf `main` pushen. Der Workflow `.github/workflows/pages.yml` veröffentlicht die Seite automatisch.

## Lokal ansehen

```sh
python3 -m http.server 8000
```

Dann <http://localhost:8000> öffnen. Die Daten werden per `fetch` geladen; ein direkter Dateiaufruf über `file://` funktioniert nicht. Chart.js kommt per CDN, die Seite braucht also eine Internetverbindung.
