/* ============ Tools: log, injection-site rotation, reminder, info ============ */
const fmtDT = ts => { const d = new Date(ts); return d.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }); };
const localInput = ts => { const d = new Date(ts - new Date().getTimezoneOffset() * 60000); return d.toISOString().slice(0, 16); };

function LogTool(root, T) {
  const L = T.log, key = 'log.' + T.id;
  const all = () => store.get(key, []);
  root.innerHTML = `<section class="card left">
    <h2>${esc(L.title || 'יומן')}</h2>
    <div class="form" data-r="form">
      ${L.fields.map(f => `<label class="${f.type === 'text' ? 'full' : ''}">${esc(f.label)}${f.type === 'select'
        ? `<select data-k="${f.k}"><option value=""></option>${f.opts.map(o => `<option>${esc(o)}</option>`).join('')}</select>`
        : `<input data-k="${f.k}" type="${f.type === 'number' ? 'number' : 'text'}" ${f.type === 'number' ? 'step="any" inputmode="decimal"' : ''}>`}</label>`).join('')}
      <label class="full">תאריך ושעה<input type="datetime-local" data-r="ts"></label>
    </div>
    <button class="btn primary" data-r="save">➕ הוסף רישום</button>
    <div class="alert" data-r="alert" hidden></div>
    <div class="sum" data-r="sum"></div>
    <div data-r="chart"></div>
    <div style="overflow-x:auto"><table class="log" data-r="table"></table></div>
    <div class="controls"><button class="btn ghost small" data-r="copy">📋 העתק לשיתוף עם הצוות</button><button class="btn ghost small" data-r="clear">🗑 מחק הכל</button></div>
  </section>`;
  const R = {}; root.querySelectorAll('[data-r]').forEach(e => R[e.dataset.r] = e);
  R.ts.value = localInput(Date.now());

  function draw() {
    const rows = all().sort((a, b) => b.ts - a.ts);
    R.table.innerHTML = rows.length ? `<tr><th>מתי</th>${L.fields.map(f => `<th>${esc(f.label)}</th>`).join('')}<th></th></tr>` +
      rows.slice(0, 60).map(r => `<tr><td>${fmtDT(r.ts)}</td>${L.fields.map(f => `<td>${esc(r[f.k] ?? '')}</td>`).join('')}<td class="x"><button data-del="${r.ts}" title="מחק">✕</button></td></tr>`).join('')
      : '<tr><td class="mute">עדיין אין רישומים.</td></tr>';
    // totals
    R.sum.innerHTML = '';
    if (L.sumBy) {
      const since = Date.now() - 864e5, recent = rows.filter(r => r.ts >= since && +r[L.sumBy]);
      const groups = {};
      recent.forEach(r => { const g = L.groupBy ? (r[L.groupBy] || '—') : 'סה"כ'; groups[g] = (groups[g] || 0) + +r[L.sumBy]; });
      R.sum.innerHTML = Object.keys(groups).length ? `<span class="mute">24 השעות האחרונות:</span>` + Object.entries(groups).map(([g, v]) => `<span>${L.groupBy ? esc(g) + ': ' : ''}<b>${Math.round(v)}</b> ${esc(L.unit || '')}</span>`).join('') : '';
    }
    // sparkline
    R.chart.innerHTML = '';
    if (L.chart) {
      const pts = rows.filter(r => r[L.chart] !== '' && !isNaN(+r[L.chart])).slice(0, 20).reverse();
      if (pts.length >= 2) {
        const vs = pts.map(r => +r[L.chart]), lo = Math.min(...vs), hi = Math.max(...vs), span = hi - lo || 1, W = 300, H = 80;
        const xy = vs.map((v, k) => [10 + k * (W - 20) / (vs.length - 1), H - 12 - (v - lo) / span * (H - 26)]);
        R.chart.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;background:var(--card2);border:1px solid var(--line);border-radius:12px">
          <polyline points="${xy.map(p => p.join(',')).join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>
          ${xy.map((p, k) => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="var(--accent)"><title>${vs[k]}</title></circle>`).join('')}
          <text x="${W - 6}" y="12" fill="#8b96a6" font-size="10" text-anchor="end">${hi}</text><text x="${W - 6}" y="${H - 2}" fill="#8b96a6" font-size="10" text-anchor="end">${lo}</text></svg>`;
      }
    }
  }
  R.save.onclick = () => {
    const e = { ts: new Date(R.ts.value).getTime() || Date.now() };
    let any = false;
    R.form.querySelectorAll('[data-k]').forEach(i => { e[i.dataset.k] = i.value.trim(); if (i.value.trim()) any = true; });
    if (!any) return toast('מלא לפחות שדה אחד');
    const list = all(); list.push(e); store.set(key, list);
    const msg = L.alert && L.alert(e, list);
    R.alert.hidden = !msg; R.alert.textContent = msg ? '⚠️ ' + msg : '';
    if (msg) AUD.sfx.rest();
    R.form.querySelectorAll('[data-k]').forEach(i => i.value = '');
    R.ts.value = localInput(Date.now());
    toast('נרשם ✓'); draw();
  };
  R.table.onclick = ev => {
    const ts = ev.target.dataset.del; if (!ts) return;
    if (!confirm('למחוק רישום זה?')) return;
    store.set(key, all().filter(r => String(r.ts) !== ts)); draw();
  };
  R.copy.onclick = async () => {
    const rows = all().sort((a, b) => a.ts - b.ts);
    const txt = `${T.name} – ${L.title || 'יומן'}\n` + rows.map(r => fmtDT(r.ts) + ' | ' + L.fields.map(f => r[f.k] ? `${f.label}: ${r[f.k]}` : '').filter(Boolean).join(', ')).join('\n');
    try { await navigator.clipboard.writeText(txt); toast('הועתק – אפשר להדביק בהודעה לצוות'); }
    catch { prompt('העתק את הטקסט:', txt); }
  };
  R.clear.onclick = () => { if (confirm('למחוק את כל הרישומים ביומן זה?')) { store.set(key, []); draw(); } };
  draw();
}

function RotationTool(root, T) {
  const RT = T.rotation, key = 'rot.' + T.id;
  const get = () => store.get(key, {});
  root.innerHTML = `<section class="card rot"><h2>${esc(RT.title)}</h2>
    <p class="desc">החלף אתר בכל הזרקה. האתר המומלץ הבא מסומן בטבעת. לחץ על אתר כדי לרשום הזרקה.</p>
    <div data-r="map"></div><div class="sum" data-r="legend"></div></section>`;
  const map = root.querySelector('[data-r=map]'), leg = root.querySelector('[data-r=legend]');
  function draw() {
    const used = get(), now = Date.now();
    const order = RT.sites.slice().sort((a, b) => (used[a.id] || 0) - (used[b.id] || 0));
    const next = order[0].id;
    const col = id => { const t = used[id]; if (!t) return '#5ec4b6'; const h = (now - t) / 36e5; return h < 24 ? '#e8656a' : h < 72 ? '#f0a35e' : '#5ec4b6'; };
    map.innerHTML = `<svg viewBox="0 0 200 220"><path d="M30 20 L170 20 Q190 120 168 210 L32 210 Q10 120 30 20 Z" fill="${SKIN}"/>
      <path d="M95 122 q5 7 10 0" stroke="#b07f5c" stroke-width="3" fill="none"/>
      <circle cx="100" cy="124" r="30" fill="none" stroke="#e8656a" stroke-width="1.5" stroke-dasharray="4 4"/>
      ${RT.sites.map(s => `<g class="site" data-id="${s.id}">${s.id === next ? `<circle cx="${s.x}" cy="${s.y}" r="17" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 3"><animateTransform attributeName="transform" type="rotate" from="0 ${s.x} ${s.y}" to="360 ${s.x} ${s.y}" dur="6s" repeatCount="indefinite"/></circle>` : ''}
        <circle cx="${s.x}" cy="${s.y}" r="12" fill="${col(s.id)}"/><text x="${s.x}" y="${s.y + 4}" text-anchor="middle">${s.id}</text></g>`).join('')}
      <text x="44" y="204" text-anchor="middle" fill="#7a5640" font-size="11" font-weight="700">ימין</text><text x="156" y="204" text-anchor="middle" fill="#7a5640" font-size="11" font-weight="700">שמאל</text><text x="100" y="204" text-anchor="middle" fill="#7a5640" font-size="9">(של המטופל)</text></svg>`;
    leg.innerHTML = `<span style="color:#e8656a">● היום</span><span style="color:#f0a35e">● 1–3 ימים</span><span style="color:#5ec4b6">● פנוי</span>
      <span>הבא: <b>${esc(RT.sites.find(s => s.id === next).label)}</b></span>`;
  }
  map.onclick = e => {
    const g = e.target.closest('.site'); if (!g) return;
    const s = RT.sites.find(x => x.id === g.dataset.id);
    if (!confirm(`לרשום הזרקה עכשיו ב: ${s.label}?`)) return;
    const u = get(); u[s.id] = Date.now(); store.set(key, u);
    if (T.log && T.log.fields.some(f => f.k === 'site')) { const k = 'log.' + T.id, l = store.get(k, []); l.push({ ts: Date.now(), site: s.label }); store.set(k, l); }
    toast('נרשם: ' + s.label); draw();
  };
  draw();
}

function RemindWidget(T) {
  const d = document.createElement('div');
  const opts = [0, 30, 60, 120, 180, 240, 360, 480, 720];
  const label = m => m === 0 ? 'כבוי' : m < 60 ? `כל ${m} דק'` : m === 60 ? 'כל שעה' : `כל ${m / 60} שעות`;
  function draw() {
    const r = REMIND.get(T.id);
    d.className = 'remind' + (r ? ' on' : '');
    d.innerHTML = `<span style="font-size:1.4rem">⏰</span><div class="grow"><b>תזכורת</b><br><span class="mute">${r ? 'הבאה ב-' + new Date(r.next).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) + ' (כשהאפליקציה פתוחה)' : esc(T.remind?.text || 'קבע תזכורת חוזרת')}</span></div>
      <select>${opts.map(m => `<option value="${m}" ${(r ? r.every : 0) === m ? 'selected' : ''}>${label(m)}</option>`).join('')}</select>`;
    d.querySelector('select').onchange = e => { AUD.unlock(); REMIND.set(T.id, +e.target.value); draw(); if (+e.target.value) toast('תזכורת הופעלה. השאר את האפליקציה פתוחה ברקע.'); };
  }
  draw();
  return d;
}

function InfoView(root, T) {
  const I = T.info || {};
  const li = a => a && a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
  root.innerHTML = `<section class="card left"><div class="info">
    ${I.about ? `<div><h3>על הטיפול</h3><p>${I.about}</p></div>` : ''}
    ${I.when ? `<div><h3>מתי ובאיזו תדירות</h3><p>${I.when}</p></div>` : ''}
    ${I.tips ? `<div><h3>טיפים</h3>${li(I.tips)}</div>` : ''}
    ${I.warn ? `<div class="red"><h3>🚩 מתי לפנות לצוות / למיון</h3>${li(I.warn)}<p class="mute" style="margin-top:6px">במצב חירום חייג <b>101</b> (מד"א).</p></div>` : ''}
    <div class="disc">ההנחיות באפליקציה הן כלליות ואינן מחליפות את ההוראות האישיות שקיבלת מהצוות המטפל. במקרה של סתירה – פעל לפי הצוות שלך.</div>
    ${I.src ? `<p class="src">מקורות: ${I.src}</p>` : ''}
  </div></section>`;
}
