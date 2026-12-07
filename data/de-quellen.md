# Quellen und Definitionen — Wirtschaftsdaten Deutschland 2015–2025

Abrufdatum für alle Angaben: **6. Dezember 2026**. Alle Werte wurden per Webabruf bei der genannten Primärquelle abgerufen (Destatis, Eurostat, EZB, Deutsche Bundesbank). OECD.Stat, IWF und BMF waren nicht nötig. 2025 ist, soweit nicht anders vermerkt, vorläufig. Für die Kennzahlen 26–32 gilt das Abrufdatum **7. Dezember 2026**; die Kennzahlen 31–32 wurden über die Eurostat-Statistics-API (`format=JSON`) abgerufen.

Hinweis zu den Zeitreihen: Die Werte sind Jahresergebnisse 2015–2025. Wo ein Jahr noch nicht veröffentlicht ist, steht in `de.json` `null`.

---

## 1. Reales BIP-Wachstum (`gdp-growth`)
**Definition:** Veränderung des preisbereinigten (verketteten) Bruttoinlandsprodukts gegenüber dem Vorjahr in %, Ursprungswerte (nicht kalenderbereinigt).
**Quelle:** Destatis, VGR; Tabelle „Neu-Alt-Vergleich“ und Jahreswerte in der Pressemitteilung Nr. 269 vom 30.07.2026.
**URL:** https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/07/PD26_269_811.html
**Besonderheiten:** Rechenstand Sommerüberarbeitung 2026 (Veröffentlichung 25.08.2026). Die Jahre 2011–2021 wurden außerplanmäßig überarbeitet und liegen je bis zu 0,1 Prozentpunkte höher; 2024 wurde von −0,5 % auf 0,0 % revidiert (neue Unternehmensstrukturstatistiken). Kalenderbereinigte Werte weichen ab (2015 +1,5 %, 2017 +3,2 %, 2020 −4,4 %, 2025 +0,3 %). Eurostat `nama_10_gdp` liefert dieselben Werte.

## 2. Nominales BIP (`gdp-nominal`)
**Definition:** Bruttoinlandsprodukt zu Marktpreisen in jeweiligen Preisen, Mrd. EUR.
**Quelle:** Destatis, VGR, „Verwendung des Bruttoinlandsprodukts – lange Reihen ab 1970“.
**URL:** https://www.destatis.de/DE/Themen/Wirtschaft/Volkswirtschaftliche-Gesamtrechnungen-Inlandsprodukt/Tabellen/lrvgr02.html
**Besonderheiten:** Stand 30.09.2026. Deckt sich mit der Sommerüberarbeitung 2026 (2022: 4 010,63; 2023: 4 254,93; 2024: 4 386,94; 2025: 4 529,71 Mrd. EUR).

## 3. BIP je Einwohner (`gdp-per-capita`)
**Definition:** Nominales BIP je Einwohner, EUR.
**Quelle:** Eurostat `nama_10_pc` (Ursprung Destatis VGR).
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nama_10_pc/default/table?lang=de
**Besonderheiten:** Datenstand 02.12.2026. Destatis weist für 2023 51 088 EUR, für 2024 52 528 EUR und für 2025 54 240 EUR aus; die kleinen Abweichungen sind Rundung bzw. Bevölkerungsabgrenzung. Ab 2022 Bevölkerungsbasis Zensus 2022. 2023–2025 vorläufig.

## 4. Inflation (`inflation-hvpi`)
**Definition:** Harmonisierter Verbraucherpreisindex (HVPI), alle Güter (CO00), Veränderung des Jahresdurchschnitts gegenüber dem Vorjahr in %.
**Quelle:** Eurostat `prc_hicp_aind`, Einheit `RCH_A_AVG` (Ursprung Destatis).
**URL:** https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table?lang=de
**Besonderheiten:** HVPI statt nationalem VPI gewählt, weil damit eine konsistente Reihe 2015–2025 aus einer Quelle vorliegt. Der nationale VPI weicht leicht ab (Destatis: 2021 +3,1 %; 2022 +6,9 %; 2023 +5,9 %; 2024 +2,2 %; 2025 +2,2 %). VPI-Basiswechsel 2015→2020 (Februar 2023); HVPI 2025 vorläufig.

## 5. Arbeitslosenquote (`unemployment-rate`)
**Definition:** Erwerbslosenquote nach ILO/Eurostat: Erwerbslose im Alter 15–74 Jahre in % der Erwerbspersonen, Jahresdurchschnitt, nicht saisonbereinigt.
**Quelle:** Eurostat `une_rt_a` (Arbeitskräfteerhebung).
**URL:** https://ec.europa.eu/eurostat/databrowser/view/une_rt_a/default/table?lang=de
**Besonderheiten:** **Nicht** die BA-Arbeitslosenquote (registrierte Arbeitslose in % aller zivilen Erwerbspersonen, 2025 rund 6 %). Die Eurostat-Quote liegt systematisch niedriger. Methodischer Bruch 2020 (Corona-Erhebung, Status „b“). Datenstand 06.11.2026; 2025 vorläufig.

## 6./7. EZB-Leitzinsen (`ecb-deposit-facility-rate`, `ecb-main-refinancing-rate`)
**Definition:** Einlagensatz bzw. Hauptrefinanzierungssatz (Fixed Rate Tenders) der EZB, Stand am Jahresende (letzter Beschluss des Jahres).
**Quelle:** Europäische Zentralbank, „Key ECB interest rates“.
**URL:** https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html
**Besonderheiten:** Jahresendstand, keine Jahresdurchschnitte. 2015: Einlage −0,30 %, HRF +0,05 %; 2016–2018: −0,40 %/0,00 %; 2019–2021: −0,50 %/0,00 %; 2022: 2,00 %/2,50 %; 2023: 4,00 %/4,50 %; 2024: 3,00 %/3,15 %; 2025: 2,00 %/2,15 %. Seit 2024 ist der Einlagensatz der maßgebliche Steuerungssatz. Fortschreibung 2026: 2,50 %/2,65 % seit 16.09.2026.

## 8. Rendite 10-jährige Bundesanleihe (`bund-10y-yield`)
**Definition:** Tagesrendite der jeweils jüngsten 10-jährigen Bundesanleihe, Wert des letzten Handelstags des Jahres.
**Quelle:** Deutsche Bundesbank, Zeitreihe `BBSSY.D.REN.EUR.A630.000000WT1010.A` („Tägliche Renditen der jeweils jüngsten Bundeswertpapiere“).
**URL:** https://www.bundesbank.de/de/statistiken/geld-und-kapitalmaerkte/zinssaetze-und-renditen/taegliche-renditen-der-jeweils-juengsten-bundeswertpapiere-772218
**Besonderheiten:** Jahresendstände, keine Jahresmittel. Reihe beginnt 2001; Datenstand 04.12.2026. Wegen negativer Renditen 2019–2021 sind Vorzeichen zu beachten. Ab 2026 ist die aktuelle Anleihe eine andere ISIN (Reihenfolge der „jeweils jüngsten“ Anleihe).

## 9. Staatsdefizit (`government-deficit`)
**Definition:** Finanzierungssaldo des Gesamtstaats (Sektor S13) in % des nominalen BIP, Maastricht-Definition.
**Quelle:** Eurostat `gov_10dd_edpt1` (Ursprung Destatis-Notifikation); Gegenprüfung Destatis „Daten zur EU-Haushaltsüberwachung“.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table?lang=de — https://www.destatis.de/DE/Themen/Wirtschaft/Volkswirtschaftliche-Gesamtrechnungen-Inlandsprodukt/Tabellen/eu-stabilitaetspakt-defizit-deutschland.html
**Besonderheiten:** Werte 2022–2025 stimmen exakt mit Destatis überein (2025: −132,1 Mrd. EUR). Rechenstand der Notifikation: vor 01.10.2026. Überschüsse 2015–2019, Defizite ab 2020; 2025 vorläufig.

## 10. Schuldenstandsquote (`government-debt`)
**Definition:** Konsolidierte Bruttoschulden des Gesamtstaats zum Nominalwert am Jahresende in % des BIP.
**Quelle:** Eurostat `gov_10dd_edpt1`; Gegenprüfung Destatis (Schuldenstandquelle: Deutsche Bundesbank).
**URL:** https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table?lang=de
**Besonderheiten:** 2022–2025 identisch mit Destatis (2025: 2 846,0 Mrd. EUR = 62,8 %). Kein Bruch in der Definition, aber Niveauverschiebungen durch Corona (2020) und Revisionen.

## 11.–13. Wertschöpfungsanteile (`gva-share-*`)
**Definition:** Anteil der Bruttowertschöpfung (BWS) zu Herstellungspreisen in jeweiligen Preisen an der gesamten BWS, in %. Landwirtschaft = NACE A; Industrie inkl. Bau = NACE B–E plus F; Dienstleistungen = Rest (NACE G–U).
**Quelle:** Eurostat `nama_10_a10` (Ursprung Destatis VGR); Anteile eigene Berechnung aus den Absolutwerten.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table?lang=de
**Besonderheiten:** Die Anteile beziehen sich auf die **Bruttowertschöpfung, nicht auf das BIP** (das BIP enthält zusätzlich Gütersteuern minus Subventionen). Deshalb weichen sie von BIP-Anteilen ab. 2023 sprungartiger Industrieanteil durch Energiepreiseffekte (Mineralölverarbeitung). 2025 vorläufig.

## 14.–16. Beschäftigung nach Sektoren (`employment-share-*`)
**Definition:** Erwerbstätige 15–64 Jahre nach NACE-Abschnitten, Anteil an allen Erwerbstätigen, in %. Landwirtschaft = A; Industrie inkl. Bau = B–E plus F; Dienstleistungen = Rest.
**Quelle:** Eurostat `lfsa_egan2` (Arbeitskräfteerhebung); Anteile eigene Berechnung.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/lfsa_egan2/default/table?lang=de
**Besonderheiten:** Basis 2025: 40,6 Mio. Erwerbstätige (15–64). Die LFS-Abgrenzung weicht von der VGR-Erwerbstätigenzahl (45,9 Mio. Inlandskonzept, alle Altersgruppen) ab. Brüche 2020/2021 durch die Corona-Erhebung. 2025 vorläufig.

## 17.–20. Teilsektoren Automobil, Maschinenbau, Chemie, Pharma
**Definition:** Beschäftigte (Personen) im Verarbeitenden Gewerbe nach WZ 2008: Kraftwagen und Kraftwagenteile (29), Maschinenbau (28), chemische Erzeugnisse (20), pharmazeutische Erzeugnisse (21).
**Quelle:** Eurostat Strukturstatistik: `sbs_na_ind_r2` (Indikator V16110, 2015–2020) und `sbs_ovw_act` (Indikator EMP_NR, 2021–2024); Ursprung Destatis.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/sbs_ovw_act/default/table?lang=de — https://ec.europa.eu/eurostat/databrowser/view/sbs_na_ind_r2/default/table?lang=de
**Besonderheiten:** Zwei Quellreihen (Definitionswechsel 2021, Werte anschlußfähig, Übergang 2020→2021 plausibel). Sprünge 2018 in Maschinenbau und Pharma gehen auf die SBS-Revision/Neuzuordnung von Unternehmen zurück, nicht auf reale Beschäftigungssprünge. **2025 ist noch nicht veröffentlicht** (SBS-Lag ca. 18 Monate). Umsatzreihen wurden verworfen, weil die alten und neuen SBS-Reihen unterschiedliche Umsatzkonzepte (Umsatz vs. Produktionswert) verwenden.

## 21. Exporte (`exports-goods-services`)
**Definition:** Ausfuhr von Waren und Dienstleistungen in jeweiligen Preisen, Mrd. EUR (VGR-Abgrenzung).
**Quelle:** Destatis, VGR, „Verwendung des BIP“.
**URL:** https://www.destatis.de/DE/Themen/Wirtschaft/Volkswirtschaftliche-Gesamtrechnungen-Inlandsprodukt/Tabellen/lrvgr02.html
**Besonderheiten:** Enthält Dienstleistungen; die Außenhandelsstatistik weist nur Waren aus (2025: 1 569,6 Mrd. EUR, vorläufig). **Wichtigste Exportziele 2025 (Waren, vorläufig):** USA 147,1 Mrd. EUR, Frankreich 117,4, Niederlande 112,5, China 81,3. **Wichtigster Handelspartner insgesamt 2025** (Exporte plus Importe): China 251,8 Mrd. EUR, USA 240,5, Niederlande 209,1. Quelle: Destatis-Pressemitteilung Nr. 056 vom 12.02.2026, https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/02/PD26_056_51.html.

## 22. Exportquote (`export-quote`)
**Definition:** Exporte (Waren und Dienstleistungen) in % des nominalen BIP.
**Quelle:** Destatis, eigene Berechnung aus den Werten der Tabelle „Verwendung des BIP“.
**URL:** https://www.destatis.de/DE/Themen/Wirtschaft/Volkswirtschaftliche-Gesamtrechnungen-Inlandsprodukt/Tabellen/lrvgr02.html
**Besonderheiten:** Rechnerische Größe, keine amtlich veröffentlichte Quote. 2022 historischer Höchstwert (45,5 %) durch Energiepreisschub.

## 23. Erneuerbare am Stromverbrauch (`renewables-share-electricity`)
**Definition:** Anteil erneuerbarer Energien am Bruttostromverbrauch in %.
**Quelle:** Eurostat `nrg_ind_ren`, `nrg_bal = REN_ELC` (Ursprung Destatis/AGEE-Stat).
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_ind_ren/default/table?lang=de
**Besonderheiten:** Nicht zu verwechseln mit dem Anteil am Bruttoendenergieverbrauch (2025: 23,9 %). 2025 vorläufig.

## 24. Kohleverstromung (`coal-electricity`)
**Definition:** Bruttostromerzeugung aus festen fossilen Energieträgern (Stein- und Braunkohle) in TWh (aus GWh umgerechnet).
**Quelle:** Eurostat `nrg_bal_c`, `nrg_bal = GEP`, `siec = C0000X0350-0370` (Ursprung Destatis).
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table?lang=de
**Besonderheiten:** Anteil an der Bruttostromerzeugung fiel von 42,0 % (2015) auf 20,7 % (2024); Gesamterzeugung 2015: 648,3 TWh, 2024: 514,0 TWh. Kohleausstieg politisch auf 2038 angelegt, durch Markt und CO2-Preis deutlich schneller. **2025 noch nicht veröffentlicht.**

## 25. Energieimportabhängigkeit (`energy-import-dependency`)
**Definition:** Nettoimporte in % des Bruttoinlandsverbrauchs, alle Energieträger.
**Quelle:** Eurostat `nrg_ind_id`, `siec = TOTAL` (Ursprung Destatis).
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_ind_id/default/table?lang=de
**Besonderheiten:** Sprung 2022 (68,7 %) durch Gaskrise/Bezugswechsel. **2025 noch nicht veröffentlicht.**

## 26. Produktionsindex Verarbeitendes Gewerbe (`industrial-production-index`)
**Definition:** Volumenindex der Produktion (preisbereinigt) im Verarbeitenden Gewerbe, WZ 2008 Abschnitt C; die Energieversorgung (Abschnitt D) ist nicht enthalten. Jahresdurchschnitt der unbereinigten Monatswerte, 2015 = 100.
**Quelle:** Destatis-Produktionsindex über Eurostat `sts_inpr_a` (`indic_bt = PRD`, `nace_r2 = C`, `s_adj = NSA`, `unit = I21`); Gegenprobe: Destatis-Tabelle „Produktionsindex Verarbeitendes Gewerbe 2021=100“.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/sts_inpr_a/default/table?lang=de — https://www.destatis.de/DE/Themen/Wirtschaft/Konjunkturindikatoren/Produktion/kpi112.html
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Destatis hat den Index 2024 auf die Basis 2021=100 umgestellt; die Reihe 2015=100 endet 2023. Umrechnung mit Faktor 100/103 (Jahreswert 2015 der Reihe 2021=100); die eingestellte 2015=100-Reihe weicht um höchstens 0,2 Indexpunkte ab (z. B. 2023: 95,6 statt 95,8). Gegenprobe: Jahresmittel der Destatis-Monatswerte 2025 = 92,75 (2021=100), Eurostat 92,9. Datenstand Eurostat 05.12.2026.

## 27. Strompreis Industrie (`electricity-price-industry`)
**Definition:** Strompreis für nicht-häusliche Verbraucher, Band ID (2 000–19 999 MWh/Jahr), in ct/kWh, ohne Steuern und Abgaben. Abgrenzung `tax = X_TAX`: alle Steuern und Abgaben (u. a. Stromsteuer, Umlagen) ausgeschlossen, Netzentgelte und Beschaffung enthalten. Jahreswert = ungewichtetes Mittel der beiden Halbjahreswerte.
**Quelle:** Eurostat `nrg_pc_205` (Ursprung Destatis, Preisstatistik); Rohwerte in EUR/kWh, hier × 100 in ct/kWh.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_205/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Band ID gewählt (mittlerer Industrieverbrauch); Band IC (500–1 999 MWh) liegt 2023 bei 18,97 ct/kWh und 2025 bei 18,28 ct/kWh. Mit allen Steuern und Abgaben (`I_TAX`) kostete Band ID 2023 25,4 ct/kWh. Datenstand 19.10.2026.

## 28. Strompreis Haushalte (`electricity-price-household`)
**Definition:** Strompreis für Haushalte, Band DC (2 500–4 999 kWh/Jahr), in ct/kWh, ohne Steuern und Abgaben (`tax = X_TAX`, wie bei der Industrie): ohne Mehrwertsteuer und alle Abgaben/Umlagen, mit Netzentgelten. Jahreswert = ungewichtetes Mittel der beiden Halbjahreswerte.
**Quelle:** Eurostat `nrg_pc_204` (Ursprung Destatis, Preisstatistik); Rohwerte in EUR/kWh, hier × 100 in ct/kWh.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_204/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Gleiche Abgrenzung wie bei der Industrie, damit beide Reihen vergleichbar sind. Mit allen Steuern und Abgaben lag Band DC 2023 bei 40,7 ct/kWh und 2025 bei 38,5 ct/kWh. Datenstand 19.10.2026.

## 29. Unternehmensinsolvenzen (`insolvencies-companies`)
**Definition:** Anzahl der je Jahr beantragten Unternehmensinsolvenzen. Gezählt wird der Zugang nach der ersten Entscheidung des Insolvenzgerichts; enthalten sind eröffnete Verfahren, mangels Masse abgelehnte Anträge und angenommene Schuldenbereinigungspläne. Nicht enthalten: Verbraucherinsolvenzen, Verfahren ehemals Selbstständiger und Nachtragsverfahren.
**Quelle:** Destatis, Insolvenzstatistik, Tabelle 52411 „Insolvenzen nach Jahren“; Pressemitteilung Nr. 085 vom 13.03.2026.
**URL:** https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Unternehmen/Gewerbemeldungen-Insolvenzen/Tabellen/lrins01.html — https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/03/PD26_085_52411.html
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Tiefpunkt 2021 mit 13 993 Verfahren, danach +22,1 % (2023), +22,4 % (2024) und +10,3 % (2025) auf 24 064 – der höchste Wert seit 2014 (24 085). 2020/2021 durch die ausgesetzte Insolvenzantragspflicht und Nachholeffekte verzerrt. Tabellenstand 13.03.2026; die Jahreswerte können von älteren Veröffentlichungen abweichen.

## 30. Auftragseingang Verarbeitendes Gewerbe (`orders-manufacturing`)
**Definition:** Volumenindex des Auftragseingangs (preisbereinigt, in Preisen des Basisjahres 2021) für ausgewählte Wirtschaftszweige des Verarbeitenden Gewerbes, Jahresmittel, 2015 = 100.
**Quelle:** Destatis, Volumenindex des Auftragseingangs (2021=100), Monatswerte aus der Interaktiv-Grafik; Gegenprobe Tabelle kae211.
**URL:** https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Industrie-Verarbeitendes-Gewerbe/_Grafik/_Interaktiv/auftragseingangsindex.html — https://www.destatis.de/DE/Themen/Wirtschaft/Konjunkturindikatoren/Auftragseingang/kae211.html
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Jahreswert = Mittel der kalender- und saisonbereinigten Monatswerte (X13 JDemetra+); die Abweichung zu den Jahresmitteln der Originalwerte liegt 2021–2025 unter 0,5 %. Umbasierung von 2021=100 auf 2015=100 mit Faktor 100/89,22 (Jahresmittel 2015). Chartdaten bis Oktober 2026. Der Index deckt „ausgewählte Wirtschaftszweige“ des Abschnitts C ab, nicht alle Branchen.

## 31. BIP je Einwohner, real (`gdp-per-capita-real`)
**Definition:** Preisbereinigtes (kettengebundenes) BIP je Einwohner in EUR, Preisbasis und Referenzjahr 2015, über alle Jahre konstant.
**Quelle:** Eurostat `nama_10_pc`, Einheit `CLV15_EUR_HAB` („Chain linked volumes (2015), euro per capita“), Ursprung Destatis VGR.
**Datensatz:** GDP and main components per capita – annual data (`nama_10_pc`), Datenstand 07.12.2026.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nama_10_pc/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Eurostat/Destatis veröffentlichen die reale Pro-Kopf-Reihe direkt, eine eigene Division war nicht nötig. Bevölkerungsbasis ist die Jahresdurchschnittsbevölkerung der VGR, **nicht** der 31.12.-Stand; eine eigene Division durch 12411-0001 würde die Konsistenz zur nominalen Reihe zerstören. Rechnerisch implizierte Bevölkerung: 2015 81,3 Mio., 2024 83,5 Mio.
**Kontrolle (nominal ≈ real × Preisindex):** Die nominale Reihe `gdp-per-capita` geteilt durch die reale Reihe ergibt exakt den impliziten BIP-Deflator (2015 = 100): 2020 108,7; 2022 118,4; 2024 130,8; 2025 134,8. Derselbe Wert folgt aus nominalem BIP ÷ realem BIP (`nama_10_gdp`, `CLV15_MEUR`). 2024: reales Pro-Kopf-Wachstum −0,3 % = reales BIP 0,0 % − Bevölkerungswachstum 0,3 %.
**Bruch 2022/23:** Die implizierte Bevölkerung springt von 82,5 Mio. (2022) auf 83,3 Mio. (2023), die Bevölkerungsfortschreibung zeigt nur +0,1 %; der Sprung fällt mit der Umstellung der VGR auf die Zensus-2022-Bevölkerung zusammen (vgl. Notiz zu `gdp-per-capita`). Der Rückgang 2023 (−1,9 %) ist dadurch überzeichnet; ab 2023 ist die Reihe konsistent. 2023–2025 vorläufig.

## 32. BIP je Einwohner in Kaufkraftstandards (`gdp-per-capita-pps`)
**Definition:** Nominales BIP je Einwohner, mit den Kaufkraftparitäten in absolute Kaufkraftstandards (PPS) umgerechnet. 1 PPS entspricht dem EU27-Durchschnitt, Referenz EU27_2020; kein Index auf den EU-Durchschnitt.
**Quelle:** Eurostat `prc_ppp_ind`, `ppp_cat = GDP`, `na_item = EXP_PPS_EU27_2020_HAB` („Real expenditure per inhabitant, in PPS_EU27_2020“).
**Datensatz:** Purchasing power parities, price level indices, nominal and real expenditures (`prc_ppp_ind`), Datenstand 10.07.2025.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/prc_ppp_ind/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Absolute PPS-Werte je Einwohner, PPP-Referenz EU27_2020. Gegenprobe innerhalb derselben Tabelle: nominales BIP je Einwohner (`EXP_EUR_HAB`) ÷ Preisniveauindex (`PLI_EU27_2020`) = PPS-Wert (2024: 50 827 ÷ 1,117 = 45 500). 2024 vorläufig; **2025 noch nicht veröffentlicht** (Datensatz endet 2024), in `de.json` als `null`. Die Absolutwerte beruhen auf einem älteren VGR-Stand als `gdp-per-capita` (2024: 4 305 Mrd. EUR statt 4 386,94 Mrd. EUR); PPPs und Preisniveauindizes sind dieselben wie in `nama_10_pc`.
**Hinweis für die CH-Reihe:** Dieselbe Tabelle enthält die Schweiz (gleiche Filter, `geo = CH`): 2015 46 900; 2020 46 600; 2021 51 600; 2022 57 200; 2023 58 500; 2024 60 000 PPS. DE und CH sind damit auf identischer PPP-Basis (EU27_2020) vergleichbar; `nama_10_pc` enthält die Schweiz **nicht** und scheidet für den DE/CH-Vergleich aus.

---

## Nicht verwendet bzw. nicht verifizierbar
- **GENESIS-Online-Export-API:** Für die Tabellen 42153 (Produktion) und 52411 (Insolvenzen) war die REST-Schnittstelle am 7. Dezember 2026 nicht erreichbar (Timeout). Die Produktionsreihe stammt deshalb aus Eurostat, die Insolvenzzahlen direkt aus der Destatis-Tabelle `lrins01`.
- **Nationaler VPI 2015–2020:** Für den VPI liegt keine frei abrufbare HTML-Jahresreihe 2015–2020 vor (GENESIS nur interaktiv); deshalb durchgängig HVPI.
- **BA-Arbeitslosenquote:** Nicht als eigene Reihe abgerufen; die BA-Statistikseite war zum Abrufzeitpunkt nicht erreichbar (404). Ersatz: Eurostat/ILO-Quote (siehe 5).
- **Umsatzreihen der Teilsektoren:** Keine konsistente 10-Jahres-Reihe aus einer Quelle; stattdessen Beschäftigung (siehe 17–20).
- **2025er Werte für Kohle, Energieimportabhängigkeit und SBS-Beschäftigung:** noch nicht veröffentlicht, in `de.json` als `null` markiert.
- **Schuldenstand in Mrd. EUR:** Nur für 2022–2025 aus Destatis vorhanden; die Quote ist vollständig.
