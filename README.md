# Wirtschaft im Vergleich: Deutschland & Schweiz

Statische Website mit Kennzahlen 2015–2025 für Deutschland und die Schweiz: Wachstum, Inflation, Arbeitslosigkeit, Geldpolitik, Staatshaushalt, Sektoren und Außenhandel. Eine Seite, kein Build-Schritt.

## Daten

- `data/de.json` und `data/ch.json` enthalten je Land die Kennzahlen mit Zeitreihe, Quelle und Hinweisen.
- Die Struktur: `{ country, countryCode, indicators: [{ id, name, unit, series: [{ year, value }], source, sourceUrl, note }] }`.
- Fehlende Werte stehen als `null` und erscheinen im Chart als Lücke.
- `data/de-quellen.md` und `data/ch-quellen.md` dokumentieren Definitionen, Quellen und Brüche. Die Seite bettet sie im Fußbereich ein.

Alle Werte wurden am 6. Dezember 2026 bei den Primärquellen abgerufen.

## Aktualisieren

1. Werte in `data/de.json` bzw. `data/ch.json` ergänzen oder korrigieren.
2. Die passende Quelldatei `data/*-quellen.md` nachführen.
3. Auf `main` pushen. Der Workflow `.github/workflows/pages.yml` veröffentlicht die Seite automatisch.

## Lokal ansehen

```sh
python3 -m http.server 8000
```

Dann <http://localhost:8000> öffnen. Die Daten werden per `fetch` geladen; ein direkter Dateiaufruf über `file://` funktioniert nicht. Chart.js kommt per CDN, die Seite braucht also eine Internetverbindung.
