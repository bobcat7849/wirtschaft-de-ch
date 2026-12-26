# Wirtschaftsdaten Schweiz 2015–2025 — Quellen und Definitionen

Alle Werte in `ch.json` wurden am **6. und 7. Dezember 2026** direkt bei der jeweiligen Primärquelle
abgerufen (BFS, SECO, SNB, EFV, ElCom, Eurostat). Die neuen Reihen zu Warengruppen, Handelsbilanz,
Beschäftigung nach Wirtschaftsabschnitten, direkter Bundessteuer und MWST-Umsätzen wurden am
**26. Dezember 2026** abgerufen (BAZG/BFS, BFS, ESTV). Es wurden keine Zahlen aus dem Gedächtnis ergänzt.
Wo eine Kennzahl nicht verifizierbar war, steht in der Reihe `null` und die Lücke ist unten
unter „Weggelassen / nicht verifizierbar" begründet.

Generelle Hinweise:

- **VGR-Totalrevision 2025:** Das BFS hat die Volkswirtschaftliche Gesamtrechnung 2025 total
  revidiert (Publikation 29.09.2025, neue Reihe bis 1995). Alle BIP-Werte, BIP-pro-Kopf-Werte und
  Quoten in % BIP folgen dieser Revision. Sie weichen deshalb von älteren Publikationen ab
  (das BIP liegt im Schnitt rund 1,8 % höher, einzelne Wachstumsraten ändern sich deutlich).
- **Quoten in % BIP** sind mit dem *aktuellen* BIP gerechnet, nicht mit dem BIP-Stand zum
  Publikationszeitpunkt. Historisch publizierte Quoten sind daher nicht direkt vergleichbar.
- **2025** ist, wo nicht anders vermerkt, der letzte verfügbare Wert und provisorisch.
- **Zwei Reihen sind berechnet, nicht publiziert:** die Strompreise inkl. MwSt.
  (`electricity-price-*-incl-taxes`). Grundlage sind die verifizierten ElCom-Nettopreise und der
  gesetzliche MwSt-Normalsatz; die Rechnung ist im Abschnitt Energie offengelegt. Auch
  `population` ist ein Jahresmittel aus den publizierten Beständen vom 1.1. und 31.12., kein
  publizierter Jahreswert.

## BIP und Wachstum

### Reales BIP-Wachstum (`gdp-growth`, % gegenüber Vorjahr)
Definition: Veränderung des Bruttoinlandprodukts zu Preisen des Vorjahres (kettengewichtet),
Gesamtwirtschaft.
Quelle: Bundesamt für Statistik (BFS), Volkswirtschaftliche Gesamtrechnung, Tabelle
„Bruttoinlandprodukt, lange Serie" (BFS-Nr. ts-x-04.02.01.08), Publikation 25.08.2026.
URL: https://www.statistik.admin.ch/de/asset/ts-x-04.02.01.08
Besonderheiten: 2025 = erste Schätzung (25.08.2026). Die Reihe enthält die revidierten Werte
2015–2023; veröffentlichte Zahlen aus früheren Jahren (z. B. 2021: 5,4 %) stimmen nicht mehr.

### Nominales BIP (`gdp-nominal`, Mrd. CHF)
Definition: Bruttoinlandprodukt zu laufenden Preisen.
Quelle: BFS, VGR, gleiche Tabelle (ts-x-04.02.01.08), Abruf 06.12.2026.
URL: https://www.statistik.admin.ch/de/asset/ts-x-04.02.01.08
Besonderheiten: 2024 = 860,9 Mrd. (frühere Publikation: 854 Mrd.), 2025 = 881,6 Mrd. (erste Schätzung).

### BIP pro Kopf (`gdp-per-capita`, CHF)
Definition: BIP zu laufenden Preisen je Einwohnerin und Einwohner (ständige Wohnbevölkerung).
Quelle: BFS, „Bruttoinlandprodukt pro Kopf" (BFS-Nr. je-d-04.02.01.05), Publikation 25.08.2026.
URL: https://www.statistik.admin.ch/de/asset/36814403
Besonderheiten: 2024 und 2025 sind laut BFS provisorisch.

### BIP pro Kopf, real (`gdp-per-capita-real`, CHF zu Preisen von 1991)
Definition: Bruttoinlandprodukt je Einwohnerin und Einwohner, preisbereinigt und kettengewichtet.
Das BFS publiziert die reale Pro-Kopf-Reihe als «BIP pro Kopf zu Preisen des Vorjahres»
(Index 1991 = 100). Das Niveau in Preisen von 1991 ist Index × nominales BIP pro Kopf 1991
(57 310,48 CHF).
Quelle: BFS, «Bruttoinlandprodukt pro Kopf» (BFS-Nr. je-d-04.02.01.05, Tabelle T 04.02.01.05),
Stand der Daten 25.08.2026; gleiche VGR-Totalrevision 2025 wie `gdp-growth`.
URL: https://www.statistik.admin.ch/de/asset/36814403 (DAM-Asset 36814403)
Abruf: 07.12.2026.
Besonderheiten: Bevölkerungsbasis ist das **Jahresmittel** der ständigen Wohnbevölkerung
(STATPOP), nicht der Jahresendstand. 2025 = erste Schätzung. Die nominale Reihe
`gdp-per-capita` bleibt unverändert. Konsistenz-Kontrolle mit dem Jahresendstand (STATPOP):
2021 real pro Kopf 5,37 % ≈ `gdp-growth` 6,2 % − Bevölkerungswachstum 0,8 % (8 670 300 →
8 738 791) = 5,4 %; 2024 real pro Kopf 0,50 % ≈ 1,5 % − 1,0 % (8 962 258 → 9 051 029) = 0,5 %.
Die Restdifferenz von höchstens 0,03 Prozentpunkten folgt aus dem Bevölkerungsmittel der
BFS-Reihe gegenüber dem Jahresendstand.

### BIP pro Kopf in Kaufkraftstandards (`gdp-per-capita-pps`, KKS je Einwohner)
Definition: BIP je Einwohnerin und Einwohner in Kaufkraftstandards (PPS). PPS sind eine
Kunstwährung, die Preisniveauunterschiede zwischen Ländern herausrechnet; 1 PPS entspricht dem
EU-Durchschnitt (EU27 ab 2020).
Quelle: Eurostat, Tabelle `prc_ppp_ind`, Kategorie BIP (`ppp_cat=GDP`), Reihe
`EXP_PPS_EU27_2020_HAB` («Real expenditure per capita, in PPS_EU27_2020»).
URL: https://ec.europa.eu/eurostat/databrowser/view/prc_ppp_ind/default/table?lang=de
Datensatz/Abruf: JSON-Stat-API (`geo=CH`), Datenstand 10.07.2025, Abruf 07.12.2026.
Besonderheiten: Absolutwerte je Einwohner, kein Index auf den EU-Durchschnitt; Eurostat rundet
auf 100 PPS. Die Reihe endet 2024, **2025 ist noch nicht publiziert** (`null`). Dieselbe Tabelle
und Einheit wie die deutsche Reihe (2024: DE 45 500, CH 60 000 PPS), damit sind beide Länder ohne
Wechselkursverzerrung vergleichbar. PPS statt Umrechnung zum CHF/EUR-Kurs, weil der Franken ein
«Safe Haven» ist und der Kurs stark schwankt (2015 Aufgabe des Euro-Mindestkurses); ein
Wechselkursvergleich würde Kursbewegungen statt realer Produktionsunterschiede messen.

## Bevölkerung

### Einwohnerzahl (`population`, Personen)
Definition: Ständige Wohnbevölkerung der Schweiz (permanent resident population, STATPOP) im
**Jahresmittel**. Das Jahresmittel ist der Durchschnitt aus dem Bestand am 1. Januar und am
31. Dezember desselben Jahres — dieselbe Basis, auf der `gdp-per-capita` und
`gdp-per-capita-real` rechnen.
Quelle: BFS, „Bevölkerungsstand der ständigen Wohnbevölkerung am 1. Januar und am 31. Dezember,
1861–2025" (BFS-Nr. ts-x-01.02.04.05-b).
URL: https://www.statistik.admin.ch/de/asset/ts-x-01.02.04.05-b
CSV: https://dam-api.bfs.admin.ch/hub/api/dam/assets/36681960/master (Felder `POP_JAN`, `POP_DEC`)
Abruf: 07.12.2026.
Besonderheiten: Das Jahresmittel ist aus den beiden publizierten Beständen selbst berechnet und
auf ganze Personen gerundet (bei ,5 aufgerundet). **2025 ist der letzte verfügbare Wert**: der
Jahresendstand 31.12.2025 (9 127 125) liegt vor, STATPOP-Revisionen bleiben vorbehalten. Die Reihe
dient der Normalisierung der Konkurszahlen (Konkurse je 100 000 Einwohner), weil die
Unternehmenszahl (`companies-count`, UDEMO) nur bis 2024 reicht.
Konsistenz-Kontrolle (gleiche STATPOP-Basis wie `gdp-per-capita-real`): Die Jahresendstände
8 670 300 (31.12.2020) und 8 738 791 (31.12.2021) sind genau die Werte der bestehenden
Konsistenzprobe in `gdp-per-capita-real`. Daraus folgt ein Bevölkerungswachstum 2021 von +0,79 %
(Jahresmittel: +0,77 %), passend zu 6,2 % − 5,37 % = 0,83 % aus `gdp-growth` und realem
Pro-Kopf-Wachstum. Niveaupobe 2021: 768,3 Mrd. / 8 704 546 = 88 264 CHF gegenüber 88 262 CHF in
`gdp-per-capita` (Δ 2 CHF, 0,003 %); für 2015–2021 stimmen alle Jahre bis auf 0,01 % überein.
Für 2022–2024 ergibt BIP ÷ `gdp-per-capita` eine um 0,1–0,4 % höhere Bevölkerung als das
STATPOP-Jahresmittel dieser Tabelle (max. 0,43 % im Jahr 2023). Diese Differenz wird hier
ausgewiesen und nicht korrigiert: die Pro-Kopf-Reihen bleiben unverändert, die neue Reihe ist
direkt bei STATPOP verifiziert.

## Preise

### Teuerung (`inflation`, % p.a.)
Definition: Jahresteuerung des Landesindexes der Konsumentenpreise (LIK), Totalindex —
Veränderung des Jahresmittelwerts gegenüber dem Vorjahr.
Quelle: BFS, LIK, Tabelle „LIK, Totalindex auf allen Basen seit Einführung" (BFS-Nr. su-d-05.02.10),
Publikation November 2026.
URL: https://www.statistik.admin.ch/de/asset/37071049
Besonderheiten: Aus den Monatsindizes (Basis Dezember 2025 = 100) selbst berechnet
(Jahresmittel, Veränderung in %). Kontrollwert: EFV nennt für 2025 0,2 % und für 2024 1,1 % —
identisch mit der Berechnung. Der Warenkorb wird alle fünf Jahre revidiert.

## Arbeitsmarkt

### Arbeitslosenquote (`unemployment-rate`, %)
Definition (SECO): bei den Regionalen Arbeitsvermittlungszentren (RAV) **registrierte Arbeitslose**
im Verhältnis zu den **Erwerbspersonen** (Jahresdurchschnitt). Nicht die ILO-Erwerbslosenquote
des BFS, die auf Haushaltsbefragungen beruht und deutlich höher liegt.
Quelle: SECO, Arbeitsmarktstatistik (amstat.ch); Jahreswerte 2015–2019 aus „Die Lage auf dem
Arbeitsmarkt Dezember 2019" (Tabelle T11), 2020–2025 aus der SECO-Kennzahlenübersicht
(Medienkonferenz Januar 2026 / Publikation „Die Lage auf dem Arbeitsmarkt Dezember 2025").
URL: https://www.seco.admin.ch/dam/de/sd-web/0zOP2k0fJrJj/2025-12_Die_Lage_auf_dem_Arbeitsmarkt_DE.pdf
Besonderheiten: Der Nenner (Erwerbspersonen) wird nur alle drei Jahre an die Strukturerhebung
angepasst. Die jüngste Anpassung (Basis 2021–2023, 4 717 177 Erwerbspersonen) senkte die Quoten
2023–2025 um durchschnittlich 0,06 Prozentpunkte. Die Werte 2015–2019 beruhen auf der älteren
Nennerbasis; kleine Niveauverschiebungen zwischen den Perioden sind methodisch bedingt.

## Geldpolitik und Zinsen

### SNB-Leitzins (`snb-policy-rate`, %, Jahresendstand)
Definition: 2015–2018 die Mitte des Zielbands für den Dreimonats-Libor in CHF (−1,25 % bis
−0,25 %, Mitte −0,75 %); ab 2019 der von der SNB publizierte **SNB-Leitzins** (damals −0,75 %,
identisch mit der Bandmitte).
Quelle: Schweizerische Nationalbank, Datenportal, Tabelle `snboffzisa`
(„Offizieller Leitzins"), Stand 23.11.2026, Werte per Dezember.
URL: https://data.snb.ch/api/cube/snboffzisa/data/csv/de
Besonderheiten: 2015 Aufgabe des Euro-Mindestkurses (Franken-Schock) — der Leitzins blieb
danach sieben Jahre negativ. 2022 Wechsel in den positiven Bereich, 2024/2025 Senkungen bis 0,0 %.

### Rendite zehnjährige Eidgenossen (`confed-10y-yield`, %, Jahresendstand)
Definition: Kassazinssatz (Rendite) von CHF-Obligationen der Eidgenossenschaft mit 10 Jahren
Laufzeit, letzter Handelstag des Jahres.
Quelle: SNB, Datenportal, Tabelle `rendoblid` (Tageswerte), Stand 01.09.2025.
URL: https://data.snb.ch/api/cube/rendoblid/data/csv/de
Besonderheiten: **2025 provisorisch**: Die SNB-Reihe endet am 31.07.2025 (0,378 %). Ein
Jahresendstand 2025 war nicht abrufbar; der Wert ist deshalb als letzter verfügbarer Stand
gekennzeichnet, nicht als 31.12.-Wert.

## Öffentliche Finanzen

### Finanzierungssaldo Gesamtstaat (`fiscal-balance-general-government`, % BIP)
Definition: Finanzierungssaldo (Nettoverleihen/Nettoempfangen, B.9) des Sektors Staat (S13:
Bund, Kantone, Gemeinden, Sozialversicherungen) nach ESVG 2010, in % des nominalen BIP.
Überschuss = positiv.
Quelle: BFS, VGR, Kontensequenz der institutionellen Sektoren (BFS-Nr. ts-x-04.02.02.01),
Publikation 25.08.2026.
URL: https://www.statistik.admin.ch/de/asset/ts-x-04.02.02.01
Besonderheiten: 2020/2021 stark negativ (COVID-19). Die EFV publiziert für den Gesamtstaat nach
GFS-Standard leicht abweichende Werte (2025: +0,5 % statt +0,2 %), weil GFS und ESVG
unterschiedlich abgrenzen. Hier ist durchgehend die ESVG-Reihe des BFS verwendet.

### Nettoschuldenquote Bund (`debt-ratio-confederation`, % BIP)
Definition: Nettoschulden des Bundes (Fremdkapital minus Finanzvermögen) in % des nominalen BIP.
Abgedeckt ist **nur der Bund** (Stammhaus), nicht Kantone, Gemeinden oder Sozialversicherungen.
Quelle: EFV, Zeitreihen „Brutto- und Nettoschulden 2007–2022" (Niveau) und Taschenstatistik
Öffentliche Finanzen 2025 (Niveau 2023–2025); BIP vom BFS. Quote selbst berechnet.
URL: https://www.efv.admin.ch/de/zeitreihen
Besonderheiten: **Bruch 2023** — mit der Revision des Finanzhaushaltsgesetzes ändert das
Rechnungsmodell; die Nettoschulden springen von 83,0 Mrd. (2022) auf 141,7 Mrd. (2023).
Die EFV publiziert für 2023–2025 17,0 / 16,6 / 16,1 %; die Differenz zur Berechnung hier
(16,9 / 16,4 / 15,9) beträgt rund 0,2 Prozentpunkte und liegt am BIP-Stand, den die EFV ihrer
Quote zugrunde legt. Massgebend ist die EFV-Quote. Zum Vergleich Gesamtstaat: eigene Reihe
`debt-ratio-general-government` (Maastricht; 2025: 23,4 %, 2024: 23,7 %, 2023: 24,2 %,
2022: 24,5 %, 2021: 25,6 %). Die **Bundesreihe bleibt unverändert** und ist nicht durch die
neue Gesamtstaatsreihe ersetzt.

### Schuldenquote Gesamtstaat (`debt-ratio-general-government`, % BIP)
Definition: Bruttoschulden nach Maastricht-Definition (Nennwert der Bargeld- und Einlage-,
Schuldtitel- und Kreditbestände) des **Sektors Staat (S13)** — Bund, Kantone, Gemeinden und
öffentliche Sozialversicherungen — in % des nominalen BIP.
Quelle: EFV, Finanzstatistik, GFS-Modell, Datensatz „Hauptaggregate und Prognosen im FS und
GFS-Modell" (`main_extern.csv`, Einheit `staat`, Variable `schuldenquote`).
URL der Datei: https://www.data.finance.admin.ch/static/assets/datasets/fs_dashboard/main_extern.csv
Übersicht: https://www.efv.admin.ch/de/finanzstatistik-daten
Abruf: 07.12.2026.
Besonderheiten: Die Reihe ist **maschinenlesbar für alle Jahre 2015–2025** verfügbar (Datensatz
1990–2025); das frühere Problem „2021–2025 maschinenlesbar, 2015–2020 nur als Grafik" besteht
nicht mehr, es braucht **keine `null`-Lücke**. Abgedeckt ist der **Gesamtstaat**, nicht nur der
Bund — die Abgrenzung ist im Feld `hh = staat` explizit. Die bestehende Reihe
`debt-ratio-confederation` (Nettoschulden des Bundes) bleibt daneben bestehen; die Differenz ist
Abgrenzung (Gesamtstaat statt Bund) und Brutto- statt Nettobetrachtung. **2025 ist im Datensatz
als Prognose geführt** (23,4 %); die EFV-Seite „Aktuelle Zahlen zum Bundeshaushalt" (01.12.2026)
nennt denselben Wert.
Konsistenz-Kontrolle (Schuldenstand ÷ Quote = BIP dieser Datei): 2015 193 984 / 0,28542 =
679,7 Mrd. (hier 679,6), 2020 192 717 / 0,27149 = 709,9 Mrd. (hier 709,9), 2025 206 683 /
0,23445 = 881,6 Mrd. (hier 881,6). Die Reihe ist demnach auf dem revidierten BIP gerechnet.
Revision: Die früher im Text genannten Werte (EFV-Taschenstatistik 2025: 2021 25,6 / 2022 24,5 /
2023 24,4 / 2024 24,1 / 2025 24,2 %) sind mit dem Datenstand 2026 überholt; 2023 liegt neu
0,2, 2024 0,4 und 2025 0,8 Prozentpunkte tiefer. Ursache ist der neue Datenstand (revidiertes
BIP und revidierte Schuldenstände), nicht eine Definitionsänderung.

## Produktion und Beschäftigung nach Sektoren

### Wertschöpfungsanteile (`gva-agriculture`, `gva-industry`, `gva-services`, `gva-pharma`,
`gva-financial-sector`, % der Gesamt-BWS)
Definition: Bruttowertschöpfung zu laufenden Preisen je Branche, in % der gesamten
Bruttowertschöpfung (nicht in % des BIP — das BIP enthält zusätzlich die Nettogütersteuern).
Landwirtschaft = NOGA 01–03; Industrie und Bau = NOGA B–F; Dienstleistungen = NOGA G–T;
Pharma = NOGA 21; Finanzsektor = NOGA 64–66 (Finanzdienstleistungen, Versicherungen, verbundene
Tätigkeiten).
Quelle: BFS, Produktionskonto nach Branchen (BFS-Nr. ts-x-04.02.03.01), Publikation 25.08.2026.
URL: https://www.statistik.admin.ch/de/asset/ts-x-04.02.03.01
Besonderheiten: Die Tabelle endet 2024; **2025 ist noch nicht verfügbar** (deshalb `null`).
Die Anteile Landwirtschaft/Industrie/Dienstleistungen summieren sich auf 100 %.

### Beschäftigung nach Sektoren (`employment-*`, % der Erwerbstätigen)
Definition: Erwerbstätige nach Wirtschaftssektor (Inlandkonzept), Jahresdurchschnitt,
Anteil an allen Erwerbstätigen.
Quelle: BFS, Erwerbstätigenstatistik, Tabelle „Erwerbstätige (Inlandkonzept) nach
Wirtschaftssektoren" (BFS-Nr. ts-x-03.02.01.08), Stand 30.06.2026.
URL: https://www.statistik.admin.ch/de/asset/ts-x-03.02.01.08
Besonderheiten: **Bruch 2019** — Wechsel der Erhebungsgrundlage; die Zahl der in der
Landwirtschaft Erwerbstätigen fällt von 152 437 (2018) auf 132 736 (2019). Der Strukturwandel
ist real, der Sprung ist aber teilweise methodisch.

### Beschäftigung nach Wirtschaftsabschnitten (`employment-noga-*`, % der Erwerbstätigen)
Definition: Anteil der NOGA-2008-Wirtschaftsabschnitte an allen Erwerbstätigen (Inlandkonzept,
Jahresdurchschnitt). Gruppen: Industrie = B–C (die Tabelle führt Bergbau und Verarbeitendes Gewerbe
als B–C zusammen), Bau = F, Handel und Verkehr = G+H, Gastgewerbe = I, Information und Kommunikation = J,
Finanzen und Versicherungen = K, Gesundheit und Sozialwesen = Q, Öffentliche Verwaltung = O; übrige =
A, D, E, L, M, N, P, R, S, T. Die bestehenden Reihen `employment-agriculture`, `employment-industry`
und `employment-services` bleiben unverändert daneben bestehen.
Quelle: BFS, Erwerbstätigenstatistik (ETS), „Erwerbstätige (Inlandkonzept) nach Wirtschaftssektoren
und Wirtschaftsabschnitte, durchschnittliche Quartals- und Jahreswerte" (Asset 37064893), Abruf
26.12.2026; URL: https://www.bfs.admin.ch/asset/de/37064893 (CSV: https://dam-api.bfs.admin.ch/hub/api/dam/assets/37064893/master).
Berechnung: Anteile aus den Jahreswerten (in Personen) am Total aller Erwerbstätigen, auf 0,1 %
gerundet; übrige = 100 − Summe der gerundeten benannten Gruppen. Jahreswerte bis 2025
(Total 2025: 5 361 835,3 Personen ≈ 5,36 Mio.); Quartalswerte reichen bis 2026-Q3, hier nicht verwendet.
Abgrenzung: Inlandkonzept (alle auf dem Schweizer Arbeitsmarkt Erwerbstätigen) wie die bestehende
Reihe `employment-*`; die BFS-Tabelle weist B–C nur zusammengefasst aus. Abruf 26.12.2026.

### Produktionsindex Verarbeitendes Gewerbe (`industrial-production-index`, Index 2015 = 100)
Definition: Produktionsindex des verarbeitenden Gewerbes (NOGA-Abschnitt C, 10–33),
Jahresdurchschnitt der unbereinigten Monatsindizes, umbasiert auf 2015 = 100.
Quelle: BFS, Produktionsindex, Tabelle „Monatliche Entwicklung in der Industrie – unbereinigt"
(BFS-Nr. je-d-06.03.01.02.01-00), Publikation 19.11.2026; Basis Jahresdurchschnitt 2021 = 100.
URL: https://www.statistik.admin.ch/de/asset/je-d-06.03.01.02.01-00
Abruf: 07.12.2026 (DAM-Asset 37030894).
Besonderheiten: Jahreswerte = Mittel der zwölf Monatswerte, selbst berechnet und auf 2015 = 100
umbasiert; 2025 vollständig. Aggregat C entspricht der DE-Reihe „Verarbeitendes Gewerbe"; die
BFS-Headline B–E (Industrie ohne Bau, inkl. Energieversorgung) liegt 2025 bei 135,0. Bau (F) ist
in beiden Reihen nicht enthalten.

## Aussenhandel

### Anteil Chemie und Pharma an den Ausfuhren (`export-share-pharma-chem`, %)
Definition: Ausfuhren der CPA-Gruppe „Chemische und Pharmazeutische Erzeugnisse" in % der
gesamten Warenausfuhren.
Quelle: BFS/BAZG, gleiche Tabelle (je-d-06.05.05), Abruf 06.12.2026.
URL: https://www.bfs.admin.ch/asset/de/je-d-06.05.05
Besonderheiten: In den meisten Jahren die grösste Exportgruppe (2015: 84,2 Mrd. = 30,2 %;
2024: 148,9 Mrd. = 37,8 %; 2025: 152,2 Mrd. = 33,0 %). 2025 übertrafen die Metalle inkl. Gold
(177,4 Mrd. = 38,5 %) wegen der Goldlieferungen erstmals deutlich.

### Anteil Maschinen/Elektronik/Apparate (`export-share-machinery`, %)
Definition: Ausfuhren der CPA-Gruppe „Maschinen, Elektronik und Apparate" in % der gesamten
Warenausfuhren — Näherung für die MEM-Industrie.
Quelle: BFS/BAZG, gleiche Tabelle, Abruf 06.12.2026.
URL: https://www.bfs.admin.ch/asset/de/je-d-06.05.05
Besonderheiten: 2015: 47,9 Mrd. (17,2 %), 2020: 46,7 Mrd. (15,6 %), 2025: 52,5 Mrd. (11,4 %).
Der Anteil sinkt, weil Pharma und Gold viel stärker wachsen: Die Gruppe wächst nominal nur von
47,9 auf 52,5 Mrd. (+10 %), die Gesamtausfuhren von 279,2 auf 461,0 Mrd. (+65 %). Die Metalle (ebenfalls MEM) sind in einer eigenen,
golddominierten CPA-Gruppe enthalten und hier nicht mitgezählt.

### Exportquote (`export-quota`, % BIP)
Definition: Ausfuhr von Waren und Dienstleistungen (P.6) in % des nominalen BIP.
Quelle: BFS, VGR, „Bruttoinlandprodukt nach Verwendungsarten" (BFS-Nr. ts-x-04.02.01.02),
Publikation 25.08.2026.
URL: https://www.statistik.admin.ch/de/asset/ts-x-04.02.01.02
Besonderheiten: Die Quote ist eine der höchsten der Welt und steigt 2015–2025 von 63,3 % auf
78,0 %. Der Anstieg 2025 geht überwiegend auf Waren zurück: Die Warenausfuhren legen um
67,2 Mrd. zu, davon 62,8 Mrd. in der Gruppe Metalle inkl. Gold.

### Warenausfuhren und -einfuhren nach Warengruppen (`export-share-*`, `import-share-*`, %)
Definition: Anteil der CPA-Warengruppen an den gesamten Warenausfuhren bzw. -einfuhren (Wert in
Mio. CHF). Die bestehenden Reihen `export-share-pharma-chem` und `export-share-machinery` bleiben
unverändert; neu sind food, metals, vehicles, watches und other sowie die Importreihen.
Quelle: BFS/BAZG, „Aussenhandel nach ausgewählten Warengruppen (CPA)" (BFS-Nr. je-d-06.05.05),
Publikation 02.06.2026, Abruf 26.12.2026; URL: https://www.bfs.admin.ch/asset/de/je-d-06.05.05
(DAM-Asset 36664820, Blatt „In Millionen Franken").
Berechnung: Anteile = Gruppe ÷ Total × 100, auf 0,1 % gerundet; „übrige" = 100 − Summe der
gerundeten benannten Gruppen. Gruppen: Nahrungs-, Futter- und Genussmittel; Chemische und
Pharmazeutische Erzeugnisse; Metalle und Metallerzeugnisse (inkl. Gold); Maschinen, Elektronik und
Apparate; Fahrzeuge; Uhren; übrige (Textilien/Bekleidung/Schuhe, Papier/Pappe, Kunststoffwaren,
Schmuckwaren, Elektrischer Strom und andere Produkte; bei Einfuhren zusätzlich Energieträger).
Abgrenzung: Die Metalle-Gruppe enthält Gold; eine Zerlegung Gold/Nicht-Gold liegt in dieser Tabelle
nicht vor. 2025 steigt die Metallgruppe wegen der Goldlieferungen in die USA auf 38,5 % (2024: 29,1 %).
Die Importtabelle führt keinen separaten Posten „Elektrischer Strom"; die Restgrösse enthält ihn.
Alle Jahre 2015–2025 vorhanden. Abruf 26.12.2026.

### Handelsbilanz (`trade-balance`, Mrd. CHF)
Definition: Ausfuhr minus Einfuhr von Waren in Mrd. CHF, aus den Totalwerten derselben Tabelle
(je-d-06.05.05, Summe Exporte bzw. Importe in Mio. CHF ÷ 1000, auf 0,1 Mrd. CHF gerundet), Basis
**Gesamttotal inkl. Gold/Edelmetalle**. 2025: 37,8 Mrd. CHF (2024: 66,3 Mrd. CHF). Das
BAZG-Konjunkturtotal ohne Gold/Edelmetalle weicht ab (2025: 54,0 Mrd. CHF) und wird hier nicht
verwendet. Nur Warenhandel, keine Dienstleistungen; kein Vergleich mit der Waren- und
Dienstleistungsbilanz der VGR. Quelle wie oben, Abruf 26.12.2026.

### Metallgruppe im Detail (`metals-detail-*`, % der Metallgruppe)

Definition: Anteile an der offiziellen BFS-Gruppe «Metalle und Metallerzeugnisse (inkl. Gold)»
(je-d-06.05.05), getrennt nach Ausfuhren und Einfuhren. Gruppen: Gold = KN 7108; übrige
Edelmetalle = KN 7106 (Silber) und 7110 (Platin; KN 7113 sind Bijouterie-/Juwelierwaren und
zählen zur BFS-Gruppe Schmuckwaren, nicht zu den Edelmetallen); Eisen und Stahl = KN 72–73;
Aluminium und Buntmetalle = KN 74–78; übrige Metallwaren = KN 82–83; Restmetalle = Saldo der
offiziellen Gruppe minus Summe der genannten Positionen (enthält KN 79–81 und Zuordnungsrest).
Anteile = Position ÷ offizielle Gruppensumme × 100, auf 0,1 % gerundet; die Restgruppe trägt die
Rundungsdifferenz; Summe 100 %.
Quelle: BAZG, Aussenhandelsstatistik nach KN-Positionen (TN8; Dateien `TN8_EXP_de.zip` bzw.
`TN8_IMP_de.zip` unter https://ocean.nivel.bazg.admin.ch/open-data-reports/, Felder
`Tarifnummer8`, `Tariffnummer8_Txt`, `Wert_CHF`), Jahre 2015–2025; Gruppentotal aus BFS/BAZG
je-d-06.05.05. Abruf 26.12.2026.
Kontrolle/Abweichung: Offizielle Gruppe 2015/2020/2025: Ausfuhren 79,5 / 78,8 / 177,4 Mrd. CHF,
Einfuhren 81,2 / 97,6 / 193,1 Mrd. CHF. 2025: Goldanteil der Metallgruppe Ausfuhren 92,1 %,
Einfuhren 90,7 %; die Metallgruppe inkl. Gold erreicht 38,5 % der Warenausfuhren und ist von
Goldlieferungen in die USA dominiert. Die Summe der Detailpositionen weicht in einzelnen Jahren
um wenige Zehntel Mrd. CHF von der offiziellen Gruppe ab; die Differenz steckt in Restmetallen
(2025 Ausfuhren 0,2 Mrd. = 0,1 %, Einfuhren 0,9 Mrd. = 0,5 %). 2021 Ausfuhren liegt die
Differenz mit −0,04 Mrd. minimal negativ; Restmetalle stehen dort auf 0 und die übrigen Anteile
sind auf die Summe der Positionen (100 %) normiert.

### Chemiegruppe im Detail (`chem-detail-*`, % der Chemiegruppe)

Definition: Anteile an der offiziellen BFS-Gruppe «Chemische und Pharmazeutische Erzeugnisse»
(je-d-06.05.05), getrennt nach Ausfuhren und Einfuhren. Pharma = CPA 21 (Zuordnung der
TN8-Tarifnummern über die BAZG-Mappingtabelle `CPA_TN_MAPPING.csv`, Stichtag 1.7. des Jahres);
übrige Chemie = offizielle Gruppe minus Pharma, enthält CPA 20 und die Zuordnungsdifferenz
zwischen TN8 und BFS-Gruppe (2015 rund 2,2 Mrd. CHF, 2025 0,6 Mrd. CHF). Anteile auf 0,1 %
gerundet; Summe 100 %. Quelle: BAZG TN8 wie oben; BFS/BAZG je-d-06.05.05. Abruf 26.12.2026.
Kontrolle: Pharmaanteil 2015/2020/2025: Ausfuhren 79,0 / 81,9 / 77,4 %, Einfuhren
66,2 / 73,7 / 83,1 %.

### Top-10-Warenpositionen 2025 (Tabellen im Abschnitt «Außenhandel: Waren»)

Definition: Die zehn grössten KN-8-Positionen (`Tarifnummer8`) nach `Wert_CHF` 2025 für
Ausfuhren und Einfuhren; Warennamen verbatim aus dem TN8-Feld `Tariffnummer8_Txt` (BAZG);
Anteil = Position ÷ offizielles Gesamttotal 2025 (je-d-06.05.05: 461,0 Mrd. CHF Ausfuhren,
423,2 Mrd. CHF Einfuhren) × 100. Werte in Mrd. CHF auf 1 Dezimale, Anteile auf 0,1 % gerundet.
Quelle: BAZG `TN8_EXP_de.zip` / `TN8_IMP_de.zip`, Abruf 26.12.2026.

### Wichtigste Handelspartner (nur Text, keine Zeitreihe)
Quelle: BFS/BAZG, „Ausfuhr nach Handelspartnern (Länder)" (BFS-Nr. je-d-06.05.04),
Publikation 02.06.2026. URL: https://www.bfs.admin.ch/asset/de/je-d-06.05.04

Ausfuhren in Mrd. CHF:

| Rang | Land / Region | 2025 | 2024 |
|---|---|---|---|
| 1 | USA | 103,9 | 65,3 |
| 2 | Deutschland | 50,5 | 45,2 |
| 3 | Vereinigtes Königreich | 47,7 | 19,8 |
| 4 | China | 29,6 | 37,3 |
| 5 | Frankreich | 26,5 | 18,6 |
| 6 | Italien | 24,4 | 24,7 |
| – | EU total | 174,4 (37,8 %) | 159,3 (40,4 %) |

Die USA sind 2025 mit Abstand grösster einzelner Abnehmer (22,5 % der Ausfuhren), vor
Deutschland (10,9 %) und dem Vereinigten Königreich (10,3 %). Die EU als Ganzes bleibt mit
174,4 Mrd. (37,8 %) der wichtigste Absatzraum.
Die grossen Verschiebungen 2024→2025 (USA und UK stark höher, China tiefer) gehen zeitlich
mit dem Sprung der Warengruppe „Metalle und Metallerzeugnisse (inkl. Gold)" von 114,6 auf
177,4 Mrd. einher; eine Zerlegung nach Gold und Nicht-Gold liegt in dieser Tabelle nicht vor.

## Insolvenzen

### Konkurseröffnungen von Unternehmen (`insolvencies-companies`, Anzahl)
Definition: Eröffnete Konkursverfahren gemäss SchKG gegen Unternehmen (Tabellenzeile „davon
Konkurse gemäss SchKG von Unternehmen"). Nicht enthalten: Privatkonkurse (Art. 191 SchKG),
Auflösungsverfahren nach Art. 731b OR, ausgeschlagene oder überschuldete Erbschaften sowie
Betreibungsamtskonkurse.
Quelle: BFS, Betreibungs- und Konkursstatistik, Tabelle „Konkursverfahren"
(BFS-Nr. je-d-06.02.03.12), Aktualisierung 21.05.2026.
URL: https://www.statistik.admin.ch/de/asset/je-d-06.02.03.12
Abruf: 07.12.2026 (DAM-Asset 36588848).
Besonderheiten: **Bruch 2025** — revidierter Fragebogen (Weisung Nr. 10 der Oberaufsicht
Schuldbetreibung und Konkurs) und seit 1.1.2025 Konkursbegehren auch bei unbezahlten
öffentlich-rechtlichen Forderungen; 2025 = 12 485 Unternehmen (+61,2 %), laut BFS grossenteils
rechtlich bedingt und nicht als konjunktureller Anstieg lesbar. Die früher publizierten
Gesamtzahlen (z. B. 2024: 17 036) zählen breiter (inkl. Betreibungsamtskonkurse) und sind nicht
vergleichbar.

### Aktive Unternehmen (`companies-count`, Anzahl)
Definition: Bestand der aktiven Unternehmen der Schweiz (Unternehmen, **nicht Arbeitsstätten**),
Total über alle erfassten Wirtschaftszweige und alle Rechtsformen.
Quelle: BFS, Statistik der Unternehmensdemografie (UDEMO), Tabelle „Bestand aktiver Unternehmen"
(BFS-Nr. je-d-06.02.02.01.01), Publikation 30.11.2026; CSV-Datensatz (Variable
„Active businesses", Filter `GEO=CH`, `NOGA=_T`, `CLASS=_T`, `LEGAL=_T`).
URL: https://www.statistik.admin.ch/de/asset/36870152 (Tabelle, XLSX)
CSV: https://dam-api.bfs.admin.ch/hub/api/dam/assets/36870202/master
Abruf: 07.12.2026.
Besonderheiten/Abgrenzung: Die UDEMO zählt marktwirtschaftlich tätige Einheiten des privaten und
öffentlichen Sektors im sekundären und tertiären Sektor; **nicht** enthalten sind der
Primärsektor, die öffentliche Verwaltung, die privaten Organisationen ohne Erwerbszweck (POoE)
und Holdings. Der Totalwert umfasst **alle Rechtsformen, also auch Einzelunternehmen** und
Personengesellschaften (2015: 545 287; 2024: 601 148). Die Referenzperiode ist das **ganze
Kalenderjahr** („während des Jahres aktiv"), **nicht der Stichtag 31.12.** — den kennt nur die
STATENT, die den Monat Dezember zählt. Kontrollwert: Das BFS meldet für 2024 „erstmals über
600 000 Unternehmen", was mit 601 148 übereinstimmt. Die Reihe endet 2024; **2025 ist noch nicht
publiziert** (`null`). Die Reihe dient **nur der Normalisierung der Konkurszahlen** (Konkurse je
1 000 aktive Unternehmen), nicht als eigenständige Konjunkturkennzahl.

## Energie

### Stromerzeugung nach Quellen (`electricity-hydro-share`, `electricity-nuclear-share`,
`electricity-renewables-share`, %)
Definition: Anteil der Wasserkraft, der Kernkraft und der übrigen Erneuerbaren (Photovoltaik,
Wind, Biogas, Holz) an der **Brutto-Landeserzeugung** in GWh. Rest = konventionell-thermische
Kraft- und Fernheizwerke.
Quelle: BFS, „Elektrizitätserzeugung" (BFS-Nr. je-d-08.02.02.01), Daten des Bundesamts für
Energie (BFE), Ausgabe 21.07.2026.
URL: https://www.statistik.admin.ch/de/asset/36758955
Besonderheiten: 2015: 66,0 TWh brutto; 2025: 67,5 TWh brutto (Wasser 37,5 TWh, Kern 18,4 TWh,
übrige Erneuerbare 9,2 TWh, thermisch 2,5 TWh). Der Kernkraftanteil sinkt ab 2020 deutlich; der Anteil der übrigen
Erneuerbaren steigt stark (Photovoltaik, Wind, Biogas). Auf **Netto**erzeugung (62,3 TWh 2025) gerechnet sind die Anteile leicht anders
(Wasser 52 %, Kern 29 %) — hier durchgehend brutto.

### Stromaussenhandel netto (`electricity-net-imports`, GWh)
Definition: Physikalische Einfuhr minus physikalische Ausfuhr elektrischer Energie im
Kalenderjahr. Positiv = Nettoimport, negativ = Nettoexport.
Quelle: BFS, „Ausfuhr und Einfuhr elektrischer Energie" (BFS-Nr. je-d-08.02.01.02), Daten von
BFE und Swissgrid, Ausgabe 21.07.2026.
URL: https://www.statistik.admin.ch/de/asset/36758954
Besonderheiten: Die Schweiz ist im Sommer Nettoexporteur und im Winter Nettoimporteur; der
Jahressaldo wechselt häufig das Vorzeichen. 2024 Nettoexport von 14,4 TWh (viel Wasser- und
Kernkraft), 2025 praktisch ausgeglichen (Einfuhr 30,7 TWh, Ausfuhr 30,7 TWh).

### Strompreise Haushalt und Industrie (`electricity-price-household`, `electricity-price-industry`, Rp./kWh)
Definition: Median des Strompreises in der Grundversorgung (Standardprodukt), in Rp./kWh,
inkl. Netznutzung, Energie, Abgaben an die Gemeinwesen und Netzzuschlag, exkl. Mehrwertsteuer.
Haushalt = ElCom-Kategorie H4 (4 500 kWh/Jahr, Netzebene 7; nächste ElCom-Stufe zu 5 MWh).
Industrie = ElCom-Kategorie C4 (500 000 kWh/Jahr = 500 MWh, max. 150 kW, Niederspannung,
Netzebene 7).
Quelle: ElCom, „Median Strompreis für die Schweiz" (Tarifdaten der Strompreis-Übersicht),
LINDAS-Cube `electricityprice-swiss`, Stand 06.12.2026, Tarifjahre ab 2011.
URL: https://energy.ld.admin.ch/elcom/electricityprice-swiss (Abfrage via
https://cached.lindas.admin.ch/query); Übersicht: https://www.elcom.admin.ch/de/tarifdaten-und-visualisierungen
Abruf: 07.12.2026.
Besonderheiten: Abgrenzung über alle Jahre konstant (Standardprodukt, Median, exkl. MwSt).
2023/2024 Hochpreisphase, 2025 Rückgang. Kontrollwerte: H4 2024 = 32,14 und 2025 = 29,00
Rp./kWh (ElCom-Medienmitteilungen). Ein 5-MWh-Haushaltsprofil führt die ElCom nicht; H4 ist die
nächstliegende Kategorie. Ab Tarifjahr 2026 weist die ElCom die Messkosten separat aus; die Reihe
endet hier 2025. Massgebend ist der aktuelle Datenstand (06.12.2026); ältere Medienmitteilungen
nennen für einzelne Vorjahre leicht abweichende Werte.

### Strompreise inkl. Mehrwertsteuer (`electricity-price-household-incl-taxes`,
`electricity-price-industry-incl-taxes`, Rp./kWh)
Definition: Gleich wie oben (H4 bzw. C4, Median Standardprodukt, inkl. Netznutzung, Energie,
Abgaben an die Gemeinwesen und Netzzuschlag), **zusätzlich inkl. Mehrwertsteuer**. Diese Variante
entspricht der Abgrenzung «inkl. MwSt.» von Eurostat (`X_TAX`) und ist damit mit der deutschen
Reihe vergleichbar; die Reihe ohne MwSt. bleibt unverändert bestehen.
Quelle: ElCom, LINDAS-Cube `electricityprice-swiss` (Feld `strom:total`, Produkt
„Standardprodukt", Kategorien H4/C4), Abruf 07.12.2026; Mehrwertsteuer nach ESTV-Normalsatz.
URL: https://energy.ld.admin.ch/elcom/electricityprice-swiss
MwSt-Sätze: ESTV, „Entwicklung der Mehrwertsteuersätze in der Schweiz" —
8,0 % (1.1.2011–31.12.2017), 7,7 % (1.1.2018–31.12.2023), 8,1 % (ab 1.1.2024).
URL: https://www.estv.admin.ch/de/entwicklung-mehrwertsteuersaetze-schweiz
Besonderheiten: **Die ElCom publiziert nur Nettopreise.** Der Cube hat keine MwSt-Dimension, und
eine amtliche Inklusiv-Reihe existiert nicht: Das BFS führt keine Statistik der Strompreisniveaus
(das BFS-Thema „Ökonomische Aspekte" der Energiestatistik verweist für Preise auf BFE/ElCom),
und Eurostat (`nrg_pc_204`) enthält die Schweiz nicht (Abfrage `geo=CH` liefert keine Werte).
Die Werte sind deshalb **eigene Berechnung**: ElCom-Median × (1 + MwSt-Satz), gerundet auf
0,01 Rp./kWh. Die Addition ist zulässig, weil die MwSt. auf den gesamten Tarif (inkl. Abgaben und
Netzzuschlag) erhoben wird und der Median einer monotonen Transformation dem transformierten
Median entspricht — der aufgeschlagene Betrag ist also genau die MwSt. auf dem Medianprodukt.
Konsistenz-Kontrolle (MwSt-Varianten müssen über den exkl.-MwSt-Reihen liegen): 2015 H4
22,22 > 20,57 (+8,0 %), 2022 H4 22,79 > 21,16 (+7,7 %), 2024 H4 34,74 > 32,14 (+8,1 %);
2015 C4 18,22 > 16,87, 2022 C4 19,59 > 18,19, 2024 C4 30,98 > 28,66. Durchgehend erfüllt.
Gegen eine publizierte Inklusiv-Zahl liess sich nicht kontrollieren, weil keine solche Reihe
existiert; die Werte sind aus den verifizierten ElCom-Nettowerten und dem gesetzlichen Satz
exakt nachrechenbar.

## Steuern

### Direkte Bundessteuer: Gesamtaufkommen (`tax-dbst-ch`, Mrd. CHF)
Definition: Bruttoertrag der direkten Bundessteuer gemäss Staatsrechnung (Rechnungsjahr), inkl.
Kantonsanteile; 1000 CHF ÷ 1 000 000 = Mrd. CHF (2 Dezimalstellen). 2025: 32,10 Mrd. CHF;
2024: 29,81 Mrd. CHF; 2015: 20,13 Mrd. CHF.
Quelle: ESTV, „Fiskaleinnahmen des Bundes 2025" (XLSX, 24.04.2026), Blatt „Rechnung", Zeile
„Direkte Bundessteuer"; URL: https://www.estv.admin.ch/de/fiskaleinnahmen-des-bundes.
Abruf: 26.12.2026.
Abgrenzung: Die ESTV schlüsselt die direkte Bundessteuer nur nach Jahren, Gesellschaftsformen und
Kantonen auf; eine Branchenuntergliederung existiert nur in den gedruckten Berichten zu den
Steuerperioden 1987/88–1993/94 (ASW), nicht für 2015–2025. Der Auftraggeber hat am 26.12.2026
entschieden, das Gesamtaufkommen als Karte zu zeigen und die historischen Branchenreihen nicht zu
führen.

### Steuerbare Umsätze nach Wirtschaftszweigen (`vat-turnover-*`, Mrd. CHF)
Definition: Steuerbarer Umsatz der Mehrwertsteuerstatistik (deklarierter Gesamtumsatz nach Abzug von
Exporten, Ausland-Ausland-Umsätzen, ausgenommenen Umsätzen und übrigen Abzügen) in Mrd. CHF.
Gliederung nach T 4.4: Landwirtschaft = A; Industrie = B+C; Bau = F; Handel und Verkehr = G+H;
Gastgewerbe = I; Information und Kommunikation = J; Finanzen, Immobilien und Unternehmensdienste =
K+LN (= K+L+N); Freiberufliche, wissenschaftliche und technische Dienste = M; übrige =
D+E+R+S+O+P+Q+T+U+Z (T-4.4-Gruppen DE+RS+OPQTUZ). Total = Summe aller steuerbaren Umsätze.
Berechnung: Mio. CHF ÷ 1000 = Mrd. CHF (1 Dezimalstelle); die Summe der Gruppen kann
rundungsbedingt um 0,1–0,2 Mrd. vom Total abweichen. Die frühere Q-Reihe entfällt, weil T 4.4
Gesundheit (Q) nicht separat ausweist.
Quelle: ESTV, „Die Mehrwertsteuer in der Schweiz", neueste Publikation je Berichtsjahr: 2015 aus
der Publikation 2018 (T 4.4; die Publikation 2019 weist 2015 als 0,0 aus), 2016 aus 2020, 2017 aus
2021, 2018 aus 2022, 2019–2023 aus 2023 (jeweils T 4.4), 2024 aus der Publikation 2024 (T 4.1,
auf die T-4.4-Gruppen aggregiert); 2024 publiziert 21.09.2026; URL:
https://www.estv.admin.ch/de/statistiken-zur-mehrwertsteuer. Abruf: 26.12.2026.
Vintage/Bruch: 2015 stammt aus der alten Datenbank; 2016–2023 verwenden die revidierten Werte der
jeweils neueren Publikation (z. B. 2019: B+C 131,5 statt 122,0; F 94,3 statt 91,1; G+H 391,4 statt
367,6; J 49,5 statt 50,7). Bruch 2015→2016 (u. a. K+LN 103,2→70,9); 2015 daher nicht mit den
neueren Werten gleichsetzen.
Geheimhaltung 2022: In T 4.1 sind K, O, P und T unterdrückt; verwendet werden die vollständigen
T-4.4-Aggregate K+LN und OPQTUZ.
Periodizität/Lücken: jährlich; **2025 noch nicht veröffentlicht** (`null`).
Hinweis: Steuerbarer Umsatz ist eine Bemessungsgrundlage, keine Steuereinnahme. Die von der BAZG
erhobene Einfuhrsteuer und die Netto-Steuerforderung sind nicht enthalten; ein Vergleich mit
Steuereinnahmen ist unzulässig. Abruf 26.12.2026.

## Nicht verfügbar

### Auftragseingang Verarbeitendes Gewerbe (`orders-manufacturing`)
Keine schweizerische maschinenlesbare Auftragsreihe für 2015–2025. Die BFS-Industriestatistik
erhebt Produktion und Umsatz, nicht Auftragseingänge; die frühere BFS-Tabelle „Vierteljährliche
Entwicklung im sekundären Sektor – Auftragseingang und Auftragsbestand"
(BFS-Nr. je-d-06.03.01.01.99) wurde 2018 eingestellt und endet 2017/IV. Eine aktuelle Jahresreihe
existiert daher nicht; es wird kein Indikator angelegt.

## Weggelassen / nicht verifizierbar

- **Wertschöpfungsanteile 2025:** Das Produktionskonto nach Branchen endet 2024; für 2025 liegt
  noch keine Branchenrechnung vor (`null` in `ch.json`).
- **Aktive Unternehmen 2025:** Die UDEMO endet mit dem Jahr 2024 (Datenstand 30.11.2026); für
  2025 liegt noch keine Publikation vor (`null` in `ch.json`). Als Nenner für die Konkurse dient
  deshalb die Bevölkerung (`population`, lückenlos bis 2025).
- **Rendite 10-jährige Eidgenossen, Jahresendstand 2025:** SNB-Reihe endet am 31.07.2025;
  der Wert 0,378 % ist der letzte verfügbare Stand, kein 31.12.-Wert.
- **Detaillierte MEM-Wertschöpfung:** Die BFS-Branchenrechnung weist die MEM-Industrie nicht als
  eigene Gruppe aus (nur NOGA-Abschnitte); deshalb nur der Exportanteil als Näherung.
- **BIP pro Kopf in KKS 2025:** Eurostat `prc_ppp_ind` endet 2024 (Datenstand
  10.07.2025); für 2025 liegt noch kein Wert vor (`null` in `ch.json`).
- **Strompreise inkl. MwSt.:** Keine Primärquelle publiziert eine solche Reihe (weder ElCom noch
  BFS noch Eurostat); die Werte sind berechnet und im Abschnitt Energie offengelegt, nicht
  abgeschrieben.
