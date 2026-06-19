const moneyFmt = new Intl.NumberFormat('hu-HU', { maximumFractionDigits: 0 });
const pctFmt = new Intl.NumberFormat('hu-HU', { maximumFractionDigits: 1 });

const load = async (name) => {
  const res = await fetch(`data/${name}`);
  if (!res.ok) throw new Error(`Nem sikerült betölteni: ${name}`);
  return res.json();
};

const money = (value) => `${moneyFmt.format(value)} RON`;
const pct = (value) => `${pctFmt.format(value)}%`;

function renderMeta(company) {
  const meta = document.getElementById('company-meta');
  meta.innerHTML = [
    `Cég: ${company.name}`,
    `CUI: ${company.cui}`,
    `CAEN ${company.caen}`,
    `Alapítva: ${company.established}`,
    `2025 árbevétel: ${money(company.publicData2025.revenueRon)}`,
    `2025 profit: ${money(company.publicData2025.netProfitRon)}`
  ].map(text => `<span class="meta-pill">${text}</span>`).join('');
}

function renderKpis(k) {
  const cards = [
    ['Nettó követelés', money(k.netReceivablesRon), 'Bruttó követelés mínusz retúr/kompenzáció'],
    ['Beszállítói kötelezettség', money(k.supplierPayablesRon), 'Rendelésmaradék + TVA + vám'],
    ['Banki likviditás', money(k.latestCashRon), `Legfrissebb dátum: ${k.latestCashDate}`],
    ['Working liquidity', money(k.workingLiquidityRon), 'Bank + követelés − szállítói fizetés'],
    ['Lekötött betétek', money(k.depositsRon), 'Likviditási tartalék, de időben kötött'],
    ['Kiterjesztett mozgástér', money(k.extendedLiquidityRon), 'Working liquidity + betétek'],
    ['ROA 2025', pct(k.roa2025), 'Publikus mérlegadatból számolva'],
    ['ROE 2025', pct(k.roe2025), 'Magas érték: alacsony saját tőkével értelmezendő']
  ];

  document.getElementById('kpis').innerHTML = cards.map(([label, value, sub]) => `
    <article class="kpi">
      <div class="kpi__label">${label}</div>
      <div class="kpi__value">${value}</div>
      <div class="kpi__sub">${sub}</div>
    </article>
  `).join('');
}

function baseSpec(title) {
  return {
    $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
    title,
    width: 'container',
    autosize: { type: 'fit', contains: 'padding' },
    background: 'transparent',
    config: {
      view: { stroke: null },
      axis: { labelFont: 'Inter', titleFont: 'Inter', gridColor: '#e7ecf3', tickColor: '#cbd5e1' },
      legend: { labelFont: 'Inter', titleFont: 'Inter' },
      title: { font: 'Inter', fontSize: 15, anchor: 'start', color: '#172033' }
    }
  };
}

async function embedChart(selector, spec) {
  await vegaEmbed(selector, spec, { actions: false, renderer: 'canvas' });
}

function chartChannel(data) {
  return {
    ...baseSpec('Nettó követelés csatornánként'),
    data: { values: data },
    height: 330,
    mark: { type: 'bar', cornerRadiusEnd: 5 },
    encoding: {
      y: { field: 'channel', type: 'nominal', sort: '-x', title: null },
      x: { field: 'net', type: 'quantitative', title: 'Nettó követelés (RON)', axis: { format: ',.0f' } },
      color: { field: 'channel', type: 'nominal', legend: null },
      tooltip: [
        { field: 'channel', title: 'Csatorna' },
        { field: 'gross', title: 'Bruttó RON', format: ',.2f' },
        { field: 'returns', title: 'Retúr/komp. RON', format: ',.2f' },
        { field: 'net', title: 'Nettó RON', format: ',.2f' },
        { field: 'share', title: 'Részarány', format: '.1%' }
      ]
    }
  };
}

function chartMonthly(data) {
  return {
    ...baseSpec('Havi cash-in jellegű állomány'),
    data: { values: data },
    height: 330,
    mark: { type: 'line', point: true, strokeWidth: 3 },
    encoding: {
      x: { field: 'month', type: 'temporal', title: 'Hónap', axis: { format: '%Y-%m', labelAngle: -35 } },
      y: { field: 'value', type: 'quantitative', title: 'RON', axis: { format: ',.0f' } },
      color: { field: 'metric', type: 'nominal', title: 'Mutató' },
      tooltip: [
        { field: 'month', title: 'Hónap', type: 'temporal', format: '%Y-%m' },
        { field: 'metric', title: 'Mutató' },
        { field: 'value', title: 'Érték RON', format: ',.2f' }
      ]
    }
  };
}

function chartDocuments(data) {
  return {
    ...baseSpec('Dokumentumszintű szórás: lejárat × érték × csatorna'),
    data: { values: data },
    height: 430,
    transform: [{ filter: 'datum.dueDate != null && datum.amountRon != null' }],
    mark: { type: 'circle', opacity: 0.42, size: 52 },
    encoding: {
      x: { field: 'dueDate', type: 'temporal', title: 'Lejárati dátum', axis: { format: '%Y-%m', labelAngle: -35 } },
      y: { field: 'amountRon', type: 'quantitative', title: 'Dokumentum értéke (RON)', axis: { format: ',.0f' } },
      color: { field: 'channel', type: 'nominal', title: 'Csatorna' },
      shape: { field: 'type', type: 'nominal', title: 'Típus' },
      tooltip: [
        { field: 'partner', title: 'Partner' },
        { field: 'channel', title: 'Csatorna' },
        { field: 'type', title: 'Típus' },
        { field: 'dueDate', title: 'Lejárat', type: 'temporal', format: '%Y-%m-%d' },
        { field: 'amountRon', title: 'Érték RON', format: ',.2f' }
      ]
    }
  };
}

function chartWeekly(data) {
  return {
    ...baseSpec('Heti beáramlási hőtérkép'),
    data: { values: data },
    height: 360,
    mark: { type: 'rect', cornerRadius: 2 },
    encoding: {
      x: { field: 'month', type: 'temporal', title: 'Hónap', axis: { format: '%Y-%m', labelAngle: -35 } },
      y: { field: 'week', type: 'ordinal', title: 'Hét', sort: 'ascending' },
      color: { field: 'amountRon', type: 'quantitative', title: 'RON', scale: { scheme: 'blues' } },
      tooltip: [
        { field: 'month', title: 'Hónap', type: 'temporal', format: '%Y-%m' },
        { field: 'week', title: 'Hét' },
        { field: 'amountRon', title: 'Összeg RON', format: ',.2f' }
      ]
    }
  };
}

function chartTopKA(data) {
  return {
    ...baseSpec('Top KA partnerek nettó követelés szerint'),
    data: { values: data },
    height: 360,
    mark: { type: 'bar', cornerRadiusEnd: 5 },
    encoding: {
      y: { field: 'partner', type: 'nominal', sort: '-x', title: null },
      x: { field: 'net', type: 'quantitative', title: 'Nettó követelés (RON)', axis: { format: ',.0f' } },
      color: { field: 'shareOfKA', type: 'quantitative', title: 'KA részarány', scale: { scheme: 'tealblues' } },
      tooltip: [
        { field: 'partner', title: 'Partner' },
        { field: 'gross', title: 'Bruttó RON', format: ',.2f' },
        { field: 'returns', title: 'Retúr/komp. RON', format: ',.2f' },
        { field: 'net', title: 'Nettó RON', format: ',.2f' },
        { field: 'shareOfKA', title: 'KA-részarány', format: '.1%' }
      ]
    }
  };
}

function chartSuppliers(data) {
  return {
    ...baseSpec('Top beszállítói kifizetések komponensenként'),
    data: { values: data },
    height: 360,
    mark: { type: 'bar', cornerRadiusEnd: 4 },
    encoding: {
      y: { field: 'supplier', type: 'nominal', sort: '-x', title: null },
      x: { field: 'amountRon', type: 'quantitative', stack: 'zero', title: 'Fizetendő RON', axis: { format: ',.0f' } },
      color: { field: 'component', type: 'nominal', title: 'Komponens' },
      tooltip: [
        { field: 'supplier', title: 'Beszállító' },
        { field: 'component', title: 'Komponens' },
        { field: 'amountRon', title: 'Összeg RON', format: ',.2f' }
      ]
    }
  };
}

function chartCash(data) {
  return {
    ...baseSpec('Banki egyenleg devizánként RON-egyenértékben'),
    data: { values: data },
    height: 330,
    mark: { type: 'bar', cornerRadiusEnd: 5 },
    encoding: {
      x: { field: 'currency', type: 'nominal', title: 'Deviza', sort: '-y' },
      y: { field: 'equivalentRon', type: 'quantitative', title: 'RON-egyenérték', axis: { format: ',.0f' } },
      color: { field: 'currency', type: 'nominal', legend: null },
      tooltip: [
        { field: 'date', title: 'Dátum' },
        { field: 'currency', title: 'Deviza' },
        { field: 'equivalentRon', title: 'RON-egyenérték', format: ',.2f' }
      ]
    }
  };
}

function chartFinancial(data) {
  return {
    ...baseSpec('Cégminőség: ROA, ROE, profitráta és eladósodottság'),
    data: { values: data },
    height: 430,
    mark: { type: 'line', point: true, strokeWidth: 3 },
    encoding: {
      x: { field: 'year', type: 'ordinal', title: 'Év' },
      y: { field: 'value', type: 'quantitative', title: 'Százalék', axis: { format: '.0f' } },
      color: { field: 'metric', type: 'nominal', title: 'Mutató' },
      tooltip: [
        { field: 'year', title: 'Év' },
        { field: 'metric', title: 'Mutató' },
        { field: 'value', title: 'Érték (%)', format: ',.2f' }
      ]
    }
  };
}

async function init() {
  const [
    kpis,
    company,
    receivablesByChannel,
    monthlyFlows,
    documents,
    weeklySchedule,
    topKA,
    suppliers,
    cash,
    financial
  ] = await Promise.all([
    load('kpis.json'),
    load('company.json'),
    load('receivables_by_channel.json'),
    load('monthly_flows.json'),
    load('receivable_documents.json'),
    load('weekly_schedule.json'),
    load('top_ka_clients.json'),
    load('suppliers_stacked.json'),
    load('cash_by_currency.json'),
    load('financial_kpis.json')
  ]);

  renderMeta(company);
  renderKpis(kpis);

  await embedChart('#chart-channel', chartChannel(receivablesByChannel));
  await embedChart('#chart-monthly', chartMonthly(monthlyFlows));
  await embedChart('#chart-docs', chartDocuments(documents));
  await embedChart('#chart-weekly', chartWeekly(weeklySchedule));
  await embedChart('#chart-top-ka', chartTopKA(topKA));
  await embedChart('#chart-suppliers', chartSuppliers(suppliers));
  await embedChart('#chart-cash', chartCash(cash));
  await embedChart('#chart-financial', chartFinancial(financial));
}

init().catch(err => {
  console.error(err);
  document.body.insertAdjacentHTML('afterbegin', `<div style="padding:16px;background:#fee;color:#900">Hiba: ${err.message}</div>`);
});
