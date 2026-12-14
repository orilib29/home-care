/* ============ Animation controller ============
   spec = { rig:'side'|'front', env:[...], A:{pose}, B:{pose}, C:{pose}, hl:'thigh', period:ms, loop:['A','B'] }
       or { scene:'id', map:{A:'x',B:'y'}, loop:['A','B'], period:ms }
   ctl.set(state, {mirror}) where state = 'A' | 'B' | 'C' | 'loop' (continuous) | 'demo' (idle showcase) */
const ANIM = (() => {
  const injected = new Set();
  function inject(id, css) {
    if (injected.has(id)) return;
    injected.add(id);
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  }
  inject('_shared', SC._shared + `
  .arw path{fill:none;stroke:#f0a35e;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round}
  .arw{opacity:.95;transition:opacity .4s;animation:arwp 1.6s ease-in-out infinite}
  svg.arw-off .arw{opacity:0;animation:none}
  @keyframes arwp{50%{opacity:.45}}`);
  /* direction arrows: spec.arrow = "path" | {d, both} | [..] — shown whenever the pose is not the resting "A" */
  function arrows(spec) {
    if (!spec.arrow) return "";
    const list = [].concat(spec.arrow).map(a => typeof a === "string" ? { d: a } : a);
    return `<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#f0a35e"/></marker></defs>
      <g class="arw">${list.map(a => `<path d="${a.d}" marker-end="url(#ah)" ${a.both ? 'marker-start="url(#ah)"' : ""}/>`).join("")}</g>`;
  }
  const arrowState = (svg, st) => svg.classList.toggle("arw-off", st === "A");

  function mount(box, spec) {
    box.innerHTML = '';
    if (!spec) return { set() {}, destroy() {} };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 200 200');
    svg.setAttribute('aria-hidden', 'true');
    box.appendChild(svg);
    return spec.scene ? sceneCtl(svg, spec) : rigCtl(svg, spec);
  }

  /* ---------- scene ---------- */
  function sceneCtl(svg, spec) {
    const S = SC[spec.scene];
    inject(spec.scene, S.css);
    svg.classList.add('sc', 'sc-' + spec.scene);
    svg.innerHTML = `<g class="mir">${S.svg}${arrows(spec)}</g>`;
    const mir = svg.querySelector('.mir');
    let timer = null, cur = null;
    const map = s => (spec.map && spec.map[s]) || s;
    const show = s => { const v = map(s); arrowState(svg, s); if (svg.dataset.st !== v) svg.dataset.st = v; };
    function set(state, o = {}) {
      mir.setAttribute('transform', o.mirror ? 'translate(200 0) scale(-1 1)' : '');
      if (state === cur) return;
      cur = state; clearInterval(timer); timer = null;
      if (state === 'loop' || state === 'demo') {
        const seq = spec.loop || ['A', 'B'];
        if (seq.length < 2) { show(seq[0]); return; }
        let i = 0; show(seq[0]);
        const per = (spec.period || (state === 'demo' ? 3200 : 3000)) / seq.length;
        timer = setInterval(() => { i = (i + 1) % seq.length; show(seq[i]); }, per);
      } else show(state);
    }
    return { set, destroy() { clearInterval(timer); } };
  }

  /* ---------- body rig ---------- */
  function rigCtl(svg, spec) {
    const draw = spec.rig === 'front' ? RIG.front : RIG.side;
    const base = spec.rig === 'front' ? RIG.FBASE : RIG.BASE;
    const pose = k => Object.assign({}, base, spec.base || {}, spec[k] || spec.A || {});
    svg.innerHTML = `<g class="mir"><g class="env">${RIG.env(spec.env)}</g><g class="fig"></g>${arrows(spec)}</g>`;
    const fig = svg.querySelector('.fig'), mir = svg.querySelector('.mir');
    let cur = pose('A'), from = cur, to = cur, t0 = 0, dur = 1, mode = 'A', raf = 0, loopT0 = 0, lastHl = null;
    const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    function paint(p, hl) { fig.innerHTML = draw(p, hl); }
    function frame(now) {
      raf = 0;
      let hl = null;
      if (mode === 'loop' || mode === 'demo') {
        const seq = spec.loop || ['A', 'B'];
        const per = spec.period || (mode === 'demo' ? 3600 : 3000);
        const seg = per / seq.length;
        const el = (now - loopT0) % per, i = Math.floor(el / seg), f = (el - i * seg) / seg;
        // move during first 55% of each segment, then hold
        const k = ease(Math.min(1, f / (mode === 'demo' ? .45 : .55)));
        cur = RIG.lerp(pose(seq[i]), pose(seq[(i + 1) % seq.length]), k);
        hl = spec.hl && (seq[(i + 1) % seq.length] !== 'A' || k < 1) ? spec.hl : null;
        paint(cur, hl);
        raf = requestAnimationFrame(frame);
        return;
      }
      const k = Math.min(1, (now - t0) / dur);
      cur = RIG.lerp(from, to, ease(k));
      hl = spec.hl && mode !== 'A' ? spec.hl : null;
      paint(cur, hl);
      if (k < 1) raf = requestAnimationFrame(frame);
      void lastHl;
    }
    function set(state, o = {}) {
      mir.setAttribute('transform', o.mirror ? 'translate(200 0) scale(-1 1)' : '');
      if (state === mode && raf) return;
      if (state === mode && state !== 'loop' && state !== 'demo') return;
      mode = state; arrowState(svg, state);
      if (raf) cancelAnimationFrame(raf);
      if (state === 'loop' || state === 'demo') { loopT0 = performance.now(); }
      else { from = cur; to = pose(state); t0 = performance.now(); dur = spec.tween || 900;
        if (o.snap) { cur = to; paint(cur, spec.hl && state !== "A" ? spec.hl : null); return; } }
      raf = requestAnimationFrame(frame);
    }
    paint(cur); arrowState(svg, "A");
    return { set, destroy() { if (raf) cancelAnimationFrame(raf); } };
  }
  return { mount };
})();
