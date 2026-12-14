/* ============ Core: registry, storage, audio, voice, wake lock ============ */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const stripHtml = s => String(s ?? '').replace(/<br\s*\/?>/g, '. ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/* ---- registry: data files call CARE.cat(...) and CARE.add(...) ---- */
const CARE = {
  cats: [], items: [],
  cat(c) { this.cats.push(c); },
  add(...list) { list.forEach(t => this.items.push(t)); },
  byId(id) { return this.items.find(t => t.id === id); },
  inCat(cid) { return this.items.filter(t => t.cat === cid); },
  catOf(t) { return this.cats.find(c => c.id === t.cat); }
};

/* ---- storage ---- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('care.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('care.' + k, JSON.stringify(v)); } catch {} }
};

function toast(msg, ms = 2600) {
  const t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, ms);
}

/* ---- audio ---- */
const AUD = (() => {
  let ctx, master, keepAlive, speechPrimed = false;
  let vol = store.get('vol', 70);
  if (navigator.audioSession) { try { navigator.audioSession.type = 'playback'; } catch {} }
  function silentWavUrl() {
    const n = 8000, b = new ArrayBuffer(44 + n), v = new DataView(b);
    const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true);
    v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
    for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
  }
  function unlock() {
    // iPhone silent switch: keep a silent <audio> looping so Web Audio plays like media.
    if (!keepAlive) { keepAlive = new Audio(silentWavUrl()); keepAlive.loop = true; keepAlive.setAttribute('playsinline', ''); }
    if (keepAlive.paused) keepAlive.play().catch(() => {});
    if (!speechPrimed && 'speechSynthesis' in window) {
      speechPrimed = true; const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u);
    }
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.connect(ctx.destination); apply();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function apply() { if (master) master.gain.value = Math.pow(vol / 100, 2); }
  function setVol(v) { vol = +v; store.set('vol', vol); apply(); }
  function tone(freq, at, dur, type = 'sine', peak = 0.7) {
    const c = unlock(), t = c.currentTime + at;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  const sfx = {
    tick: () => tone(660, 0, 0.09, 'sine', 0.4),
    hold: () => { tone(880, 0, 0.15); tone(1175, 0.18, 0.25); },
    rest: () => { tone(660, 0, 0.2); tone(494, 0.22, 0.35); },
    go:   () => { tone(740, 0, 0.12); tone(988, 0.14, 0.2); },
    move: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.22, 'triangle', 0.7)),
    ring: (n = 3) => {
      const notes = [784, 988, 1175, 1568, 1175, 1568];
      for (let k = 0; k < n; k++) notes.forEach((f, i) => tone(f, k * 1.4 + i * 0.16, 0.3, 'triangle', 0.8));
    }
  };
  /* spoken cues with the device's Hebrew voice */
  let heVoice = null, voiceOn = store.get('voice', true), sayT;
  function pick() {
    const vs = speechSynthesis.getVoices();
    heVoice = vs.find(v => /^(he|iw)/i.test(v.lang) && /natural|online/i.test(v.name)) || vs.find(v => /^(he|iw)/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) { pick(); speechSynthesis.onvoiceschanged = pick; }
  function say(text, delay = 0, force = false) {
    if ((!voiceOn && !force) || !heVoice || vol === 0) return false;
    const go = () => {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = heVoice; u.lang = heVoice.lang; u.volume = Math.min(1, vol / 100); u.rate = 0.95;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    };
    clearTimeout(sayT); delay ? (sayT = setTimeout(go, delay * 1000)) : go();
    return true;
  }
  function hush() { clearTimeout(sayT); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  return {
    unlock, tone, sfx, say, hush, setVol,
    get vol() { return vol; }, get voiceOn() { return voiceOn; }, get hasVoice() { return !!heVoice; },
    toggleVoice() { voiceOn = !voiceOn; store.set('voice', voiceOn); return voiceOn; }
  };
})();
document.addEventListener('pointerdown', () => AUD.unlock(), { once: true });

/* volume widget (re-used on every treatment page) */
function volWidget() {
  const d = document.createElement('div');
  d.className = 'vol';
  d.innerHTML = `<span>🔊</span><input type="range" min="0" max="100" step="1" value="${AUD.vol}">
    <span class="val">${AUD.vol}%</span><button class="tst" title="בדיקת צליל">בדיקה</button>
    <button class="vc${AUD.voiceOn ? '' : ' off'}" title="הקראה קולית">🗣 קול</button>`;
  const r = d.querySelector('input'), val = d.querySelector('.val'), vc = d.querySelector('.vc');
  r.oninput = () => { AUD.setVol(r.value); val.textContent = r.value + '%'; };
  d.querySelector('.tst').onclick = () => { AUD.unlock(); AUD.sfx.ring(1); AUD.say('בדיקת צליל'); };
  vc.onclick = () => {
    const on = AUD.toggleVoice(); vc.classList.toggle('off', !on);
    if (on) { AUD.unlock(); AUD.hasVoice ? AUD.say('קול פעיל') : alert('לא נמצא קול בעברית במכשיר הזה. יושמעו צלילים בלבד.'); }
  };
  return d;
}

/* ---- screen wake lock ---- */
const WAKE = (() => {
  let lock = null, want = false;
  async function on() {
    want = true;
    try { if ('wakeLock' in navigator && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => lock = null); } } catch {}
  }
  function off() { want = false; lock?.release(); lock = null; }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && want) on(); });
  return { on, off };
})();

/* ---- interval reminders (work while the app is open) ---- */
const REMIND = (() => {
  const all = () => store.get('remind', {});
  function set(id, minutes) {
    const r = all();
    if (minutes) r[id] = { every: minutes, next: Date.now() + minutes * 60000 }; else delete r[id];
    store.set('remind', r);
    if (minutes && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission();
  }
  function get(id) { return all()[id]; }
  function check() {
    const r = all(), now = Date.now(); let changed = false;
    for (const id in r) {
      if (now >= r[id].next) {
        r[id].next = now + r[id].every * 60000; changed = true;
        fire(id);
      }
    }
    if (changed) store.set('remind', r);
  }
  function fire(id) {
    const t = CARE.byId(id); if (!t) return;
    const msg = t.remind?.text || `הגיע הזמן: ${t.name}`;
    AUD.sfx.ring(2); AUD.say(msg, 1.5, true);
    try { if ('Notification' in window && Notification.permission === 'granted') new Notification('תזכורת טיפול', { body: msg, icon: 'icon-192.png' }); } catch {}
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="card"><div style="font-size:2.4rem">⏰</div><h2>${esc(t.name)}</h2>
      <p class="desc">${esc(msg)}</p><div class="controls">
      <button class="btn primary" data-go>פתח</button><button class="btn ghost" data-x>סגור</button></div></div>`;
    m.querySelector('[data-go]').onclick = () => { m.remove(); location.hash = '#/t/' + id; };
    m.querySelector('[data-x]').onclick = () => m.remove();
    document.body.appendChild(m);
  }
  setInterval(check, 15000);
  return { set, get, check };
})();
