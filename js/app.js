/* ============ App shell: routing and views ============ */
const APP = $('app');
let current = null;   // active player (destroyed on navigation)

const favs = () => store.get('favs', []);
function toggleFav(id) { const f = favs(); const i = f.indexOf(id); i < 0 ? f.push(id) : f.splice(i, 1); store.set('favs', f); return i < 0; }

function itemHtml(t) {
  const c = CARE.catOf(t);
  return `<button class="item" style="--c:${c.color}" data-go="#/t/${t.id}"><span class="ic">${t.icon}</span>
    <span class="tx"><b>${esc(t.name)}</b><small>${esc(t.sub || '')}</small></span>
    <span class="badge ${t.type === 'timer' ? 't' : 's'}">${t.type === 'timer' ? '⏱ טיימר' : '📋 שלבים'}</span></button>`;
}

function viewHome() {
  const f = favs().map(id => CARE.byId(id)).filter(Boolean);
  APP.innerHTML = `
    <div class="hero"><img class="logo" src="icon.svg" alt="">
      <div><h1>טיפול עצמי בבית</h1><p>הדרכות צעד-אחר-צעד, טיימרים והדגמות מונפשות למטופלים אחרי שחרור מבית החולים.</p></div></div>
    <input class="search" id="q" type="search" placeholder="🔍 חיפוש טיפול (למשל: קטטר, ברך, זריקה)">
    <div id="results" class="list" hidden></div>
    <div id="homeMain" style="display:flex;flex-direction:column;gap:12px">
      ${f.length ? `<div class="sec-title"><span>⭐ התוכנית שלי</span></div><div class="list">${f.map(itemHtml).join('')}</div>` : ''}
      <div class="sec-title"><span>תחומי טיפול</span><span>${CARE.items.length} הדרכות</span></div>
      <div class="cats">${CARE.cats.map(c => `<button class="cat" style="--c:${c.color}" data-go="#/c/${c.id}">
        <span class="cnt">${CARE.inCat(c.id).length}</span><span class="ic">${c.icon}</span><b>${esc(c.name)}</b><small>${esc(c.desc)}</small></button>`).join('')}</div>
      ${f.length ? '' : '<p class="desc">טיפ: סמן ⭐ בהדרכות שהצוות המליץ לך – הן יופיעו כאן בראש העמוד.</p>'}
    </div>
    <div class="disc">⚠️ המידע באתר הוא הדרכה כללית ואינו מחליף ייעוץ רפואי או את ההוראות האישיות של הצוות המטפל. במצב חירום חייג <b>101</b>.</div>`;
  const q = $('q'), res = $('results'), main = $('homeMain');
  q.oninput = () => {
    const s = q.value.trim();
    res.hidden = !s; main.hidden = !!s;
    if (!s) return;
    const hit = CARE.items.filter(t => (t.name + ' ' + (t.sub || '') + ' ' + CARE.catOf(t).name + ' ' + stripHtml(t.info?.about || '')).includes(s));
    res.innerHTML = hit.length ? hit.map(itemHtml).join('') : '<p class="desc">לא נמצאו תוצאות.</p>';
  };
}

function topBar(title, back, extra = '') {
  return `<div class="top"><button class="back" data-go="${back}">→</button><h1>${title}</h1>${extra}</div>`;
}

function viewCat(id) {
  const c = CARE.cats.find(x => x.id === id);
  if (!c) return viewHome();
  APP.innerHTML = topBar(`${c.icon} ${esc(c.name)}`, '#/') + `<p class="desc" style="text-align:right">${esc(c.desc)}</p>
    <div class="list">${CARE.inCat(id).map(itemHtml).join('')}</div>`;
}

function viewTreatment(id, tab) {
  const T = CARE.byId(id);
  if (!T) return viewHome();
  const c = CARE.catOf(T), fav = favs().includes(id);
  const tabs = [['do', T.type === 'timer' ? 'תרגול' : 'ביצוע']];
  if (T.rotation) tabs.push(['rot', 'אתרים']);
  if (T.log) tabs.push(['log', 'יומן']);
  tabs.push(['info', 'מידע ואזהרות']);
  tab = tabs.some(x => x[0] === tab) ? tab : 'do';
  APP.innerHTML = topBar(`${T.icon} ${esc(T.name)}`, '#/c/' + c.id, `<button class="star${fav ? ' on' : ''}" id="star" title="הוסף לתוכנית שלי">${fav ? '★' : '☆'}</button>`) +
    `<div id="volBox"></div>
     <div class="tabs">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${l}</button>`).join('')}</div>
     <div id="remBox"></div><div id="pane" style="display:flex;flex-direction:column;gap:12px"></div>`;
  $('volBox').appendChild(volWidget());
  $('star').onclick = e => { const on = toggleFav(id); e.target.classList.toggle('on', on); e.target.textContent = on ? '★' : '☆'; toast(on ? 'נוסף לתוכנית שלי' : 'הוסר מהתוכנית שלי'); };
  if (T.remind && tab === 'do') $('remBox').appendChild(RemindWidget(T));
  const pane = $('pane');
  if (tab === 'do') current = T.type === 'timer' ? TimerPlayer(pane, T) : StepsPlayer(pane, T);
  else if (tab === 'log') LogTool(pane, T);
  else if (tab === 'rot') RotationTool(pane, T);
  else InfoView(pane, T);
  APP.querySelector('.tabs').onclick = e => {
    const k = e.target.dataset.tab; if (!k || k === tab) return;
    history.replaceState(null, '', `#/t/${id}/${k}`); route();
  };
}

function route() {
  if (current) { current.destroy(); current = null; }
  const [, kind, id, tab] = (location.hash || '#/').split('/');
  if (kind === 'c') viewCat(id);
  else if (kind === 't') viewTreatment(id, tab);
  else viewHome();
  document.title = (APP.querySelector('h1')?.textContent || 'טיפול עצמי בבית').replace(/^[^\p{L}]+/u, '');
}
APP.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { location.hash = g.dataset.go; window.scrollTo(0, 0); }
});
addEventListener('hashchange', route);
route();
REMIND.check();
