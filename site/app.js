// Statistik Indonesia — logika tampilan (vanilla JS, tanpa pustaka).
// Semua grafik digambar sebagai SVG dari DATA di data.js. Tidak ada
// permintaan jaringan, tidak ada waktu acak: tampilannya deterministik.
'use strict';

const D = window.STATISTIK;
const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs, parent) {
  const node = document.createElementNS(NS, tag);
  if (attrs) {
    for (const key of Object.keys(attrs)) node.setAttribute(key, attrs[key]);
  }
  if (parent) parent.appendChild(node);
  return node;
}

function text(parent, x, y, value, cls, anchor) {
  const node = el('text', { x: x, y: y, class: cls || 'lbl' }, parent);
  if (anchor) node.setAttribute('text-anchor', anchor);
  node.textContent = value;
  return node;
}

function fmtNum(value, decimals) {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: decimals == null ? 0 : decimals,
    maximumFractionDigits: decimals == null ? 0 : decimals,
  });
}

function svgBox(width, height) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
  svg.setAttribute('role', 'img');
  return svg;
}

// Grafik garis sederhana dengan area tipis di bawahnya.
function lineChart(container, points, opts) {
  const o = Object.assign({ w: 480, h: 220, padL: 44, padR: 14, padT: 26, padB: 30, decimals: 1, suffix: '' }, opts || {});
  const svg = svgBox(o.w, o.h);
  const values = points.map(function (p) { return p.value; });
  const min = Math.min.apply(null, values);
  const max = Math.max.apply(null, values);
  const span = (max - min) || 1;
  const lo = min - span * 0.25;
  const hi = max + span * 0.25;
  const iw = o.w - o.padL - o.padR;
  const ih = o.h - o.padT - o.padB;
  const xAt = function (i) { return o.padL + (iw * i) / (points.length - 1); };
  const yAt = function (v) { return o.padT + ih - ((v - lo) / (hi - lo)) * ih; };

  for (let g = 0; g <= 3; g++) {
    const v = lo + ((hi - lo) * g) / 3;
    const y = yAt(v);
    el('line', { x1: o.padL, y1: y, x2: o.w - o.padR, y2: y, class: 'grid' }, svg);
    text(svg, o.padL - 8, y + 4, fmtNum(v, o.decimals) + o.suffix, 'lbl', 'end');
  }
  let area = 'M' + xAt(0) + ',' + yAt(points[0].value);
  let line = 'M' + xAt(0) + ',' + yAt(points[0].value);
  points.forEach(function (p, i) {
    line += ' L' + xAt(i) + ',' + yAt(p.value);
    area += ' L' + xAt(i) + ',' + yAt(p.value);
  });
  area += ' L' + xAt(points.length - 1) + ',' + (o.padT + ih);
  area += ' L' + xAt(0) + ',' + (o.padT + ih) + ' Z';
  el('path', { d: area, class: 'area' }, svg);
  el('path', { d: line, class: 'line-path' }, svg);
  points.forEach(function (p, i) {
    el('circle', { cx: xAt(i), cy: yAt(p.value), r: 4.5, class: 'dot' }, svg);
    text(svg, xAt(i), yAt(p.value) - 10, fmtNum(p.value, o.decimals) + o.suffix, 'val', 'middle');
    text(svg, xAt(i), o.h - 10, String(p.label), 'lbl', 'middle');
  });
  container.appendChild(svg);
}

// Grafik batang dengan garis di atasnya (dipakai untuk ekonomi).
function barLineChart(container, rows, opts) {
  const o = Object.assign({ w: 480, h: 220, padL: 44, padR: 14, padT: 26, padB: 30, decimals: 2 }, opts || {});
  const svg = svgBox(o.w, o.h);
  const bars = rows.map(function (r) { return r.bar; });
  const lines = rows.map(function (r) { return r.line; });
  const all = bars.concat(lines);
  const max = Math.max.apply(null, all);
  const hi = Math.ceil(max * 1.15);
  const iw = o.w - o.padL - o.padR;
  const ih = o.h - o.padT - o.padB;
  const slot = iw / rows.length;
  const bw = Math.min(44, slot * 0.52);
  const xAt = function (i) { return o.padL + slot * i + slot / 2; };
  const yAt = function (v) { return o.padT + ih - (v / hi) * ih; };

  for (let g = 0; g <= 3; g++) {
    const v = (hi * g) / 3;
    const y = yAt(v);
    el('line', { x1: o.padL, y1: y, x2: o.w - o.padR, y2: y, class: 'grid' }, svg);
    text(svg, o.padL - 8, y + 4, fmtNum(v, 0), 'lbl', 'end');
  }
  rows.forEach(function (r, i) {
    const x = xAt(i) - bw / 2;
    const y = yAt(r.bar);
    el('rect', { x: x, y: y, width: bw, height: o.padT + ih - y, class: 'bar', rx: 3 }, svg);
    text(svg, xAt(i), y - 6, fmtNum(r.bar, o.decimals), 'val', 'middle');
    text(svg, xAt(i), o.h - 10, String(r.label), 'lbl', 'middle');
  });
  let path = '';
  rows.forEach(function (r, i) {
    path += (i === 0 ? 'M' : ' L') + xAt(i) + ',' + yAt(r.line);
  });
  el('path', { d: path, class: 'line-path', stroke: '#c8102e' }, svg);
  rows.forEach(function (r, i) {
    el('circle', { cx: xAt(i), cy: yAt(r.line), r: 4, class: 'dot' }, svg);
    // Label garis inflasi: putih saat titiknya jatuh di dalam batang
    // (jadi terbaca di atas batang navy), navy dan lebih tinggi saat
    // titiknya di atas batang (supaya tidak menabrak label batang).
    if (r.line > r.bar) {
      text(svg, xAt(i), yAt(r.line) - 18, fmtNum(r.line, o.decimals), 'val', 'middle');
    } else {
      text(svg, xAt(i), yAt(r.line) - 9, fmtNum(r.line, o.decimals), 'val-w', 'middle');
    }
  });
  container.appendChild(svg);
}

// Grafik batang vertikal tunggal (dipakai untuk TPT dan kemiskinan).
function barChart(container, points, opts) {
  const o = Object.assign({ w: 480, h: 220, padL: 44, padR: 14, padT: 26, padB: 30, decimals: 2, red: false }, opts || {});
  const svg = svgBox(o.w, o.h);
  const values = points.map(function (p) { return p.value; });
  const max = Math.max.apply(null, values);
  const hi = Math.ceil(max * 1.15);
  const iw = o.w - o.padL - o.padR;
  const ih = o.h - o.padT - o.padB;
  const slot = iw / points.length;
  const bw = Math.min(52, slot * 0.55);
  for (let g = 0; g <= 3; g++) {
    const v = (hi * g) / 3;
    const y = o.padT + ih - (v / hi) * ih;
    el('line', { x1: o.padL, y1: y, x2: o.w - o.padR, y2: y, class: 'grid' }, svg);
    text(svg, o.padL - 8, y + 4, fmtNum(v, o.decimals), 'lbl', 'end');
  }
  points.forEach(function (p, i) {
    const x = o.padL + slot * i + slot / 2 - bw / 2;
    const y = o.padT + ih - (p.value / hi) * ih;
    el('rect', { x: x, y: y, width: bw, height: o.padT + ih - y, class: o.red ? 'bar alt' : 'bar', rx: 3 }, svg);
    text(svg, o.padL + slot * i + slot / 2, y - 6, fmtNum(p.value, o.decimals), 'val', 'middle');
    text(svg, o.padL + slot * i + slot / 2, o.h - 10, String(p.label), 'lbl', 'middle');
  });
  container.appendChild(svg);
}

// Batang horizontal berlabel (pulau, sektor, IPM).
function hbars(container, rows, opts) {
  const o = Object.assign({ max: 100, unit: '%', decimals: 2, red: false }, opts || {});
  rows.forEach(function (r) {
    const row = document.createElement('div');
    row.className = 'bar-row';
    const name = document.createElement('span');
    name.className = 'nm';
    name.textContent = r.name;
    const track = document.createElement('span');
    track.className = 'tr';
    const fill = document.createElement('span');
    fill.className = 'fl' + (o.red ? ' red' : '');
    fill.style.display = 'block';
    fill.style.width = Math.max(2, (r.value / o.max) * 100) + '%';
    track.appendChild(fill);
    const pct = document.createElement('span');
    pct.className = 'pc';
    pct.textContent = fmtNum(r.value, o.decimals) + o.unit;
    row.appendChild(name);
    row.appendChild(track);
    row.appendChild(pct);
    container.appendChild(row);
  });
}

function miniCard(parent, item) {
  const card = document.createElement('div');
  card.className = 'mini';
  const v = document.createElement('div');
  v.className = 'v';
  v.textContent = item.value;
  const l = document.createElement('div');
  l.className = 'l';
  l.textContent = item.label;
  const n = document.createElement('div');
  n.className = 'n';
  n.textContent = item.note || '';
  card.appendChild(v);
  card.appendChild(l);
  card.appendChild(n);
  parent.appendChild(card);
}

// ---- Render: hero ----
(function renderHero() {
  const box = document.getElementById('kpis');
  D.hero.forEach(function (item) {
    const card = document.createElement('div');
    card.className = 'kpi';
    const v = document.createElement('div');
    v.className = 'v';
    v.textContent = item.value;
    const l = document.createElement('div');
    l.className = 'l';
    l.textContent = item.label;
    const n = document.createElement('p');
    n.className = 'n';
    n.textContent = item.note;
    const c = document.createElement('p');
    c.className = 'c';
    c.textContent = item.change;
    card.appendChild(v);
    card.appendChild(l);
    card.appendChild(n);
    card.appendChild(c);
    box.appendChild(card);
  });
  document.getElementById('hero-lede').textContent = D.meta.subtitle;
  document.getElementById('updated-date').textContent = D.meta.updated;
})();

// ---- Render: penduduk ----
(function renderPopulation() {
  lineChart(document.getElementById('chart-population'),
    D.populationTrend.map(function (p) { return { label: p.year, value: p.value }; }),
    { decimals: 1, suffix: '' });
  hbars(document.getElementById('bars-island'),
    D.islandShare.map(function (s) { return { name: s.island, value: s.share }; }),
    { max: 100, unit: '%', decimals: 2 });
  document.getElementById('island-note').textContent = D.islandNote;
  const ul = document.getElementById('population-notes');
  D.populationNotes.forEach(function (note) {
    const li = document.createElement('li');
    li.textContent = note;
    ul.appendChild(li);
  });
})();

// ---- Render: ekonomi ----
(function renderEconomy() {
  barLineChart(document.getElementById('chart-growth'),
    D.growth.map(function (g) { return { label: g.year, bar: g.growth, line: g.inflation }; }),
    { decimals: 2 });
  hbars(document.getElementById('bars-sectors'),
    D.sectorsQ4.map(function (s) { return { name: s.sector, value: s.share }; }),
    { max: 20, unit: '%', decimals: 2 });
  const gdp = document.getElementById('gdp-cards');
  miniCard(gdp, { label: 'PDB nominal 2025', value: D.gdp.nominalUsd, note: D.gdp.note });
  miniCard(gdp, { label: 'PDB (PPP) 2025', value: D.gdp.pppUsd, note: D.gdp.note });
  const q = document.getElementById('quarters');
  D.quarters2025.forEach(function (item) {
    const cell = document.createElement('div');
    cell.className = 'q';
    const v = document.createElement('div');
    v.className = 'qv';
    v.textContent = fmtNum(item.growth, 2) + '%';
    const l = document.createElement('div');
    l.className = 'ql';
    l.textContent = 'Triwulan ' + item.q.replace('Q', '') + ' 2025';
    cell.appendChild(v);
    cell.appendChild(l);
    q.appendChild(cell);
  });
})();

// ---- Render: ketenagakerjaan, kemiskinan, IPM ----
(function renderLabour() {
  barChart(document.getElementById('chart-tpt'),
    D.unemployment.map(function (u) { return { label: u.year, value: u.tpt }; }),
    { decimals: 2 });
  const box = document.getElementById('labour-cards');
  D.labour.forEach(function (item) { miniCard(box, item); });
})();

(function renderPoverty() {
  lineChart(document.getElementById('chart-poverty'),
    D.poverty.map(function (p) { return { label: p.period, value: p.rate }; }),
    { decimals: 2, suffix: '%' });
  document.getElementById('poverty-note').textContent = D.povertyNote;
  const box = document.getElementById('poverty-cards');
  D.povertyDetail.forEach(function (item) { miniCard(box, item); });
})();

(function renderHdi() {
  lineChart(document.getElementById('chart-hdi'),
    D.hdi.map(function (h) { return { label: h.year, value: h.value }; }),
    { decimals: 2 });
  const box = document.getElementById('hdi-components');
  D.hdiComponents.forEach(function (item) { miniCard(box, item); });
  hbars(document.getElementById('bars-hdi'),
    D.hdiTop.map(function (h) { return { name: h.province, value: h.value }; }),
    { max: 100, unit: '', decimals: 2 });
})();

// ---- Render: tabel provinsi (cari + urut) ----
(function renderProvinces() {
  const body = document.getElementById('prov-body');
  const search = document.getElementById('prov-search');
  const count = document.getElementById('prov-count');
  const note = document.getElementById('prov-note');
  const total = 284438.8; // ribu jiwa, total nasional 2025 (BPS)
  let sortKey = 'pop';
  let sortDesc = true;

  function rows() {
    const q = search.value.trim().toLowerCase();
    let list = D.provinces.map(function (p, i) {
      return { rank: i + 1, name: p.name, pop: p.pop, share: (p.pop / total) * 100, density: p.density };
    });
    if (q) list = list.filter(function (r) { return r.name.toLowerCase().indexOf(q) !== -1; });
    list.sort(function (a, b) {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string') return sortDesc ? bv.localeCompare(av, 'id') : av.localeCompare(bv, 'id');
      return sortDesc ? bv - av : av - bv;
    });
    return list;
  }

  function draw() {
    const list = rows();
    body.innerHTML = '';
    list.forEach(function (r) {
      const tr = document.createElement('tr');
      if (r.rank <= 5) tr.className = 'top';
      const cells = [
        r.rank,
        r.name,
        fmtNum(r.pop, 1),
        fmtNum(r.share, 2) + '%',
        fmtNum(r.density, 0),
      ];
      cells.forEach(function (value, i) {
        const td = document.createElement('td');
        if (i >= 2) td.className = 'num';
        td.textContent = value;
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    count.textContent = list.length + ' dari 34 provinsi ditampilkan';
  }

  document.querySelectorAll('#prov-table thead th').forEach(function (th) {
    th.addEventListener('click', function () {
      const key = th.getAttribute('data-key');
      if (sortKey === key) {
        sortDesc = !sortDesc;
      } else {
        sortKey = key;
        sortDesc = key !== 'name';
      }
      document.querySelectorAll('#prov-table thead th').forEach(function (h) { h.classList.remove('sorted', 'desc'); });
      th.classList.add('sorted');
      if (sortDesc) th.classList.add('desc');
      draw();
    });
  });
  search.addEventListener('input', draw);
  note.textContent = D.provincesNote;
  draw();
})();

// ---- Render: sumber data ----
(function renderSources() {
  const ol = document.getElementById('sources');
  D.sources.forEach(function (s) {
    const li = document.createElement('li');
    li.textContent = s.text + ' — ';
    const a = document.createElement('a');
    a.href = s.url;
    a.textContent = s.url.indexOf('dukcapil') !== -1 ? 'dukcapil.kemendagri.go.id' : 'bps.go.id';
    a.rel = 'noopener';
    li.appendChild(a);
    ol.appendChild(li);
  });
})();
