/* ============ Scenes for the third batch of guides ============
   Uses helpers from scenes.js (SKIN, HAIR, profile, belly, hand) and scenes2.js (fig, lbl, pointHand, LB_CSS). */
const OK = (x, y) => `<g transform="translate(${x} ${y})"><circle r="13" fill="#1f3a2c" stroke="#7fc97f" stroke-width="2.5"/><path d="M-6 0 L-2 5 L7 -5" stroke="#7fc97f" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const NO = (x, y) => `<g transform="translate(${x} ${y})"><circle r="13" fill="#3a1f22" stroke="#e8656a" stroke-width="2.5"/><path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="#e8656a" stroke-width="3" stroke-linecap="round"/></g>`;
/* show only the panel matching the state: .p<ST> elements */
const panels = (id, states) => states.map(s => `.sc-${id} .p${s}{display:none}.sc-${id}[data-st=${s}] .p${s}{display:block}`).join('');

/* ---------- Brandt-Daroff: sit, lie on one side, sit, lie on the other ---------- */
SC.bd = {
  svg: `<rect x="14" y="134" width="172" height="16" rx="6" fill="#3a4658"/><rect x="20" y="150" width="6" height="34" fill="#2c3644"/><rect x="174" y="150" width="6" height="34" fill="#2c3644"/>
  <line x1="5" y1="185" x2="195" y2="185" stroke="#3a4452" stroke-width="3"/>
  <g class="legs"><rect x="88" y="118" width="11" height="62" rx="5" fill="#6b7fa8"/><rect x="101" y="118" width="11" height="62" rx="5" fill="#6b7fa8"/>
    <rect x="84" y="178" width="15" height="6" rx="3" fill="${SKIN}"/><rect x="101" y="178" width="15" height="6" rx="3" fill="${SKIN}"/></g>
  <g class="up"><rect x="84" y="74" width="32" height="48" rx="10" fill="#4f86c6"/>
    <g class="hd"><circle cx="100" cy="60" r="14" fill="${SKIN}"/><path d="M86 58 Q88 44 100 44 Q112 44 114 58 Q100 50 86 58Z" fill="${HAIR}"/>
      <g class="fc"><circle cx="95" cy="62" r="1.8" fill="${HAIR}"/><circle cx="105" cy="62" r="1.8" fill="${HAIR}"/><path d="M96 69 h8" stroke="${HAIR}" stroke-width="1.5"/></g></g></g>
  <g class="pA">${lbl(100, 22, 'שב זקוף בשפת המיטה', 'lbo')}</g>
  <g class="pR">${lbl(100, 22, 'שכב על הצד – מבט 45° למעלה', 'lbo')}</g>
  <g class="pL">${lbl(100, 22, 'שכב על הצד השני – מבט 45° למעלה', 'lbo')}</g>`,
  css: LB_CSS + panels('bd', ['A', 'R', 'L']) + `
  .sc-bd .up{transform-origin:100px 120px;transition:transform 1s ease-in-out}
  .sc-bd[data-st=R] .up{transform:rotate(-90deg) translate(-6px,0)}.sc-bd[data-st=L] .up{transform:rotate(90deg) translate(6px,0)}
  .sc-bd .fc{transition:transform .8s}.sc-bd[data-st=R] .fc{transform:translate(4px,0)}.sc-bd[data-st=L] .fc{transform:translate(-4px,0)}`
};

/* ---------- hip replacement precautions ---------- */
SC.hipprec = {
  svg: `<g class="pA">${RIG.env(['floor', 'chair'])}${fig({ x: 78, y: 147, body: -40, hip: 140, kn: 90, hip2: 140, kn2: 90, sh: 70, el: 10, sh2: 70, el2: 10 })}${NO(170, 40)}
    ${lbl(100, 22, 'לא להתכופף מעבר ל-90°', 'lbo')}</g>
  <g class="pB">${RIG.env(['floor', 'chair'])}${fig({ x: 78, y: 147, body: -90, hip: 90, kn: 90, hip2: 90, kn2: 90, sh: 30, el: 0, sh2: 0, el2: 72 })}
    <path d="M104 150 L146 180 M142 176 l8 6 M146 172 l4 10" stroke="#9fb8d6" stroke-width="3" stroke-linecap="round" fill="none"/>${OK(170, 40)}
    ${lbl(100, 22, 'מלקט / שוהורן ארוך', 'lbo')}</g>
  <g class="pC"><line x1="5" y1="186" x2="195" y2="186" stroke="#3a4452" stroke-width="3"/>${RIG.front({ lL: -9, lR: -9 })}${NO(170, 40)}
    ${lbl(100, 22, 'לא לשכל רגליים', 'lbo')}</g>
  <g class="pD"><line x1="5" y1="183" x2="195" y2="183" stroke="#3a4452" stroke-width="3"/>
    <path d="M40 183 L46 148 H96 L92 183 Z" fill="#e9edf2"/><rect x="40" y="134" width="60" height="14" rx="5" fill="#9fb8d6"/><rect x="30" y="90" width="18" height="50" rx="4" fill="#e9edf2"/>
    ${fig({ x: 70, y: 133, body: -90, hip: 70, kn: 70, hip2: 70, kn2: 70, sh: 0, el: 60, sh2: 0, el2: 60 })}${OK(170, 40)}
    ${lbl(100, 22, 'מושב אסלה מוגבה', 'lbo')}</g>`,
  css: LB_CSS + panels('hipprec', ['A', 'B', 'C', 'D'])
};

/* ---------- spine surgery: no Bending, Lifting, Twisting ---------- */
SC.spine = {
  svg: `<line x1="5" y1="183" x2="195" y2="183" stroke="#3a4452" stroke-width="3"/>
  <g class="pA">${fig({ x: 80, y: 115, body: -20, hip: 70, hip2: 70, sh: 75, sh2: 75 })}<rect x="128" y="168" width="22" height="15" rx="3" fill="#b08850"/>${NO(170, 40)}
    ${lbl(100, 22, 'לא להתכופף מהגב', 'lbo')}</g>
  <g class="pB">${fig({ x: 82, y: 140, body: -78, hip: 100, kn: 100, an: -10, hip2: 100, kn2: 100, an2: -10, sh: 40, el: 80, sh2: 40, el2: 80 })}
    <rect x="94" y="100" width="20" height="16" rx="3" fill="#b08850"/>${OK(170, 40)}
    ${lbl(100, 22, 'ברכיים כפופות, חפץ קל וצמוד', 'lbo')}</g>
  <g class="pC">${RIG.front({ turn: -1, aL: 30, aR: 30, eL: 60, eR: 60 })}<path d="M64 70 Q100 50 136 70" stroke="#e8656a" stroke-width="3" fill="none"/>${NO(170, 40)}
    ${lbl(100, 22, 'לא לסובב את הגב', 'lbo')}</g>`,
  css: LB_CSS + panels('spine', ['A', 'B', 'C'])
};

/* ---------- wheelchair: brakes on, footrests away ---------- */
SC.wc = {
  svg: `<line x1="5" y1="183" x2="195" y2="183" stroke="#3a4452" stroke-width="3"/>
  <circle cx="90" cy="140" r="42" fill="none" stroke="#8b96a6" stroke-width="5"/><circle cx="90" cy="140" r="4" fill="#8b96a6"/>
  <circle cx="150" cy="174" r="9" fill="none" stroke="#8b96a6" stroke-width="4"/>
  <path d="M60 60 V120 H140 V150 M60 90 H120 M140 150 L156 172" stroke="#5a6678" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="62" y="110" width="76" height="10" rx="3" fill="#3c4a66"/><rect x="56" y="56" width="10" height="60" rx="3" fill="#3c4a66"/>
  <g class="brk"><path d="M116 104 L128 92" stroke="#f0a35e" stroke-width="6" stroke-linecap="round"/><circle cx="128" cy="92" r="16" fill="none" stroke="var(--hold)" stroke-width="2.5" stroke-dasharray="5 4"/></g>
  <g class="fr"><path d="M140 150 L150 160 H170" stroke="#9fb8d6" stroke-width="5" stroke-linecap="round" fill="none"/></g>
  ${lbl(100, 22, 'נעל בלמים · הזז משענות רגליים', 'lbo')}`,
  css: LB_CSS + `.sc-wc .brk{animation:pulse2 1.2s infinite}.sc-wc .fr{transform-origin:140px 150px;animation:frs 2.4s ease-in-out infinite}@keyframes frs{50%{transform:rotate(-70deg)}}`
};

/* ---------- peak flow meter ---------- */
SC.peak = {
  svg: `${profile()}<g class="dev"><rect x="150" y="124" width="48" height="14" rx="5" fill="#e9edf2"/><rect x="146" y="126" width="8" height="10" rx="2" fill="#cfd8e3"/>
    <rect class="mk" x="160" y="122" width="4" height="18" rx="1" fill="#e8656a"/></g>
  <g class="air"><path d="M160 116 h20 M162 146 h16" stroke="#6aa8e8" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(10 18)"><rect width="60" height="10" fill="#e8656a"/><rect x="60" width="50" height="10" fill="#f5c542"/><rect x="110" width="70" height="10" fill="#7fc97f"/>
    <text x="30" y="24" text-anchor="middle" class="z">&lt;50%</text><text x="85" y="24" text-anchor="middle" class="z">50–80%</text><text x="145" y="24" text-anchor="middle" class="z">80%+</text></g>
  ${lbl(100, 196, 'נשיפה חזקה ומהירה', 'lbo')}`,
  css: LB_CSS + `.sc-peak .z{fill:#cfd8e3;font-size:10px;direction:ltr}
  .sc-peak .mk{animation:mk 2.4s ease-out infinite}@keyframes mk{0%,20%{transform:none}50%,100%{transform:translateX(26px)}}
  .sc-peak .air{opacity:0;animation:air 2.4s infinite}@keyframes air{20%,45%{opacity:1}0%,15%,55%,100%{opacity:0}}`
};

/* ---------- CPAP ---------- */
SC.cpap = {
  svg: `<g class="pA">${profile(`<path d="M134 96 L166 100 L160 128 L138 126 Z" fill="#cfe3f8" opacity=".85" stroke="#9fb8d6" stroke-width="2"/>
      <path d="M80 70 Q120 86 136 98 M70 140 Q110 132 140 126" stroke="#5a6678" stroke-width="3" fill="none"/>`)}
    <path d="M160 128 Q170 160 150 186" stroke="#9fb8d6" stroke-width="7" fill="none"/>
    <g class="air"><path d="M160 150 q-6 -6 0 -12 M152 168 q-6 -6 0 -12" stroke="#6aa8e8" stroke-width="2.5" fill="none"/></g>
    ${lbl(100, 14, 'כל לילה, כל השינה', 'lbo')}</g>
  <g class="pB"><path d="M40 120 L160 120 L150 176 Q148 182 140 182 L60 182 Q52 182 50 176 Z" fill="#cfe3f8" opacity=".35" stroke="#cfe3f8" stroke-width="3"/>
    <path d="M70 110 L104 116 L98 142 L76 140 Z" fill="#e9edf2" stroke="#9fb8d6" stroke-width="2" class="m"/>
    <g class="bub"><circle cx="120" cy="150" r="5" fill="#fff" opacity=".6"/><circle cx="132" cy="160" r="4" fill="#fff" opacity=".6"/><circle cx="110" cy="164" r="3" fill="#fff" opacity=".6"/></g>
    ${lbl(100, 40, 'מסכה – מים וסבון עדין כל יום', 'lbo')}${lbl(100, 60, 'צינור ומיכל מים – פעם בשבוע', 'lb')}</g>`,
  css: LB_CSS + panels('cpap', ['A', 'B']) + `.sc-cpap .air{animation:pulse2 2.4s infinite}.sc-cpap .bub{animation:pulse2 1s infinite}
  .sc-cpap .m{animation:dunk 2.4s ease-in-out infinite}@keyframes dunk{50%{transform:translateY(24px)}}`
};

/* ---------- saline nasal irrigation (front view, head tilted over sink) ---------- */
SC.sinus = {
  svg: `<path d="M20 160 H180 L168 196 H32 Z" fill="#cfd8e3"/><ellipse cx="100" cy="160" rx="80" ry="8" fill="#9fb8d6"/>
  <g transform="rotate(-35 100 90)"><ellipse cx="100" cy="86" rx="40" ry="48" fill="${SKIN}"/><path d="M60 80 Q60 36 100 36 Q140 36 140 80 Q128 58 100 56 Q72 58 60 80Z" fill="${HAIR}"/>
    <circle cx="86" cy="80" r="3" fill="${HAIR}"/><circle cx="114" cy="80" r="3" fill="${HAIR}"/>
    <path d="M100 84 L94 104 Q100 108 106 104 Z" fill="${SKIN2}"/><circle cx="96" cy="104" r="2" fill="#7a4a3a"/><circle cx="104" cy="104" r="2" fill="#7a4a3a"/>
    <ellipse cx="100" cy="118" rx="8" ry="5" fill="#4a1f1f"/></g>
  <g class="bot"><rect x="130" y="40" width="26" height="40" rx="8" fill="#e9edf2"/><path d="M134 82 L126 96" stroke="#e9edf2" stroke-width="5" stroke-linecap="round"/></g>
  <g class="fl"><path d="M110 118 Q112 136 110 156" stroke="#6aa8e8" stroke-width="4" fill="none" stroke-dasharray="5 4"/></g>
  ${lbl(60, 20, 'נשום דרך הפה', 'lbo')}${lbl(150, 190, 'הכיור', 'lbm')}`,
  css: LB_CSS + `.sc-sinus .fl path{animation:dash .5s linear infinite}.sc-sinus .bot{animation:sq 1.6s ease-in-out infinite;transform-origin:143px 60px}@keyframes sq{50%{transform:scaleX(.85)}}`
};

/* ---------- sitz bath ---------- */
SC.sitz = {
  svg: `<path d="M50 100 Q50 170 100 176 Q150 170 150 100 Z" fill="#e9edf2"/><path d="M60 176 L70 196 H130 L140 176 Z" fill="#cfd8e3"/>
  <ellipse cx="100" cy="100" rx="56" ry="14" fill="#cfd8e3"/><ellipse cx="100" cy="100" rx="44" ry="9" fill="#6aa8e8"/>
  <g class="st"><path d="M84 88 q-6 -8 0 -16 q6 -8 0 -16 M100 86 q-6 -8 0 -16 q6 -8 0 -16 M116 88 q-6 -8 0 -16 q6 -8 0 -16" stroke="#cfe3f8" stroke-width="2.5" fill="none" opacity=".7"/></g>
  ${lbl(100, 22, 'מים פושרים · 10–15 דקות', 'lbo')}`,
  css: LB_CSS + `.sc-sitz .st{animation:pulse2 2s infinite}`
};

/* ---------- scar massage ---------- */
SC.scar = {
  svg: `<path d="M0 60 Q100 40 200 56 L200 170 Q100 186 0 170 Z" fill="${SKIN}"/>
  <path d="M40 116 Q100 100 160 112" stroke="#c97a6a" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${50 + i * 17} 104 l3 12" stroke="#c97a6a" stroke-width="1.5"/>`).join('')}
  <g class="fg">${pointHand(0, 0, 160, 1, SKIN2)}</g>
  <g class="cr"><circle cx="100" cy="110" r="14" fill="none" stroke="var(--hold)" stroke-width="2.5" stroke-dasharray="5 4"/></g>
  ${lbl(100, 30, 'לחץ חזק בתנועות מעגליות', 'lbo')}${lbl(100, 196, 'רק אחרי שהפצע נסגר לגמרי', 'lb')}`,
  css: LB_CSS + `.sc-scar .fg{offset-path:path("M60 110 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M80 110 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M100 110 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M120 110 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0");offset-rotate:0deg;animation:orbit 6s linear infinite}
  .sc-scar .cr{transform-origin:100px 110px;animation:spin 3s linear infinite}`
};

/* ---------- negative-pressure wound therapy (VAC) ---------- */
SC.vac = {
  svg: `<path d="M0 50 Q100 34 200 46 L200 160 Q100 176 0 160 Z" fill="${SKIN}"/>
  <rect x="44" y="84" width="72" height="40" rx="10" fill="#2b2f36" class="foam"/><rect x="36" y="76" width="88" height="56" rx="12" fill="#cfe3f8" opacity=".35" stroke="#cfe3f8" stroke-width="2"/>
  <rect x="70" y="70" width="20" height="14" rx="5" fill="#e9edf2"/><path d="M80 70 Q90 30 140 40 L150 120" stroke="#e9edf2" stroke-width="5" fill="none"/>
  <rect x="138" y="116" width="54" height="66" rx="8" fill="#e9edf2"/><rect x="146" y="148" width="38" height="28" rx="4" fill="#9fb8d6"/><rect class="cn" x="146" y="164" width="38" height="12" fill="#c98a8a"/>
  <circle class="led" cx="165" cy="130" r="6"/>
  <g class="leak"><path d="M124 80 l10 -6 M126 92 l12 0 M124 104 l10 6" stroke="#e8656a" stroke-width="2.5" stroke-linecap="round"/>${lbl(80, 30, 'דליפה – החלק את המדבקה', 'lbo')}</g>
  <g class="okl">${lbl(64, 30, 'ספוג שקוע = תקין', 'lbo')}</g>`,
  css: LB_CSS + `.sc-vac .led{fill:#7fc97f}.sc-vac[data-st=B] .led{fill:#e8656a;animation:pulse2 .6s infinite}
  .sc-vac .leak{display:none}.sc-vac[data-st=B] .leak{display:block}.sc-vac[data-st=B] .okl{display:none}
  .sc-vac[data-st=C] .cn{height:26px;y:150px}.sc-vac[data-st=C] .okl{display:none}.sc-vac[data-st=C] .led{animation:pulse2 .6s infinite;fill:#f5c542}`
};

/* ---------- transdermal patch ---------- */
SC.patch = {
  svg: `<path d="M0 60 Q100 44 200 56 L200 170 Q100 186 0 170 Z" fill="${SKIN}"/>
  <g class="pt"><rect x="70" y="92" width="60" height="44" rx="8" fill="#f6efe2" stroke="#d9cbb0" stroke-width="2"/><text x="100" y="118" text-anchor="middle" class="d">יום ב׳</text></g>
  <g class="pA"><g class="ph">${hand(100, 150, 180, 1.2, SKIN2)}</g>${lbl(100, 30, 'לחץ בכף היד 30 שניות', 'lbo')}</g>
  <g class="pB">${lbl(100, 30, 'קפל – דבק פנימה', 'lbo')}</g>
  <g class="pC">${lbl(100, 30, 'כל פעם מקום אחר', 'lbo')}<circle cx="40" cy="110" r="14" fill="none" stroke="#7fc97f" stroke-width="2" stroke-dasharray="4 3"/><circle cx="164" cy="110" r="14" fill="none" stroke="#7fc97f" stroke-width="2" stroke-dasharray="4 3"/></g>`,
  css: LB_CSS + panels('patch', ['A', 'B', 'C']) + `.sc-patch .d{fill:#6b5844;font-size:11px}
  .sc-patch .ph{animation:prs 2s ease-in-out infinite}@keyframes prs{50%{transform:translateY(-8px)}}
  .sc-patch[data-st=B] .pt{transform-origin:100px 92px;animation:fold 2.4s ease-in-out infinite}@keyframes fold{0%{transform:none}50%,100%{transform:translateY(-30px) scaleY(.5)}}`
};

/* ---------- suppository ---------- */
SC.supp = {
  svg: `<g class="pA"><path d="M60 110 Q60 90 80 90 H130 Q150 100 130 110 Z" fill="#f6efe2" stroke="#d9cbb0" stroke-width="2"/>
    <path d="M40 150 Q40 130 70 130 H150" stroke="#9fd3c7" stroke-width="16" stroke-linecap="round" fill="none"/>
    <g class="dr"><path d="M150 60 q-6 10 0 13 q6 -3 0 -13z" fill="#6aa8e8"/></g>
    ${lbl(100, 40, 'כפפה + מעט מים או ג׳ל', 'lbo')}</g>
  <g class="pB">${RIG.env(['bed'])}${fig({ x: 112, y: 130, body: 180, sh: 30, sh2: 6, hip: 70, kn: 90, an: 0, hip2: 20, kn2: 20 })}
    ${lbl(100, 40, 'שכיבה על צד שמאל', 'lbo')}</g>
  <g class="pC"><g transform="translate(36 32)"><circle r="20" fill="#232a35" stroke="#8b96a6" stroke-width="3"/><path class="hd" d="M0 0 V-12" stroke="#f0a35e" stroke-width="3" stroke-linecap="round"/></g>
    ${lbl(124, 40, 'שכב 15–20 דקות', 'lbo')}${RIG.env(['bed'])}${fig({ x: 112, y: 130, body: 180, sh: 30, sh2: 6, hip: 70, kn: 90, an: 0, hip2: 20, kn2: 20 })}</g>`,
  css: LB_CSS + panels('supp', ['A', 'B', 'C']) + `.sc-supp .dr{animation:fall 1.4s infinite}.sc-supp .hd{animation:spin 6s linear infinite}`
};

/* ---------- hypoglycaemia: the 15-15 rule ---------- */
SC.hypo = {
  svg: `<g class="pA">${[0, 1, 2, 3].map(i => `<circle cx="${40 + i * 24}" cy="120" r="10" fill="#e9edf2" stroke="#cfd8e3" stroke-width="2"/>`).join('')}
    ${lbl(76, 148, '4 טבליות גלוקוז', 'lb')}<path d="M140 76 L176 76 L172 150 L144 150 Z" fill="#f0a35e" opacity=".85"/>${lbl(158, 168, 'או 150 מ"ל מיץ', 'lb')}
    ${lbl(100, 36, '15 גרם סוכר מהיר', 'lbo')}</g>
  <g class="pB"><g transform="translate(100 108)"><circle r="46" fill="#232a35" stroke="#8b96a6" stroke-width="4"/><path class="hd" d="M0 0 V-32" stroke="#f0a35e" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 -46 A46 46 0 0 1 46 0" stroke="var(--hold)" stroke-width="6" fill="none"/></g>${lbl(100, 36, 'המתן 15 דקות', 'lbo')}</g>
  <g class="pC"><rect x="70" y="60" width="60" height="96" rx="12" fill="#2b3340" stroke="#8b96a6" stroke-width="2"/><rect x="78" y="70" width="44" height="34" rx="4" fill="#9fd3c7"/>
    <text x="100" y="93" text-anchor="middle" class="v">?</text>${lbl(100, 36, 'מדוד שוב', 'lbo')}${lbl(100, 180, 'מתחת ל-70 – חזור על הכל', 'lb')}</g>`,
  css: LB_CSS + panels('hypo', ['A', 'B', 'C']) + `.sc-hypo .hd{animation:spin 4s linear infinite}.sc-hypo .v{font-size:18px;font-weight:700;fill:#14181f}`
};

/* ---------- peritoneal dialysis exchange ---------- */
SC.pd = {
  svg: `${belly(`<circle cx="120" cy="140" r="5" fill="#cfd8e3"/>`)}
  <rect x="160" y="0" width="4" height="70" fill="#8b96a6"/><path d="M146 20 h32 v44 q-16 10 -32 0 z" fill="#cfe3f8" opacity=".8" class="fb"/>
  <path d="M162 66 Q160 110 124 140" stroke="#cfe3f8" stroke-width="3" fill="none" class="tin"/>
  <path d="M120 145 Q110 180 150 190" stroke="#e9d99a" stroke-width="3" fill="none" class="tout"/>
  <rect x="140" y="176" width="50" height="22" rx="6" fill="#e9d99a" opacity=".85" class="db"/>
  <g class="pA">${lbl(76, 40, 'ניקוז ~20 דק׳', 'lbo')}${lbl(76, 58, 'שקית ניקוז נמוכה', 'lb')}</g>
  <g class="pB">${lbl(76, 40, 'מילוי ~10 דק׳', 'lbo')}${lbl(76, 58, 'שקית תמיסה גבוהה', 'lb')}</g>
  <g class="pC">${lbl(76, 40, 'נוזל צלול = תקין', 'lbo')}${lbl(76, 58, 'עכור = פנה מיד', 'lb')}</g>`,
  css: LB_CSS + panels('pd', ['A', 'B', 'C']) + `.sc-pd .tin,.sc-pd .tout{stroke-dasharray:5 4}.sc-pd[data-st=A] .tout,.sc-pd[data-st=B] .tin{animation:dash .5s linear infinite}
  .sc-pd[data-st=A] .tin,.sc-pd[data-st=B] .tout{opacity:.3}.sc-pd[data-st=C] .db{stroke:var(--hold);stroke-width:2.5;animation:pulse2 1.2s infinite}`
};

/* ---------- nasogastric tube ---------- */
SC.ngt = {
  svg: `${profile(`<path d="M150 112 Q160 116 168 112 Q178 108 180 120 L182 196" stroke="#e9d99a" stroke-width="4" fill="none"/>`)}
  <g class="mk"><rect x="160" y="108" width="10" height="7" fill="#e8656a"/><circle cx="165" cy="111" r="12" fill="none" stroke="var(--hold)" stroke-width="2.5" stroke-dasharray="4 3"/></g>
  <g class="sy"><rect x="174" y="150" width="14" height="44" rx="3" fill="#cfe3f8" opacity=".85"/><rect x="178" y="130" width="6" height="22" fill="#8b96a6"/></g>
  <g class="pA">${lbl(90, 14, 'בדוק שהסימון במקומו', 'lbo')}</g>
  <g class="pB">${lbl(90, 14, 'שטיפה 30 מ"ל לפני ואחרי', 'lbo')}</g>`,
  css: LB_CSS + panels('ngt', ['A', 'B']) + `.sc-ngt .sy{display:none}.sc-ngt[data-st=B] .sy{display:block}.sc-ngt[data-st=B] .mk{display:none}
  .sc-ngt .mk{animation:pulse2 1.2s infinite}`
};
