/* ============ Additional / clearer scenes ============
   Loaded after scenes.js; some entries replace earlier abstract versions. */
const fig = p => RIG.side(p);
const lbl = (x, y, t, cls = 'lb') => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls}">${t}</text>`;
/* hand with the index finger extended (palm toward viewer), origin at wrist */
const pointHand = (x, y, r = 0, s = 1, fill = SKIN) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
  <rect x="-9" y="-48" width="9" height="30" rx="4.5" fill="${fill}" stroke="#b07f5c" stroke-width="1.4"/>
  <path d="M-12 2 Q-15 -14 -10 -22 L10 -22 Q15 -14 12 2 Z" fill="${fill}" stroke="#b07f5c" stroke-width="1.4"/>
  <path d="M1 -22 q4 -6 8 0 M5 -22 q4 -5 7 1" stroke="#b07f5c" stroke-width="1.2" fill="none"/>
  <path d="M10 -12 Q20 -16 20 -24" stroke="${fill}" stroke-width="8" stroke-linecap="round" fill="none"/></g>`;
const LB_CSS = `.lb{fill:#e9edf2;font-size:11px;font-weight:600}.lbm{fill:#8b96a6;font-size:10px}.lbo{fill:var(--hold);font-size:12px;font-weight:700}.lb,.lbo{paint-order:stroke;stroke:#14181f;stroke-width:3px;stroke-linejoin:round}`;

/* ---------- catheter care on the thigh (replaces the abstract version) ---------- */
SC.foleycare = {
  svg: `<path d="M0 40 H70 Q92 44 96 70 L96 120 Q92 146 70 150 H0 Z" fill="#3c4a66"/>
  <path d="M90 66 Q130 60 200 70 L200 128 Q130 136 92 126 Z" fill="${SKIN}"/>
  ${lbl(36, 100, 'אגן', 'lbm')}${lbl(160, 150, 'ירך', 'lb')}
  <path class="tube" d="M84 92 C110 92 120 96 150 98 C170 99 186 104 200 112" stroke="#e9d99a" stroke-width="6" fill="none"/>
  <g class="wipe"><rect x="-13" y="-9" width="26" height="18" rx="5" fill="#fff"/></g>
  <g class="arr"><path d="M100 74 H140 M132 67 L141 74 L132 81" fill="none" stroke="var(--hold)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
  ${lbl(120, 58, 'נגב מהגוף החוצה', 'lbo')}
  <g class="tape"><rect x="140" y="84" width="18" height="30" rx="3" fill="#cfd8e3"/><path d="M144 90 h10 M144 108 h10" stroke="#9fb8d6"/>${lbl(150, 40, 'קיבוע לירך', 'lbo')}</g>`,
  css: LB_CSS + `.sc-foleycare .wipe{offset-path:path("M88 92 C110 92 120 96 150 98");offset-rotate:0deg;animation:wipe 1.8s ease-in infinite}
  .sc-foleycare .tape{opacity:0;transition:opacity .5s}.sc-foleycare[data-st=B] .tape{opacity:1}
  .sc-foleycare[data-st=B] .wipe,.sc-foleycare[data-st=B] .arr,.sc-foleycare[data-st=B] .lbo:not(.tape .lbo){display:none}`
};

/* ---------- repositioning with labels ---------- */
SC.turn = {
  svg: `<rect x="20" y="150" width="160" height="16" rx="6" fill="#3a4658"/>
  <g class="pw"><path d="M150 150 L176 150 L176 112 Z" fill="#cfd8e3"/></g><g class="pw2"><path d="M50 150 L24 150 L24 112 Z" fill="#cfd8e3"/></g>
  <g class="body"><ellipse cx="100" cy="128" rx="46" ry="22" fill="#4f86c6"/>
    <circle cx="100" cy="94" r="16" fill="${SKIN}"/><path d="M84 90 Q86 76 100 76 Q114 76 116 90 Q100 82 84 90Z" fill="${HAIR}"/>
    <circle cx="94" cy="96" r="1.8" fill="${HAIR}"/><circle cx="106" cy="96" r="1.8" fill="${HAIR}"/></g>
  <g class="clk" transform="translate(36 36)"><circle r="20" fill="#232a35" stroke="#8b96a6" stroke-width="3"/><path class="hd" d="M0 0 V-12" stroke="#f0a35e" stroke-width="3" stroke-linecap="round"/><path d="M0 0 H8" stroke="#e9edf2" stroke-width="3" stroke-linecap="round"/></g>
  ${lbl(140, 34, 'כל שעתיים', 'lbo')}
  <g class="l1">${lbl(100, 192, 'על הגב')}</g><g class="l2">${lbl(100, 192, 'צד ימין + כרית מאחור')}</g><g class="l3">${lbl(100, 192, 'צד שמאל + כרית מאחור')}</g>`,
  css: LB_CSS + `.sc-turn .body{transform-origin:100px 140px;animation:roll 9s ease-in-out infinite}
  @keyframes roll{0%,25%{transform:rotate(0)}33%,58%{transform:rotate(-30deg)}66%,92%{transform:rotate(30deg)}100%{transform:rotate(0)}}
  .sc-turn .pw{animation:pwA 9s infinite}.sc-turn .pw2{animation:pwB 9s infinite}
  @keyframes pwA{0%,60%,100%{opacity:0}66%,92%{opacity:1}}@keyframes pwB{0%,27%,62%,100%{opacity:0}33%,58%{opacity:1}}
  .sc-turn .l1{animation:t1 9s infinite}.sc-turn .l2{animation:pwB 9s infinite}.sc-turn .l3{animation:pwA 9s infinite}
  @keyframes t1{0%,27%{opacity:1}30%,96%{opacity:0}100%{opacity:1}}
  .sc-turn .hd{animation:spin 9s linear infinite}`
};

/* ---------- standing on the scale ---------- */
SC.scale = {
  svg: `<line x1="5" y1="187" x2="195" y2="187" stroke="#3a4452" stroke-width="3"/>
  <rect x="66" y="177" width="62" height="9" rx="4" fill="#cfd8e3"/>
  ${fig({ x: 95, y: 109, sh: 6, sh2: 6 })}
  <g class="bub"><rect x="128" y="96" width="64" height="34" rx="9" fill="#14181f" stroke="#5ec4b6" stroke-width="2"/>
  <text x="160" y="119" text-anchor="middle" class="w">72.4</text><path d="M130 124 L118 172" stroke="#5ec4b6" stroke-width="1.5" stroke-dasharray="3 3"/></g>
  <g transform="translate(30 32)"><circle r="11" fill="#f5c542"/><path d="M0 -18 V-15 M0 15 V18 M-18 0 H-15 M15 0 H18 M-12 -12 l2 2 M10 10 l2 2 M-12 12 l2 -2 M10 -10 l2 -2" stroke="#f5c542" stroke-width="3"/></g>
  ${lbl(160, 36, 'כל בוקר', 'lbo')}${lbl(160, 52, 'אחרי השירותים', 'lbm')}`,
  css: LB_CSS + `.sc-scale .w{fill:#5ec4b6;font-size:17px;font-weight:700;direction:ltr}.sc-scale .bub{animation:pulse2 2s infinite}`
};

/* ---------- correct sitting for BP ---------- */
SC.bpsit = {
  svg: `${RIG.env(['floor', 'chair'])}
  <rect x="98" y="134" width="82" height="7" rx="3" fill="#6b5844"/><rect x="170" y="141" width="6" height="42" fill="#6b5844"/>
  <rect x="142" y="104" width="32" height="30" rx="5" fill="#2b3340" stroke="#8b96a6" stroke-width="1.5"/><rect x="147" y="109" width="22" height="14" rx="2" fill="#9fd3c7"/>
  ${fig({ x: 78, y: 147, body: -90, hip: 90, kn: 90, hip2: 90, kn2: 90, sh: 20, el: 70, sh2: 0, el2: 72 })}
  <rect x="-7" y="-9" width="14" height="18" rx="3" fill="#3c6aa0" transform="translate(83 119) rotate(-20)"/>
  <path d="M86 112 Q110 96 146 112" stroke="#8b96a6" stroke-width="2" fill="none"/>
  <g class="tags">${lbl(44, 30, 'גב נתמך')}${lbl(100, 199, 'רגליים על הרצפה')}${lbl(150, 30, 'יד על השולחן')}<path d="M44 36 L52 76 M150 36 L140 100" stroke="#8b96a6" stroke-width="1" stroke-dasharray="2 2"/></g>`,
  css: LB_CSS + `.sc-bpsit .tags{animation:pulse2 2.4s infinite}`
};

/* ---------- finger-stick glucose (replaces) ---------- */
SC.glucose = {
  svg: `${pointHand(60, 186, 0, 1.6)}
  <g class="lan"><rect x="36" y="20" width="16" height="40" rx="6" fill="#8b96a6"/><rect x="42" y="60" width="4" height="8" fill="#cfd8e3"/>${lbl(44, 14, 'דוקרן', 'lbm')}</g>
  <g class="bd"><circle cx="51" cy="110" r="5" fill="#c0392b"/></g>
  <g class="meter"><rect x="118" y="44" width="60" height="96" rx="12" fill="#2b3340" stroke="#8b96a6" stroke-width="2"/>
  <rect x="126" y="54" width="44" height="34" rx="4" fill="#9fd3c7"/><text class="v" x="148" y="77" text-anchor="middle">112</text>
  <rect x="140" y="140" width="16" height="22" fill="#cfd8e3"/>${lbl(148, 178, 'מקלון', 'lbm')}</g>
  ${lbl(60, 196, 'צד קצה האצבע', 'lbm')}`,
  css: LB_CSS + `.sc-glucose .lan{animation:lan 2.4s ease-in infinite}@keyframes lan{0%,100%{transform:translate(-6px,0)}40%{transform:translate(4px,34px)}55%{transform:translate(-6px,0)}}
  .sc-glucose .bd{transform-box:fill-box;transform-origin:center;animation:bd 2.4s infinite}@keyframes bd{0%,45%{transform:scale(0)}70%,100%{transform:scale(1)}}
  .sc-glucose .v{font-size:15px;font-weight:700;fill:#14181f}.sc-glucose .meter{opacity:.35;transition:opacity .5s}.sc-glucose[data-st=B] .meter{opacity:1}
  .sc-glucose[data-st=B] .lan{display:none}`
};

/* ---------- diary / log ---------- */
SC.notebook = {
  svg: `<rect x="40" y="30" width="120" height="150" rx="8" fill="#e9edf2"/><rect x="40" y="30" width="14" height="150" rx="4" fill="#4f86c6"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="62" x2="150" y1="${60 + i * 20}" y2="${60 + i * 20}" stroke="#b8c4d4" stroke-width="1.5"/>`).join('')}
  <g class="wr">${[0, 1, 2, 3].map(i => `<path class="ln l${i}" d="M146 ${55 + i * 20} H${86 - i * 6}" stroke="#2b3340" stroke-width="2.5" stroke-linecap="round" pathLength="1"/>`).join('')}</g>
  <g class="pen"><rect x="-3" y="-32" width="6" height="32" rx="2" fill="#f0a35e" transform="rotate(30)"/></g>`,
  css: `.sc-notebook .ln{stroke-dasharray:1;stroke-dashoffset:1;animation:wr 6s linear infinite}
  .sc-notebook .l1{animation-delay:1.5s}.sc-notebook .l2{animation-delay:3s}.sc-notebook .l3{animation-delay:4.5s}
  @keyframes wr{0%{stroke-dashoffset:1}20%,100%{stroke-dashoffset:0}}
  .sc-notebook .pen{offset-path:path("M146 55 H86 M146 75 H80 M146 95 H74 M146 115 H68");offset-rotate:0deg;animation:orbit 6s linear infinite}`
};

/* ---------- drinking water ---------- */
SC.water = {
  svg: `<path d="M70 40 L130 40 L122 170 Q121 176 114 176 L86 176 Q79 176 78 170 Z" fill="#cfe3f8" opacity=".25" stroke="#cfe3f8" stroke-width="3"/>
  <clipPath id="glassclip"><path d="M72 42 L128 42 L120 172 L80 172 Z"/></clipPath>
  <g clip-path="url(#glassclip)"><rect class="lv" x="60" y="60" width="80" height="120" fill="#6aa8e8" opacity=".75"/></g>
  <g class="cups">${[...Array(8)].map((_, i) => `<g transform="translate(${30 + (i % 4) * 0} ${0})"></g>`).join('')}</g>
  ${[...Array(8)].map((_, i) => `<path class="c c${i}" d="M${150 + (i % 2) * 22} ${40 + Math.floor(i / 2) * 32} h14 l-2 20 h-10 z" fill="#6aa8e8"/>`).join('')}
  ${lbl(162, 186, '8–10 כוסות', 'lbo')}`,
  css: LB_CSS + `.sc-water .lv{animation:fill 3s ease-in-out infinite;transform-origin:100px 180px}@keyframes fill{0%{transform:translateY(110px)}70%,100%{transform:translateY(0)}}
  .sc-water .c{opacity:.25;animation:cup 8s steps(1) infinite}${[...Array(8)].map((_, i) => `.sc-water .c${i}{animation-delay:${i}s}`).join('')}
  @keyframes cup{0%{opacity:.25}1%,100%{opacity:1}}`
};

/* ---------- nutrition ---------- */
SC.food = {
  svg: `<ellipse cx="96" cy="120" rx="72" ry="54" fill="#e9edf2"/><ellipse cx="96" cy="120" rx="56" ry="40" fill="#f6f8fb"/>
  <ellipse cx="78" cy="110" rx="22" ry="14" fill="#d9a066"/>${lbl(78, 114, 'חלבון', 'lbm')}
  <circle cx="114" cy="104" r="12" fill="#7fc97f"/><circle cx="124" cy="118" r="10" fill="#5ea85e"/>
  <ellipse cx="100" cy="140" rx="18" ry="9" fill="#f5c542"/>
  <path d="M170 60 L190 60 L186 120 L174 120 Z" fill="#6aa8e8" opacity=".7"/>
  <g class="t">${lbl(100, 36, 'חלבון בכל ארוחה + שתייה', 'lbo')}</g>`,
  css: LB_CSS + `.sc-food[data-st=B] .t{display:none}`
};

/* ---------- mouth rinse ---------- */
SC.rinse = {
  svg: `${profile()}<g class="cup"><path d="M150 112 L176 112 L172 146 L154 146 Z" fill="#cfe3f8" opacity=".55" stroke="#fff" stroke-width="2"/></g>
  <g class="spit"><path d="M146 132 q8 10 4 24 M150 134 q12 12 10 26" stroke="#6aa8e8" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  ${lbl(100, 14, 'שטוף, גרגר וירוק', 'lbo')}`,
  css: LB_CSS + `.sc-rinse .cup{animation:cupm 3s ease-in-out infinite}@keyframes cupm{0%,40%{transform:none}55%,100%{transform:translate(30px,40px);opacity:0}}
  .sc-rinse .spit{opacity:0;animation:spt 3s infinite}@keyframes spt{0%,60%{opacity:0}70%,95%{opacity:1}100%{opacity:0}}`
};

/* ---------- sharps container ---------- */
SC.sharps = {
  svg: `<rect x="56" y="90" width="88" height="96" rx="8" fill="#f5c542"/><rect x="52" y="80" width="96" height="16" rx="4" fill="#e8656a"/>
  <rect x="86" y="80" width="28" height="6" fill="#14181f"/>${lbl(100, 146, 'פסולת חדה', 'lbd')}
  <g class="syr"><rect x="96" y="-10" width="8" height="50" rx="2" fill="#cfe3f8"/><rect x="99" y="40" width="2" height="16" fill="#cfd8e3"/></g>
  ${lbl(100, 30, 'בלי להחזיר מכסה למחט', 'lbo')}`,
  css: LB_CSS + `.sc-sharps .lbd{fill:#14181f;font-size:13px;font-weight:700}
  .sc-sharps .syr{animation:drop 2.2s ease-in infinite}@keyframes drop{0%{transform:translateY(20px);opacity:1}60%{transform:translateY(64px);opacity:1}70%,100%{transform:translateY(70px);opacity:0}}`
};

/* ---------- leg swelling check ---------- */
SC.legs = {
  svg: `<path d="M50 10 L84 10 L86 150 Q100 170 120 172 Q128 178 124 188 L58 188 Q48 180 52 150 Z" fill="${SKIN}"/>
  <path class="sw" d="M48 90 Q40 130 50 160 L56 186 L126 188 Q136 172 92 158 Q94 120 90 90 Z" fill="${SKIN2}" opacity=".7"/>
  <g class="fp">${pointHand(110, 120, -100, 0.9)}</g>
  <g class="dent"><ellipse cx="80" cy="120" rx="5" ry="3.5" fill="#b07f5c"/></g>
  ${lbl(150, 40, 'לחץ 5 שניות', 'lbo')}${lbl(150, 56, 'נשאר שקע = בצקת', 'lb')}`,
  css: LB_CSS + `.sc-legs .fp{animation:pr 3s ease-in-out infinite}@keyframes pr{0%,100%{transform:translateX(14px)}30%,60%{transform:translateX(0)}}
  .sc-legs .dent{opacity:0;animation:dn 3s infinite}@keyframes dn{0%,62%{opacity:0}70%,95%{opacity:1}100%{opacity:0}}`
};

/* ---------- ice + elevation ---------- */
SC.ice = {
  svg: `${RIG.env(['bed'])}<path d="M120 142 L178 142 L178 122 L132 122 Z" fill="#cfd8e3"/>
  ${fig({ x: 112, y: 130, body: 180, sh: 6, sh2: 6, hip: 14, kn: 6, an: 0 })}
  <g class="pack"><rect x="132" y="104" width="26" height="14" rx="5" fill="#6aa8e8"/><rect x="128" y="110" width="34" height="5" fill="#e9edf2" class="tw"/></g>
  <g class="cold"><path d="M138 96 l3 -6 M146 94 l0 -7 M154 96 l-3 -6" stroke="#cfe3f8" stroke-width="2.5" stroke-linecap="round"/></g>
  ${lbl(150, 198, 'כרית מתחת לרגל', 'lbm')}${lbl(60, 40, '15–20 דקות', 'lbo')}${lbl(60, 56, 'מגבת בין הקרח לעור', 'lb')}`,
  css: LB_CSS + `.sc-ice .cold{animation:pulse2 1.4s infinite}`
};

/* ---------- cast care ---------- */
SC.cast = {
  svg: `<path d="M20 150 L120 120 L126 140 L26 172 Z" fill="${SKIN}"/>
  <path d="M40 146 L122 120 L130 146 L48 172 Z" fill="#e9edf2" stroke="#cfd8e3" stroke-width="2"/>
  <path d="M58 150 l60 -18 M62 160 l60 -18" stroke="#cfd8e3" stroke-width="2"/>
  <g transform="translate(130 130) rotate(-18)">${[0, 1, 2, 3].map(i => `<rect x="0" y="${-14 + i * 7}" width="${22 - Math.abs(i - 1.5) * 3}" height="6" rx="3" fill="${SKIN}"/>`).join('')}</g>
  <g class="pil"><rect x="20" y="168" width="120" height="18" rx="9" fill="#cfd8e3"/></g>
  <g class="chk"><circle cx="146" cy="126" r="20" fill="none" stroke="var(--hold)" stroke-width="3" stroke-dasharray="6 4"/></g>
  <g class="arr"><path d="M180 170 V110 M172 118 L180 108 L188 118" stroke="var(--hold)" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  <g class="tA">${lbl(100, 40, 'מעל גובה הלב', 'lbo')}</g><g class="tC">${lbl(100, 40, 'אצבעות: צבע, חום, תחושה', 'lbo')}</g>
  <g class="drop">${lbl(100, 40, 'לשמור יבש', 'lbo')}<path d="M100 64 q-6 10 0 13 q6 -3 0 -13z" fill="#6aa8e8"/><path d="M88 58 L112 82" stroke="#e8656a" stroke-width="3"/></g>`,
  css: LB_CSS + `.sc-cast .chk,.sc-cast .tC,.sc-cast .drop{display:none}.sc-cast[data-st=C] .chk,.sc-cast[data-st=C] .tC{display:block}
  .sc-cast[data-st=C] .tA,.sc-cast[data-st=C] .arr,.sc-cast[data-st=D] .tA,.sc-cast[data-st=D] .arr{display:none}.sc-cast[data-st=D] .drop{display:block}
  .sc-cast .chk{animation:spin 8s linear infinite;transform-origin:146px 126px}.sc-cast .arr{animation:pulse2 1.4s infinite}`
};

/* ---------- diabetic foot ---------- */
SC.foot = {
  svg: `<path d="M70 190 Q56 120 64 70 Q70 30 100 28 Q130 30 134 70 Q140 120 128 190 Z" fill="${SKIN}"/>
  ${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${74 + i * 13}" cy="${36 - [6, 2, 0, 2, 5][i]}" rx="${i === 0 ? 8 : 6}" ry="${i === 0 ? 10 : 8}" fill="${SKIN}" stroke="#b07f5c" stroke-width="1.2"/>`).join('')}
  <g class="mirr"><rect x="140" y="80" width="40" height="60" rx="8" fill="#9fb8d6" stroke="#e9edf2" stroke-width="3"/><path d="M150 92 l16 30" stroke="#fff" stroke-width="2" opacity=".6"/></g>
  <g class="look"><circle cx="100" cy="110" r="34" fill="none" stroke="var(--hold)" stroke-width="3" stroke-dasharray="6 4"/></g>
  <g class="towel"><rect x="76" y="30" width="48" height="16" rx="6" fill="#fff" opacity=".9"/></g>
  <g class="cream"><circle cx="100" cy="120" r="10" fill="#fff" opacity=".7"/><circle cx="88" cy="150" r="7" fill="#fff" opacity=".7"/></g>
  <g class="nail"><path d="M66 26 h18" stroke="#e8656a" stroke-width="2.5"/>${lbl(76, 16, 'ישר', 'lbo')}</g>
  <g class="tA">${lbl(100, 194, 'בדוק כל יום, גם בכף הרגל', 'lbo')}</g><g class="tB">${lbl(100, 194, 'ייבש היטב בין האצבעות', 'lbo')}</g><g class="tC">${lbl(100, 194, 'קרם – לא בין האצבעות', 'lbo')}</g><g class="tD">${lbl(100, 194, 'ציפורניים בקו ישר', 'lbo')}</g>`,
  css: LB_CSS + `.sc-foot .mirr,.sc-foot .look,.sc-foot .towel,.sc-foot .cream,.sc-foot .nail{display:none}
  .sc-foot[data-st=A] .mirr,.sc-foot[data-st=A] .look{display:block}.sc-foot[data-st=B] .towel{display:block;animation:pulse2 1.2s infinite}
  .sc-foot[data-st=C] .cream{display:block;animation:pulse2 1.4s infinite}.sc-foot[data-st=D] .nail{display:block}
  .sc-foot .tB,.sc-foot .tC,.sc-foot .tD{display:none}.sc-foot[data-st=B] .tB,.sc-foot[data-st=C] .tC,.sc-foot[data-st=D] .tD{display:block}.sc-foot:not([data-st=A]) .tA{display:none}
  .sc-foot .look{animation:spin 8s linear infinite;transform-origin:100px 110px}`
};

/* ---------- dry powder inhaler ---------- */
SC.dpi = {
  svg: `${profile()}
  <g class="dev"><circle cx="176" cy="126" r="18" fill="#b48ce8"/><circle cx="176" cy="126" r="8" fill="#8f6cc4"/><rect x="152" y="120" width="12" height="12" rx="3" fill="#8f6cc4"/>
    <g class="lev"><rect x="186" y="104" width="6" height="16" rx="3" fill="#e9edf2"/></g></g>
  <g class="air"><path d="M150 124 h-10 M150 130 h-12"/></g>
  <g class="out"><path d="M150 140 q-6 10 -2 20 M156 140 q-2 12 4 20"/></g>
  <g class="holdb"><circle cx="40" cy="40" r="20" fill="#2a2218" stroke="var(--hold)" stroke-width="3"/><text x="40" y="46" text-anchor="middle">10</text></g>
  <g class="tA">${lbl(150, 30, 'טעינת מנה', 'lbo')}</g><g class="tB">${lbl(150, 30, 'נשוף – לא לתוך המכשיר', 'lbo')}</g><g class="tC">${lbl(150, 30, 'שאיפה חזקה ועמוקה', 'lbo')}</g>`,
  css: LB_CSS + `.sc-dpi .air path,.sc-dpi .out path{fill:none;stroke:#6aa8e8;stroke-width:3;stroke-linecap:round}
  .sc-dpi .air,.sc-dpi .out,.sc-dpi .holdb,.sc-dpi .tA,.sc-dpi .tB,.sc-dpi .tC{display:none}
  .sc-dpi[data-st=A] .tA,.sc-dpi[data-st=B] .tB,.sc-dpi[data-st=C] .tC,.sc-dpi[data-st=C] .air,.sc-dpi[data-st=B] .out,.sc-dpi[data-st=D] .holdb{display:block}
  .sc-dpi .dev{transition:transform .7s}.sc-dpi[data-st=A] .dev,.sc-dpi[data-st=B] .dev,.sc-dpi[data-st=D] .dev{transform:translateX(16px)}
  .sc-dpi[data-st=A] .lev{animation:lev 1.4s ease-in-out infinite;transform-origin:189px 120px}@keyframes lev{50%{transform:rotate(-70deg)}}
  .sc-dpi[data-st=C] .air{animation:pulse2 .6s infinite}.sc-dpi .holdb text{fill:var(--hold);font-weight:700;font-size:16px}`
};

/* ---------- adrenaline auto-injector ---------- */
SC.epipen = {
  svg: `<path d="M0 60 Q100 40 200 56 L200 150 Q100 166 0 150 Z" fill="#3c4a66"/>${lbl(62, 108, 'צד חיצוני של הירך', 'lb')}
  <g class="pen"><rect x="132" y="-2" width="20" height="78" rx="8" fill="#e9edf2"/><rect x="136" y="10" width="12" height="40" rx="3" fill="#f5c542"/>
    <g class="blue"><rect x="132" y="-16" width="20" height="16" rx="5" fill="#4f86c6"/></g><rect x="134" y="74" width="16" height="10" rx="4" fill="#f0a35e"/></g>
  <g class="click"><path d="M118 96 l-10 -4 M118 104 h-12 M166 96 l10 -4 M166 104 h12" stroke="var(--hold)" stroke-width="3" stroke-linecap="round"/></g>
  <g class="cnt"><circle cx="170" cy="30" r="18" fill="#2a2218" stroke="var(--hold)" stroke-width="3"/><text x="170" y="36" text-anchor="middle">3</text></g>
  <g class="tA">${lbl(60, 30, 'הסר מכסה כחול', 'lbo')}</g><g class="tB">${lbl(60, 30, 'לחץ חזק עד "קליק"', 'lbo')}</g>`,
  css: LB_CSS + `.sc-epipen .pen{transition:transform .6s;transform:translateY(16px)}
  .sc-epipen[data-st=B] .pen,.sc-epipen[data-st=C] .pen{transform:translateY(26px)}
  .sc-epipen .blue{transition:transform .6s,opacity .6s}.sc-epipen:not([data-st=A]) .blue{opacity:0}
  .sc-epipen[data-st=A] .blue{animation:cap 1.6s ease-in-out infinite}@keyframes cap{50%{transform:translateY(-14px)}}
  .sc-epipen .click,.sc-epipen .cnt,.sc-epipen .tB{display:none}.sc-epipen[data-st=B] .click{display:block;animation:pulse2 .5s infinite}
  .sc-epipen[data-st=B] .tB{display:block}.sc-epipen:not([data-st=A]) .tA{display:none}.sc-epipen[data-st=C] .cnt{display:block}
  .sc-epipen .cnt text{fill:var(--hold);font-weight:700;font-size:16px}`
};

/* ---------- oral liquid medicine with a syringe ---------- */
SC.oralsyr = {
  svg: `<g class="bot"><rect x="20" y="96" width="50" height="80" rx="8" fill="#c0844f" opacity=".85"/><rect x="28" y="86" width="34" height="12" rx="3" fill="#e9edf2"/>
    <rect x="26" y="120" width="38" height="26" fill="#e9edf2"/>${lbl(45, 137, 'סירופ', 'lbd')}</g>
  <g class="syr"><rect x="40" y="20" width="10" height="56" rx="3" fill="#cfe3f8" opacity=".85"/><rect class="liq" x="41" y="52" width="8" height="24" fill="#c0844f"/>
    <g class="plg"><rect x="43" y="0" width="4" height="40" fill="#8b96a6"/><rect x="37" y="-2" width="16" height="5" rx="2" fill="#8b96a6"/></g>
    <path d="M45 30 h6 M45 40 h6 M45 50 h6 M45 60 h6" stroke="#2b3340" stroke-width="1"/></g>
  <g class="face" transform="translate(70 20) scale(.62)">${profile()}</g>
  <g class="tA">${lbl(130, 190, 'שאב את המינון המדויק', 'lbo')}</g><g class="tB">${lbl(110, 190, 'לאט, אל צד הלחי', 'lbo')}</g>`,
  css: LB_CSS + `.sc-oralsyr .lbd{fill:#14181f;font-size:10px;font-weight:700}
  .sc-oralsyr .syr{transition:transform 1s}.sc-oralsyr[data-st=A] .syr{transform:translate(0,40px)}
  .sc-oralsyr .syr{transform-origin:45px 76px}.sc-oralsyr[data-st=B] .syr{transform:translate(120px,25px) rotate(90deg)}
  .sc-oralsyr .face,.sc-oralsyr .tB{opacity:0;transition:opacity .6s}.sc-oralsyr[data-st=B] .face,.sc-oralsyr[data-st=B] .tB{opacity:1}
  .sc-oralsyr[data-st=B] .bot,.sc-oralsyr[data-st=B] .tA{opacity:0}.sc-oralsyr .bot{transition:opacity .6s}
  .sc-oralsyr[data-st=A] .plg{animation:draw 2.4s ease-in-out infinite}@keyframes draw{50%{transform:translateY(-14px)}}
  .sc-oralsyr[data-st=B] .plg{animation:push 3s linear infinite}@keyframes push{from{transform:translateY(-14px)}to{transform:translateY(10px)}}`
};

/* ---------- radial pulse ---------- */
SC.pulse = {
  svg: `<path d="M0 110 Q100 92 200 100 L200 150 Q100 160 0 156 Z" fill="${SKIN}"/>${lbl(40, 176, 'צד האגודל', 'lbm')}
  <g class="fg">${pointHand(120, 70, 150, 1.1, SKIN2)}</g>
  <g class="beat"><circle cx="66" cy="112" r="6" fill="#e8656a"/></g>
  <path class="ecg" d="M10 40 h30 l6 -14 l8 28 l6 -14 h30 l6 -14 l8 28 l6 -14 h30" stroke="#e8656a" stroke-width="2.5" fill="none" pathLength="1"/>
  ${lbl(150, 30, 'ספור 30 שניות × 2', 'lbo')}`,
  css: LB_CSS + `.sc-pulse .beat{transform-box:fill-box;transform-origin:center;animation:hb2 .8s ease-in-out infinite}
  .sc-pulse .ecg{stroke-dasharray:1;stroke-dashoffset:1;animation:wr 2.4s linear infinite}`
};

/* ---------- dialysis AV fistula ---------- */
SC.fistula = {
  svg: `<path d="M0 100 Q100 84 200 92 L200 150 Q100 160 0 156 Z" fill="${SKIN}"/>
  <path d="M30 124 C60 110 80 136 110 118 C130 106 150 124 180 114" stroke="#8a6fb0" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g class="thr"><path d="M96 96 q4 -6 8 0 q4 6 8 0 M96 88 q4 -6 8 0 q4 6 8 0" stroke="var(--hold)" stroke-width="2.5" fill="none"/></g>
  <g class="fg">${pointHand(104, 118, 170, 0.9, SKIN2)}</g>
  <g class="tA">${lbl(100, 40, 'הרגש "זמזום" כל יום', 'lbo')}</g>
  <g class="no"><g transform="translate(60 40)"><circle r="18" fill="#2a1f1f" stroke="#e8656a" stroke-width="3"/><rect x="-10" y="-6" width="20" height="12" rx="3" fill="#3c6aa0"/><path d="M-12 -12 L12 12" stroke="#e8656a" stroke-width="3"/></g>
    <g transform="translate(140 40)"><circle r="18" fill="#2a1f1f" stroke="#e8656a" stroke-width="3"/><path d="M-6 -10 v20 M0 -10 v20" stroke="#cfd8e3" stroke-width="3"/><path d="M-12 -12 L12 12" stroke="#e8656a" stroke-width="3"/></g>
    ${lbl(60, 72, 'לא מד לחץ דם', 'lb')}${lbl(140, 72, 'לא דקירות', 'lb')}</g>`,
  css: LB_CSS + `.sc-fistula .thr{animation:pulse2 .5s infinite}.sc-fistula .no{display:none}
  .sc-fistula[data-st=B] .no{display:block}.sc-fistula[data-st=B] .tA,.sc-fistula[data-st=B] .fg,.sc-fistula[data-st=B] .thr{display:none}`
};

/* ---------- phone / call for help ---------- */
SC.phone = {
  svg: `<rect x="70" y="30" width="60" height="120" rx="12" fill="#2b3340" stroke="#8b96a6" stroke-width="3"/><rect x="78" y="44" width="44" height="80" rx="4" fill="#14181f"/>
  <text x="100" y="94" text-anchor="middle" class="n">101</text>
  <g class="w"><path d="M140 60 q10 10 0 20 M150 52 q18 18 0 36 M60 60 q-10 10 0 20 M50 52 q-18 18 0 36" stroke="#e8656a" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  ${lbl(100, 176, 'מד"א – מיד!', 'lbo')}`,
  css: LB_CSS + `.sc-phone .n{fill:#e8656a;font-size:24px;font-weight:800;direction:ltr}.sc-phone .w{animation:pulse2 .8s infinite}`
};

/* ---------- home safety ---------- */
SC.home = {
  svg: `<line x1="0" y1="176" x2="200" y2="176" stroke="#3a4452" stroke-width="3"/>
  <g class="rug"><rect x="40" y="168" width="80" height="8" rx="3" fill="#b5544f"/><path d="M34 140 L126 186" stroke="#e8656a" stroke-width="5"/>${lbl(80, 130, 'בלי שטיחים רופפים', 'lbo')}</g>
  <g class="light"><path d="M100 20 V44" stroke="#8b96a6" stroke-width="2"/><path d="M86 44 h28 l-6 14 h-16 z" fill="#f5c542"/><path d="M80 66 l-12 20 M100 66 v24 M120 66 l12 20" stroke="#f5c542" stroke-width="3" opacity=".7"/>${lbl(100, 120, 'תאורה + אור לילה', 'lbo')}</g>
  <g class="bath"><rect x="20" y="120" width="120" height="50" rx="12" fill="#cfd8e3"/><path d="M150 60 V120" stroke="#9fb8d6" stroke-width="6" stroke-linecap="round"/><rect x="40" y="160" width="80" height="8" rx="3" fill="#5ec4b6"/>${lbl(100, 40, 'מאחז ומשטח נגד החלקה', 'lbo')}</g>
  <g class="shoe"><path d="M60 170 Q60 140 80 140 L110 150 Q140 156 140 170 Z" fill="#6b5844"/>${lbl(100, 100, 'נעליים סגורות', 'lbo')}</g>`,
  css: LB_CSS + `.sc-home .rug,.sc-home .light,.sc-home .bath,.sc-home .shoe{display:none}
  .sc-home[data-st=A] .rug,.sc-home[data-st=B] .light,.sc-home[data-st=C] .bath,.sc-home[data-st=D] .shoe{display:block}`
};

/* ---------- stroke signs (BE-FAST) ---------- */
SC.speech = {
  svg: `${profile()}<path d="M150 40 h44 a6 6 0 0 1 6 6 v30 a6 6 0 0 1 -6 6 h-30 l-10 12 v-12 h-4 a6 6 0 0 1 -6 -6 v-30 a6 6 0 0 1 6 -6z" fill="#e9edf2"/>
  <text x="172" y="66" text-anchor="middle" class="g">?!#…</text>${lbl(100, 196, 'דיבור משובש', 'lbo')}`,
  css: LB_CSS + `.sc-speech .g{fill:#e8656a;font-size:16px;font-weight:700;direction:ltr}`
};
SC.dizzy = {
  svg: `${profile()}<g class="sp"><text x="66" y="40" class="st">✦</text><text x="96" y="30" class="st">✧</text><text x="126" y="40" class="st">✦</text></g>
  <g class="eye"><path d="M150 70 h30 M168 60 l-14 20" stroke="#e8656a" stroke-width="3"/></g>${lbl(100, 14, 'סחרחורת / ראייה כפולה', 'lbo')}`,
  css: LB_CSS + `.sc-dizzy .st{fill:#f5c542;font-size:16px}.sc-dizzy .sp{animation:pulse2 .9s infinite}`
};

/* ---------- face: droop state for stroke signs ---------- */
SC.face.svg = SC.face.svg.replace('<g class="jm"><path class="feat chin"', `<path class="feat droop" d="M86 133 Q98 133 114 142"/><path class="feat dlid" d="M116 86 Q122 92 128 87"/>
  <g class="jm"><path class="feat chin"`);
SC.face.css += `.sc-face .droop,.sc-face .dlid{opacity:0}.sc-face[data-st=droop] .droop,.sc-face[data-st=droop] .dlid{opacity:1}
  .sc-face[data-st=droop] .lip{opacity:0}.sc-face[data-st=droop] .mouth{opacity:0}`;

/* ---------- ostomy: emptying state ---------- */
SC.ostomy.svg += `<g class="empty"><path d="M118 186 Q120 200 112 214" stroke="#a5784e" stroke-width="6" stroke-dasharray="5 4" fill="none"/></g>`;
SC.ostomy.css += `.sc-ostomy .empty{opacity:0}.sc-ostomy[data-st=D] .empty{opacity:1}.sc-ostomy[data-st=D] .empty path{animation:dash .5s linear infinite}
  .sc-ostomy[data-st=D] .pouch{transform:none;opacity:1}`;

/* ---------- huff: state labels ---------- */
SC.huff.svg += `<g class="tA">${lbl(150, 30, 'נשימה רגועה', 'lbo')}</g><g class="tB">${lbl(150, 30, 'נשיפה חזקה בפה פתוח', 'lbo')}</g>`;
SC.huff.css += LB_CSS + `.sc-huff .tB{display:none}.sc-huff[data-st=B] .tB{display:block}.sc-huff[data-st=B] .tA,.sc-huff[data-st=C] .tA{display:none}`;

/* ---------- oxygen: add a concentrator with the flow setting ---------- */
SC.oxygen.svg += `<rect x="160" y="128" width="36" height="58" rx="6" fill="#cfd8e3"/><rect x="166" y="136" width="24" height="16" rx="3" fill="#14181f"/>
  <text x="178" y="148" text-anchor="middle" class="fl">2 L</text><circle cx="178" cy="166" r="6" fill="#5ec4b6"/><path d="M160 160 Q120 180 100 196" stroke="#cfe3f8" stroke-width="3" fill="none"/>`;
SC.oxygen.css += `.sc-oxygen .fl{fill:#5ec4b6;font-size:10px;font-weight:700;direction:ltr}`;

/* extra shared keyframes used by the scenes above */
SC._shared += `@keyframes wr{0%{stroke-dashoffset:1}20%,100%{stroke-dashoffset:0}}@keyframes hb2{0%,100%{transform:scale(1)}15%{transform:scale(1.5)}}`;

/* ---------- intimate-area cleaning (front to back, one wipe per pass) ---------- */
SC.clean = {
  svg: `<rect x="40" y="40" width="120" height="130" rx="20" fill="${SKIN}" opacity=".35"/>
  <g class="w"><rect x="-16" y="-10" width="32" height="20" rx="5" fill="#fff"/></g>
  <path d="M100 56 V150 M91 141 L100 152 L109 141" stroke="var(--hold)" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${lbl(100, 30, 'מלפנים לאחור', 'lbo')}${lbl(100, 188, 'מגבון חדש בכל מעבר', 'lb')}
  <text x="168" y="62" text-anchor="middle" class="lbm">קדימה</text><text x="168" y="150" text-anchor="middle" class="lbm">אחורה</text>`,
  css: LB_CSS + `.sc-clean .w{offset-path:path("M100 56 V150");offset-rotate:0deg;animation:wipe 1.8s ease-in infinite}`
};

/* ---------- stairs environment for the side rig (rises to the right) ---------- */
RIG.ENV.stairs = () => `<path d="M5 183 H112 V165 H146 V147 H180 V129 H196 V190 H5 Z" fill="#2c3644" stroke="#5a6678" stroke-width="2" stroke-linejoin="round"/>
  <path d="M120 70 L188 22" stroke="#b08850" stroke-width="4" stroke-linecap="round"/><path d="M130 63 V118 M160 42 V100" stroke="#8b96a6" stroke-width="2"/>`;
RIG.ENV.stairsDown = () => `<path d="M195 183 H88 V165 H54 V147 H20 V129 H4 V190 H195 Z" fill="#2c3644" stroke="#5a6678" stroke-width="2" stroke-linejoin="round"/>
  <path d="M122 86 L12 12" stroke="#b08850" stroke-width="4" stroke-linecap="round"/><path d="M40 31 V128 M74 54 V146" stroke="#8b96a6" stroke-width="2"/>`;
/* chair on the right, seat facing the figure */
RIG.ENV.chairR = () => `<g fill="#6b5844"><rect x="168" y="100" width="7" height="60" rx="3"/><rect x="123" y="157" width="52" height="7" rx="3"/>
  <rect x="127" y="162" width="5" height="20"/><rect x="166" y="162" width="5" height="20"/></g>`;

/* ---------- sternal precautions after open-heart surgery ---------- */
SC.sternal = {
  svg: `<line x1="5" y1="186" x2="195" y2="186" stroke="#3a4452" stroke-width="3"/>
  <g class="pA">${RIG.front({ aL: 30, aR: 30, eL: 110, eR: 110 })}<rect x="80" y="70" width="40" height="30" rx="12" fill="#cfe3f8" stroke="#9fb8d6" stroke-width="2"/>
    <g class="cough"><path d="M120 40 q8 -4 12 2 M124 32 q10 -4 14 4" stroke="#e9edf2" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></g>
  <g class="pB">${RIG.front({ aL: 14, aR: 14, eL: 10, eR: 10 })}<g><rect x="130" y="140" width="26" height="26" rx="4" fill="#b08850"/><path d="M136 140 q7 -10 14 0" stroke="#b08850" stroke-width="3" fill="none"/>
    <path d="M124 134 L162 172 M162 134 L124 172" stroke="#e8656a" stroke-width="4" stroke-linecap="round"/></g></g>
  <g class="pC">${RIG.front({ aL: 14, aR: 14, eL: 70, eR: 70 })}<rect x="62" y="44" width="76" height="84" rx="10" fill="none" stroke="var(--hold)" stroke-width="2.5" stroke-dasharray="6 5"/></g>
  <g class="tA">${lbl(100, 16, 'בשיעול – חבק כרית לחזה', 'lbo')}</g><g class="tB">${lbl(100, 16, 'לא להרים מעל 2–4 ק"ג', 'lbo')}</g><g class="tC">${lbl(100, 16, 'ידיים קרובות לגוף ("בתוך צינור")', 'lbo')}</g>`,
  css: LB_CSS + `.sc-sternal .pB,.sc-sternal .pC,.sc-sternal .tB,.sc-sternal .tC{display:none}
  .sc-sternal[data-st=B] .pB,.sc-sternal[data-st=B] .tB,.sc-sternal[data-st=C] .pC,.sc-sternal[data-st=C] .tC{display:block}
  .sc-sternal[data-st=B] .pA,.sc-sternal[data-st=B] .tA,.sc-sternal[data-st=C] .pA,.sc-sternal[data-st=C] .tA{display:none}
  .sc-sternal .cough{animation:pulse2 .8s infinite}`
};
/* shorter bed so a figure can stand beside it */
RIG.ENV.bedL = () => `<rect x="10" y="142" width="140" height="13" rx="5" fill="#3a4658"/><rect x="10" y="155" width="140" height="5" rx="2" fill="#2c3644"/>
  <rect x="16" y="160" width="6" height="22" fill="#2c3644"/><rect x="138" y="160" width="6" height="22" fill="#2c3644"/>
  <rect x="18" y="133" width="30" height="10" rx="5" fill="#cfd8e3"/><line x1="5" y1="183" x2="195" y2="183" stroke="#3a4452" stroke-width="3"/>`;

/* ---------- log roll (shoulders + hips together) ---------- */
SC.logroll = {
  svg: `<rect x="20" y="150" width="160" height="16" rx="6" fill="#3a4658"/>
  <g class="body"><ellipse cx="100" cy="128" rx="46" ry="22" fill="#4f86c6"/><rect x="80" y="112" width="40" height="22" rx="9" fill="#cfe3f8" opacity=".9"/>
    <circle cx="100" cy="94" r="16" fill="${SKIN}"/><path d="M84 90 Q86 76 100 76 Q114 76 116 90 Q100 82 84 90Z" fill="${HAIR}"/>
    <circle cx="94" cy="96" r="1.8" fill="${HAIR}"/><circle cx="106" cy="96" r="1.8" fill="${HAIR}"/></g>
  <path d="M150 70 A50 50 0 0 1 166 120" fill="none" stroke="var(--hold)" stroke-width="3" marker-end="url(#lr)"/>
  <defs><marker id="lr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--hold)"/></marker></defs>
  ${lbl(100, 30, 'כתפיים ואגן זזים יחד', 'lbo')}${lbl(100, 190, 'כרית חבוקה לבטן', 'lb')}`,
  css: LB_CSS + `.sc-logroll .body{transform-origin:100px 140px;animation:lroll 4s ease-in-out infinite}@keyframes lroll{0%,15%{transform:rotate(0)}50%,85%{transform:rotate(38deg)}100%{transform:rotate(0)}}`
};
