"use strict";

/* ---------- Konstanten ---------- */

const YEARS = Array.from({ length: 11 }, (_, index) => 2015 + index);

const COLOR = {
  de: "#1f3a6e",
  ch: "#b4232a",
  text: "#2c3442",
  muted: "#687283",
  grid: "rgba(24, 36, 56, 0.07)",
  zero: "rgba(24, 36, 56, 0.3)"
};

const SECTOR_COLORS = {
  de: ["#1f3a6e", "#6e89b6", "#c4d2e6"],
  ch: ["#b4232a", "#d97a80", "#f0c9cc"]
};

const SECTOR_LABELS = ["Landwirtschaft", "Industrie inkl. Bau", "Dienstleistungen"];

const SECTOR_IDS = {
  de: ["gva-share-agriculture", "gva-share-industry", "gva-share-services"],
  ch: ["gva-agriculture", "gva-industry", "gva-services"]
};

const TRADE_COLORS = {
  de: ["#0f2347", "#1f3a6e", "#2f5597", "#4b74b8", "#6e8fc9", "#93afda", "#b7c9e8"],
  ch: ["#6e1218", "#8f1a21", "#b4232a", "#c94a50", "#d97a80", "#e6a1a5", "#f0c9cc"]
};

const EMPLOYMENT_COLORS = {
  de: ["#0f2347", "#1f3a6e", "#2f5597", "#4b74b8", "#6e8fc9", "#93afda", "#b7c9e8", "#cbd8ee", "#dde5f4"],
  ch: ["#6e1218", "#8f1a21", "#b4232a", "#c94a50", "#d97a80", "#e6a1a5", "#f0c9cc", "#f3d6d8", "#f7e6e8"]
};

const TRADE_GROUPS = {
  export: {
    ch: [
      ["export-share-food", "Lebensmittel"],
      ["export-share-pharma-chem", "Chemie und Pharma"],
      ["export-share-metals", "Metalle inkl. Gold"],
      ["export-share-machinery", "Maschinen und Elektronik"],
      ["export-share-vehicles", "Fahrzeuge"],
      ["export-share-watches", "Uhren"],
      ["export-share-other", "Übrige"]
    ],
    de: [
      ["export-share-food", "Lebensmittel und Landwirtschaft"],
      ["export-share-pharma-chem", "Chemie"],
      ["export-share-metals", "Metalle inkl. Gold"],
      ["export-share-machinery", "Maschinen und Elektronik"],
      ["export-share-vehicles", "Fahrzeuge"],
      ["export-share-other", "Übrige"]
    ]
  },
  import: {
    ch: [
      ["import-share-food", "Lebensmittel"],
      ["import-share-pharma-chem", "Chemie und Pharma"],
      ["import-share-metals", "Metalle inkl. Gold"],
      ["import-share-machinery", "Maschinen und Elektronik"],
      ["import-share-vehicles", "Fahrzeuge"],
      ["import-share-watches", "Uhren"],
      ["import-share-other", "Übrige"]
    ],
    de: [
      ["import-share-food", "Lebensmittel und Landwirtschaft"],
      ["import-share-pharma-chem", "Chemie"],
      ["import-share-metals", "Metalle inkl. Gold"],
      ["import-share-machinery", "Maschinen und Elektronik"],
      ["import-share-vehicles", "Fahrzeuge"],
      ["import-share-other", "Übrige"]
    ]
  }
};

const EMPLOYMENT_GROUPS = {
  ch: [
    ["employment-noga-industry", "Industrie"],
    ["employment-noga-construction", "Bau"],
    ["employment-noga-trade-transport", "Handel und Verkehr"],
    ["employment-noga-hospitality", "Gastgewerbe"],
    ["employment-noga-ict", "Information und Kommunikation"],
    ["employment-noga-finance", "Finanzen und Versicherungen"],
    ["employment-noga-health", "Gesundheit und Sozialwesen"],
    ["employment-noga-public", "Öffentliche Verwaltung"],
    ["employment-noga-other", "Übrige"]
  ],
  de: [
    ["employment-wz-industry", "Industrie"],
    ["employment-wz-construction", "Bau"],
    ["employment-wz-trade-transport", "Handel und Verkehr"],
    ["employment-wz-hospitality", "Gastgewerbe"],
    ["employment-wz-ict", "Information und Kommunikation"],
    ["employment-wz-finance", "Finanzen und Versicherungen"],
    ["employment-wz-health", "Gesundheit und Sozialwesen"],
    ["employment-wz-public", "Öffentliche Verwaltung"],
    ["employment-wz-other", "Übrige"]
  ]
};

const VAT_COLORS = {
  de: ["#0f2347", "#1f3a6e", "#2f5597", "#4b74b8", "#6e8fc9", "#93afda", "#b7c9e8", "#cbd8ee", "#dde5f4"],
  ch: ["#6e1218", "#8f1a21", "#b4232a", "#c94a50", "#d97a80", "#e6a1a5", "#f0c9cc", "#f3d6d8", "#f7e6e8"]
};

const VAT_GROUPS = {
  ch: [
    ["vat-turnover-agriculture", "Landwirtschaft"],
    ["vat-turnover-industry", "Industrie"],
    ["vat-turnover-construction", "Bau"],
    ["vat-turnover-trade-transport", "Handel und Verkehr"],
    ["vat-turnover-hospitality", "Gastgewerbe"],
    ["vat-turnover-ict", "Information und Kommunikation"],
    ["vat-turnover-finance-realestate", "Finanzen/Immobilien/Unternehmensdienste"],
    ["vat-turnover-professional-services", "Freiberufliche/technische Dienste"],
    ["vat-turnover-other", "Übrige (inkl. Energie/Gesundheit)"]
  ],
  de: [
    ["vat-turnover-agriculture", "Landwirtschaft"],
    ["vat-turnover-industry", "Industrie"],
    ["vat-turnover-construction", "Bau"],
    ["vat-turnover-trade-transport", "Handel und Verkehr"],
    ["vat-turnover-hospitality", "Gastgewerbe"],
    ["vat-turnover-ict", "Information und Kommunikation"],
    ["vat-turnover-finance-realestate", "Finanzen und Immobilien"],
    ["vat-turnover-health", "Gesundheit und Sozialwesen"],
    ["vat-turnover-other", "Übrige"]
  ]
};

const METALS_DETAIL_COLORS = {
  de: ["#d4a017", "#94a3b8", "#0f2347", "#2f5597", "#93afda"],
  ch: ["#d4a017", "#94a3b8", "#6e1218", "#b4232a", "#d97a80", "#cbd5e1"]
};

const METALS_DETAIL_GROUPS = {
  export: {
    ch: [
      ["metals-detail-export-gold-ch", "Gold"],
      ["metals-detail-export-precious-ch", "Übrige Edelmetalle"],
      ["metals-detail-export-iron-steel-ch", "Eisen und Stahl"],
      ["metals-detail-export-aluminium-bm-ch", "Aluminium und Buntmetalle"],
      ["metals-detail-export-metal-goods-ch", "Übrige Metallwaren"],
      ["metals-detail-export-rest-ch", "Restmetalle"]
    ],
    de: [
      ["metals-detail-export-gold-de", "Gold"],
      ["metals-detail-export-precious-de", "Silber/Platin"],
      ["metals-detail-export-iron-steel-de", "Eisen und Stahl"],
      ["metals-detail-export-aluminium-bm-de", "Aluminium und Buntmetalle"],
      ["metals-detail-export-metal-goods-de", "Übrige Metallwaren"]
    ]
  },
  import: {
    ch: [
      ["metals-detail-import-gold-ch", "Gold"],
      ["metals-detail-import-precious-ch", "Übrige Edelmetalle"],
      ["metals-detail-import-iron-steel-ch", "Eisen und Stahl"],
      ["metals-detail-import-aluminium-bm-ch", "Aluminium und Buntmetalle"],
      ["metals-detail-import-metal-goods-ch", "Übrige Metallwaren"],
      ["metals-detail-import-rest-ch", "Restmetalle"]
    ],
    de: [
      ["metals-detail-import-gold-de", "Gold"],
      ["metals-detail-import-precious-de", "Silber/Platin"],
      ["metals-detail-import-iron-steel-de", "Eisen und Stahl"],
      ["metals-detail-import-aluminium-bm-de", "Aluminium und Buntmetalle"],
      ["metals-detail-import-metal-goods-de", "Übrige Metallwaren"]
    ]
  }
};

const CHEM_DETAIL_COLORS = {
  de: ["#0f2347", "#93afda"],
  ch: ["#6e1218", "#e6a1a5"]
};

const CHEM_DETAIL_GROUPS = {
  export: {
    ch: [
      ["chem-detail-export-pharma-ch", "Pharma"],
      ["chem-detail-export-other-ch", "Übrige Chemie"]
    ],
    de: [
      ["chem-detail-export-pharma-de", "Pharma"],
      ["chem-detail-export-other-de", "Übrige Chemie"]
    ]
  },
  import: {
    ch: [
      ["chem-detail-import-pharma-ch", "Pharma"],
      ["chem-detail-import-other-ch", "Übrige Chemie"]
    ],
    de: [
      ["chem-detail-import-pharma-de", "Pharma"],
      ["chem-detail-import-other-de", "Übrige Chemie"]
    ]
  }
};

const CORE = {
  de: {
    note: "Werte 2025 · vorläufig",
    items: [
      { id: "gdp-growth", label: "BIP-Wachstum", unit: "%", decimals: 1 },
      { id: "inflation-hvpi", label: "Inflation (HVPI)", unit: "%", decimals: 1 },
      { id: "unemployment-rate", label: "Arbeitslosigkeit", unit: "%", decimals: 1 },
      { id: "government-deficit", label: "Defizit / Überschuss", unit: "% BIP", decimals: 1 },
      { id: "government-debt", label: "Schuldenquote", unit: "% BIP", decimals: 1 }
    ]
  },
  ch: {
    note: "Werte 2025 · erste Schätzung / provisorisch",
    items: [
      { id: "gdp-growth", label: "BIP-Wachstum", unit: "%", decimals: 1 },
      { id: "inflation", label: "Inflation (LIK)", unit: "%", decimals: 1 },
      { id: "unemployment-rate", label: "Arbeitslosigkeit", unit: "%", decimals: 1 },
      { id: "fiscal-balance-general-government", label: "Defizit / Überschuss", unit: "% BIP", decimals: 1 },
      { id: "debt-ratio-confederation", label: "Schuldenquote Bund (netto)", unit: "% BIP", decimals: 1 }
    ]
  }
};

const state = { de: null, ch: null };
const formatters = new Map();

/* ---------- Hilfsfunktionen ---------- */

function fmt(value, decimals = 1) {
  if (!formatters.has(decimals)) {
    formatters.set(decimals, new Intl.NumberFormat("de-DE", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }));
  }
  return formatters.get(decimals).format(value);
}

function axisLabel(value) {
  return fmt(value, Number.isInteger(value) ? 0 : 1);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function indicator(country, id) {
  const item = state[country].indicators.get(id);
  if (!item) {
    throw new Error(`Kennzahl "${id}" fehlt in ${country}.json`);
  }
  return item;
}

function valueFor(item, year) {
  const row = item.series.find((entry) => entry.year === year);
  if (!row || row.value === null || !Number.isFinite(row.value)) {
    return null;
  }
  return row.value;
}

function points(item) {
  return YEARS.map((year) => ({ x: year, y: valueFor(item, year) }));
}

function values(item) {
  return YEARS.map((year) => valueFor(item, year));
}

function indexedPoints(item, baseYear = 2015) {
  const base = valueFor(item, baseYear);
  if (base === null || base === 0) {
    throw new Error(`Kennzahl "${item.id}": Basiswert ${baseYear} fehlt`);
  }
  return YEARS.map((year) => {
    const value = valueFor(item, year);
    return { x: year, y: value === null ? null : (value / base) * 100 };
  });
}

function perCapitaPoints(country, numeratorId, denominatorId, factor) {
  const numerator = indicator(country, numeratorId);
  const denominator = indicator(country, denominatorId);
  return YEARS.map((year) => {
    const count = valueFor(numerator, year);
    const base = valueFor(denominator, year);
    const value = count === null || base === null || base === 0 ? null : (count / base) * factor;
    return { x: year, y: value };
  });
}

/* ---------- Daten laden ---------- */

async function loadCountry(path) {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`${path}: HTTP ${response.status}`);
  }
  const payload = await response.json();
  if (!payload || !Array.isArray(payload.indicators)) {
    throw new Error(`${path}: unerwartetes Datenformat`);
  }
  return {
    name: payload.country,
    code: payload.countryCode,
    indicators: new Map(payload.indicators.map((item) => [item.id, item]))
  };
}

function showError(error) {
  const box = document.getElementById("load-error");
  const text = document.getElementById("load-error-text");
  if (box && text) {
    text.textContent = ` ${error.message || error}`;
    box.hidden = false;
  }
}

/* ---------- Länder-Karten ---------- */

function renderCards() {
  const host = document.getElementById("cards");
  host.textContent = "";

  ["de", "ch"].forEach((country) => {
    const config = CORE[country];
    const card = document.createElement("article");
    card.className = `country-card ${country}`;

    const head = document.createElement("header");
    head.className = "country-card-head";

    const name = document.createElement("h2");
    name.textContent = state[country].name;

    const code = document.createElement("span");
    code.className = "country-code";
    code.textContent = state[country].code;

    head.append(name, code);

    const list = document.createElement("dl");
    list.className = "metrics";

    config.items.forEach((entry) => {
      const item = indicator(country, entry.id);
      const yearValue = valueFor(item, 2025);

      const row = document.createElement("div");
      row.className = "metric";

      const label = document.createElement("dt");
      label.textContent = entry.label;

      const value = document.createElement("dd");
      const strong = document.createElement("span");
      strong.className = "metric-value";
      strong.textContent = yearValue === null ? "–" : fmt(yearValue, entry.decimals).replace("-", "−");

      const unit = document.createElement("span");
      unit.className = "metric-unit";
      unit.textContent = entry.unit;

      value.append(strong, unit);
      row.append(label, value);
      list.append(row);
    });

    const note = document.createElement("p");
    note.className = "card-note";
    note.textContent = config.note;

    card.append(head, list, note);
    host.append(card);
  });
}

/* ---------- Chart-Bausteine ---------- */

function configureCharts() {
  Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
  Chart.defaults.font.size = 12;
  Chart.defaults.color = COLOR.text;
  Chart.defaults.borderColor = COLOR.grid;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.boxWidth = 8;
  Chart.defaults.plugins.legend.labels.boxHeight = 8;
  Chart.defaults.plugins.legend.labels.padding = 14;
  Chart.defaults.plugins.tooltip.backgroundColor = "rgba(28, 36, 48, 0.94)";
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.cornerRadius = 6;
  Chart.defaults.plugins.tooltip.titleFont = { weight: "600" };
}

function lineDataset(country, id, label, extra = {}) {
  const item = indicator(country, id);
  return Object.assign({
    label: label || item.name,
    data: points(item),
    borderColor: COLOR[country],
    backgroundColor: COLOR[country],
    borderWidth: 2,
    pointRadius: 2.5,
    pointHoverRadius: 4.5,
    pointBorderWidth: 1,
    pointBorderColor: "#ffffff",
    tension: 0.25,
    spanGaps: false,
    fill: false
  }, extra);
}

function indexedDataset(country, id, label, extra = {}) {
  const item = indicator(country, id);
  return lineDataset(country, id, label, Object.assign({ data: indexedPoints(item) }, extra));
}

function barDataset(country, id, label, extra = {}) {
  const item = indicator(country, id);
  return Object.assign({
    label: label || item.name,
    data: values(item),
    backgroundColor: COLOR[country],
    borderColor: COLOR[country],
    borderWidth: 0,
    borderRadius: 3,
    maxBarThickness: 24,
    categoryPercentage: 0.78,
    barPercentage: 0.9
  }, extra);
}

function lineOptions({ yTitle, unit = "%", decimals = 1, beginAtZero = false }) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false, axis: "x" },
    plugins: {
      legend: { position: "bottom" },
      tooltip: {
        filter: (item) => item.parsed.y !== null && item.parsed.y !== undefined,
        callbacks: {
          title: (items) => (items.length ? String(items[0].parsed.x) : ""),
          label: (context) => `${context.dataset.label}: ${fmt(context.parsed.y, decimals)} ${context.dataset.unit || unit}`
        }
      }
    },
    scales: {
      x: {
        type: "linear",
        min: 2015,
        max: 2025,
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: COLOR.muted,
          font: { size: 11 },
          stepSize: 1,
          autoSkip: true,
          maxTicksLimit: 12,
          maxRotation: 0,
          callback: (value) => (Number.isInteger(value) ? String(value) : "")
        }
      },
      y: {
        beginAtZero,
        grid: {
          color: (context) => (context.tick && context.tick.value === 0 ? COLOR.zero : COLOR.grid),
          drawTicks: false
        },
        border: { display: false },
        ticks: {
          color: COLOR.muted,
          font: { size: 11 },
          padding: 6,
          callback: axisLabel
        },
        title: {
          display: Boolean(yTitle),
          text: yTitle,
          color: COLOR.muted,
          font: { size: 11 }
        }
      }
    }
  };
}

function barOptions({ yTitle, unit = "%", decimals = 1, dual = false, yRightTitle = "", stacked = false, max = null }) {
  const scales = {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: {
        color: COLOR.muted,
        font: { size: 11 },
        autoSkip: true,
        maxTicksLimit: 6,
        maxRotation: 0
      }
    },
    y: {
      beginAtZero: true,
      stacked,
      max,
      grid: {
        color: (context) => (context.tick && context.tick.value === 0 ? COLOR.zero : COLOR.grid),
        drawTicks: false
      },
      border: { display: false },
      ticks: {
        color: COLOR.muted,
        font: { size: 11 },
        padding: 6,
        callback: axisLabel
      },
      title: {
        display: Boolean(yTitle),
        text: yTitle,
        color: COLOR.muted,
        font: { size: 11 }
      }
    }
  };

  if (dual) {
    scales.y1 = {
      beginAtZero: true,
      position: "right",
      grid: { display: false },
      border: { display: false },
      ticks: {
        color: COLOR.muted,
        font: { size: 11 },
        padding: 6,
        callback: axisLabel
      },
      title: {
        display: Boolean(yRightTitle),
        text: yRightTitle,
        color: COLOR.muted,
        font: { size: 11 }
      }
    };
  }

  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false, axis: "x" },
    plugins: {
      legend: { position: "bottom" },
      tooltip: {
        filter: (item) => item.parsed.y !== null && item.parsed.y !== undefined,
        callbacks: {
          title: (items) => (items.length ? String(items[0].label) : ""),
          label: (context) => `${context.dataset.label}: ${fmt(context.parsed.y, decimals)} ${context.dataset.unit || unit}`
        }
      }
    },
    scales
  };
}

function lineChart(canvasId, datasets, options) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) {
    throw new Error(`Canvas #${canvasId} fehlt`);
  }
  return new Chart(canvas, {
    type: "line",
    data: { datasets },
    options
  });
}

function barChart(canvasId, datasets, options, labels = YEARS.map(String)) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) {
    throw new Error(`Canvas #${canvasId} fehlt`);
  }
  return new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets
    },
    options
  });
}

/* ---------- Charts ---------- */

function buildCharts() {
  lineChart("chart-growth", [
    lineDataset("de", "gdp-growth", "Deutschland"),
    lineDataset("ch", "gdp-growth", "Schweiz")
  ], lineOptions({ yTitle: "% ggü. Vorjahr", unit: "% ggü. Vorjahr" }));

  lineChart("chart-inflation", [
    lineDataset("de", "inflation-hvpi", "Deutschland (HVPI)"),
    lineDataset("ch", "inflation", "Schweiz (LIK)")
  ], lineOptions({ yTitle: "% ggü. Vorjahr", unit: "% ggü. Vorjahr" }));

  lineChart("chart-unemployment", [
    lineDataset("de", "unemployment-rate", "Deutschland (ILO)"),
    lineDataset("ch", "unemployment-rate", "Schweiz (SECO)")
  ], lineOptions({ yTitle: "% der Erwerbspersonen", unit: "%" }));

  lineChart("chart-policy-rates", [
    lineDataset("de", "ecb-deposit-facility-rate", "EZB-Einlagensatz"),
    lineDataset("ch", "snb-policy-rate", "SNB-Leitzins")
  ], lineOptions({ yTitle: "% p.a.", unit: "% p.a.", decimals: 2 }));

  lineChart("chart-yields", [
    lineDataset("de", "bund-10y-yield", "Bundesanleihe 10 J."),
    lineDataset("ch", "confed-10y-yield", "Eidgenossen 10 J.")
  ], lineOptions({ yTitle: "% p.a.", unit: "% p.a.", decimals: 2 }));

  lineChart("chart-debt", [
    lineDataset("de", "government-debt", "Deutschland (Gesamtstaat)"),
    lineDataset("ch", "debt-ratio-general-government", "Schweiz (Gesamtstaat)")
  ], lineOptions({ yTitle: "% des BIP", unit: "% des BIP" }));

  barChart("chart-deficit", [
    barDataset("de", "government-deficit", "Deutschland", { unit: "% BIP" }),
    barDataset("ch", "fiscal-balance-general-government", "Schweiz", { unit: "% BIP" })
  ], barOptions({ yTitle: "% des BIP", unit: "% BIP" }));

  barChart("chart-sectors-de", sectorDatasets("de"), barOptions({
    yTitle: "% der BWS",
    unit: "%",
    stacked: true,
    max: 101
  }));

  barChart("chart-sectors-ch", sectorDatasets("ch"), barOptions({
    yTitle: "% der BWS",
    unit: "%",
    stacked: true,
    max: 101
  }));

  lineChart("chart-production", [
    lineDataset("de", "industrial-production-index", "Deutschland"),
    lineDataset("ch", "industrial-production-index", "Schweiz")
  ], lineOptions({ yTitle: "Index 2015 = 100", unit: "Index" }));

  const powerOptions = lineOptions({ yTitle: "ct/kWh bzw. Rp./kWh", unit: "ct/kWh", decimals: 2 });
  // Legende mit Linien-Markern statt Punkten, damit der Strichunterschied sichtbar bleibt
  powerOptions.plugins.legend.labels = { usePointStyle: false, boxWidth: 24 };
  lineChart("chart-power", [
    lineDataset("de", "electricity-price-household-vat-only", "Deutschland — Haushalte", { unit: "ct/kWh" }),
    lineDataset("ch", "electricity-price-household", "Schweiz — Haushalte", { unit: "Rp./kWh" }),
    lineDataset("de", "electricity-price-industry-levies-no-vat", "Deutschland — Industrie", { unit: "ct/kWh", borderDash: [6, 4] }),
    lineDataset("ch", "electricity-price-industry", "Schweiz — Industrie", { unit: "Rp./kWh", borderDash: [6, 4] })
  ], powerOptions);

  lineChart("chart-insolvencies", [
    lineDataset("de", "insolvencies-companies", "Deutschland", {
      data: perCapitaPoints("de", "insolvencies-companies", "population", 100000),
      unit: "je 100 000 Einwohner"
    }),
    lineDataset("ch", "insolvencies-companies", "Schweiz", {
      data: perCapitaPoints("ch", "insolvencies-companies", "population", 100000),
      unit: "je 100 000 Einwohner"
    })
  ], lineOptions({ yTitle: "je 100 000 Einwohner", unit: "je 100 000 Einwohner", decimals: 1 }));

  lineChart("chart-orders", [
    lineDataset("de", "orders-manufacturing", "Deutschland")
  ], lineOptions({ yTitle: "Index 2015 = 100", unit: "Index" }));

  lineChart("chart-gdp-per-capita", [
    lineDataset("de", "gdp-per-capita", "Deutschland (EUR)", { unit: "EUR" }),
    lineDataset("ch", "gdp-per-capita", "Schweiz (CHF)", { unit: "CHF" })
  ], lineOptions({ yTitle: "je Einwohner (EUR / CHF)", unit: "EUR", decimals: 0 }));

  lineChart("chart-gdp-per-capita-real", [
    indexedDataset("de", "gdp-per-capita-real", "Deutschland", { unit: "Index" }),
    indexedDataset("ch", "gdp-per-capita-real", "Schweiz", { unit: "Index" })
  ], lineOptions({ yTitle: "Index 2015 = 100", unit: "Index" }));

  lineChart("chart-gdp-per-capita-pps", [
    lineDataset("de", "gdp-per-capita-pps", "Deutschland", { unit: "KKS", spanGaps: false }),
    lineDataset("ch", "gdp-per-capita-pps", "Schweiz", { unit: "KKS", spanGaps: false })
  ], lineOptions({ yTitle: "KKS je Einwohner", unit: "KKS", decimals: 0 }));

  lineChart("chart-export-quote", [
    lineDataset("de", "export-quote", "Deutschland"),
    lineDataset("ch", "export-quota", "Schweiz")
  ], lineOptions({ yTitle: "% des BIP", unit: "% des BIP" }));

  barChart("chart-trade-export-ch", stackedShareDatasets("ch", TRADE_GROUPS.export.ch, TRADE_COLORS), barOptions({
    yTitle: "% der Ausfuhren",
    unit: "%",
    stacked: true,
    max: 101
  }));

  barChart("chart-trade-export-de", stackedShareDatasets("de", TRADE_GROUPS.export.de, TRADE_COLORS), barOptions({
    yTitle: "% der Ausfuhren",
    unit: "%",
    stacked: true,
    max: 101
  }));

  barChart("chart-trade-import-ch", stackedShareDatasets("ch", TRADE_GROUPS.import.ch, TRADE_COLORS), barOptions({
    yTitle: "% der Einfuhren",
    unit: "%",
    stacked: true,
    max: 101
  }));

  barChart("chart-trade-import-de", stackedShareDatasets("de", TRADE_GROUPS.import.de, TRADE_COLORS), barOptions({
    yTitle: "% der Einfuhren",
    unit: "%",
    stacked: true,
    max: 101
  }));

  detailChart("chart-metals-detail-export-ch", "ch", METALS_DETAIL_GROUPS.export.ch, METALS_DETAIL_COLORS, "% der Metallgruppe");
  detailChart("chart-metals-detail-export-de", "de", METALS_DETAIL_GROUPS.export.de, METALS_DETAIL_COLORS, "% der Metallgruppe");
  detailChart("chart-metals-detail-import-ch", "ch", METALS_DETAIL_GROUPS.import.ch, METALS_DETAIL_COLORS, "% der Metallgruppe");
  detailChart("chart-metals-detail-import-de", "de", METALS_DETAIL_GROUPS.import.de, METALS_DETAIL_COLORS, "% der Metallgruppe");

  detailChart("chart-chem-detail-export-ch", "ch", CHEM_DETAIL_GROUPS.export.ch, CHEM_DETAIL_COLORS, "% der Chemiegruppe");
  detailChart("chart-chem-detail-export-de", "de", CHEM_DETAIL_GROUPS.export.de, CHEM_DETAIL_COLORS, "% der Chemiegruppe");
  detailChart("chart-chem-detail-import-ch", "ch", CHEM_DETAIL_GROUPS.import.ch, CHEM_DETAIL_COLORS, "% der Chemiegruppe");
  detailChart("chart-chem-detail-import-de", "de", CHEM_DETAIL_GROUPS.import.de, CHEM_DETAIL_COLORS, "% der Chemiegruppe");

  lineChart("chart-trade-balance", [
    lineDataset("de", "trade-balance", "Deutschland (Mrd. EUR)", { unit: "Mrd. EUR" }),
    lineDataset("ch", "trade-balance", "Schweiz (Mrd. CHF)", { unit: "Mrd. CHF" })
  ], lineOptions({ yTitle: "Mrd. EUR bzw. Mrd. CHF", unit: "Mrd.", decimals: 1 }));

  barChart("chart-employment-ch", stackedShareDatasets("ch", EMPLOYMENT_GROUPS.ch, EMPLOYMENT_COLORS), barOptions({
    yTitle: "% der Erwerbstätigen",
    unit: "%",
    stacked: true,
    max: 101
  }));

  barChart("chart-employment-de", stackedShareDatasets("de", EMPLOYMENT_GROUPS.de, EMPLOYMENT_COLORS), barOptions({
    yTitle: "% der Erwerbstätigen",
    unit: "%",
    stacked: true,
    max: 101
  }));

  const employmentCompareChart = barChart("chart-employment-compare", [
    compareDataset("ch", employmentShares("ch", 2025)),
    compareDataset("de", employmentShares("de", 2025))
  ], compareOptions("% der Erwerbstätigen"), EMPLOYMENT_GROUPS.ch.map(([, label]) => label));

  wireCompareYearPicker({
    chart: employmentCompareChart,
    pickerId: "employment-year",
    labelId: "employment-year-label",
    valuesFor: employmentShares
  });

  lineChart("chart-tax-dbst-ch", [
    lineDataset("ch", "tax-dbst-ch", "Direkte Bundessteuer (Bruttoertrag)", { unit: "Mrd. CHF" })
  ], lineOptions({ yTitle: "Mrd. CHF", unit: "Mrd. CHF", decimals: 2 }));

  lineChart("chart-vat-turnover", [
    lineDataset("ch", "vat-turnover-total", "Schweiz (Mrd. CHF)", { unit: "Mrd. CHF" }),
    lineDataset("de", "vat-turnover-total", "Deutschland (Mrd. EUR)", { unit: "Mrd. EUR" })
  ], lineOptions({ yTitle: "Mrd. CHF bzw. Mrd. EUR", unit: "Mrd.", decimals: 1 }));

  barChart("chart-vat-sectors-ch", vatShareDatasets("ch", VAT_GROUPS.ch, VAT_COLORS), barOptions({
    yTitle: "% der steuerbaren Umsätze",
    unit: "%",
    stacked: true,
    max: 101
  }));

  barChart("chart-vat-sectors-de", vatShareDatasets("de", VAT_GROUPS.de, VAT_COLORS), barOptions({
    yTitle: "% der steuerbaren Umsätze",
    unit: "%",
    stacked: true,
    max: 101
  }));

  const vatCompareChart = barChart("chart-vat-compare", [
    compareDataset("ch", vatCompareShares("ch", 2022)),
    compareDataset("de", vatCompareShares("de", 2022))
  ], compareOptions("% der steuerbaren Umsätze"), vatCompareLabels());

  wireCompareYearPicker({
    chart: vatCompareChart,
    pickerId: "vat-year",
    labelId: "vat-year-label",
    valuesFor: vatCompareShares
  });
}

function sectorDatasets(country) {
  return SECTOR_IDS[country].map((id, index) => {
    const item = indicator(country, id);
    return {
      label: SECTOR_LABELS[index],
      data: values(item),
      backgroundColor: SECTOR_COLORS[country][index],
      borderColor: SECTOR_COLORS[country][index],
      borderWidth: 0,
      stack: "sectors",
      maxBarThickness: 26,
      categoryPercentage: 0.78,
      barPercentage: 0.9,
      unit: "%"
    };
  });
}

function detailChart(canvasId, country, groups, colors, yTitle) {
  barChart(canvasId, stackedShareDatasets(country, groups, colors), barOptions({
    yTitle,
    unit: "%",
    stacked: true,
    max: 101
  }));
}

function stackedShareDatasets(country, groups, colors) {
  return groups.map(([id, label], index) => {
    const item = indicator(country, id);
    return {
      label,
      data: values(item),
      backgroundColor: colors[country][index],
      borderColor: colors[country][index],
      borderWidth: 0,
      stack: country,
      maxBarThickness: 26,
      categoryPercentage: 0.78,
      barPercentage: 0.9,
      unit: item.unit
    };
  });
}

function compareDataset(country, data) {
  return {
    label: state[country].name,
    data,
    backgroundColor: COLOR[country],
    borderColor: COLOR[country],
    borderWidth: 0,
    borderRadius: 3,
    maxBarThickness: 18,
    categoryPercentage: 0.78,
    barPercentage: 0.9,
    unit: "%"
  };
}

function compareOptions(yTitle) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y",
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { position: "bottom" },
      tooltip: {
        filter: (item) => item.parsed.x !== null && item.parsed.x !== undefined,
        callbacks: {
          title: (items) => {
            if (!items.length) {
              return "";
            }
            const label = items[0].label;
            return Array.isArray(label) ? label.join(" / ") : String(label);
          },
          label: (context) => `${context.dataset.label}: ${fmt(context.parsed.x, 1)} %`
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: {
          color: (context) => (context.tick && context.tick.value === 0 ? COLOR.zero : COLOR.grid),
          drawTicks: false
        },
        border: { display: false },
        ticks: {
          color: COLOR.muted,
          font: { size: 11 },
          padding: 6,
          callback: axisLabel
        },
        title: {
          display: true,
          text: yTitle,
          color: COLOR.muted,
          font: { size: 11 }
        }
      },
      y: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: COLOR.text,
          font: { size: 11 },
          autoSkip: false
        }
      }
    }
  };
}

function wireCompareYearPicker({ chart, pickerId, labelId, valuesFor }) {
  const picker = document.getElementById(pickerId);
  const label = document.getElementById(labelId);
  if (!picker) {
    return;
  }
  const update = (year) => {
    if (label) {
      label.textContent = String(year);
    }
    // datasets[0] = ch, datasets[1] = de — Reihenfolge wie in buildCharts
    ["ch", "de"].forEach((country, index) => {
      chart.data.datasets[index].data = valuesFor(country, year);
    });
    chart.update();
  };
  picker.addEventListener("input", () => update(Number(picker.value)));
  update(Number(picker.value));
}

function employmentShares(country, year) {
  return EMPLOYMENT_GROUPS[country].map(([id]) => valueFor(indicator(country, id), year));
}

function vatCompareLabels() {
  return VAT_GROUPS.ch.map(([, chLabel], index) => {
    const deLabel = VAT_GROUPS.de[index][1];
    return chLabel === deLabel ? chLabel : [`${chLabel} (CH)`, `${deLabel} (DE)`];
  });
}

function vatCompareShares(country, year) {
  const raw = VAT_GROUPS[country].map(([id]) => valueFor(indicator(country, id), year));
  if (raw.some((value) => value === null)) {
    return raw.map(() => null);
  }
  return roundedShares(raw);
}

function roundedShares(raw) {
  const total = raw.reduce((sum, value) => sum + value, 0);
  if (!(total > 0)) {
    return raw.map(() => null);
  }
  const shares = raw.map((value) => Math.round((value / total) * 1000) / 10);
  const diff = Math.round((100 - shares.reduce((sum, value) => sum + value, 0)) * 10) / 10;
  shares[shares.length - 1] = Math.round((shares[shares.length - 1] + diff) * 10) / 10;
  return shares;
}

function vatShareRows(items) {
  return YEARS.map((year) => {
    const raw = items.map((item) => valueFor(item, year));
    if (raw.some((value) => value === null)) {
      return null;
    }
    return roundedShares(raw);
  });
}

function vatShareDatasets(country, groups, colors) {
  const items = groups.map(([id, label]) => [indicator(country, id), label]);
  const rows = vatShareRows(items.map(([item]) => item));
  return items.map(([, label], index) => ({
    label,
    data: rows.map((row) => (row ? row[index] : null)),
    backgroundColor: colors[country][index],
    borderColor: colors[country][index],
    borderWidth: 0,
    stack: country,
    maxBarThickness: 26,
    categoryPercentage: 0.78,
    barPercentage: 0.9,
    unit: "%"
  }));
}

/* ---------- Quelldateien (Markdown) ---------- */

function renderMarkdown(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let paragraph = [];
  let list = [];
  let table = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      out.push(`<p>${inline(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list.length) {
      out.push(`<ul>${list.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`);
      list = [];
    }
  };

  const flushTable = () => {
    if (!table.length) {
      return;
    }
    const rows = table.map((line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim()));
    table = [];
    if (!rows.length) {
      return;
    }
    const header = rows[0];
    const body = rows.slice(1).filter((row) => !row.every((cell) => /^:?-{2,}:?$/.test(cell)));
    const headHtml = header.map((cell) => `<th>${inline(cell)}</th>`).join("");
    const bodyHtml = body.map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`).join("");
    out.push(`<div class="table-wrap"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`);
  };

  const flushAll = () => {
    flushParagraph();
    flushList();
    flushTable();
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();

    if (!line.trim()) {
      flushAll();
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flushAll();
      const level = Math.min(heading[1].length + 2, 6);
      out.push(`<h${level}>${inline(heading[2].trim())}</h${level}>`);
      continue;
    }

    if (/^-{3,}\s*$/.test(line)) {
      flushAll();
      out.push("<hr>");
      continue;
    }

    if (line.startsWith("|")) {
      flushParagraph();
      flushList();
      table.push(line);
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      flushParagraph();
      flushTable();
      list.push(line.replace(/^\s*[-*]\s+/, ""));
      continue;
    }

    if (/^\s{2,}\S/.test(line) && list.length) {
      list[list.length - 1] += ` ${line.trim()}`;
      continue;
    }

    flushTable();
    paragraph.push(line.trim());
  }

  flushAll();
  return out.join("\n");
}

function inline(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, (match, prefix, url) => {
      let trailing = "";
      const punctuation = url.match(/[.,;:]+$/);
      if (punctuation) {
        trailing = punctuation[0];
        url = url.slice(0, -trailing.length);
      }
      return `${prefix}<a href="${url}">${url}</a>${trailing}`;
    });
}

function wireSources() {
  document.querySelectorAll("details.source[data-src]").forEach((details) => {
    details.addEventListener("toggle", async () => {
      if (!details.open || details.dataset.loaded === "true") {
        return;
      }
      details.dataset.loaded = "true";
      const body = details.querySelector(".source-body");
      try {
        const response = await fetch(details.dataset.src, { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const text = await response.text();
        body.innerHTML = `<div class="md">${renderMarkdown(text)}</div>`;
      } catch (error) {
        details.dataset.loaded = "false";
        body.innerHTML = `<p class="loading">Die Quelldatei konnte nicht geladen werden (${escapeHtml(error.message || error)}).</p>`;
      }
    });
  });
}

/* ---------- Fussnoten einklappen ---------- */

function wireFootnotes() {
  document.querySelectorAll("p.footnote").forEach((note) => {
    if (note.closest("details.source") || note.closest("details.footnote-collapse")) {
      return;
    }
    const details = document.createElement("details");
    details.className = "footnote-collapse";
    const summary = document.createElement("summary");
    summary.textContent = "Hinweise";
    note.parentNode.insertBefore(details, note);
    details.append(summary, note);
  });
}

/* ---------- Kapitelübersicht (Scroll-Spy) ---------- */

function wireToc() {
  const toc = document.querySelector(".toc");
  if (!toc || toc.dataset.wired === "true" || typeof IntersectionObserver === "undefined") {
    return;
  }
  toc.dataset.wired = "true";

  const entries = [];
  toc.querySelectorAll('a[href^="#"]').forEach((link) => {
    const target = document.getElementById(link.getAttribute("href").slice(1));
    if (!target) {
      return;
    }
    entries.push({ link, section: target.closest("section") || target });
  });
  if (!entries.length) {
    return;
  }

  const setActive = (activeEntry) => {
    entries.forEach((entry) => {
      const active = entry === activeEntry;
      entry.link.classList.toggle("active", active);
      if (active) {
        entry.link.setAttribute("aria-current", "true");
      } else {
        entry.link.removeAttribute("aria-current");
      }
    });
  };

  const visible = new Set();
  const update = () => {
    const current = entries.find((entry) => visible.has(entry.section)) || entries[0];
    setActive(current);
  };
  const observer = new IntersectionObserver((observed) => {
    observed.forEach((item) => {
      if (item.isIntersecting) {
        visible.add(item.target);
      } else {
        visible.delete(item.target);
      }
    });
    update();
  }, { rootMargin: "-64px 0px -65% 0px", threshold: 0 });

  entries.forEach((entry) => observer.observe(entry.section));
  update();
}

/* ---------- Start ---------- */

async function init() {
  wireSources();
  wireFootnotes();
  wireToc();

  try {
    if (typeof Chart === "undefined") {
      throw new Error("Chart.js konnte nicht geladen werden. Bitte die Internetverbindung prüfen.");
    }

    const [de, ch] = await Promise.all([
      loadCountry("data/de.json"),
      loadCountry("data/ch.json")
    ]);

    state.de = de;
    state.ch = ch;

    configureCharts();
    renderCards();
    buildCharts();
  } catch (error) {
    showError(error);
    console.error(error);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
