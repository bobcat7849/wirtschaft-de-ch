# Wirtschaftsdaten Schweiz 2015–2025 — Quellen und Definitionen

Alle Werte in `ch.json` wurden am **6. und 7. Dezember 2026** direkt bei der jeweiligen Primärquelle
abgerufen (BFS, SECO, SNB, EFV, ElCom, Eurostat). Es wurden keine Zahlen aus dem Gedächtnis ergänzt.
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
Quote zugrunde legt. Massgebend ist die EFV-Quote. Zum Vergleich Gesamtstaat: Maastricht-Schuldenquote 24,2 % (2025), 24,1 % (2024),
24,4 % (2023), 24,5 % (2022), 25,6 % (2021) — Quelle EFV Taschenstatistik 2025.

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

### Warenausfuhren (`exports-goods`, Mrd. CHF)
Definition: Gesamte Warenausfuhren in Millionen Franken, inkl. Gold und Edelmetalle.
Quelle: BFS/Bundesamt für Zoll und Grenzsicherheit (BAZG), „Aussenhandel nach ausgewählten
Warengruppen (CPA)" (BFS-Nr. je-d-06.05.05), Publikation 02.06.2026.
URL: https://www.bfs.admin.ch/asset/de/je-d-06.05.05
Besonderheiten: 2025: Ausfuhren 461,0 Mrd., Einfuhren 423,2 Mrd., Saldo +37,8 Mrd. Die starken
Gold- und Edelmetallströme (v. a. 2025) blähen beide Richtungen auf; das „konjunkturelle Total"
des BAZG (ohne Gold in Barren) ist deutlich tiefer. Ab 2013 neue Methode bei den Stromflüssen.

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
- **Schuldenquote Gesamtstaat 2015–2020:** Für 2021–2025 liegen die Maastricht-Quoten vor
  (25,6 / 24,5 / 24,4 / 24,1 / 24,2 %), für 2015–2020 war in den heute abrufbaren EFV-Tabellen
  keine konsistente Jahresreihe abrufbar (die BFS-Grafik „Schuldenquote der öffentlichen
  Haushalte 1990–2025" liegt nur als Bild vor). Deshalb keine Reihe, sondern nur die
  Einzelwerte im Text oben.
- **Rendite 10-jährige Eidgenossen, Jahresendstand 2025:** SNB-Reihe endet am 31.07.2025;
  der Wert 0,378 % ist der letzte verfügbare Stand, kein 31.12.-Wert.
- **Detaillierte MEM-Wertschöpfung:** Die BFS-Branchenrechnung weist die MEM-Industrie nicht als
  eigene Gruppe aus (nur NOGA-Abschnitte); deshalb nur der Exportanteil als Näherung.
- **BIP pro Kopf in KKS 2025:** Eurostat `prc_ppp_ind` endet 2024 (Datenstand
  10.07.2025); für 2025 liegt noch kein Wert vor (`null` in `ch.json`).
