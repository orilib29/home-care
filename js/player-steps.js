/* ============ Step-by-step player (procedures) ============ */
function StepsPlayer(root, T) {
  const steps = [];
  if (T.prep) steps.push({ t: 'ציוד נדרש', prep: T.prep, anim: { scene: 'meds' } });
  steps.push(...T.steps);
  steps.push({ t: 'סיימת!', end: true, anim: { scene: 'clock' } });
  const MC = 2 * Math.PI * 32;
  let i = 0, anim = null, animSpec = null, tm = null;
  const checked = new Set();

  root.innerHTML = `<section class="card">
    <div class="sp-head"><span class="sp-n" data-r="n"></span><button class="btn ghost small" data-r="read">🔊 הקרא</button></div>
    <div class="dots" data-r="dots"></div>
    <div class="illus"><div class="stage" data-r="stage"></div></div>
    <h2 data-r="title"></h2>
    <div class="sp-text" data-r="text"></div>
    <div data-r="extra" style="width:100%;display:flex;flex-direction:column;gap:10px"></div>
    <div class="controls"><button class="btn" data-r="prev">→ הקודם</button><button class="btn primary" data-r="next">הבא ←</button></div>
  </section>`;
  const R = {}; root.querySelectorAll('[data-r]').forEach(e => R[e.dataset.r] = e);

  function stopTimer() { if (tm) { clearInterval(tm.iv); tm = null; WAKE.off(); } }
  function timerBlock(s) {
    const d = document.createElement('div');
    d.className = 'stimer';
    d.innerHTML = `<div class="mini"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" stroke="#2b3340"/><circle class="fg" cx="40" cy="40" r="32" stroke="#6aa8e8" stroke-dasharray="${MC.toFixed(2)}" stroke-dashoffset="${MC.toFixed(2)}"/></svg><span>${fmt(s.timer)}</span></div>
      <div class="lbl"><b>⏱ ${esc(s.timerLabel || 'טיימר')}</b><br><span class="mute">${s.timer >= 60 ? fmt(s.timer) + " דקות" : s.timer + " שניות"}</span></div>
      <button class="btn small" data-t="go">הפעל</button>`;
    const fg = d.querySelector('.fg'), num = d.querySelector('span'), btn = d.querySelector('button');
    let left = s.timer * 1000, endAt = 0, running = false, lastSec = -1;
    const paint = () => { num.textContent = fmt(left / 1000); fg.setAttribute("stroke-dashoffset", (MC * (left / (s.timer * 1000))).toFixed(2)); };
    btn.onclick = () => {
      AUD.unlock();
      if (left <= 0) { left = s.timer * 1000; paint(); }
      if (!running) {
        running = true; endAt = Date.now() + left; btn.textContent = 'השהה'; AUD.sfx.go(); WAKE.on();
        stopTimer();
        tm = { iv: setInterval(() => {
          left = endAt - Date.now();
          const sec = Math.ceil(left / 1000);
          if (sec !== lastSec) { lastSec = sec; if (sec <= 3 && sec >= 1) AUD.sfx.tick(); }
          if (left <= 0) { left = 0; running = false; stopTimer(); btn.textContent = 'שוב'; AUD.sfx.ring(1); AUD.say('הזמן עבר', 1); }
          paint();
        }, 200) };
      } else { running = false; left = endAt - Date.now(); stopTimer(); btn.textContent = 'המשך'; }
    };
    paint();
    return d;
  }
  const fmt = sec => { const s = Math.max(0, Math.ceil(sec)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  function render() {
    stopTimer(); AUD.hush();
    const s = steps[i];
    R.n.textContent = s.end ? 'סיום' : `שלב ${i + 1} מתוך ${steps.length - 1}`;
    R.dots.innerHTML = steps.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'done' : ''}" data-k="${k}"></i>`).join('');
    R.title.textContent = s.t;
    if (s.anim !== animSpec) { anim && anim.destroy(); anim = ANIM.mount(R.stage, s.anim); animSpec = s.anim; }
    anim.set(s.anim && s.anim.st ? s.anim.st : 'demo');
    R.extra.innerHTML = '';
    if (s.prep) {
      R.text.innerHTML = 'הכן את הציוד לפני שמתחילים, על משטח נקי ויבש:';
      const c = document.createElement('div'); c.className = 'checks';
      c.innerHTML = s.prep.map((p, k) => `<label class="${checked.has(k) ? 'ok' : ''}"><input type="checkbox" data-k="${k}" ${checked.has(k) ? 'checked' : ''}>${esc(p)}</label>`).join('');
      c.onchange = e => { const k = +e.target.dataset.k; e.target.checked ? checked.add(k) : checked.delete(k); e.target.parentElement.classList.toggle('ok', e.target.checked); };
      R.extra.appendChild(c);
    } else if (s.end) {
      R.text.innerHTML = `סיימת את כל השלבים של <b>${esc(T.name)}</b>. ${T.log ? 'אפשר לרשום ביומן בלשונית <b>יומן</b>.' : ''}`;
    } else R.text.innerHTML = s.d;
    if (s.tip) R.extra.insertAdjacentHTML('beforeend', `<div class="note tip">💡 ${s.tip}</div>`);
    if (s.warn) R.extra.insertAdjacentHTML('beforeend', `<div class="note warn">⚠️ ${s.warn}</div>`);
    if (s.timer) R.extra.appendChild(timerBlock(s));
    R.prev.disabled = i === 0;
    R.next.textContent = s.end ? 'מההתחלה ↺' : i === steps.length - 2 ? 'סיום ✓' : 'הבא ←';
    R.read.hidden = !AUD.hasVoice;
  }
  function go(k) {
    if (k === steps.length - 1 && i !== k) { AUD.sfx.ring(1); const h = store.get('hist', {}); (h[T.id] = h[T.id] || []).push(Date.now()); store.set('hist', h); }
    i = Math.max(0, Math.min(steps.length - 1, k)); render();
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  R.prev.onclick = () => go(i - 1);
  R.next.onclick = () => go(steps[i].end ? 0 : i + 1);
  R.dots.onclick = e => { if (e.target.dataset.k) go(+e.target.dataset.k); };
  R.read.onclick = () => { AUD.unlock(); const s = steps[i]; AUD.say(s.t + '. ' + stripHtml(s.prep ? s.prep.join(', ') : s.d || ''), 0, true); };
  render();
  return { destroy() { stopTimer(); anim && anim.destroy(); AUD.hush(); } };
}
