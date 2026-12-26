# Quellen und Definitionen — Wirtschaftsdaten Deutschland 2015–2025

Abrufdatum für alle Angaben: **6. Dezember 2026**. Alle Werte wurden per Webabruf bei der genannten Primärquelle abgerufen (Destatis, Eurostat, EZB, Deutsche Bundesbank). OECD.Stat, IWF und BMF waren nicht nötig. 2025 ist, soweit nicht anders vermerkt, vorläufig. Für die Kennzahlen 26–39 gilt das Abrufdatum **7. Dezember 2026**; die Kennzahlen 31–38 wurden über die Eurostat-Statistics-API (`format=JSON`) abgerufen, Kennzahl 39 ist daraus berechnet. Für die neuen Kennzahlen 40–42 gilt das Abrufdatum **26. Dezember 2026**; Kennzahl 40 wurde über DBnomics (DESTATIS), die Kennzahlen 41–42 über die GENESIS-Online-API abgerufen.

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

## 33. Strompreis Haushalte inkl. Steuern und Abgaben (`electricity-price-household-incl-taxes`)
**Definition:** Strompreis für Haushalte, Band DC (2 500–4 999 kWh/Jahr), in ct/kWh, mit allen Steuern und Abgaben (`tax = I_TAX`): inklusive Stromsteuer, Umlagen, Konzessionsabgabe, Netzentgelten und Mehrwertsteuer. Jahreswert = ungewichtetes Mittel der beiden Halbjahreswerte.
**Quelle:** Eurostat `nrg_pc_204`, `nrg_cons = KWH2500-4999`, `tax = I_TAX`, `currency = EUR`; Rohwerte in EUR/kWh, hier × 100 in ct/kWh.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_204/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Gegenstück zu `electricity-price-household` (gleiches Band, `tax = X_TAX` = ohne Steuern und Abgaben). Die Dimensionscodes wurden per Metadatenabfrage geprüft: `I_TAX` = „Alle Steuern und Abgaben einbegriffen“ (inklusiv), `X_TAX` = „Ohne Steuern und Abgaben“ (exklusiv). Datenstand 19.10.2026. **CH-Vergleich:** Die ElCom-Reihe enthält alle Abgaben, aber keine Mehrwertsteuer; `I_TAX` enthält die deutsche MwSt und liegt dadurch rund 19 % über der ElCom-Abgrenzung. Steuer- und abgabengleich ist die Reihe `electricity-price-household-vat-only` (Eurostat `X_VAT`, siehe 36): 2025 32,38 ct/kWh, `I_TAX` 38,52 ct/kWh gegenüber 29,0 Rp./kWh (ElCom, exkl. MwSt).

## 34. Strompreis Industrie inkl. Steuern und Abgaben (`electricity-price-industry-incl-taxes`)
**Definition:** Strompreis für nicht-häusliche Verbraucher, Band IC (500–1 999 MWh/Jahr), in ct/kWh, mit allen Steuern und Abgaben (`tax = I_TAX`, u. a. Stromsteuer und Umlagen). Jahreswert = ungewichtetes Mittel der beiden Halbjahreswerte.
**Quelle:** Eurostat `nrg_pc_205`, `nrg_cons = MWH500-1999`, `tax = I_TAX`, `currency = EUR`; × 100 in ct/kWh.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_205/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Gegenstück zu `electricity-price-industry`, das Band ID (2 000–19 999 MWh) ohne Steuern führt; die bestehende Reihe bleibt unverändert. **Nicht bandgleich:** Die Differenz zur bestehenden Reihe enthält neben Steuern und Abgaben den Band-Effekt. Gegenprobe innerhalb der Tabelle: Band ID mit `I_TAX` kostet 2023 25,41 ct/kWh, Band IC mit `I_TAX` 26,81 ct/kWh – Band-Effekt rund 1,4 ct/kWh, der Rest Steuern und Abgaben. Datenstand 19.10.2026.

## 35. Aktive Unternehmen (`companies-count`)
**Definition:** Anzahl aktiver Unternehmen (wirtschaftliche Einheiten mit Umsatz und/oder Beschäftigten) in Deutschland, Jahresbestand, ohne Abgrenzung nach Grössenklasse (`size_emp = TOTAL`). Gezählt werden Unternehmen im Sinne der Unternehmensstatistik, **nicht** Rechtliche Einheiten des Unternehmensregisters; ein Unternehmen kann mehrere rechtliche Einheiten umfassen.
**Quelle:** Eurostat Strukturstatistik (SBS), Ursprung Destatis: 2015–2020 `sbs_sc_sca_r2`, `indic_sb = V11110` („Unternehmen – Anzahl“), Aggregat `B-N_S95_X_K` (gewerbliche Wirtschaft; ohne Finanz- und Versicherungsdienstleistungen); 2021–2024 `sbs_sc_ovw`, `indic_sbs = ENT_NR`, Aggregat `B-S_X_O_S94` (Industrie, Bau, Marktleistungen; ohne öffentliche Verwaltung, Sozialversicherung, Interessenvertretungen und Kirchen). Gegenprobe 2021–2024 mit `sbs_ovw_act`, `ENT_NR`: identische Werte.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table?lang=de — https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_sca_r2/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** **Bruch 2021:** Die SBS-Revision stellt auf die registerbasierte Grundgesamtheit um und ändert das Aggregat; der Sprung 2020→2021 von 2 485 804 auf 3 154 683 (+26,9 %) ist überwiegend definitorisch. Trendaussagen nur innerhalb von 2015–2020 bzw. 2021–2024 zulässig; für die Insolvenznormalisierung ist der Bruch zu beachten. Abgrenzung: Berichtsjahr, kein Tagesstichtag (das Unternehmensregister stellt dagegen auf einen Jahresbestand ab); Datenstand 30.09.2026. **2025 `null`:** SBS noch nicht veröffentlicht; das Unternehmensregister weist für 2025 einmalig 3 431 452 **Rechtliche Einheiten** aus (WZ 2025), eine andere Abgrenzung, deshalb nicht angehängt. **Grössenordnung:** Unternehmensregister 2024: 3 356 000 Unternehmen (B–N, P–S) gegenüber 3 236 281 in der SBS-Reihe. **Gegenprobe:** `sbs_na_sca_r2`, `V11110` liefert dieselben Werte, einzig 2015 um 11 Einheiten tiefer (2 408 341).

**Konsistenz-Kontrolle (Strompreise, ct/kWh):** Die inklusiven Reihen liegen in jedem Jahr über den exklusiven.

| Jahr | Haushalt `I_TAX` | Haushalt `X_TAX` | Differenz | Industrie `I_TAX` (IC) | Industrie `X_TAX` (ID) | Differenz |
|---|---|---|---|---|---|---|
| 2015 | 29,49 | 14,29 | +15,20 | 19,70 | 6,96 | +12,74 |
| 2016 | 29,73 | 13,85 | +15,88 | 19,66 | 6,74 | +12,92 |
| 2017 | 30,48 | 13,86 | +16,62 | 19,88 | 6,37 | +13,51 |
| 2018 | 29,94 | 13,79 | +16,15 | 19,77 | 6,36 | +13,41 |
| 2019 | 29,83 | 13,97 | +15,86 | 20,13 | 6,70 | +13,43 |
| 2020 | 30,25 | 14,41 | +15,84 | 21,81 | 7,19 | +14,62 |
| 2021 | 32,14 | 15,79 | +16,35 | 22,69 | 8,16 | +14,53 |
| 2022 | 33,18 | 21,16 | +12,02 | 25,70 | 15,85 | +9,85 |
| 2023 | 40,73 | 29,28 | +11,45 | 26,81 | 17,98 | +8,83 |
| 2024 | 39,47 | 28,02 | +11,45 | 28,16 | 17,79 | +10,37 |
| 2025 | 38,52 | 26,12 | +12,40 | 27,34 | 16,06 | +11,28 |

**Plausibilität:** Beim Haushalt entspricht die Differenz bis 2021 (15,2–16,6 ct) der Stromsteuer (2,05 ct) und den Umlagen/Abgaben (rund 8–11 ct) plus 19 % MwSt; ab 2022 sinkt sie auf 11,5–12,4 ct, im Einklang mit dem Wegfall der EEG-Umlage zum 1. Juli 2022 (Finanzierung aus dem Bundeshaushalt). Gegenprobe: `I_TAX` ÷ `X_VAT` = 1,19 in den Jahren mit regulärem MwSt-Satz; 2020 nur 1,17 wegen der befristeten Senkung auf 16 %. Bei der Industrie enthält die Differenz (8,8–14,6 ct) zusätzlich den Band-Effekt von rund 1,4 ct (ID günstiger als IC) sowie branchenspezifische Entlastungen bei Stromsteuer und Umlagen.

## 36. Strompreis Haushalte ohne MwSt. (`electricity-price-household-vat-only`)
**Definition:** Strompreis für Haushalte, Band DC (2 500–4 999 kWh/Jahr), in ct/kWh, mit allen Steuern und Abgaben, aber ohne Mehrwertsteuer und andere erstattungsfähige Steuern (`tax = X_VAT`). Jahreswert = ungewichtetes Mittel der beiden Halbjahreswerte.
**Quelle:** Eurostat `nrg_pc_204`, `nrg_cons = KWH2500-4999`, `tax = X_VAT`, `currency = EUR`; Rohwerte in EUR/kWh, × 100 in ct/kWh.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_204/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Dies ist die eigentliche DE/CH-Vergleichsreihe: Die ElCom-Reihe enthält Netznutzung, Energie, Abgaben an die Gemeinwesen und den Netzzuschlag, aber keine MwSt. Gegenprobe: `X_VAT` × 1,19 ≈ `I_TAX` in den Jahren mit regulärem MwSt-Satz (2020 rund 1,17 wegen der befristeten Senkung auf 16 %); der Unterschied zur Reihe `electricity-price-household-incl-taxes` ist damit allein die MwSt. 2025: 32,38 ct/kWh gegenüber 29,0 Rp./kWh (ElCom, exkl. MwSt). Datenstand 19.10.2026.

## 37. Strompreis Industrie ohne MwSt. (`electricity-price-industry-vat-only`)
**Definition:** Strompreis für nicht-häusliche Verbraucher, Band IC (500–1 999 MWh/Jahr), in ct/kWh, ohne Mehrwertsteuer, mit allen übrigen Steuern und Abgaben (`tax = X_VAT`). Jahreswert = ungewichtetes Mittel der beiden Halbjahreswerte.
**Quelle:** Eurostat `nrg_pc_205`, `nrg_cons = MWH500-1999`, `tax = X_VAT`, `currency = EUR`; × 100 in ct/kWh.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_205/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Gegenstück zu `electricity-price-industry-incl-taxes` (gleiches Band IC); die bestehenden Reihen bleiben unverändert. **Achtung:** Eurostat definiert `X_VAT` als „ohne MwSt. und erstattungsfähige Steuern und Abgaben“; bei Industriekunden sind einzelne Abgaben erstattungsfähig. Das Verhältnis `I_TAX` ÷ `X_VAT` liegt 2015–2018 bei 1,31 und 2024/2025 bei 1,20, also über dem reinen MwSt-Faktor 1,19. Die Reihe nähert die ElCom-Abgrenzung (alle Abgaben, exkl. MwSt) daher nur an; bandgleich ist sie mit `electricity-price-industry` nicht (dort Band ID). Datenstand 19.10.2026.

**Konsistenz-Kontrolle (X_VAT, ct/kWh):** Es muss gelten `X_TAX` < `X_VAT` < `I_TAX`; die Bedingung hält in jedem Jahr und für beide Bänder (Haushalt DC, Industrie IC).

| Jahr | Haushalt `X_TAX` | Haushalt `X_VAT` | Haushalt `I_TAX` | Industrie `X_TAX` (IC) | Industrie `X_VAT` (IC) | Industrie `I_TAX` (IC) |
|---|---|---|---|---|---|---|
| 2015 | 14,29 | 24,78 | 29,49 | 8,11 | 15,01 | 19,70 |
| 2016 | 13,85 | 24,99 | 29,73 | 7,91 | 14,99 | 19,66 |
| 2017 | 13,86 | 25,61 | 30,48 | 7,74 | 15,17 | 19,88 |
| 2018 | 13,79 | 25,16 | 29,94 | 7,76 | 15,08 | 19,77 |
| 2019 | 13,97 | 25,07 | 29,83 | 7,87 | 15,83 | 20,13 |
| 2020 | 14,41 | 25,78 | 30,25 | 8,67 | 18,00 | 21,81 |
| 2021 | 15,79 | 27,01 | 32,14 | 9,38 | 18,37 | 22,69 |
| 2022 | 21,16 | 27,89 | 33,18 | 16,47 | 20,94 | 25,70 |
| 2023 | 29,28 | 34,23 | 40,73 | 18,97 | 21,84 | 26,81 |
| 2024 | 28,02 | 33,17 | 39,47 | 19,93 | 23,44 | 28,16 |
| 2025 | 26,12 | 32,38 | 38,52 | 18,28 | 22,73 | 27,34 |

**Plausibilität:** Beim Haushalt ist `X_VAT` − `X_TAX` bis 2021 (10,5–11,8 ct) die Summe aus Stromsteuer, Umlagen und Abgaben; ab 2022 schrumpft sie auf 5,0–6,7 ct, weil die EEG-Umlage wegfiel. `I_TAX` − `X_VAT` (4,5–6,5 ct) ist die MwSt und entspricht 19 % des Nettopreises (2020 wegen der befristeten Senkung auf 16 % nur 4,47 ct). Bei der Industrie ist `I_TAX` − `X_VAT` grösser als die reine MwSt (2015 4,69 ct gegenüber 2,85 ct), weil `X_VAT` zusätzlich erstattungsfähige Abgaben ausschliesst.

## 38. Bevölkerung (`population`)
**Definition:** Jahresdurchschnittsbevölkerung Deutschlands (Bevölkerungsdurchschnitt insgesamt) in Personen.
**Quelle:** Eurostat `demo_gind`, `indic_de = AVG` („Bevölkerungsdurchschnitt – insgesamt“), Ursprung Destatis Bevölkerungsfortschreibung.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026.
**Besonderheiten:** Jahresdurchschnitt statt 1.1.-Stichtag, weil die Insolvenzzahlen Jahreswerte sind. 2025 ist die letzte verfügbare Fortschreibung (83 522 129; Datenstand 26.11.2026). **Zensus 2022:** Der Zensus (Stichtag 15.05.2022) ergab 82,7 Mio. Einwohner; die Fortschreibung wurde entsprechend korrigiert. Deshalb liegt die Bevölkerung am 1.1.2023 um 118 623 unter dem 1.1.2022, und die Jahresdurchschnitte 2021–2023 stagnieren (83,20 → 83,18 → 83,29 Mio.). **Verwendung:** ausschliesslich Normalisierung der Insolvenzen je 100 000 Einwohner; sie ersetzt die Unternehmenszahl, deren Reihe 2021 bricht. **Kontrolle:** 2015 81,69 Mio., 2025 83,52 Mio. (+2,2 %); die VGR-Bevölkerung aus `gdp-per-capita-real` (2015 81,3 Mio., 2024 83,5 Mio.) weicht leicht ab und wird nicht verwendet.

## 39. Strompreis Industrie, alle Abgaben ohne MwSt. (`electricity-price-industry-levies-no-vat`)
**Definition:** Strompreis für nicht-häusliche Verbraucher, Band IC (500–1 999 MWh/Jahr), in ct/kWh, mit allen Steuern und Abgaben, aber ohne Mehrwertsteuer. Das ist die Abgrenzung der CH-ElCom-Reihe `electricity-price-industry` (C4, inkl. aller Abgaben, exkl. MwSt).
**Herleitung:** Rechenprodukt, keine Eurostat-Dimension. Basis sind die ungerundeten Halbjahreswerte von `nrg_pc_205`, `nrg_cons = MWH500-1999`, `tax = I_TAX`, `currency = EUR` (Quelle der Reihe `electricity-price-industry-incl-taxes`), × 100 in ct/kWh. Je Halbjahr wird die MwSt herausgerechnet, dann wird gemittelt: `p = 0,5 · [p_S1/(1+u_S1) + p_S2/(1+u_S2)]`.
**MwSt-Sätze:** 2015–2019 und 2021–2025 je 19 %; 2020 S1 19 %, S2 16 % (befristete Senkung vom 1. Juli bis 31. Dezember 2020).
**Quelle:** Eurostat `nrg_pc_205` (`I_TAX`) und gesetzlicher MwSt-Satz; eigene Division. Primärquelle der Zahlen ist allein die Eurostat-Reihe.
**URL:** https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_205/default/table?lang=de
**Abrufdatum:** 7. Dezember 2026 (Basis-Datenstand 19.10.2026).
**2020-Sonderfall:** Gewählt wird die halbjahrweise Division (für 2020 entspricht das dem Faktor 1,175); sie ergibt 18,56 ct/kWh. Die Alternative, den Jahreswert durch 1,19 zu teilen, ergäbe 18,32 ct/kWh (aus den ungerundeten Halbjahreswerten); das wäre um 0,24 ct bzw. 1,3 % **zu niedrig** (Unterzeichnung), nicht zu hoch: Ein zu grosser Divisor entfernt zu viel MwSt.
**Warnung:** Die Reihe ist ein Rechenprodukt und übernimmt alle Revisionen und Rundungen der I_TAX-Reihe; sie setzt voraus, dass die MwSt vollständig im Bruttopreis steckt und den einzigen Unterschied zur Nettoabgrenzung bildet. Sie ist keine amtlich veröffentlichte Eurostat-Reihe.
**Warum nicht `X_VAT`:** `X_VAT` schliesst neben der MwSt auch erstattungsfähige Steuern und Abgaben aus. Das Verhältnis `I_TAX` ÷ `X_VAT` liegt 2015–2018 bei 1,31 und 2024/2025 bei 1,20 statt 1,19 (siehe 37, Zeile 216); `X_VAT` ist daher keine reine MwSt-Bereinigung und als ElCom-Basis ungeeignet.

**Konsistenz-Kontrolle (ct/kWh):** Die neue Reihe muss zwischen `X_VAT` und `I_TAX` liegen; die Bedingung hält in jedem Jahr.

| Jahr | `X_VAT` (IC) | neue Reihe | `I_TAX` (IC) |
|---|---|---|---|
| 2015 | 15,01 | 16,55 | 19,70 |
| 2016 | 14,99 | 16,52 | 19,66 |
| 2017 | 15,17 | 16,71 | 19,88 |
| 2018 | 15,08 | 16,61 | 19,77 |
| 2019 | 15,83 | 16,91 | 20,13 |
| 2020 | 18,00 | 18,56 | 21,81 |
| 2021 | 18,37 | 19,06 | 22,69 |
| 2022 | 20,94 | 21,60 | 25,70 |
| 2023 | 21,84 | 22,53 | 26,81 |
| 2024 | 23,44 | 23,66 | 28,16 |
| 2025 | 22,73 | 22,97 | 27,34 |

**Plausibilität:** `I_TAX` − neue Reihe ist die MwSt (2025: 4,37 ct = 19 % von 22,97); neue Reihe − `X_VAT` sind die erstattungsfähigen Abgaben, die Eurostat aus `X_VAT` ausschliesst (2015: 1,54 ct; 2024/2025: 0,22–0,24 ct).

---

## 40. Außenhandel nach SITC-Gruppen (`export-share-*`, `import-share-*`, `trade-balance`)
**Definition:** Anteil der SITC-Warengruppen an den gesamten Warenausfuhren bzw. -einfuhren (Wert) in %. Gruppen: Lebensmittel/Landwirtschaft = SITC 00–09 (Abschnitt 0), 11–12 (Abschnitt 1) und 41–43 (Abschnitt 4); Chemie = 51–59; Metalle inkl. Gold = 67–69 plus 97; Maschinen/Elektronik = 71–77; Fahrzeuge = 78–79; übrige = Rest (SITC 2, 3, 6 ohne 67–69, 8 und 9 ohne 97). Handelsbilanz = Ausfuhr minus Einfuhr von Waren in Mrd. EUR.
**Quelle:** Destatis, Außenhandel: Aus- und Einfuhr nach SITC, Datenbank-Tabellen `51000BJ410` (SITC 1-Steller) und `51000BJ420` (SITC 2-Steller), Datenstand 20.11.2026; Gegenprobe der Summen mit GENESIS-Online `51000-0001` (Jahreswerte Ausfuhr/Einfuhr Wert), Datenstand 20.11.2026. Abruf 26.12.2026 über die DBnomics-API (Provider DESTATIS). Die Tabelle `51000-0005` ist die dreistellige Warensystematik (SITC 3-Steller) und nicht die Quelle der 1-/2-Steller-Gruppen.
**URL:** https://db.nomics.world/DESTATIS/51000BJ410 — https://db.nomics.world/DESTATIS/51000BJ420 — https://genesis.destatis.de/datenbank/online/statistic/51000/table/51000-0001
**Berechnung/Kontrolle:** Werte in Tsd. EUR; Anteile = Gruppe ÷ Total × 100, auf 0,1 % gerundet; „übrige“ = 100 − Summe der gerundeten Gruppen. Gegenprobe: Summe der SITC-1-Steller (`51000BJ410`) ergibt in jedem Jahr 2015–2025 exakt den Totalwert aus `51000-0001` (z. B. 2025 Ausfuhr 1 572 329 297 Tsd. EUR, Einfuhr 1 374 391 461 Tsd. EUR). Die 2-Steller-Werte (`51000BJ420`) summieren sich ebenfalls auf diese Totale. 2025: Handelsbilanz 197,9 Mrd. EUR (2024: 233,1 Mrd. EUR).
**Abgrenzung SITC vs. CPA (Schweiz):** Deutschland gruppiert nach SITC, die Schweiz nach CPA. Die 1-Steller-Tabelle SITC-Abschnitt 7 kombiniert Maschinen und Fahrzeuge; deshalb sind Maschinen (71–77) und Fahrzeuge (78–79) aus den 2-Stellern getrennt. SITC-Abschnitt 6 umfasst auch Textilien, Papier und Mineralerzeugnisse; als Metalle zählen hier nur 67–69, Gold ist SITC 97 (Abschnitt 9). Deutschland hat keine separate Uhren-Gruppe (SITC 8/übrige); die Schweiz führt Uhren als eigene CPA-Gruppe. Chemie ist SITC 5 (alle chemischen Erzeugnisse), die CH-Gruppe ist CPA „Chemie und Pharma“. Lebensmittel umfassen SITC 0+1+4 (inkl. Getränke, Tabak, Öle/Fette), die CH-Gruppe nur „Nahrungs-, Futter- und Genussmittel“. Die Gruppen sind daher nur angenähert vergleichbar.
**Hinweis:** Nur Warenhandel, keine Dienstleistungen; Handelsbilanz in Mrd. EUR (DE) bzw. Mrd. CHF (CH) ist nicht niveauvergleichbar. Abruf 26.12.2026.

## 41. Beschäftigung nach Wirtschaftsbereichen (`employment-wz-*`, % der Erwerbstätigen)
**Definition:** Erwerbstätige im Inland (Inlandskonzept), Jahresdurchschnitt, in 1 000 Personen, nach WZ 2008 Abschnitten; Anteil an allen Erwerbstätigen (Summe der Abschnitte A–T). Gruppen: Industrie = B+C; Bau = F; Handel und Verkehr = G+H; Gastgewerbe = I; Information und Kommunikation = J; Finanzen und Versicherungen = K; Gesundheit und Sozialwesen = Q; Öffentliche Verwaltung = O; übrige = A, D, E, L, M, N, P, R, S, T.
**Quelle:** Destatis, VGR des Bundes – Erwerbstätige: Deutschland, Jahre, Wirtschaftsbereiche, GENESIS-Online 81000-0123, Datenstand 20.11.2026; Abruf 26.12.2026 über die GENESIS-API.
**URL:** https://genesis.destatis.de/datenbank/online/statistic/81000/table/81000-0123
**Berechnung/Kontrolle:** Anteile = Abschnitt ÷ Summe A–T × 100, auf 0,1 % gerundet; „übrige“ = 100 − Summe der gerundeten Gruppen. Summe A–T 2025: 45 878 Tsd. Personen (Deckung mit der Destatis-Tabelle „Erwerbstätige und Arbeitnehmer nach Wirtschaftsbereichen (Inlandskonzept)"); 2015: 43 137 Tsd.
**Abgrenzung:** Die bestehenden Reihen `employment-share-*` (Eurostat-Arbeitskräfteerhebung, 15–64 Jahre) bleiben unverändert daneben bestehen; diese neue Reihe ist die Erwerbstätigenrechnung der VGR (Inlandskonzept, alle Altersgruppen) und umfasst die Abschnitte B+C getrennt statt B–E. 2025 = Jahresdurchschnitt, vorläufig. Abruf 26.12.2026.

## 42. Steuerbare Umsätze nach Wirtschaftszweigen (`vat-turnover-*`, Mrd. EUR) und kein Branchen-Steueraufkommen
**Definition:** Steuerbarer Umsatz der Umsatzsteuerstatistik (Veranlagungen): Lieferungen und Leistungen (Inhalt `STR042`, ohne innergemeinschaftliche Erwerbe), in Tsd. EUR → Mrd. EUR, nach WZ 2008 Abschnitten. Gruppen: Landwirtschaft = A; Industrie = B+C; Bau = F; Handel und Verkehr = G+H; Gastgewerbe = I; Information und Kommunikation = J; Finanzen und Immobilien = K+L; Gesundheit und Sozialwesen = Q; übrige = D, E, M, N, O, P, R, S. Total = alle Steuerpflichtigen (`%TOTAL%`).
**Quelle:** Destatis, Umsatzsteuerstatistik (Veranlagungen), „Umsatzsteuerpflichtige, Steuerbarer Umsatz, Umsatzsteuer (Veranlagungen): Deutschland, Jahre, Wirtschaftszweige (WZ2008 1-5-Steller Hierarchie)", GENESIS-Online 73321-0002; Berichtsjahr 2022 publiziert 20.10.2026; Abruf 26.12.2026 über die GENESIS-API.
**URL:** https://genesis.destatis.de/datenbank/online/statistic/73321/table/73321-0002
**Periodizität/Lücken:** Jährlich; letzte verfügbare Veranlagungsperiode ist 2022 (Verzug rund vier Jahre), **2023–2025 sind noch nicht veröffentlicht** (`null`). Kontrolle: Total 2022 = 9 170 188 733 Tsd. EUR = 9 170,2 Mrd. EUR; der Statistische Bericht „Umsatzsteuerstatistik (Veranlagungen) 2022" nennt 9 170 188,73 Mio. EUR Lieferungen und Leistungen. Abschnitt O (Öffentliche Verwaltung) ist in der Veranlagungsstatistik nicht belegt (Status `-`); er geht in die Restgröße „übrige" ein. 2015: 6 208,2 Mrd. EUR; 2022: 9 170,2 Mrd. EUR.
**Bruch 2021:** Ab dem Berichtsjahr 2021 werden die steuerfreien Bank- und Versicherungsumsätze ohne Vorsteuerabzug nicht mehr gelöscht, sondern den Lieferungen und Leistungen zugerechnet (Destatis, Qualitätsbericht Umsatzsteuerstatistik (Voranmeldungen) 2024, Hinweis ab Berichtsjahr 2021; Methodenhinweise der Statistischen Landesämter für die Veranlagungen). Dadurch springt WZ K 2020→2021 von 87,9 auf 801,3 Mrd. EUR; K+L steigt von 288,6 auf 1 016,4 Mrd. EUR (und 2022 auf 937,6 Mrd. EUR). Vorjahresvergleiche über 2021 hinweg sind nur eingeschränkt zulässig.
**Abgrenzung:** Steuerbarer Umsatz ist die Bemessungsgrundlage, keine Steuereinnahme; Umsätze und Steuerbeträge je Branche sind nicht mit dem Aufkommen der Einkommen- oder Körperschaftsteuer gleichzusetzen. Ein amtliches jährliches Branchen-Steueraufkommen (Gewinn-/Einkommensteuer der Unternehmen nach Wirtschaftszweigen) existiert in Deutschland nicht: Destatis weist die Steuereinnahmen nur nach Steuerarten und Gebietskörperschaften aus; die Umsatzsteuerstatistik enthält nur Umsätze und Umsatzsteuer, keine allgemeine Ertragsteuer-Branchenreihe. Deshalb erhält Deutschland keine Reihe `tax-dbst-*`; die Sektion «Steuern nach Sektor» zeigt für Deutschland nur die steuerbaren Umsätze. Abruf 26.12.2026.

## 43. Metall- und Chemiegruppe im Detail sowie Top-10-Warenpositionen 2025 (`metals-detail-*`, `chem-detail-*`)

**Definition Metallgruppe:** Anteile an der SITC-Metallgruppe (SITC 67 + 68 + 69 + 97) in %, getrennt nach Ausfuhren (`WERTA`, Tabellen 51000BJ410/51000BJ420/51000BJ430) und Einfuhren (`WERTE`). Gold = SITC 97 (Gold, nicht monetär); Silber/Platin = SITC 681 (3-Steller aus 51000BJ430); Eisen und Stahl = SITC 67; Aluminium und Buntmetalle = SITC 68 ohne 681; übrige Metallwaren = SITC 69. Anteile auf 0,1 % gerundet; die letzte Gruppe trägt die Rundungsdifferenz; Summe 100 %.
**Definition Chemiegruppe:** Anteile an SITC 5 in %: Pharma = SITC 54 (Medizinische und pharmazeutische Erzeugnisse); übrige Chemie = SITC 5 ohne 54 (51–53 und 55–59). Summe 100 %.
**Quelle:** Destatis, Außenhandel nach SITC, Tabellen 51000BJ410 (1-Steller), 51000BJ420 (2-Steller), 51000BJ430 (3-Steller), Totale 51000-0001; Abruf 26.12.2026 über die DBnomics-API (Provider DESTATIS). Abgrenzung wie Abschnitt 40; kein KN-Bezug in der DE-Reihe.
**Kontrolle:** SITC 2-Steller 2015/2020/2025 ergeben für SITC 67+68+69+97 eine Metallgruppe von 87,3 / 92,5 / 125,6 Mrd. EUR (Ausfuhren) bzw. 79,0 / 83,0 / 115,5 Mrd. EUR (Einfuhren); SITC 5 umfasst 188,9 / 213,5 / 268,8 Mrd. EUR (Ausfuhren) bzw. 125,9 / 149,5 / 190,9 Mrd. EUR (Einfuhren). Die Gruppenanteile in `metals-detail-*`/`chem-detail-*` summieren sich je Jahr und Richtung auf 100 %.
**Top-10-Warenpositionen 2025:** Deutschland-Tabellen im Abschnitt «Außenhandel: Waren»; zehn grösste SITC-2-Steller (`51000BJ420`, Werte `WERTA`/`WERTE` 2025), deutsche Warennamen aus der Destatis-Variablenbeschreibung zu Tabelle 51000-0005; Anteil an den gesamten Warenausfuhren bzw. -einfuhren 2025 (Totale 51000-0001: 1 572,3 Mrd. EUR Ausfuhren, 1 374,4 Mrd. EUR Einfuhren). Werte in Mrd. EUR auf 1 Dezimale, Anteile auf 0,1 % gerundet. Bewusste Abgrenzung: SITC-2-Steller statt KN-8 wie in der Schweiz; die Positionen sind daher gröber und nicht mit den CH-KN-Positionen deckungsgleich. Abruf 26.12.2026.

## Nicht verwendet bzw. nicht verifizierbar
- **Bevölkerung am 1.1.:** `demo_pjan` liefert 2015–2026 (2015: 81 197 537; 2026: 83 467 117), wurde aber zugunsten des Jahresdurchschnitts (`demo_gind`, `AVG`) verworfen, weil die Insolvenzzahlen Jahreswerte sind.
- **GENESIS-Online-Export-API:** Für die Tabellen 42153 (Produktion), 52111 (Unternehmensregister) und 52411 (Insolvenzen) war die REST-Schnittstelle am 7. Dezember 2026 nicht erreichbar (Timeout; die Online-Datenbank ist eine reine JavaScript-Oberfläche). Die Produktionsreihe stammt deshalb aus Eurostat, die Insolvenzzahlen direkt aus der Destatis-Tabelle `lrins01`, die Unternehmenszahl aus der Eurostat-SBS.
- **Nationaler VPI 2015–2020:** Für den VPI liegt keine frei abrufbare HTML-Jahresreihe 2015–2020 vor (GENESIS nur interaktiv); deshalb durchgängig HVPI.
- **BA-Arbeitslosenquote:** Nicht als eigene Reihe abgerufen; die BA-Statistikseite war zum Abrufzeitpunkt nicht erreichbar (404). Ersatz: Eurostat/ILO-Quote (siehe 5).
- **Umsatzreihen der Teilsektoren:** Keine konsistente 10-Jahres-Reihe aus einer Quelle; stattdessen Beschäftigung (siehe 17–20).
- **2025er Werte für Kohle, Energieimportabhängigkeit, SBS-Beschäftigung und Unternehmenszahl:** noch nicht veröffentlicht, in `de.json` als `null` markiert.
- **Unternehmensregister-Jahresreihe:** Die Destatis-HTML-Tabellen des Unternehmensregisters zeigen nur den aktuellen Berichtsstand (2024: 3 356 000 Unternehmen; 2025: 3 431 452 Rechtliche Einheiten, WZ 2025), keine Jahresreihe 2015–2025. Eine Zeitreihe wäre nur über GENESIS 52111 verfügbar, das am Abruftag nicht erreichbar war; deshalb die SBS-Reihe über Eurostat.
- **Schuldenstand in Mrd. EUR:** Nur für 2022–2025 aus Destatis vorhanden; die Quote ist vollständig.
