/* ============ Parametric body figure (side + front view) ============
   Side view: figure faces +x when standing. Angles in degrees.
     body  – world angle of pelvis→shoulders (-90 = upright, 180 = lying, head left; 0 = head right)
     neck  – head bend relative to torso (+ = chin toward chest when facing right/up)
     sh/el, sh2/el2   – near / far arm: shoulder flexion (0 = along body), elbow flexion
     hip/kn/an, hip2/kn2/an2 – near / far leg: hip flexion, knee flexion, ankle dorsiflexion
     arch  – torso curve (+ = belly side bulges, - = back rounded)
   Front view: see front(). */
const RIG = (() => {
  const L = { torso: 46, neck: 6, head: 11, ua: 25, fa: 22, hand: 6, th: 33, sh: 31, foot: 13 };
  const C = { skin: '#e6b48f', skinF: '#c4916c', shirt: '#4f86c6', shirtF: '#3c6aa0', pants: '#3c4a66', pantsF: '#2c3750', hair: '#3a2a22', feat: '#5a3a2c' };
  const R = Math.PI / 180;
  const P = (p, a, l) => [p[0] + Math.cos(a * R) * l, p[1] + Math.sin(a * R) * l];
  const f = n => n.toFixed(1);
  const seg = (a, b, w, col, extra = '') => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const dot = (p, r, col, extra = '') => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="${col}" ${extra}/>`;

  const BASE = { x: 95, y: 115, tuck: 0, body: -90, neck: 0, arch: 0, sh: 0, el: 0, sh2: 0, el2: 0, hip: 0, kn: 0, an: 0, hip2: 0, kn2: 0, an2: 0 };

  function side(p0, hl) {
    const p = Object.assign({}, BASE, p0);
    const hip = [p.x, p.y], tA = p.body, ant = tA + 90;
    const top = P(hip, tA, L.torso);
    const shP = P(hip, tA, L.torso - 5);
    const headA = tA + (p.neck || 0);
    const tk = p.tuck || 0;
    const neckP = P(P(top, headA, L.neck), tA - 90, tk * .5);
    const headC = P(P(top, headA, L.neck + L.head), tA - 90, tk);
    const mid = P(hip, tA, L.torso / 2), ctrl = P(mid, ant, p.arch);
    const arm = (s, e) => {
      const a1 = tA + 180 - s, elb = P(shP, a1, L.ua), a2 = a1 - e, wr = P(elb, a2, L.fa), hd = P(wr, a2, L.hand * 0.6);
      return { elb, wr, hd };
    };
    const leg = (h, k, a) => {
      const a1 = tA + 180 - h, kn = P(hip, a1, L.th), a2 = a1 + k, an = P(kn, a2, L.sh), a3 = a2 - 90 - a;
      return { kn, an, toe: P(an, a3, L.foot), heel: P(an, a3 + 180, 3) };
    };
    const A1 = arm(p.sh, p.el), A2 = arm(p.sh2, p.el2);
    const G1 = leg(p.hip, p.kn, p.an), G2 = leg(p.hip2, p.kn2, p.an2);
    let s = '';
    // walking aids behind the body (walker frame / far crutch)
    const FL = 183;
    if (p.walker != null) {
      const w = p.walker, ty = p.walkerY || 124;
      s += `<g stroke="#9fb8d6" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M${f(w)} ${FL} L${f(w)} ${ty} M${f(w - 26)} ${FL} L${f(w - 26)} ${ty} M${f(w - 29)} ${ty} L${f(w + 3)} ${ty} M${f(w - 26)} ${ty + 30} L${f(w)} ${ty + 30}"/></g>
        <circle cx="${f(w)}" cy="${FL - 2}" r="3" fill="#cfd8e3"/><circle cx="${f(w - 26)}" cy="${FL - 2}" r="3" fill="#cfd8e3"/>`;
    }
    if (p.crutch != null) s += `<path d="M${f(p.crutch)} ${FL} L${f(shP[0] - 4)} ${f(shP[1] + 10)}" stroke="#8b96a6" stroke-width="4" stroke-linecap="round"/>`;
    // far limbs
    s += seg(shP, A2.elb, 10, C.shirtF) + seg(A2.elb, A2.wr, 8.5, C.skinF) + dot(A2.hd, 5, C.skinF);
    s += seg(hip, G2.kn, 14, C.pantsF) + seg(G2.kn, G2.an, 11, C.skinF) + seg(G2.heel, G2.toe, 7, C.skinF);
    // neck (under the collar), torso
    s += seg(P(top, tA + 180, 4), neckP, 8, C.skinF);
    s += `<path d="M${f(hip[0])} ${f(hip[1])} Q${f(ctrl[0])} ${f(ctrl[1])} ${f(top[0])} ${f(top[1])}" stroke="${C.shirt}" stroke-width="25" stroke-linecap="round" fill="none"/>`;
    s += dot(hip, 12.5, C.pants);
    // head: face looks along fwd, hair covers crown and back
    const u = headA, fwd = headA + 90, r = L.head;
    const hp = (a, d = r) => P(headC, a, d);
    s += dot(headC, r, C.skin);
    const h0 = hp(u + 38, r + .6), h1 = hp(u - 150, r + .6), hq = hp(u - 70, 2);
    s += `<path d="M${f(h0[0])} ${f(h0[1])} A${r + .6} ${r + .6} 0 0 0 ${f(h1[0])} ${f(h1[1])} Q${f(hq[0])} ${f(hq[1])} ${f(h0[0])} ${f(h0[1])} Z" fill="${C.hair}"/>`;
    const ear = hp(u - 95, 1.5);
    s += `<ellipse cx="${f(ear[0])}" cy="${f(ear[1])}" rx="2.6" ry="3.6" transform="rotate(${f(u + 90)} ${f(ear[0])} ${f(ear[1])})" fill="${C.skinF}"/>`;
    s += dot(hp(fwd, r - .3), 2.4, C.skin);                                  // nose
    s += dot(P(hp(fwd, 6), u, 2), 1.5, C.hair);                              // eye
    const m0 = P(hp(fwd, 6), u, -5), m1 = P(hp(fwd, 9.5), u, -5);
    s += `<path d="M${f(m0[0])} ${f(m0[1])} L${f(m1[0])} ${f(m1[1])}" stroke="${C.feat}" stroke-width="1.3" stroke-linecap="round"/>`;
    // near limbs
    s += seg(hip, G1.kn, 14, C.pants) + seg(G1.kn, G1.an, 11, C.skin) + seg(G1.heel, G1.toe, 7, C.skin);
    s += seg(shP, A1.elb, 10, C.shirt) + seg(A1.elb, A1.wr, 8.5, C.skin) + dot(A1.hd, 5, C.skin);
    if (p.cane != null) s += `<path d="M${f(p.cane)} ${FL} L${f(A1.hd[0])} ${f(A1.hd[1])} l6 -2" stroke="#b08850" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
    if (p.crutch1 != null) s += `<path d="M${f(p.crutch1)} ${FL} L${f(shP[0] + 3)} ${f(shP[1] + 10)} M${f(A1.hd[0] - 4)} ${f(A1.hd[1])} h8" stroke="#cfd8e3" stroke-width="4" stroke-linecap="round"/>`;
    // highlight
    if (hl) {
      const H = { thigh: seg(hip, G1.kn, 14, '#ff7a45'), calf: seg(G1.kn, G1.an, 11, '#ff7a45'), glute: dot(P(hip, ant + 180, 4), 11, '#ff7a45'),
        abs: `<path d="M${f(hip[0])} ${f(hip[1])} Q${f(ctrl[0])} ${f(ctrl[1])} ${f(top[0])} ${f(top[1])}" stroke="#ff7a45" stroke-width="9" fill="none" transform="translate(${f(Math.cos(ant * R) * 8)} ${f(Math.sin(ant * R) * 8)})" stroke-linecap="round"/>`,
        back: `<path d="M${f(hip[0])} ${f(hip[1])} Q${f(ctrl[0])} ${f(ctrl[1])} ${f(top[0])} ${f(top[1])}" stroke="#ff7a45" stroke-width="9" fill="none" transform="translate(${f(-Math.cos(ant * R) * 8)} ${f(-Math.sin(ant * R) * 8)})" stroke-linecap="round"/>`,
        shoulder: dot(shP, 9, '#ff7a45'), neck: seg(top, neckP, 8, '#ff7a45'), arm: seg(shP, A1.elb, 10, '#ff7a45'), foot: seg(G1.heel, G1.toe, 7, '#ff7a45') };
      s += `<g class="hl">${hl.split(' ').map(k => H[k] || '').join('')}</g>`;
    }
    const g = p.flipX ? `<g transform="translate(200 0) scale(-1 1)">${s}</g>` : s;
    return g;
  }

  /* Front view. x,y = pelvis centre.
     lean – trunk side-bend (+ = toward viewer's right), tilt – head side-bend, turn – head rotation (-1..1),
     shrug – shoulders lift (px), aL/aR – arm abduction (L = figure's left, on viewer's right),
     eL/eR – elbow bend, lL/lR – leg abduction, fL/fR – hip flexion (knee lift), kL/kR – knee flex (when lifted), rise – heels up (px) */
  const FBASE = { x: 100, y: 112, lean: 0, tilt: 0, turn: 0, shrug: 0, aL: 8, aR: 8, eL: 0, eR: 0, lL: 4, lR: 4, fL: 0, fR: 0, kL: 0, kR: 0, rise: 0 };
  function front(p0, hl) {
    const p = Object.assign({}, FBASE, p0);
    const pel = [p.x, p.y - p.rise], up = -90 + p.lean, perp = up + 90;
    const sc = P(pel, up, L.torso);
    const shL = P(P(sc, perp, 15), up, p.shrug - 4), shR = P(P(sc, perp, -15), up, p.shrug - 4);
    const hpL = P(pel, perp, 8), hpR = P(pel, perp, -8);
    const headA = up + p.tilt, neckP = P(sc, headA, L.neck), hc = P(neckP, headA, L.head);
    const armL = () => { const a1 = 90 - p.aL + p.lean, e = P(shL, a1, L.ua), a2 = a1 - p.eL, w = P(e, a2, L.fa); return [e, w, P(w, a2, 3)]; };
    const armR = () => { const a1 = 90 + p.aR + p.lean, e = P(shR, a1, L.ua), a2 = a1 + p.eR, w = P(e, a2, L.fa); return [e, w, P(w, a2, 3)]; };
    const legF = (hp, ab, fl, kf, sgn) => {
      const a = 90 - sgn * ab, k = P(hp, a, L.th * Math.cos(fl * R)), an = P(k, a, L.sh * Math.abs(Math.cos((fl - kf) * R)));
      return [k, an];
    };
    const [kL, anL] = legF(hpL, p.lL, p.fL, p.kL, 1), [kR, anR] = legF(hpR, p.lR, p.fR, p.kR, -1);
    const kd = (k, fl) => fl > 5 ? dot(k, 8 + fl / 12, C.pants) : "";
    const [eL, wL, hL] = armL(), [eR, wR, hR] = armR();
    let s = '';
    // legs
    s += seg(hpL, kL, 14, C.pants) + seg(kL, anL, 11, C.skin) + `<ellipse cx="${f(anL[0] + 2)}" cy="${f(anL[1] + 3)}" rx="6" ry="4" fill="${C.skin}"/>`;
    s += kd(kL, p.fL);
    s += seg(hpR, kR, 14, C.pants) + seg(kR, anR, 11, C.skin) + `<ellipse cx="${f(anR[0] - 2)}" cy="${f(anR[1] + 3)}" rx="6" ry="4" fill="${C.skin}"/>`;
    s += kd(kR, p.fR);
    // pelvis + torso
    const pl = P(pel, perp, 13), pr = P(pel, perp, -13);
    s += `<path d="M${f(pl[0])} ${f(pl[1])} L${f(shL[0])} ${f(shL[1])} L${f(shR[0])} ${f(shR[1])} L${f(pr[0])} ${f(pr[1])} Z" fill="${C.shirt}" stroke="${C.shirt}" stroke-width="10" stroke-linejoin="round"/>`;
    s += `<path d="M${f(pl[0])} ${f(pl[1])} L${f(pr[0])} ${f(pr[1])}" stroke="${C.pants}" stroke-width="14" stroke-linecap="round"/>`;
    s += seg(sc, neckP, 9, C.skin);
    // arms
    s += seg(shL, eL, 10, C.shirt) + seg(eL, wL, 8.5, C.skin) + dot(hL, 5, C.skin);
    s += seg(shR, eR, 10, C.shirt) + seg(eR, wR, 8.5, C.skin) + dot(hR, 5, C.skin);
    // head
    const t = p.turn * 6.5, fx = (dx, dy) => { const a = P(hc, headA + 90, dx); return P(a, headA, dy); };
    s += `<g>${dot(hc, L.head + 0.5, C.skin)}`;
    const h1 = fx(-L.head, 1), h2 = fx(L.head, 1);
    s += `<path d="M${f(h1[0])} ${f(h1[1])} A${L.head + .5} ${L.head + .5} 0 0 1 ${f(h2[0])} ${f(h2[1])} Z" fill="${C.hair}"/>`;
    s += dot(fx(-4 + t, -1), 1.6, C.hair) + dot(fx(4 + t, -1), 1.6, C.hair);
    const m1 = fx(-3 + t, -6), m2 = fx(3 + t, -6);
    s += dot(fx(t * 1.2, -3), 1.8, C.skinF);
    s += `<path d="M${f(m1[0])} ${f(m1[1])} L${f(m2[0])} ${f(m2[1])}" stroke="${C.feat}" stroke-width="1.6" stroke-linecap="round"/></g>`;
    if (hl) {
      const H = { shoulder: dot(shL, 8, '#ff7a45') + dot(shR, 8, '#ff7a45'), neck: seg(sc, neckP, 9, '#ff7a45'),
        hipout: dot(hpL, 9, '#ff7a45'), calf: seg(kL, anL, 11, '#ff7a45') + seg(kR, anR, 11, '#ff7a45'),
        back: `<path d="M${f(pl[0])} ${f(pl[1])} L${f(shL[0])} ${f(shL[1])} L${f(shR[0])} ${f(shR[1])} L${f(pr[0])} ${f(pr[1])} Z" fill="#ff7a45"/>` };
      s += `<g class="hl">${hl.split(' ').map(k => H[k] || '').join('')}</g>`;
    }
    return p.flipX ? `<g transform="translate(200 0) scale(-1 1)">${s}</g>` : s;
  }

  /* ---- environment props ---- */
  const ENV = {
    floor: () => `<line x1="5" y1="183" x2="195" y2="183" stroke="#3a4452" stroke-width="3" stroke-linecap="round"/>`,
    mat: () => `<rect x="8" y="182" width="184" height="6" rx="3" fill="#3f6f6a"/>`,
    bed: () => `<rect x="10" y="142" width="182" height="13" rx="5" fill="#3a4658"/><rect x="10" y="155" width="182" height="5" rx="2" fill="#2c3644"/>
      <rect x="16" y="160" width="6" height="22" fill="#2c3644"/><rect x="180" y="160" width="6" height="22" fill="#2c3644"/>
      <rect x="18" y="133" width="30" height="10" rx="5" fill="#cfd8e3"/>`,
    chair: () => `<g fill="#6b5844"><rect x="52" y="100" width="7" height="60" rx="3"/><rect x="52" y="157" width="52" height="7" rx="3"/>
      <rect x="56" y="162" width="5" height="20"/><rect x="96" y="162" width="5" height="20"/></g>`,
    chairBack: () => `<g fill="#6b5844"><rect x="132" y="96" width="7" height="86" rx="3"/><rect x="128" y="92" width="40" height="7" rx="3"/><rect x="160" y="92" width="7" height="90" rx="3"/></g>`,
    chairFront: () => `<g fill="#6b5844"><rect x="66" y="132" width="68" height="8" rx="3"/><rect x="68" y="70" width="64" height="8" rx="3"/>
      <rect x="68" y="70" width="6" height="112"/><rect x="126" y="70" width="6" height="112"/></g>`,
    table: () => `<g fill="#6b5844"><rect x="118" y="118" width="80" height="8" rx="3"/><rect x="186" y="126" width="6" height="56"/></g>`,
    wall: () => `<rect x="166" y="14" width="10" height="170" fill="#3a4452"/>`,
    wallFront: () => `<rect x="20" y="12" width="160" height="171" fill="#232a35" stroke="#3a4452" stroke-width="2"/>`,
    stool: () => `<g fill="#6b5844"><rect x="150" y="150" width="34" height="6" rx="3"/><rect x="154" y="156" width="5" height="26"/><rect x="175" y="156" width="5" height="26"/></g>`,
    roll: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="#e9844f"/><path d="M${x - 5} ${y - 4} Q${x} ${y} ${x - 5} ${y + 4}" stroke="#f6b183" stroke-width="2" fill="none"/>`,
    ball: (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#e9844f"/>`,
    stick: () => ``,
    towelStrap: () => ``
  };
  function env(list = []) {
    return list.map(e => { const [k, a] = e.split(':'); const args = a ? a.split(',').map(Number) : []; return ENV[k] ? ENV[k](...args) : ''; }).join('');
  }

  const lerp = (a, b, t) => { const o = {}; for (const k in b) o[k] = typeof b[k] === 'number' ? (a[k] ?? b[k]) + (b[k] - (a[k] ?? b[k])) * t : b[k]; for (const k in a) if (!(k in o)) o[k] = a[k]; return o; };
  return { side, front, env, lerp, BASE, FBASE, C, ENV };
})();
