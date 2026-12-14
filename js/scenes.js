/* ============ Procedure scenes (animated SVG) ============
   Each scene: { svg, css }. The root <svg class="sc sc-ID" data-st="A|B|C|..."> state attribute
   drives CSS transitions; infinite keyframe loops add motion inside each state. */
const SC = {};
const SKIN = '#e6b48f', SKIN2 = '#d49d77', HAIR = '#3a2a22', LINE = '#5a3a2c';
/* simple mitten hand, fingers up, palm toward viewer; origin at wrist */
const hand = (x, y, r = 0, s = 1, fill = SKIN) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-9 0 Q-12 -14 -10 -26 Q-9 -32 -4 -32 L4 -32 Q9 -32 10 -26 Q12 -14 9 0 Z" fill="${fill}" stroke="#b07f5c" stroke-width="1.5"/>
   <path d="M-9 -14 Q-17 -20 -15 -27 Q-12 -30 -8 -24" fill="${fill}" stroke="#b07f5c" stroke-width="1.5"/><rect x="-9" y="-2" width="18" height="16" fill="${fill}"/></g>`;
const drops = (x, y, cls = 'drp') => `<g class="${cls}"><path d="M${x} ${y} q-4 7 0 9 q4 -2 0 -9z"/><path d="M${x + 8} ${y + 6} q-4 7 0 9 q4 -2 0 -9z"/><path d="M${x - 8} ${y + 10} q-4 7 0 9 q4 -2 0 -9z"/></g>`;
const profile = (extra = '') => `<path fill="${SKIN}" d="M60 196 L58 160 Q24 140 24 92 Q24 30 84 22 Q128 18 138 58 L140 78 Q146 90 160 106 Q156 113 146 114 L148 122 Q144 126 142 128 L147 134 Q147 148 140 158 Q130 167 108 165 L110 196 Z"/>
  <path fill="${HAIR}" d="M24 92 Q24 30 84 22 Q128 18 138 58 Q116 42 88 48 Q60 56 58 92 Q44 104 24 92 Z"/>
  <ellipse cx="62" cy="98" rx="10" ry="16" fill="${SKIN2}"/><circle cx="124" cy="76" r="3" fill="${HAIR}"/>${extra}`;

/* ---------- face (jaw & facial exercises) ---------- */
SC.face = {
  svg: `<g class="front">
    <rect fill="${SKIN2}" x="78" y="148" width="44" height="50" rx="8"/>
    <ellipse fill="${SKIN2}" cx="40" cy="96" rx="9" ry="15"/><ellipse fill="${SKIN2}" cx="160" cy="96" rx="9" ry="15"/>
    <g class="jm"><path fill="${SKIN}" d="M46 110 Q50 170 100 177 Q150 170 154 110 Z"/></g>
    <ellipse fill="${SKIN}" cx="100" cy="92" rx="60" ry="68"/>
    <path fill="${HAIR}" d="M40 88 Q38 22 100 22 Q162 22 160 88 Q152 50 100 48 Q48 50 40 88 Z"/>
    <g class="cheek"><circle cx="66" cy="128" r="14" fill="${SKIN}"/><circle cx="134" cy="128" r="14" fill="${SKIN}"/></g>
    <path class="feat brow" d="M68 76 Q78 71 88 75 M112 75 Q122 71 132 76"/>
    <g class="eyes"><circle cx="78" cy="88" r="4" fill="${HAIR}"/><circle cx="122" cy="88" r="4" fill="${HAIR}"/></g>
    <path class="feat lids" d="M72 88 Q78 92 84 88 M116 88 Q122 92 128 88"/>
    <path class="feat" d="M100 92 Q96 110 100 114 Q104 116 107 113"/>
    <g class="jm"><path fill="${SKIN}" d="M62 140 Q100 150 138 140 Q132 168 100 172 Q68 168 62 140 Z"/></g>
    <ellipse class="mouth" cx="100" cy="135" rx="12" ry="2" fill="#4a1f1f"/>
    <path class="feat lip" d="M87 134 Q100 130 113 134"/>
    <path class="feat smile" d="M80 132 Q100 148 120 132"/>
    <ellipse class="pucker" cx="100" cy="135" rx="6" ry="5" fill="#a65252" stroke="${LINE}" stroke-width="2"/>
    <g class="jm"><path class="feat chin" d="M89 142 Q100 148 111 142"/></g>
    <g class="towel"><rect x="30" y="102" width="40" height="52" rx="10" fill="#e9844f" transform="rotate(-8 50 128)"/>
      <rect x="130" y="102" width="40" height="52" rx="10" fill="#e9844f" transform="rotate(8 150 128)"/>
      <path d="M36 116 L66 112 M37 128 L67 124 M38 140 L68 136 M134 112 L164 116 M133 124 L163 128 M132 136 L162 140" stroke="#f6b183" stroke-width="3" stroke-linecap="round"/></g>
    <g class="steam"><path d="M48 96 q-5 -6 0 -12 q5 -6 0 -12"/><path d="M152 96 q-5 -6 0 -12 q5 -6 0 -12"/><path d="M58 98 q-5 -6 0 -12 q5 -6 0 -12"/></g>
    <g class="arrow a-down"><path d="M180 108 V146 M171 137 L180 147 L189 137"/></g>
    <g class="arrow a-left"><path d="M118 212 H82 M91 203 L81 212 L91 221"/></g>
    <g class="arrow a-right"><path d="M82 212 H118 M109 203 L119 212 L109 221"/></g>
    <g class="arrow a-up"><path d="M180 84 V50 M171 59 L180 49 L189 59"/></g>
  </g>
  <g class="profile"><g class="pf">
    <path fill="${SKIN}" d="M78 220 L76 182 Q40 162 38 112 Q36 45 95 32 Q140 26 150 68 L152 88 Q156 100 172 118 Q168 125 156 126 L158 134 Q154 138 152 140 L157 146 Q157 160 150 170 Q140 179 118 177 L121 220 Z"/>
    <path fill="${HAIR}" d="M38 112 Q36 45 95 32 Q140 26 150 68 Q128 52 100 58 Q72 66 70 104 Q56 118 38 112 Z"/>
    <path class="feat" d="M128 81 Q138 77 147 81 M133 92 Q139 89 144 92 M147 141 L153 140"/>
    <path d="M92 100 Q112 96 132 104 M150 171 Q120 172 98 164 Q90 150 90 128" fill="none" stroke="#b8845f" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse fill="${SKIN2}" cx="78" cy="110" rx="11" ry="18"/>
    <g class="masseter"><path d="M98 104 L128 106 Q131 135 125 162 L99 163 Q92 135 98 104 Z" fill="#d9534f" opacity=".55"/>
      <path d="M104 110 L100 156 M112 108 L108 160 M120 108 L116 161 M126 112 L123 156" fill="none" stroke="#8f2420" stroke-width="1.5" opacity=".6"/></g>
    <g class="tip2"><circle cx="120" cy="134" r="8"/><circle cx="112" cy="146" r="8"/></g>
    <path d="M124 150 L160 196" stroke="#e9edf2" stroke-width="1.5" opacity=".7"/>
    <text class="lbl" x="166" y="212" text-anchor="middle">המסטר</text>
  </g></g>`,
  css: `.sc-face{overflow:visible}
  .sc-face .feat{fill:none;stroke:${LINE};stroke-width:2.4;stroke-linecap:round}
  .sc-face .jm,.sc-face .mouth,.sc-face .towel,.sc-face .steam,.sc-face .brow,.sc-face .cheek,.sc-face .lids,.sc-face .eyes,.sc-face .smile,.sc-face .lip,.sc-face .pucker{transition:transform .6s ease,opacity .4s}
  .sc-face .mouth{transform-box:fill-box;transform-origin:center top}
  .sc-face .towel,.sc-face .steam,.sc-face .smile,.sc-face .pucker,.sc-face .lids,.sc-face .cheek{opacity:0}
  .sc-face[data-st=open] .jm{transform:translateY(16px)}
  .sc-face[data-st=open] .mouth{transform:translateY(2px) scaleY(6)}
  .sc-face[data-st=left] .jm{transform:translate(-11px,4px)}
  .sc-face[data-st=left] .mouth{transform:translate(-5px,1px) scaleY(2.2)}
  .sc-face[data-st=right] .jm{transform:translate(11px,4px)}
  .sc-face[data-st=right] .mouth{transform:translate(5px,1px) scaleY(2.2)}
  .sc-face .arrow{opacity:0;transition:opacity .4s}
  .sc-face .arrow path{fill:none;stroke:var(--hold);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
  .sc-face[data-st=open] .a-down,.sc-face[data-st=left] .a-left,.sc-face[data-st=right] .a-right,.sc-face[data-st=brows] .a-up{opacity:1}
  .sc-face[data-st=towel] .towel,.sc-face[data-st=towel] .steam{opacity:1}
  .sc-face .steam path{fill:none;stroke:#cfd8e3;stroke-width:2.5;stroke-linecap:round;opacity:0;animation:fsteam 2.4s ease-in infinite}
  .sc-face .steam path:nth-child(2){animation-delay:.8s}.sc-face .steam path:nth-child(3){animation-delay:1.6s}
  @keyframes fsteam{0%{transform:translateY(8px);opacity:0}30%{opacity:.8}100%{transform:translateY(-18px);opacity:0}}
  .sc-face[data-st=brows] .brow{transform:translateY(-9px)}
  .sc-face[data-st=eyes] .eyes{opacity:0}.sc-face[data-st=eyes] .lids{opacity:1}
  .sc-face[data-st=smile] .smile{opacity:1}.sc-face[data-st=smile] .lip{opacity:0}
  .sc-face[data-st=pucker] .pucker{opacity:1}.sc-face[data-st=pucker] .lip,.sc-face[data-st=pucker] .mouth{opacity:0}
  .sc-face[data-st=puff] .cheek{opacity:1;transform:scale(1.18);transform-origin:100px 128px}
  .sc-face[data-st=puff] .lip{transform:scaleX(.6);transform-origin:100px 134px}
  .sc-face .profile{display:none}
  .sc-face[data-st=mr] .profile,.sc-face[data-st=ml] .profile{display:block}
  .sc-face[data-st=mr] .front,.sc-face[data-st=ml] .front{display:none}
  .sc-face .pf{transform-box:view-box;transform-origin:100px 112px}
  .sc-face[data-st=ml] .pf{transform:scaleX(-1)}
  .sc-face[data-st=ml] .lbl{transform:scaleX(-1);transform-box:fill-box;transform-origin:center}
  .sc-face .masseter{animation:fpulse 1.6s ease-in-out infinite}
  @keyframes fpulse{50%{opacity:.6}}
  .sc-face .tip2{transform-box:view-box;transform-origin:116px 140px;animation:fcirc 1.3s linear infinite}
  .sc-face .tip2 circle{fill:#f6d2b5;stroke:#a8775a;stroke-width:2}
  @keyframes fcirc{from{transform:rotate(0) translateX(5px) rotate(0)}to{transform:rotate(360deg) translateX(5px) rotate(-360deg)}}
  .sc-face .lbl{fill:var(--text);font-size:15px;font-weight:700}`
};

/* ---------- hand (tendon glides, wrist): side view, elbow on the table, fingers up, palm faces right ---------- */
SC.hand = {
  svg: `<rect x="0" y="186" width="200" height="10" rx="3" fill="#6b5844"/>
  <path d="M84 188 L86 128 Q100 122 116 128 L118 188 Z" fill="${SKIN2}"/>
  <g class="wr">
    <path d="M86 132 Q84 110 88 88 Q100 82 118 86 Q122 108 116 132 Z" fill="${SKIN}" stroke="#b07f5c" stroke-width="1.5"/>
    <g class="thumb"><path d="M114 120 Q126 112 128 96" stroke="${SKIN2}" stroke-width="11" stroke-linecap="round" fill="none"/></g>
    <g class="mcp"><rect x="95" y="58" width="20" height="32" rx="9" fill="${SKIN}" stroke="#b07f5c" stroke-width="1.5"/>
      <g class="pip"><rect x="96" y="40" width="18" height="24" rx="8.5" fill="${SKIN}" stroke="#b07f5c" stroke-width="1.5"/>
        <g class="dip"><rect x="97" y="25" width="16" height="20" rx="8" fill="${SKIN}" stroke="#b07f5c" stroke-width="1.5"/><path d="M110 29 v8" stroke="#f6dccb" stroke-width="3" stroke-linecap="round"/></g></g></g>
    <g class="ball"><circle cx="128" cy="78" r="15" fill="#e9844f"/></g>
  </g>
  <text x="50" y="180" text-anchor="middle" class="t">מרפק על השולחן</text>`,
  css: `.sc-hand g{transition:transform .8s ease}.sc-hand .t{fill:#8b96a6;font-size:10px}
  .sc-hand .wr{transform-origin:101px 130px}.sc-hand .mcp{transform-origin:105px 86px}
  .sc-hand .pip{transform-origin:105px 61px}.sc-hand .dip{transform-origin:105px 42px}.sc-hand .thumb{transform-origin:114px 120px}
  .sc-hand .ball{opacity:0;transition:opacity .4s}
  .sc-hand[data-st=hook] .pip{transform:rotate(95deg)}.sc-hand[data-st=hook] .dip{transform:rotate(75deg)}
  .sc-hand[data-st=fist] .mcp{transform:rotate(80deg)}.sc-hand[data-st=fist] .pip{transform:rotate(100deg)}.sc-hand[data-st=fist] .dip{transform:rotate(60deg)}
  .sc-hand[data-st=fist] .thumb,.sc-hand[data-st=sfist] .thumb{transform:rotate(-25deg) translate(-4px,-14px)}
  .sc-hand[data-st=table] .mcp{transform:rotate(85deg)}
  .sc-hand[data-st=sfist] .mcp{transform:rotate(80deg)}.sc-hand[data-st=sfist] .pip{transform:rotate(95deg)}
  .sc-hand[data-st=up] .wr{transform:rotate(-55deg)}.sc-hand[data-st=down] .wr{transform:rotate(60deg)}
  .sc-hand[data-st=squeeze] .ball{opacity:1}.sc-hand[data-st=squeeze] .mcp{transform:rotate(40deg)}.sc-hand[data-st=squeeze] .pip{transform:rotate(60deg)}.sc-hand[data-st=squeeze] .dip{transform:rotate(40deg)}
  .sc-hand[data-st=squeeze] .thumb{transform:rotate(-10deg)}
  .sc-hand[data-st=A] .ball{opacity:.0}`
};

/* ---------- pelvic floor ---------- */
SC.pelvic = {
  svg: `<path d="M30 40 Q20 120 70 160 L130 160 Q180 120 170 40 Q150 70 100 70 Q50 70 30 40 Z" fill="#3a4658" stroke="#5a6a80" stroke-width="3"/>
  <ellipse cx="100" cy="112" rx="34" ry="26" fill="#6aa8e8" opacity=".35"/><text x="100" y="116" text-anchor="middle" class="t">שלפוחית</text>
  <path class="ham" d="M44 150 Q100 182 156 150" stroke="#ff7a45" stroke-width="9" fill="none" stroke-linecap="round"/>
  <text x="100" y="22" text-anchor="middle" class="h">אגן – מבט מלפנים</text>
  <path d="M146 166 L160 180" stroke="#e9edf2" stroke-width="1.2"/><text x="160" y="193" text-anchor="middle" class="t2">רצפת האגן</text>
  <text x="100" y="140" text-anchor="middle" class="st">מכווץ ומורם ↑</text>
  <g class="up"><path d="M100 196 V176 M92 184 L100 175 L108 184" stroke="#f0a35e" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
  css: `.sc-pelvic .t{fill:#cfe3f8;font-size:12px}.sc-pelvic .h{fill:#8b96a6;font-size:11px}.sc-pelvic .t2{fill:#e9edf2;font-size:11px;font-weight:700}
  .sc-pelvic .st{fill:#ff7a45;font-size:11px;font-weight:700;opacity:0;transition:opacity .4s}.sc-pelvic[data-st=B] .st{opacity:1}
  .sc-pelvic .ham{transition:d .9s ease, stroke .5s}
  .sc-pelvic[data-st=B] .ham{d:path("M44 150 Q100 142 156 150");stroke:#ff4d1a}
  .sc-pelvic .up{opacity:0;transition:opacity .4s}.sc-pelvic[data-st=B] .up{opacity:1;animation:pup 1s ease-in-out infinite}
  @keyframes pup{50%{transform:translateY(-6px)}}`
};

/* ---------- handwash ---------- */
SC.handwash = {
  svg: `<path d="M20 150 Q100 190 180 150 L170 170 Q100 200 30 170 Z" fill="#cfd8e3"/>
  <path d="M120 20 H150 V40 H140 V52" stroke="#8b96a6" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g class="water">${drops(140, 62)}</g>
  <g class="h1">${hand(85, 140, -25)}</g><g class="h2">${hand(115, 140, 25, 1, SKIN2)}</g>
  <g class="bub"><circle cx="92" cy="104" r="5"/><circle cx="108" cy="96" r="4"/><circle cx="100" cy="112" r="6"/><circle cx="116" cy="108" r="3"/></g>`,
  css: `.sc-handwash .drp path{fill:#6aa8e8;animation:fall 1s linear infinite}.sc-handwash .drp path:nth-child(2){animation-delay:.33s}.sc-handwash .drp path:nth-child(3){animation-delay:.66s}
  @keyframes fall{from{transform:translateY(0);opacity:1}to{transform:translateY(60px);opacity:0}}
  .sc-handwash .h1{animation:rubA 1s ease-in-out infinite}.sc-handwash .h2{animation:rubB 1s ease-in-out infinite}
  @keyframes rubA{50%{transform:translate(8px,-6px)}}@keyframes rubB{50%{transform:translate(-8px,6px)}}
  .sc-handwash .bub circle{fill:#fff;opacity:.7;animation:bub 1.6s ease-in infinite}.sc-handwash .bub circle:nth-child(2n){animation-delay:.8s}
  @keyframes bub{from{transform:translateY(0);opacity:.8}to{transform:translateY(-30px);opacity:0}}`
};

/* ---------- incentive spirometer ---------- */
SC.spiro = {
  svg: `<rect x="60" y="30" width="70" height="130" rx="10" fill="#cfe3f8" opacity=".18" stroke="#9fb8d6" stroke-width="3"/>
  ${[0, 1, 2, 3, 4].map(i => `<line x1="62" x2="76" y1="${50 + i * 24}" y2="${50 + i * 24}" stroke="#9fb8d6" stroke-width="2"/><text x="80" y="${54 + i * 24}" direction="ltr" class="t">${2500 - i * 500}</text>`).join('')}
  <g class="pist"><rect x="66" y="140" width="58" height="12" rx="4" fill="#5ec4b6"/><rect x="92" y="150" width="6" height="8" fill="#5ec4b6"/></g>
  <rect x="140" y="60" width="22" height="70" rx="8" fill="#cfe3f8" opacity=".18" stroke="#9fb8d6" stroke-width="2"/>
  <circle class="coach" cx="151" cy="112" r="6" fill="#f0a35e"/>
  <rect x="140" y="38" width="22" height="16" rx="4" fill="none" stroke="#f0a35e" stroke-width="2" stroke-dasharray="3 2"/>
  <rect x="56" y="160" width="110" height="16" rx="6" fill="#9fb8d6"/>
  <path d="M60 168 Q20 168 22 120 Q24 80 40 70" stroke="#cfd8e3" stroke-width="7" fill="none" stroke-linecap="round"/>
  <rect x="30" y="56" width="20" height="16" rx="5" fill="#8b96a6"/>
  <g class="air"><path d="M40 50 q-4 -8 0 -16 M50 50 q4 -8 0 -16"/></g>
  <text class="hold" x="100" y="22" text-anchor="middle">החזק!</text>`,
  css: `.sc-spiro .t{fill:#9fb8d6;font-size:9px}.sc-spiro .pist{transition:transform 4s cubic-bezier(.3,.1,.3,1)}
  .sc-spiro[data-st=B] .pist,.sc-spiro[data-st=C] .pist{transform:translateY(-86px)}
  .sc-spiro .coach{transition:transform .6s}.sc-spiro[data-st=B] .coach{transform:translateY(-56px);animation:coach 1s ease-in-out infinite}
  @keyframes coach{50%{transform:translateY(-52px)}}
  .sc-spiro .air path{fill:none;stroke:#cfd8e3;stroke-width:2.5;stroke-linecap:round;opacity:0}
  .sc-spiro[data-st=B] .air path{animation:ain 1s linear infinite}
  .sc-spiro[data-st=A] .pist{transition-duration:2.5s}
  @keyframes ain{0%{opacity:0;transform:translateY(-10px)}50%{opacity:1}100%{opacity:0;transform:translateY(10px)}}
  .sc-spiro .hold{fill:var(--hold);font-weight:700;font-size:16px;opacity:0;transition:opacity .4s}.sc-spiro[data-st=C] .hold{opacity:1}`
};

/* ---------- breathing torso (diaphragmatic / deep breath) ---------- */
SC.breath = {
  svg: `${profile()}
  <g class="air in"><path d="M175 108 h-14 M170 102 l-8 6 8 6"/></g>
  <g class="air out"><path d="M156 122 h18 M168 116 l8 6 -8 6"/></g>
`,
  css: `.sc-breath{overflow:visible}.sc-breath .air path{fill:none;stroke:#6aa8e8;stroke-width:3;stroke-linecap:round}
  .sc-breath .air{opacity:0;transition:opacity .4s}
  .sc-breath[data-st=B] .in,.sc-breath[data-st=C] .out,.sc-breath[data-st=D] .out{opacity:1;animation:pulse2 1s ease-in-out infinite}
  .sc-breath[data-st=D] .out path{stroke:#f0a35e}
  @keyframes pulse2{50%{opacity:.4}}`
};

/* belly breathing: torso side view with hand on belly */
SC.belly = {
  svg: `<path d="M70 190 L70 70 Q70 50 90 48 L104 48 Q116 50 118 70 L120 100" fill="#4f86c6"/>
  <circle cx="96" cy="32" r="18" fill="${SKIN}"/><path d="M78 30 Q80 12 98 13 Q112 15 114 26 Q100 20 90 28 Q86 36 78 30Z" fill="${HAIR}"/>
  <g class="belly"><path d="M70 100 L120 100 Q124 150 118 190 L70 190 Z" fill="#4f86c6"/></g>
  <g class="chestg"><path d="M104 60 Q120 70 120 100 L104 100 Z" fill="#4f86c6"/></g>
  <g class="bh">${hand(128, 150, -90, 0.9)}</g>
  <g class="ch">${hand(122, 80, -90, 0.8, SKIN2)}</g>
  <g class="arr"><path d="M150 140 h20 M162 132 l8 8 -8 8"/></g>
  <g class="nose"><path d="M130 30 h16 M136 24 l-6 6 6 6"/></g>
  <g class="lips"><path d="M118 40 h22 M132 34 l8 6 -8 6" stroke-dasharray="4 3"/></g>`,
  css: `.sc-belly .belly{transform-origin:70px 145px;transition:transform 3s ease-in-out}
  .sc-belly[data-st=B] .belly{transform:scaleX(1.25)}.sc-belly .bh{transition:transform 3s ease-in-out}
  .sc-belly[data-st=B] .bh{transform:translateX(12px)}
  .sc-belly .arr,.sc-belly .nose,.sc-belly .lips{opacity:0;transition:opacity .4s}
  .sc-belly .arr path,.sc-belly .nose path,.sc-belly .lips path{fill:none;stroke:#6aa8e8;stroke-width:3;stroke-linecap:round}
  .sc-belly[data-st=B] .arr,.sc-belly[data-st=B] .nose,.sc-belly[data-st=C] .lips{opacity:1}
  .sc-belly[data-st=C] .lips path{stroke:#f0a35e;animation:dash 0.6s linear infinite}
  @keyframes dash{to{stroke-dashoffset:-14}}`
};

/* ---------- huff cough ---------- */
SC.huff = {
  svg: `${profile()}<g class="ha"><text x="176" y="118" text-anchor="middle" class="h1">הא!</text><path d="M152 128 q12 -4 24 0 M152 134 q14 0 28 0 M152 140 q12 4 24 0"/></g>
  <g class="pil"><rect x="70" y="170" width="70" height="26" rx="12" fill="#cfd8e3"/>${hand(150, 196, -100, 0.8)}</g>`,
  css: `.sc-huff .ha{opacity:0}.sc-huff .ha path{fill:none;stroke:#6aa8e8;stroke-width:2.5;stroke-linecap:round}
  .sc-huff .h1{fill:var(--hold);font-size:18px;font-weight:700}
  .sc-huff[data-st=B] .ha{animation:huff 1.2s ease-out infinite}
  @keyframes huff{0%{opacity:0;transform:translateX(-10px)}30%{opacity:1}100%{opacity:0;transform:translateX(14px)}}
  .sc-huff .pil{opacity:0;transition:opacity .4s}.sc-huff[data-st=C] .pil,.sc-huff[data-st=B] .pil{opacity:1}`
};

/* ---------- inhaler with spacer ---------- */
SC.inhaler = {
  svg: `${profile()}
  <g class="dev"><rect x="150" y="116" width="38" height="18" rx="7" fill="#9fb8d6" opacity=".55" stroke="#9fb8d6" stroke-width="2"/>
    <g class="can"><rect x="182" y="84" width="16" height="44" rx="5" fill="#6aa8e8"/><rect x="185" y="76" width="10" height="10" rx="3" fill="#cfd8e3"/></g>
    <g class="mist"><circle cx="176" cy="124" r="3"/><circle cx="168" cy="122" r="2.5"/><circle cx="160" cy="126" r="2"/><circle cx="170" cy="129" r="2"/></g>
    ${hand(196, 140, 0, 0.8)}</g>
  <g class="shake"><path d="M176 70 q6 -6 12 0 M176 160 q6 6 12 0"/></g>
  <g class="holdb"><circle cx="40" cy="40" r="20" fill="#2a2218" stroke="var(--hold)" stroke-width="3"/><text x="40" y="46" text-anchor="middle">10</text></g>`,
  css: `.sc-inhaler .dev{transition:transform .6s}
  .sc-inhaler[data-st=A] .dev{transform:translate(0,-10px);animation:shk .25s linear infinite}
  @keyframes shk{50%{transform:translate(0,-2px)}}
  .sc-inhaler .shake{opacity:0}.sc-inhaler[data-st=A] .shake{opacity:1}.sc-inhaler .shake path{fill:none;stroke:#cfd8e3;stroke-width:2.5}
  .sc-inhaler .mist circle{fill:#e9edf2;opacity:0}
  .sc-inhaler[data-st=B] .can{animation:press 1.6s ease-in-out infinite}
  @keyframes press{0%,60%,100%{transform:none}20%,40%{transform:translateY(6px)}}
  .sc-inhaler[data-st=B] .mist circle{animation:mist 1.6s linear infinite}
  .sc-inhaler[data-st=B] .mist circle:nth-child(2){animation-delay:.2s}.sc-inhaler[data-st=B] .mist circle:nth-child(3){animation-delay:.4s}
  @keyframes mist{0%{opacity:0;transform:translateX(10px)}30%{opacity:.9}100%{opacity:0;transform:translateX(-30px)}}
  .sc-inhaler .holdb{opacity:0;transition:opacity .4s}.sc-inhaler[data-st=C] .holdb{opacity:1}
  .sc-inhaler[data-st=C] .dev{transform:translateX(40px);opacity:.3}
  .sc-inhaler .holdb text{fill:var(--hold);font-weight:700;font-size:16px}`
};

/* ---------- nebulizer ---------- */
SC.neb = {
  svg: `${profile()}<path d="M140 100 Q170 100 172 124 Q170 150 140 150 Z" fill="#9fb8d6" opacity=".55" stroke="#cfe3f8" stroke-width="2"/>
  <rect x="160" y="150" width="20" height="26" rx="5" fill="#cfe3f8" opacity=".6"/><path d="M170 176 Q170 196 120 198" stroke="#cfd8e3" stroke-width="4" fill="none"/>
  <g class="mist"><circle cx="166" cy="146" r="4"/><circle cx="158" cy="140" r="3"/><circle cx="164" cy="132" r="3.5"/><circle cx="152" cy="128" r="3"/></g>`,
  css: `.sc-neb .mist circle{fill:#e9edf2;animation:nm 2s ease-in-out infinite}.sc-neb .mist circle:nth-child(2n){animation-delay:1s}
  @keyframes nm{0%{opacity:0;transform:translate(0,6px)}50%{opacity:.8}100%{opacity:0;transform:translate(-10px,-10px)}}`
};

/* ---------- home oxygen ---------- */
SC.oxygen = {
  svg: `${profile('<path d="M150 118 Q130 128 100 120 Q70 112 62 98" stroke="#cfe3f8" stroke-width="3" fill="none"/><path d="M62 98 Q50 140 70 196" stroke="#cfe3f8" stroke-width="3" fill="none"/>')}
  <g class="flow"><circle cx="150" cy="118" r="2.5"/><circle cx="144" cy="120" r="2"/></g>
  <g class="nofire" transform="translate(160 40)"><circle r="22" fill="#2a1f1f" stroke="#e8656a" stroke-width="4"/>
    <path d="M0 12 q-10 -6 -6 -16 q2 6 6 4 q-4 -10 4 -18 q0 10 6 14 q4 8 -10 16z" fill="#f0a35e"/><path d="M-15 -15 L15 15" stroke="#e8656a" stroke-width="4"/></g>`,
  css: `.sc-oxygen .flow circle{fill:#cfe3f8;animation:of 1.4s linear infinite}.sc-oxygen .flow circle:nth-child(2){animation-delay:.7s}
  @keyframes of{from{transform:translate(-30px,4px);opacity:0}50%{opacity:1}to{transform:translate(0,0);opacity:0}}`
};

/* ---------- urine drainage bag ---------- */
SC.bag = {
  svg: `<rect x="20" y="10" width="70" height="60" rx="14" fill="#4f86c6"/><text x="55" y="45" text-anchor="middle" class="t">שלפוחית</text>
  <line x1="10" y1="78" x2="190" y2="78" stroke="#8b96a6" stroke-dasharray="5 4"/><text x="150" y="72" text-anchor="middle" class="t2">גובה השלפוחית</text>
  <path d="M55 70 Q60 110 120 100 L132 104" stroke="#e9d99a" stroke-width="5" fill="none"/>
  <g class="bagg"><path d="M110 104 L160 104 Q166 104 166 112 L166 166 Q166 176 156 176 L116 176 Q106 176 106 166 L106 112 Q106 104 110 104Z" fill="#cfe3f8" opacity=".25" stroke="#cfe3f8" stroke-width="2"/>
  <rect class="urine" x="108" y="130" width="56" height="44" rx="6" fill="#e9c94a" opacity=".85"/>
  <path d="M164 120 H172 M164 140 H172 M164 160 H172" stroke="#cfe3f8"/>
  <rect x="132" y="176" width="8" height="10" fill="#8b96a6"/><g class="valve"><rect x="130" y="186" width="12" height="5" rx="2" fill="#e8656a"/></g></g>
  <g class="stream"><path d="M136 192 V200" stroke="#e9c94a" stroke-width="4" stroke-dasharray="4 4"/></g>
  <g class="drip"><circle cx="128" cy="108" r="3" fill="#e9c94a"/></g>
  <path d="M110 214 L120 196 H152 L162 214 Z" class="cup" fill="#9fb8d6" opacity=".6"/>`,
  css: `.sc-bag{overflow:visible}.sc-bag .t{fill:#fff;font-size:12px}.sc-bag .t2{fill:#8b96a6;font-size:10px}
  .sc-bag .drip circle{animation:drp 1.4s linear infinite}@keyframes drp{from{transform:translateY(0);opacity:1}to{transform:translateY(22px);opacity:0}}
  .sc-bag .stream,.sc-bag .cup{opacity:0;transition:opacity .4s}
  .sc-bag[data-st=B] .stream,.sc-bag[data-st=B] .cup{opacity:1}.sc-bag[data-st=B] .stream path{animation:dash .4s linear infinite}
  .sc-bag .urine{transition:transform 3s linear,height 3s;transform-origin:136px 174px}
  .sc-bag[data-st=B] .urine{transform:scaleY(.25)}
  .sc-bag[data-st=B] .valve{transform:translateX(8px);transition:transform .4s}`
};

/* ---------- catheter care: wipe away from body + secure to thigh ---------- */
SC.foleycare = {
  svg: `<path d="M0 30 H80 Q100 30 100 50 V200 H0 Z" fill="${SKIN}"/><text x="40" y="60" text-anchor="middle" class="t">גוף</text>
  <path d="M96 100 C130 100 150 120 160 150 C168 175 180 190 200 196" stroke="#e9d99a" stroke-width="7" fill="none"/>
  <g class="wipe"><rect x="-14" y="-10" width="28" height="20" rx="5" fill="#fff" opacity=".9"/></g>
  <g class="arr"><path d="M110 80 h40 M140 72 l10 8 -10 8"/></g>
  <g class="tape"><rect x="146" y="140" width="30" height="16" rx="3" fill="#cfd8e3" transform="rotate(55 161 148)"/></g>`,
  css: `.sc-foleycare .t{fill:#7a5640;font-size:12px}.sc-foleycare .arr path{fill:none;stroke:var(--hold);stroke-width:3;stroke-linecap:round}
  .sc-foleycare .wipe{offset-path:path("M100 100 C130 100 150 120 158 146");animation:wipe 1.8s ease-in infinite}
  @keyframes wipe{0%{offset-distance:0%;opacity:1}85%{opacity:1}100%{offset-distance:100%;opacity:0}}
  .sc-foleycare .tape{opacity:0;transition:opacity .5s}.sc-foleycare[data-st=B] .tape{opacity:1}
  .sc-foleycare[data-st=B] .wipe,.sc-foleycare[data-st=B] .arr{display:none}`
};

/* ---------- intermittent catheterisation (schematic) ---------- */
SC.cic = {
  svg: `<ellipse cx="60" cy="70" rx="44" ry="38" fill="#4f86c6" opacity=".35" stroke="#6aa8e8" stroke-width="3"/>
  <rect class="u" x="30" y="70" width="60" height="34" rx="12" fill="#e9c94a" opacity=".85"/>
  <text x="60" y="44" text-anchor="middle" class="t">שלפוחית</text>
  <path d="M60 108 Q60 130 90 140 L170 140" stroke="#cfb7a3" stroke-width="16" fill="none" stroke-linecap="round"/>
  <text x="140" y="128" text-anchor="middle" class="t2">שופכה</text>
  <g class="cath"><path d="M60 96 Q60 130 90 140 L200 140" stroke="#cfe3f8" stroke-width="5" fill="none" pathLength="100"/></g>
  <g class="flow"><path d="M200 140 L200 170" stroke="#e9c94a" stroke-width="4" stroke-dasharray="4 4"/></g>
  <path d="M176 196 L184 168 H216 L224 196Z" fill="#9fb8d6" opacity=".5"/>`,
  css: `.sc-cic{overflow:visible}.sc-cic .t{fill:#cfe3f8;font-size:12px}.sc-cic .t2{fill:#8b96a6;font-size:11px}
  .sc-cic .cath path{stroke-dasharray:100;stroke-dashoffset:-62;transition:stroke-dashoffset 2.5s ease}
  .sc-cic[data-st=B] .cath path,.sc-cic[data-st=C] .cath path{stroke-dashoffset:0}
  .sc-cic .flow{opacity:0}.sc-cic[data-st=B] .flow{opacity:1;transition:opacity .4s 2.4s}.sc-cic[data-st=B] .flow path{animation:dash .4s linear infinite}
  .sc-cic .u{transform-origin:60px 104px;transition:transform 4s 2.4s linear}.sc-cic[data-st=B] .u,.sc-cic[data-st=C] .u{transform:scaleY(.15)}
  .sc-cic[data-st=C] .cath path{stroke-dashoffset:-62;transition-duration:2s}`
};

/* ---------- abdomen generic (suprapubic, PEG, stoma, injection) ---------- */
const belly = (inner = '') => `<path d="M20 0 L180 0 Q196 100 176 200 L24 200 Q4 100 20 0 Z" fill="${SKIN}"/>
  <path d="M96 70 q4 6 8 0" stroke="#b07f5c" stroke-width="3" fill="none" stroke-linecap="round"/>${inner}`;

SC.suprapubic = {
  svg: belly(`<circle cx="100" cy="140" r="5" fill="#c88"/><path d="M100 140 Q130 150 150 190 L160 200" stroke="#e9d99a" stroke-width="6" fill="none"/>
    <g class="gz"><circle cx="100" cy="140" r="22" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="8 6"/></g>
    <g class="sp"><rect x="-10" y="-7" width="20" height="14" rx="4" fill="#fff"/></g>`),
  css: `.sc-suprapubic .gz{transform-origin:100px 140px;animation:spin 6s linear infinite}
  .sc-suprapubic .sp{offset-path:path("M100 140 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0");animation:orbit 2.4s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}@keyframes orbit{to{offset-distance:100%}}
  .sc-suprapubic[data-st=A] .gz{display:none}.sc-suprapubic[data-st=B] .sp{display:none}`
};

/* ---------- JP drain ---------- */
SC.drain = {
  svg: `<path d="M0 0 H70 V200 H0Z" fill="${SKIN}"/><rect x="58" y="40" width="22" height="18" rx="3" fill="#fff"/>
  <path d="M70 50 C120 50 110 110 130 120" stroke="#cfe3f8" stroke-width="6" fill="none"/>
  <g class="bulb"><ellipse cx="146" cy="146" rx="26" ry="32" fill="#cfe3f8" opacity=".35" stroke="#cfe3f8" stroke-width="2"/>
    <ellipse class="fl" cx="146" cy="160" rx="22" ry="16" fill="#c0504d" opacity=".7"/><rect x="140" y="106" width="12" height="10" rx="3" fill="#8b96a6"/>
    <g class="plug"><rect x="160" y="108" width="10" height="8" rx="2" fill="#e8656a"/></g></g>
  <g class="strip">${hand(90, 70, -60, 0.6)}<circle cx="0" cy="0" r="0"/></g>
  <g class="pour"><path d="M146 116 Q160 60 182 70" stroke="#c0504d" stroke-width="3" fill="none" stroke-dasharray="3 3"/>
    <path d="M170 196 L176 170 H196 L200 196Z" fill="#9fb8d6" opacity=".6"/><text x="186" y="190" text-anchor="middle" class="t">מ"ל</text></g>`,
  css: `.sc-drain .t{fill:#14181f;font-size:9px;font-weight:700}
  .sc-drain .strip{offset-path:path("M76 50 C120 50 110 110 128 118");offset-rotate:0deg;animation:strip 1.6s ease-in infinite}
  @keyframes strip{from{offset-distance:0%}to{offset-distance:100%}}
  .sc-drain .pour{opacity:0;transition:opacity .4s}.sc-drain[data-st=B] .pour{opacity:1}.sc-drain[data-st=B] .pour path:first-child{animation:dash .5s linear infinite}
  .sc-drain[data-st=B] .strip,.sc-drain[data-st=C] .strip{display:none}
  .sc-drain[data-st=B] .bulb{transform:rotate(-150deg);transform-origin:146px 146px;transition:transform .8s}
  .sc-drain .bulb{transition:transform .8s}
  .sc-drain[data-st=C] .bulb ellipse:first-child{animation:squeeze 1.6s ease-in-out infinite;transform-origin:146px 146px}
  .sc-drain[data-st=C] .fl{opacity:0}
  @keyframes squeeze{0%,100%{transform:scaleX(1)}40%,70%{transform:scaleX(.45)}}`
};

/* ---------- wound dressing ---------- */
SC.wound = {
  svg: `${belly()}<path d="M70 120 L140 120" stroke="#b5544f" stroke-width="3"/>
  <path d="M78 114 v12 M92 114 v12 M106 114 v12 M120 114 v12 M134 114 v12" stroke="#2b3340" stroke-width="2"/>
  <g class="old"><rect x="58" y="100" width="94" height="42" rx="6" fill="#fff" opacity=".95"/><rect x="72" y="110" width="66" height="22" fill="#f1e6d8"/></g>
  <g class="swab"><rect x="-12" y="-8" width="24" height="16" rx="4" fill="#fff"/></g>
  <g class="new"><rect x="58" y="100" width="94" height="42" rx="6" fill="#fff"/><rect x="72" y="110" width="66" height="22" fill="#eaf2fb"/></g>
  <g class="look"><circle cx="105" cy="120" r="38" fill="none" stroke="var(--hold)" stroke-width="3" stroke-dasharray="6 5"/></g>`,
  css: `.sc-wound .old{transition:transform 1s,opacity 1s;transform-origin:152px 100px}
  .sc-wound[data-st=B] .old,.sc-wound[data-st=C] .old,.sc-wound[data-st=D] .old{transform:rotate(-70deg) translate(30px,-40px);opacity:0}
  .sc-wound .swab{opacity:0;offset-path:path("M105 120 L150 120");offset-rotate:0deg}
  .sc-wound[data-st=C] .swab{opacity:1;animation:wipe 1.2s ease-in infinite}
  .sc-wound .new{opacity:0;transform:translateY(-30px);transition:transform .8s,opacity .8s}
  .sc-wound[data-st=D] .new{opacity:1;transform:none}
  .sc-wound .look{opacity:0}.sc-wound[data-st=B] .look{opacity:1;animation:spin 8s linear infinite;transform-origin:105px 120px}`
};

/* ---------- shower with protected line / dressing ---------- */
SC.shower = {
  svg: `<path d="M40 10 H120 V24" stroke="#8b96a6" stroke-width="6" fill="none"/><ellipse cx="120" cy="30" rx="22" ry="7" fill="#8b96a6"/>
  <g class="w"><path d="M104 44 v10 M114 40 v12 M124 44 v10 M134 40 v12 M110 62 v10 M128 62 v10"/></g>
  <rect x="30" y="120" width="150" height="34" rx="16" fill="${SKIN}"/>
  <rect x="80" y="112" width="62" height="50" rx="10" fill="#cfe3f8" opacity=".55" stroke="#fff" stroke-width="2"/>
  <rect x="98" y="128" width="26" height="18" rx="3" fill="#fff"/><path d="M80 120 h62 M80 154 h62" stroke="#fff" stroke-width="3"/>`,
  css: `.sc-shower .w path{stroke:#6aa8e8;stroke-width:3;stroke-linecap:round;animation:fall 1s linear infinite}
  .sc-shower .w path:nth-child(2n){animation-delay:.5s}`
};

/* ---------- repositioning (head-of-bed view) ---------- */
SC.turn = {
  svg: `<rect x="20" y="150" width="160" height="16" rx="6" fill="#3a4658"/>
  <g class="body"><ellipse cx="100" cy="128" rx="46" ry="22" fill="#4f86c6"/><circle cx="100" cy="96" r="16" fill="${SKIN}"/><path d="M84 92 Q86 78 100 78 Q114 78 116 92 Q100 84 84 92Z" fill="${HAIR}"/></g>
  <g class="pw"><path d="M150 150 L176 150 L176 116 Z" fill="#cfd8e3"/></g><g class="pw2"><path d="M50 150 L24 150 L24 116 Z" fill="#cfd8e3"/></g>
  <g class="clk" transform="translate(40 38)"><circle r="22" fill="#232a35" stroke="#8b96a6" stroke-width="3"/><path class="hd" d="M0 0 V-14" stroke="#f0a35e" stroke-width="3" stroke-linecap="round"/><path d="M0 0 H9" stroke="#e9edf2" stroke-width="3" stroke-linecap="round"/></g>
  <text x="150" y="44" text-anchor="middle" class="t">כל שעתיים</text>`,
  css: `.sc-turn .t{fill:var(--hold);font-weight:700;font-size:14px}
  .sc-turn .body{transform-origin:100px 140px;animation:roll 7.5s ease-in-out infinite}
  @keyframes roll{0%,25%{transform:rotate(0)}33%,58%{transform:rotate(-32deg)}66%,92%{transform:rotate(32deg)}100%{transform:rotate(0)}}
  .sc-turn .pw{animation:pwA 7.5s infinite}.sc-turn .pw2{animation:pwB 7.5s infinite}
  @keyframes pwA{0%,60%,100%{opacity:0}66%,92%{opacity:1}}@keyframes pwB{0%,27%,62%,100%{opacity:0}33%,58%{opacity:1}}
  .sc-turn .hd{animation:spin 7.5s linear infinite}`
};

/* ---------- pressure points ---------- */
SC.pressure = {
  svg: `<rect x="10" y="150" width="180" height="12" rx="5" fill="#3a4658"/>
  <ellipse cx="40" cy="136" rx="16" ry="14" fill="${SKIN}"/><rect x="54" y="124" width="70" height="26" rx="12" fill="#4f86c6"/>
  <rect x="120" y="128" width="64" height="18" rx="9" fill="#3c4a66"/><ellipse cx="186" cy="132" rx="5" ry="10" fill="${SKIN}"/>
  <g class="pp"><circle cx="34" cy="149" r="6"/><circle cx="64" cy="149" r="6"/><circle cx="110" cy="149" r="7"/><circle cx="180" cy="146" r="6"/></g>
  <text x="34" y="178" class="t" text-anchor="middle">עורף</text><text x="64" y="192" class="t" text-anchor="middle">שכמות</text>
  <text x="110" y="178" class="t" text-anchor="middle">עצה</text><text x="176" y="178" class="t" text-anchor="middle">עקבים</text>`,
  css: `.sc-pressure .pp circle{fill:#e8656a;animation:pp 1.4s ease-in-out infinite}.sc-pressure .t{fill:#e9edf2;font-size:11px}
  @keyframes pp{50%{opacity:.35;transform:scale(1.2)}}.sc-pressure .pp circle{transform-box:fill-box;transform-origin:center}`
};

/* ---------- compression stocking ---------- */
SC.stocking = {
  svg: `<path d="M80 10 L120 10 L118 150 Q140 168 170 170 Q180 176 176 186 L86 186 Q76 180 80 150 Z" fill="${SKIN}"/>
  <clipPath id="legclip"><path d="M80 10 L120 10 L118 150 Q140 168 170 170 Q180 176 176 186 L86 186 Q76 180 80 150 Z"/></clipPath>
  <g clip-path="url(#legclip)"><rect class="sock" x="60" y="10" width="130" height="190" fill="#c9b8a6"/></g>
  <g class="rim"><rect x="74" y="0" width="52" height="8" rx="4" fill="#a8927d"/></g>
  <g class="hs">${hand(68, 0, -80, 0.7)}${hand(132, 0, 80, 0.7, SKIN2)}</g>`,
  css: `.sc-stocking .sock{transform:translateY(150px);transition:transform 3s ease}
  .sc-stocking .rim,.sc-stocking .hs{transform:translateY(152px);transition:transform 3s ease}
  .sc-stocking[data-st=B] .sock{transform:translateY(20px)}.sc-stocking[data-st=B] .rim,.sc-stocking[data-st=B] .hs{transform:translateY(22px)}`
};

/* ---------- subcutaneous injection (prefilled syringe) ---------- */
SC.syringe = {
  svg: `${belly(`<g class="sites"><circle cx="60" cy="110" r="6"/><circle cx="140" cy="110" r="6"/><circle cx="60" cy="140" r="6"/><circle cx="140" cy="140" r="6"/></g>
    <circle cx="100" cy="73" r="34" fill="none" stroke="#e8656a" stroke-width="2" stroke-dasharray="4 4"/><text x="100" y="35" text-anchor="middle" class="t">5 ס"מ</text>`)}
  <g class="fold"><path d="M110 132 Q140 112 170 132" stroke="#c9906c" stroke-width="6" fill="none"/>${hand(124, 152, -70, 0.7)}${hand(160, 152, 70, 0.7, SKIN2)}</g>
  <g class="syr"><rect x="135" y="30" width="10" height="70" rx="3" fill="#cfe3f8" opacity=".8"/><rect class="med" x="136" y="62" width="8" height="36" fill="#9fd3c7"/>
    <g class="plg"><rect x="138" y="2" width="4" height="56" fill="#8b96a6"/><rect x="130" y="0" width="20" height="5" rx="2" fill="#8b96a6"/></g>
    <rect x="139" y="100" width="2" height="22" fill="#cfd8e3"/><text x="160" y="70" class="ang">90°</text></g>`,
  css: `.sc-syringe .t{fill:#7a5640;font-size:11px}.sc-syringe .sites circle{fill:#5ec4b6;opacity:.7}
  .sc-syringe .ang{fill:var(--hold);font-weight:700;font-size:14px}
  .sc-syringe .fold{opacity:0;transition:opacity .5s}.sc-syringe:not([data-st=A]) .fold{opacity:1}
  .sc-syringe .syr{transform:translateY(-40px);opacity:0;transition:transform 1s,opacity .5s}
  .sc-syringe[data-st=B] .syr,.sc-syringe[data-st=C] .syr{opacity:1;transform:translateY(0)}
  .sc-syringe[data-st=D] .syr{opacity:1;transform:translateY(-40px)}
  .sc-syringe .plg{transition:transform 5s linear}.sc-syringe[data-st=C] .plg,.sc-syringe[data-st=D] .plg{transform:translateY(36px)}
  .sc-syringe .med{transform-origin:140px 98px;transition:transform 5s linear}.sc-syringe[data-st=C] .med,.sc-syringe[data-st=D] .med{transform:scaleY(.05)}
  .sc-syringe .sites{opacity:0;transition:opacity .4s}.sc-syringe[data-st=A] .sites{opacity:1;animation:pulse2 1.2s infinite}`
};

/* ---------- insulin pen ---------- */
SC.pen = {
  svg: `<g class="pen"><rect x="20" y="88" width="140" height="24" rx="10" fill="#6aa8e8"/><rect x="100" y="92" width="40" height="16" rx="4" fill="#cfe3f8" opacity=".5"/>
    <rect x="160" y="94" width="14" height="12" rx="3" fill="#cfd8e3"/><rect x="174" y="98.5" width="18" height="3" fill="#cfd8e3"/>
    <g class="dial"><rect x="6" y="84" width="18" height="32" rx="5" fill="#3c6aa0"/></g>
    <rect x="38" y="94" width="22" height="12" rx="2" fill="#14181f"/><text class="num" x="49" y="104" text-anchor="middle">2</text></g>
  <g class="drop"><path d="M196 92 q-4 7 0 9 q4 -2 0 -9z" fill="#9fd3c7"/></g>
  <g class="skin"><rect x="0" y="150" width="200" height="50" fill="${SKIN}"/></g>
  <g class="cnt"><circle cx="100" cy="40" r="22" fill="#2a2218" stroke="var(--hold)" stroke-width="3"/><text x="100" y="47" text-anchor="middle">10</text></g>`,
  css: `.sc-pen .num{fill:#fff;font-size:10px;font-weight:700}.sc-pen .cnt text{fill:var(--hold);font-size:18px;font-weight:700}
  .sc-pen .dial{transform-origin:15px 100px}.sc-pen[data-st=A] .dial{animation:dialr 1s ease-in-out infinite}
  @keyframes dialr{50%{transform:scaleY(.8)}}
  .sc-pen .drop{opacity:0}.sc-pen[data-st=A] .drop{animation:pdrop 1.4s infinite}
  @keyframes pdrop{0%{opacity:0}40%{opacity:1;transform:none}100%{opacity:0;transform:translateY(16px)}}
  .sc-pen .pen{transition:transform 1s;transform-origin:100px 100px}
  .sc-pen .skin,.sc-pen .cnt{opacity:0;transition:opacity .5s}
  .sc-pen[data-st=B] .pen,.sc-pen[data-st=C] .pen{transform:translate(0px,-20px) rotate(90deg) translate(0, 0)}
  .sc-pen[data-st=B] .skin,.sc-pen[data-st=C] .skin{opacity:1}.sc-pen[data-st=C] .cnt{opacity:1}
  .sc-pen[data-st=B] .dial,.sc-pen[data-st=C] .dial{transform:translateX(8px)}`
};

/* ---------- glucose finger stick ---------- */
SC.glucose = {
  svg: `<g transform="translate(40 120)">${hand(0, 60, 0, 1.6)}</g>
  <g class="lan"><rect x="56" y="26" width="16" height="44" rx="6" fill="#8b96a6"/><rect x="62" y="70" width="4" height="8" fill="#cfd8e3"/></g>
  <g class="bd"><circle cx="58" cy="78" r="5" fill="#c0392b"/></g>
  <g class="meter"><rect x="118" y="50" width="60" height="96" rx="12" fill="#2b3340" stroke="#8b96a6" stroke-width="2"/>
  <rect x="126" y="60" width="44" height="34" rx="4" fill="#9fd3c7"/><text class="v" x="148" y="83" text-anchor="middle">112</text>
  <rect x="140" y="146" width="16" height="30" fill="#cfd8e3"/></g>`,
  css: `.sc-glucose .lan{animation:lan 2.4s ease-in infinite}@keyframes lan{0%,100%{transform:translateY(-10px)}40%{transform:translateY(4px)}55%{transform:translateY(-10px)}}
  .sc-glucose .bd{transform-box:fill-box;transform-origin:center;animation:bd 2.4s infinite}@keyframes bd{0%,45%{transform:scale(0)}70%,100%{transform:scale(1)}}
  .sc-glucose .v{font-size:15px;font-weight:700;fill:#14181f}.sc-glucose .meter{opacity:.25;transition:opacity .5s}.sc-glucose[data-st=B] .meter{opacity:1}
  .sc-glucose[data-st=B] .lan{display:none}`
};

/* ---------- eye drops ---------- */
SC.eyedrop = {
  svg: `<g transform="rotate(-25 100 120)">${profile()}</g>
  <g class="btl"><path d="M120 10 L134 10 L138 34 Q128 40 116 34 Z" fill="#cfe3f8"/><rect x="124" y="34" width="6" height="8" fill="#cfe3f8"/></g>
  <g class="dr"><path d="M127 46 q-4 7 0 9 q4 -2 0 -9z" fill="#6aa8e8"/></g>
  <g class="press">${hand(150, 110, -130, 0.6)}</g>`,
  css: `.sc-eyedrop .dr{animation:edr 1.6s ease-in infinite}@keyframes edr{0%{opacity:0;transform:none}20%{opacity:1}100%{opacity:0;transform:translateY(28px)}}
  .sc-eyedrop .press{opacity:0;transition:opacity .4s}
  .sc-eyedrop[data-st=B] .press{opacity:1}.sc-eyedrop[data-st=B] .dr,.sc-eyedrop[data-st=B] .btl{opacity:0}`
};

/* ---------- ear drops ---------- */
SC.eardrop = {
  svg: `<circle cx="100" cy="110" r="62" fill="${SKIN}"/><path d="M40 100 Q40 46 100 46 Q160 46 160 100 Q150 70 100 68 Q50 70 40 100Z" fill="${HAIR}"/>
  <ellipse cx="100" cy="112" rx="16" ry="24" fill="${SKIN2}"/><circle cx="100" cy="114" r="5" fill="#7a5640"/>
  <g class="btl"><path d="M92 10 L108 10 L110 34 Q100 40 90 34 Z" fill="#cfe3f8"/></g>
  <g class="dr"><path d="M100 42 q-4 7 0 9 q4 -2 0 -9z" fill="#6aa8e8"/></g>
  <g class="pull">${hand(128, 104, -60, 0.5)}</g>`,
  css: `.sc-eardrop .dr{animation:edr2 1.6s ease-in infinite}@keyframes edr2{0%{opacity:0;transform:none}20%{opacity:1}100%{opacity:0;transform:translateY(64px)}}
  .sc-eardrop .pull{animation:pull 1.6s ease-in-out infinite}@keyframes pull{50%{transform:translate(4px,-4px)}}`
};

/* ---------- nasal spray ---------- */
SC.nasal = {
  svg: `${profile()}<g class="sp" transform="rotate(-20 150 150)"><rect x="142" y="120" width="12" height="20" rx="4" fill="#cfe3f8"/><rect x="136" y="140" width="24" height="40" rx="6" fill="#6aa8e8"/></g>
  <g class="mist"><circle cx="146" cy="108" r="3"/><circle cx="140" cy="102" r="2.5"/><circle cx="150" cy="100" r="2"/></g>
  <g class="arr"><path d="M176 112 L150 96" stroke-dasharray="3 3"/><text x="168" y="88" text-anchor="middle" class="t">לכיוון האוזן</text></g>`,
  css: `.sc-nasal .mist circle{fill:#e9edf2;animation:mist2 1.4s linear infinite}.sc-nasal .mist circle:nth-child(2){animation-delay:.3s}
  @keyframes mist2{0%{opacity:0;transform:translate(6px,8px)}40%{opacity:1}100%{opacity:0;transform:translate(-10px,-10px)}}
  .sc-nasal .arr path{stroke:var(--hold);stroke-width:2;fill:none}.sc-nasal .t{fill:var(--hold);font-size:10px}`
};

/* ---------- PICC / port flush (push-pause) ---------- */
SC.flush = {
  svg: `<path d="M0 120 Q100 100 200 110 L200 160 Q100 150 0 170 Z" fill="${SKIN}"/>
  <rect x="80" y="112" width="40" height="26" rx="4" fill="#fff" opacity=".85"/><path d="M100 124 Q120 100 130 80" stroke="#cfe3f8" stroke-width="5" fill="none"/>
  <rect x="124" y="66" width="14" height="16" rx="3" fill="#8b96a6"/><g class="clamp"><rect x="110" y="92" width="16" height="6" rx="2" fill="#5ec4b6"/></g>
  <g class="pad"><rect x="118" y="56" width="26" height="20" rx="4" fill="#fff"/></g>
  <g class="syr"><rect x="126" y="4" width="10" height="58" rx="3" fill="#cfe3f8" opacity=".8"/><rect class="med" x="127" y="28" width="8" height="32" fill="#e9edf2"/>
    <g class="plg"><rect x="129" y="-24" width="4" height="50" fill="#8b96a6"/><rect x="121" y="-26" width="20" height="5" rx="2" fill="#8b96a6"/></g><text x="158" y="36" text-anchor="middle" class="t">10 מ"ל</text></g>`,
  css: `.sc-flush{overflow:visible}.sc-flush .t{fill:#e9edf2;font-size:10px}
  .sc-flush .pad{opacity:0}.sc-flush[data-st=A] .pad{opacity:1;animation:scrub .3s linear infinite}@keyframes scrub{50%{transform:translate(3px,-2px)}}
  .sc-flush .syr{opacity:0;transition:opacity .5s}.sc-flush[data-st=B] .syr,.sc-flush[data-st=C] .syr{opacity:1}
  .sc-flush[data-st=B] .plg{animation:pp2 6s steps(1) infinite}
  @keyframes pp2{0%{transform:none}10%{transform:translateY(4px)}20%{transform:translateY(8px)}30%{transform:translateY(12px)}40%{transform:translateY(16px)}50%{transform:translateY(20px)}60%{transform:translateY(24px)}70%{transform:translateY(28px)}80%,100%{transform:translateY(32px)}}
  .sc-flush[data-st=C] .clamp{transform:translateX(-6px) rotate(25deg);transform-origin:118px 95px}.sc-flush .clamp{transition:transform .5s}`
};

/* ---------- PEG feeding ---------- */
SC.peg = {
  svg: `${belly(`<circle cx="120" cy="120" r="10" fill="#fff" stroke="#cfd8e3" stroke-width="3"/>`)}
  <path d="M120 120 Q130 80 150 60" stroke="#e9d99a" stroke-width="6" fill="none"/>
  <g class="fn"><path d="M136 10 L176 10 L160 46 L152 46 Z" fill="#cfe3f8" opacity=".5" stroke="#cfe3f8" stroke-width="2"/><rect class="lv" x="140" y="14" width="32" height="22" fill="#e9dcc0"/></g>
  <g class="fl"><circle cx="156" cy="50" r="2.5" fill="#e9dcc0"/></g>
  <g class="clean"><circle cx="120" cy="120" r="20" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 5"/></g>`,
  css: `.sc-peg .lv{transform-origin:156px 36px;animation:lv 6s linear infinite}@keyframes lv{from{transform:scaleY(1)}to{transform:scaleY(.1)}}
  .sc-peg .fl circle{animation:pfl .8s linear infinite}@keyframes pfl{from{transform:translateY(0)}to{transform:translate(-20px,40px);opacity:0}}
  .sc-peg .clean{display:none;transform-origin:120px 120px}.sc-peg[data-st=B] .clean{display:block;animation:spin 4s linear infinite}
  .sc-peg[data-st=B] .fn,.sc-peg[data-st=B] .fl{display:none}
  .sc-peg[data-st=C] .lv{fill:#cfe3f8}`
};

/* ---------- ostomy ---------- */
SC.ostomy = {
  svg: `${belly(`<circle cx="118" cy="128" r="14" fill="#d0606a"/><circle cx="118" cy="128" r="6" fill="#a8404a"/>`)}
  <g class="pouch"><rect x="90" y="100" width="56" height="88" rx="22" fill="#cfd8e3" opacity=".92"/><circle cx="118" cy="128" r="22" fill="#e9edf2"/></g>
  <g class="guide"><circle cx="118" cy="128" r="17" fill="none" stroke="var(--hold)" stroke-width="3"/><path d="M135 128 H160" stroke="var(--hold)" stroke-width="2"/><text x="176" y="132" text-anchor="middle" class="t">מדידה</text></g>
  <g class="warm">${hand(118, 156, 0, 1.1)}</g>`,
  css: `.sc-ostomy .t{fill:var(--hold);font-size:11px;font-weight:700}
  .sc-ostomy .pouch{transition:transform 1.2s,opacity 1s;transform-origin:118px 100px}
  .sc-ostomy[data-st=A] .pouch{animation:peel 3s ease-in infinite}
  @keyframes peel{0%{transform:none;opacity:1}70%{transform:rotate(-40deg) translate(-20px,-30px);opacity:.2}100%{opacity:0}}
  .sc-ostomy[data-st=B] .pouch{opacity:0}.sc-ostomy .guide,.sc-ostomy .warm{opacity:0;transition:opacity .5s}
  .sc-ostomy[data-st=B] .guide{opacity:1;animation:pulse2 1.2s infinite}
  .sc-ostomy[data-st=C] .warm{opacity:.95}`
};

/* ---------- tracheostomy ---------- */
SC.trach = {
  svg: `<path d="M50 0 H150 L156 200 H44 Z" fill="${SKIN}"/><path d="M50 0 Q100 30 150 0" fill="${SKIN2}"/>
  <rect x="60" y="96" width="80" height="16" rx="6" fill="#e9edf2"/><path d="M60 104 H10 M140 104 H190" stroke="#cfe3f8" stroke-width="5"/>
  <circle cx="100" cy="104" r="12" fill="#cfd8e3" stroke="#8b96a6" stroke-width="2"/><g class="ic"><circle cx="100" cy="104" r="7" fill="#fff" stroke="#8b96a6" stroke-width="2"/></g>
  <g class="gz"><path d="M70 116 L130 116 L118 136 L82 136 Z" fill="#fff" opacity=".9"/></g>
  <g class="sw"><rect x="-8" y="-5" width="16" height="10" rx="3" fill="#fff"/></g>`,
  css: `.sc-trach .ic{transition:transform 1s,opacity 1s}.sc-trach[data-st=A] .ic{transform:translateY(-40px);opacity:.6}
  .sc-trach .gz{opacity:0;transition:opacity .5s}.sc-trach[data-st=C] .gz{opacity:1}
  .sc-trach .sw{opacity:0;offset-path:path("M76 124 Q100 140 124 124")}.sc-trach[data-st=B] .sw{opacity:1;animation:orbit 1.4s linear infinite alternate}`
};

/* ---------- blood pressure ---------- */
SC.bp = {
  svg: `<rect x="0" y="150" width="200" height="10" rx="3" fill="#6b5844"/>
  <path d="M10 140 Q100 128 180 136 L180 150 L10 150 Z" fill="${SKIN}"/>
  <g class="cuff"><rect x="40" y="122" width="50" height="30" rx="8" fill="#3c6aa0"/></g>
  <path d="M65 122 Q70 80 120 76" stroke="#8b96a6" stroke-width="3" fill="none"/>
  <rect x="120" y="40" width="70" height="70" rx="10" fill="#2b3340" stroke="#8b96a6" stroke-width="2"/>
  <rect x="128" y="48" width="54" height="40" rx="4" fill="#9fd3c7"/><text class="n1" x="155" y="66" text-anchor="middle">120</text><text class="n2" x="155" y="82" text-anchor="middle">80</text>
  <g class="clk" transform="translate(40 50)"><circle r="20" fill="#232a35" stroke="#8b96a6" stroke-width="3"/><path class="hd" d="M0 0 V-12" stroke="#f0a35e" stroke-width="3" stroke-linecap="round"/><text y="40" text-anchor="middle" class="t">5 דק' מנוחה</text></g>`,
  css: `.sc-bp .n1,.sc-bp .n2{font-weight:700;fill:#14181f;font-size:13px}.sc-bp .t{fill:#e9edf2;font-size:11px}
  .sc-bp .cuff{transform-origin:65px 137px}.sc-bp[data-st=B] .cuff{animation:inf 3s ease-in-out infinite}@keyframes inf{50%{transform:scaleY(1.3)}}
  .sc-bp .hd{animation:spin 4s linear infinite}.sc-bp[data-st=B] .clk{opacity:.2}
  .sc-bp .n1,.sc-bp .n2{opacity:0;transition:opacity .5s}.sc-bp[data-st=B] .n1,.sc-bp[data-st=B] .n2{opacity:1;animation:pulse2 1s infinite}`
};

/* ---------- scale ---------- */
SC.scale = {
  svg: `<rect x="50" y="170" width="100" height="16" rx="6" fill="#cfd8e3"/><rect x="82" y="174" width="36" height="9" rx="2" fill="#14181f"/>
  <text class="w" x="100" y="182" text-anchor="middle">72.4</text>
  <g class="sun" transform="translate(40 40)"><circle r="12" fill="#f5c542"/><path d="M0 -20 V-16 M0 16 V20 M-20 0 H-16 M16 0 H20 M-14 -14 l3 3 M11 11 l3 3 M-14 14 l3 -3 M11 -11 l3 -3" stroke="#f5c542" stroke-width="3"/></g>
  <text x="156" y="44" text-anchor="middle" class="t">כל בוקר</text>`,
  css: `.sc-scale .w{fill:#5ec4b6;font-size:8px;font-weight:700}.sc-scale .t{fill:#f5c542;font-weight:700;font-size:13px}
  .sc-scale .sun{animation:spin 12s linear infinite}`
};

/* ---------- thermometer ---------- */
SC.thermo = {
  svg: `${profile()}<g class="th" transform="rotate(12 150 130)"><rect x="140" y="126" width="58" height="10" rx="5" fill="#e9edf2"/><rect x="170" y="124" width="22" height="14" rx="3" fill="#14181f"/><text class="v" x="181" y="134" text-anchor="middle">37.2</text></g>`,
  css: `.sc-thermo .v{fill:#5ec4b6;font-size:7px;font-weight:700}.sc-thermo .v{animation:pulse2 1.4s infinite}`
};

/* ---------- pulse oximeter ---------- */
SC.oxi = {
  svg: `<g transform="translate(26 102) rotate(90) scale(-1 1)">${hand(0, 0, 0, 1.8)}</g>
  <rect x="80" y="80" width="70" height="44" rx="12" fill="#2b3340" stroke="#8b96a6" stroke-width="2"/>
  <rect x="88" y="88" width="54" height="28" rx="4" fill="#14181f"/><text x="104" y="107" text-anchor="middle" class="s">97</text><text x="128" y="107" text-anchor="middle" class="p">78</text>
  <text x="104" y="76" class="l" text-anchor="middle">SpO₂%</text><text x="130" y="76" class="l" text-anchor="middle">דופק</text>
  <path class="hb" d="M146 52 q-6 -8 -12 -2 q-6 8 12 18 q18 -10 12 -18 q-6 -6 -12 2z" fill="#e8656a"/>`,
  css: `.sc-oxi .s{fill:#5ec4b6;font-size:13px;font-weight:700}.sc-oxi .p{fill:#f0a35e;font-size:13px;font-weight:700}.sc-oxi .l{fill:#8b96a6;font-size:9px}
  .sc-oxi .hb{transform-box:fill-box;transform-origin:center;animation:hb .8s ease-in-out infinite}@keyframes hb{30%{transform:scale(1.25)}}`
};

/* ---------- clock / wait ---------- */
SC.clock = {
  svg: `<circle cx="100" cy="100" r="64" fill="#232a35" stroke="#8b96a6" stroke-width="5"/>
  ${[...Array(12)].map((_, i) => `<line x1="100" y1="44" x2="100" y2="52" stroke="#8b96a6" stroke-width="3" transform="rotate(${i * 30} 100 100)"/>`).join('')}
  <path class="hd" d="M100 100 V52" stroke="#f0a35e" stroke-width="4" stroke-linecap="round"/><path d="M100 100 H128" stroke="#e9edf2" stroke-width="4" stroke-linecap="round"/>`,
  css: `.sc-clock .hd{transform-origin:100px 100px;animation:spin 6s linear infinite}`
};

/* ---------- pills / medication check ---------- */
SC.meds = {
  svg: `<rect x="30" y="60" width="140" height="80" rx="10" fill="#2b3340" stroke="#8b96a6" stroke-width="2"/>
  ${['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'].map((d, i) => `<rect x="${36 + i * 19}" y="70" width="16" height="60" rx="4" fill="#3a4658"/><text x="${44 + i * 19}" y="124" text-anchor="middle" class="t">${d}</text>`).join('')}
  <g class="pl"><ellipse cx="44" cy="88" rx="5" ry="3.5" fill="#f0a35e"/><circle cx="63" cy="92" r="4" fill="#5ec4b6"/><ellipse cx="82" cy="88" rx="5" ry="3.5" fill="#f0a35e"/></g>`,
  css: `.sc-meds .t{fill:#e9edf2;font-size:10px}.sc-meds .pl{animation:pulse2 1.4s infinite}`
};

/* shared keyframes */
SC._shared = `@keyframes dash{to{stroke-dashoffset:-16}}@keyframes pulse2{50%{opacity:.4}}@keyframes spin{to{transform:rotate(360deg)}}
@keyframes wipe{0%{offset-distance:0%;opacity:1}85%{opacity:1}100%{offset-distance:100%;opacity:0}}@keyframes orbit{to{offset-distance:100%}}
@keyframes fall{from{transform:translateY(0);opacity:1}to{transform:translateY(60px);opacity:0}}
.hl{animation:hlp 1.4s ease-in-out infinite}@keyframes hlp{0%,100%{opacity:.25}50%{opacity:.85}}`;
