/* ============ Timer player: stages → exercises → phases ============ */
function TimerPlayer(root, T) {
  const CD_SECONDS = 5, CIRC = 2 * Math.PI * 118;
  const cfgKey = 'cfg.' + T.id;
  const cfg = () => store.get(cfgKey, {});
  const exCfg = (si, ei) => Object.assign({}, T.stages[si].ex[ei], (cfg()[si] || {})[ei] || {});

  root.innerHTML = `
    <nav class="steps" data-r="steps"></nav>
    <div class="banner" data-r="banner" hidden>🎉 כל הכבוד! סיימת את כל השלבים</div>
    <section class="card">
      <h2 data-r="title"></h2>
      <p class="desc" data-r="desc"></p>
      <div class="illus"><span class="side" data-r="side"></span><div class="stage" data-r="stage"></div><div class="howto" data-r="howto"></div></div>
      <div class="ring hold" data-r="ring">
        <svg viewBox="0 0 260 260"><circle class="bgc" cx="130" cy="130" r="118"/><circle class="fg" data-r="arc" cx="130" cy="130" r="118"/></svg>
        <div class="center"><div class="phase" data-r="phase"></div><div class="time" data-r="time">0:00</div><div class="rep" data-r="rep"></div></div>
      </div>
      <div class="next" data-r="next"></div>
      <div class="cd" data-r="cd" hidden><div>השלב הבא, <b data-r="cdName"></b>, מתחיל בעוד</div><div class="cdn" data-r="cdNum">5</div><button class="btn" data-r="cdCancel">ביטול</button></div>
      <div class="bar"><div data-r="progress"></div></div>
      <div class="controls">
        <button class="btn primary" data-r="start">הפעל</button>
        <button class="btn" data-r="skip" disabled>דלג ⏭</button>
        <button class="btn ghost" data-r="reset" disabled>איפוס שלב</button>
      </div>
    </section>
    <div class="controls"><button class="btn ghost small" data-r="adjust">⚙ התאמת חזרות וזמנים</button><button class="btn ghost small" data-r="newSession">↺ התחל סשן חדש</button></div>
    <section class="card left" data-r="adjPanel" hidden></section>`;
  const R = {}; root.querySelectorAll('[data-r]').forEach(e => R[e.dataset.r] = e);
  R.arc.style.strokeDasharray = CIRC;

  const N = T.stages.length;
  const state = { stage: 0, done: Array(N).fill(false), phases: [], pi: 0, endAt: 0, left: 0, running: false, paused: false, finished: false, lastSec: -1, cd: null };
  let anim = null, animEx = null;

  /* ---- build phases for a stage ---- */
  function build(si) {
    const st = T.stages[si], P = [];
    st.ex.forEach((_, ei) => {
      const ex = exCfg(si, ei);
      const sides = ex.sides ? (ex.sides === true ? ['ימין', 'שמאל'] : ex.sides) : [null];
      sides.forEach((side, k) => {
        const b = { ex, ei, side, mirror: k === 1 };
        const tag = side ? ` — ${side}` : '';
        if (ex.dur) P.push(Object.assign({}, b, { label: ex.name + tag, type: 'go', dur: ex.dur, st: ex.cycle ? 'loop' : 'B', first: true }));
        else {
          const reps = ex.reps || 1;
          for (let r = 1; r <= reps; r++) {
            if (ex.seq) ex.seq.forEach((q, qi) => P.push(Object.assign({}, b, { label: q.label, type: q.type || 'hold', dur: q.dur, st: q.st, rep: r, reps, say: q.say, seqStart: qi === 0, first: r === 1 && qi === 0 })));
            else {
              P.push(Object.assign({}, b, { label: `${ex.name} — החזקה`, type: 'hold', dur: ex.hold, st: 'B', rep: r, reps, first: r === 1 }));
              if (r < reps) P.push(Object.assign({}, b, { label: 'מנוחה', type: 'rest', dur: ex.rest, st: 'A', rep: r, reps }));
            }
          }
        }
        if (k < sides.length - 1) P.push(Object.assign({}, b, { label: `מנוחה · הבא: צד ${sides[k + 1]}`, type: 'rest', dur: ex.sideRest || 10, st: 'A', between: true, mirror: true, nextName: `צד ${sides[k + 1]}`, side: sides[k + 1] }));
      });
      if (ei < st.ex.length - 1) {
        const nx = exCfg(si, ei + 1);
        P.push({ ex: nx, ei: ei + 1, label: `מנוחה לפני ${nx.name}`, type: 'rest', dur: st.between || 15, st: 'demo', between: true, preview: true, nextName: nx.name });
      }
    });
    return P.filter(p => p.dur > 0);
  }

  function selectStage(i) {
    if (state.running && !confirm('הטיימר פועל. לעבור שלב ולעצור אותו?')) return false;
    stop(); state.cd = null; state.stage = i;
    state.phases = build(i); state.pi = 0; state.finished = false;
    state.left = state.phases[0].dur * 1000;
    render(); return true;
  }
  function start() {
    AUD.unlock();
    if (state.finished) selectStage(state.stage);
    if (!state.running) { state.running = true; state.paused = false; state.endAt = Date.now() + state.left; cue(); }
    else if (state.paused) { state.paused = false; state.endAt = Date.now() + state.left; }
    else { state.paused = true; state.left = state.endAt - Date.now(); WAKE.off(); }
    if (!state.paused) WAKE.on();
    render();
  }
  function stop() { state.running = false; state.paused = false; WAKE.off(); }

  function cue() {
    const p = state.phases[state.pi], ex = p.ex;
    if (p.between) { AUD.sfx.rest(); AUD.say(`מנוחה. הבא: ${p.nextName}`, 0.6); return; }
    if (p.first) { AUD.sfx.move(); AUD.say(ex.cue || (ex.name + (p.side ? `, צד ${p.side}` : '')), 0.45); return; }
    const s = p.type === 'rest' ? AUD.sfx.rest : p.type === 'go' ? AUD.sfx.go : AUD.sfx.hold;
    s();
    if (p.say) AUD.say(p.say, 0.4);
    else if (!ex.seq && p.type === 'hold' && p.rep === p.reps && p.reps > 2) AUD.say('חזרה אחרונה', 0.45);
    else if (ex.seq && p.seqStart && p.rep === p.reps && p.reps > 2) AUD.say('אחרונה', 0.45);
  }
  function advance() {
    state.pi++;
    if (state.pi >= state.phases.length) return finish();
    state.endAt += state.phases[state.pi].dur * 1000; state.lastSec = -1; cue();
  }
  function finish() {
    stop(); state.finished = true; state.pi = state.phases.length - 1; state.left = 0; state.done[state.stage] = true;
    const next = state.stage + 1;
    if (next < N && !state.done[next]) {
      AUD.sfx.ring(2);
      if (T.autoNext !== false) { state.cd = { endAt: Date.now() + CD_SECONDS * 1000, next, lastSec: CD_SECONDS }; WAKE.on(); }
    } else AUD.sfx.ring(3);
    if (state.done.every(Boolean)) {
      R.banner.hidden = false; AUD.say('כל הכבוד, סיימת', 3.2);
      const h = store.get('hist', {}); (h[T.id] = h[T.id] || []).push(Date.now()); store.set('hist', h);
    }
    render();
  }
  function skip() {
    if (!state.running) return;
    if (state.paused) { state.paused = false; WAKE.on(); }
    state.endAt = Date.now(); tick();
  }
  function tickCountdown() {
    const cd = state.cd, left = cd.endAt - Date.now(), sec = Math.ceil(left / 1000);
    if (left <= 0) { state.cd = null; selectStage(cd.next); start(); return; }
    if (sec !== cd.lastSec) { cd.lastSec = sec; if (sec <= 2) AUD.sfx.tick(); }
    render();
  }
  function tick() {
    if (!root.isConnected) { clearInterval(iv); stop(); anim && anim.destroy(); return; }
    if (state.cd) return tickCountdown();
    if (!state.running || state.paused) return;
    const now = Date.now();
    while (state.running && now >= state.endAt) advance();
    if (!state.running) return;
    state.left = state.endAt - now;
    const sec = Math.ceil(state.left / 1000);
    if (sec !== state.lastSec) { if (sec <= 3 && sec >= 1 && state.phases[state.pi].dur >= 10) AUD.sfx.tick(); state.lastSec = sec; }
    render();
  }
  const iv = setInterval(tick, 200);

  const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  let lastSteps = '';
  function render() {
    const st = T.stages[state.stage], p = state.phases[state.pi];
    const stepsHtml = T.stages.map((s, i) => `<button class="step${i === state.stage ? ' active' : ''}${state.done[i] ? ' done' : ''}" data-i="${i}"><span class="n">שלב ${i + 1}</span><span class="t">${esc(s.name)}</span></button>`).join('');
    if (stepsHtml !== lastSteps) { R.steps.innerHTML = stepsHtml; lastSteps = stepsHtml; R.steps.querySelector('.active')?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    R.title.textContent = st.name;
    const d = st.desc || describe(state.stage);
    if (R.desc.innerHTML !== d) R.desc.innerHTML = d;
    R.ring.className = 'ring ' + (p.type === 'rest' ? 'rest' : p.type === 'go' ? 'go' : 'hold');
    R.phase.textContent = state.finished ? 'הושלם ✓' : p.label;
    R.time.textContent = fmt(state.left);
    R.rep.textContent = p.between ? '' : p.rep ? `${p.ex.name}${p.side ? ' · ' + p.side : ''} · חזרה ${p.rep} מתוך ${p.reps}` : (p.side ? `צד ${p.side}` : '');
    const frac = state.finished ? 1 : 1 - state.left / (p.dur * 1000);
    R.arc.style.strokeDashoffset = CIRC * (1 - frac);
    const n = state.phases[state.pi + 1];
    R.cd.hidden = !state.cd;
    if (state.cd) { R.cdName.textContent = T.stages[state.cd.next].name; R.cdNum.textContent = Math.max(1, Math.ceil((state.cd.endAt - Date.now()) / 1000)); }
    R.next.hidden = !!state.cd;
    R.next.textContent = state.finished ? (state.stage < N - 1 ? `המשך לשלב ${state.stage + 2}: ${T.stages[state.stage + 1].name}` : '')
      : (n ? `הבא: ${n.label}${n.rep && n.type === 'hold' && !n.ex.seq ? ` (${n.rep}/${n.reps})` : ''}` : 'אחרון בשלב');
    const total = state.phases.reduce((a, x) => a + x.dur, 0);
    const el = state.phases.slice(0, state.pi).reduce((a, x) => a + x.dur, 0) + (p.dur - state.left / 1000);
    R.progress.style.width = (state.finished ? 100 : Math.min(100, el / total * 100)) + '%';
    const nextOpen = state.stage < N - 1 && !state.done[state.stage + 1];
    R.start.textContent = state.cd ? 'התחל עכשיו ▶' : state.finished ? (nextOpen ? 'לשלב הבא ▶' : 'הפעל שוב') : !state.running ? 'הפעל' : state.paused ? 'המשך' : 'השהה';
    R.skip.disabled = !state.running;
    R.reset.disabled = !state.running && !state.finished && state.pi === 0;
    renderIllus(p);
  }
  function describe(si) {
    return T.stages[si].ex.map((_, ei) => {
      const ex = exCfg(si, ei), sd = ex.sides ? ' לכל צד' : '';
      if (ex.dur) return `${ex.name}: ${fmt(ex.dur * 1000)} דק'${sd}`;
      if (ex.seq) return `${ex.name}: ${ex.reps} חזרות${sd}`;
      return `${ex.name}: ${ex.reps} חזרות × ${ex.hold} שנ' החזקה, ${ex.rest} שנ' מנוחה${sd}`;
    }).join('<br>');
  }
  function renderIllus(p) {
    const ex = p.ex;
    if (ex !== animEx && (!animEx || ex.anim !== animEx.anim)) { anim && anim.destroy(); anim = ANIM.mount(R.stage, ex.anim); }
    animEx = ex;
    R.stage.parentElement.style.display = ex.anim ? '' : 'none';
    const idle = !state.running || state.paused || state.finished;
    const mirror = !!p.mirror && !!(ex.anim && (ex.anim.rig || ex.anim.mirror));
    let s = idle ? 'demo' : (p.st || 'B');
    anim.set(s, { mirror });
    let text = ex.howto || '';
    if (!idle && p.between) text = (p.preview ? '' : 'הרפה. ') + '<span style="color:var(--mute)">הבא: </span>' + (p.preview ? ex.howto : p.nextName);
    else if (!idle && p.type === 'rest' && !ex.seq) text = 'הרפה ונשום.<br><span style="color:var(--mute)">' + (ex.howto || '') + '</span>';
    if (R.howto.innerHTML !== text) R.howto.innerHTML = text;
    R.side.textContent = p.side ? 'צד ' + p.side : '';
  }

  /* ---- adjust reps / times (stored per treatment) ---- */
  function openAdjust() {
    const si = state.stage, c = cfg();
    const rows = T.stages[si].ex.map((e0, ei) => {
      const ex = exCfg(si, ei);
      const f = (k, lbl) => ex[k] != null ? `<label>${lbl}<input type="number" min="1" max="3600" data-ei="${ei}" data-k="${k}" value="${ex[k]}"></label>` : '';
      return `<h3>${esc(e0.name)}</h3><div class="form">${f('reps', 'חזרות')}${f('hold', 'החזקה (שנ\')')}${f('rest', 'מנוחה (שנ\')')}${f('dur', 'משך (שנ\')')}</div>`;
    }).join('');
    R.adjPanel.innerHTML = `<h2>התאמה לשלב: ${esc(T.stages[si].name)}</h2><p class="desc" style="text-align:right">אם הפיזיותרפיסט נתן לך מספרים אחרים – עדכן כאן. ההגדרות נשמרות במכשיר.</p>${rows}
      <div class="controls"><button class="btn primary" data-a="save">שמור</button><button class="btn ghost" data-a="def">ברירת מחדל</button><button class="btn ghost" data-a="x">סגור</button></div>`;
    R.adjPanel.hidden = false; R.adjPanel.scrollIntoView({ behavior: 'smooth' });
    R.adjPanel.onclick = e => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === 'save') {
        const s = c[si] = {};
        R.adjPanel.querySelectorAll('input').forEach(i => { const v = +i.value; if (v > 0) (s[i.dataset.ei] = s[i.dataset.ei] || {})[i.dataset.k] = v; });
        store.set(cfgKey, c); toast('נשמר');
      } else if (a === 'def') { delete c[si]; store.set(cfgKey, c); toast('הוחזר לברירת מחדל'); }
      R.adjPanel.hidden = true; state.running = false; selectStage(si);
    };
  }

  R.steps.addEventListener('click', e => { const b = e.target.closest('.step'); if (b) selectStage(+b.dataset.i); });
  R.start.onclick = () => {
    if (state.cd) { const nx = state.cd.next; state.cd = null; selectStage(nx); start(); return; }
    if (state.finished && state.stage < N - 1 && !state.done[state.stage + 1]) { selectStage(state.stage + 1); start(); }
    else start();
  };
  R.skip.onclick = skip;
  R.cdCancel.onclick = () => { state.cd = null; WAKE.off(); render(); };
  R.reset.onclick = () => { state.running = false; selectStage(state.stage); };
  R.adjust.onclick = openAdjust;
  R.newSession.onclick = () => {
    if (state.running && !confirm('להתחיל סשן חדש? הטיימר הנוכחי ייעצר.')) return;
    state.running = false; state.done = Array(N).fill(false); R.banner.hidden = true; selectStage(0);
  };
  selectStage(0);
  return { destroy() { clearInterval(iv); stop(); anim && anim.destroy(); } };
}
