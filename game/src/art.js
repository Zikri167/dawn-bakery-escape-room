// Original inline-SVG art for Dawn Bakery: one pastel room, one frame.
// Everything is drawn from primitives here — no images, no fonts, no network.

const T = (x, y, s, size, fill, weight = 900, anchor = 'middle', spacing = 0) =>
  `<text x="${x}" y="${y}" font-family="Verdana,Geneva,sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${spacing}">${s}</text>`;

const star = (x, y, r, fill) => {
  let p = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    p += `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)} `;
  }
  return `<polygon points="${p}" fill="${fill}"/>`;
};

const croissant = (x, y, s, body = '#e89b4e', line = '#b96a26') => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-34 6 Q-40 -22 -12 -26 Q0 -34 12 -26 Q40 -22 34 6 Q22 22 0 20 Q-22 22 -34 6Z" fill="${body}"/>
    <path d="M-14 -24 Q-10 0 -16 16 M14 -24 Q10 0 16 16" stroke="${line}" stroke-width="5" fill="none" stroke-linecap="round"/>
  </g>`;

const muffin = (x, y, s, top = '#ff7d9c', cup = '#2a9d8f') => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-24 2 L24 2 L17 30 L-17 30Z" fill="${cup}"/>
    <path d="M-9 4 L-6 28 M9 4 L6 28" stroke="rgba(0,0,0,.18)" stroke-width="4"/>
    <ellipse cx="0" cy="-4" rx="30" ry="17" fill="${top}"/>
    <circle cx="-11" cy="-9" r="4" fill="#fff"/><circle cx="9" cy="-13" r="4" fill="#fff"/><circle cx="2" cy="-2" r="4" fill="#ffe08a"/>
  </g>`;

const donut = (x, y, s, icing = '#7c5cbf') => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <circle r="27" fill="#f2b879"/><circle r="27" fill="none"/>
    <path d="M-27 0 A27 27 0 0 1 27 0 Q18 12 8 4 Q0 14 -9 5 Q-19 12 -27 0Z" fill="${icing}"/>
    <circle r="9" fill="#fff6e8"/>
    <circle cx="-15" cy="-13" r="3" fill="#ffd166"/><circle cx="14" cy="-15" r="3" fill="#ff7d9c"/><circle cx="0" cy="-21" r="3" fill="#2a9d8f"/>
  </g>`;

const loaf = (x, y, s) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-36 16 Q-40 -18 0 -20 Q40 -18 36 16Z" fill="#d98a3d"/>
    <path d="M-20 -12 L-12 -2 M-2 -15 L6 -4 M16 -12 L23 -2" stroke="#fff0d6" stroke-width="6" stroke-linecap="round"/>
  </g>`;

function windowSky(won) {
  const stars = [[95, 80], [160, 55], [245, 70], [310, 100], [120, 150], [285, 160], [205, 120]]
    .map(([x, y], i) => `<g class="tw" style="animation-delay:${i * 0.35}s">${star(x, y, 9, '#fff7cc')}</g>`).join('');
  return `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8ec9e8"/><stop offset=".45" stop-color="#ffc9c2"/>
      <stop offset=".78" stop-color="#ffd98a"/><stop offset="1" stop-color="#fff0c0"/>
    </linearGradient>
    <clipPath id="winClip"><path d="M52 470 L52 190 A148 148 0 0 1 348 190 L348 470Z"/></clipPath>
  </defs>
  <path d="M38 484 L38 190 A162 162 0 0 1 362 190 L362 484Z" fill="#14665e"/>
  <g clip-path="url(#winClip)">
    <rect x="40" y="20" width="330" height="460" fill="url(#sky)"/>
    ${stars}
    <path d="M300 62 a34 34 0 1 0 22 58 a27 27 0 1 1 -22 -58Z" fill="#fff3b0"/>
    <circle cx="200" cy="${won ? 300 : 392}" r="58" fill="#ffdf6b"/>
    <circle cx="200" cy="${won ? 300 : 392}" r="44" fill="#fff0a0"/>
    <g fill="#ffffff" opacity=".92">
      <ellipse cx="110" cy="300" rx="74" ry="26"/><ellipse cx="160" cy="282" rx="52" ry="24"/>
      <ellipse cx="300" cy="352" rx="80" ry="27"/><ellipse cx="252" cy="334" rx="50" ry="22"/>
      <ellipse cx="150" cy="442" rx="110" ry="32"/><ellipse cx="290" cy="452" rx="96" ry="30"/>
    </g>
    <path d="M96 210 q10 -12 20 0 q10 -12 20 0 M238 238 q9 -11 18 0 q9 -11 18 0" stroke="#5b7a8c" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
  <path d="M200 44 L200 470 M52 268 L348 268" stroke="#14665e" stroke-width="12"/>
  <rect x="30" y="470" width="340" height="20" rx="8" fill="#b96a26"/>
  ${croissant(96, 452, 0.8)}${muffin(308, 446, 0.85)}`;
}

function recipeBoard() {
  const rows = [
    ['Croissant', '7', croissant(0, 0, 0.72)],
    ['Muffin', '3', muffin(0, -4, 0.72)],
    ['Donut', '8', donut(0, 0, 0.72)],
    ['Loaf', '5', loaf(0, 0, 0.72)],
  ];
  let out = `
  <rect x="392" y="36" width="248" height="316" rx="20" fill="#14665e"/>
  <rect x="404" y="48" width="224" height="292" rx="14" fill="#fff8ec"/>
  ${T(516, 88, 'DAWN RECIPE', 27, '#b4552f', 900, 'middle', 1)}
  <rect x="440" y="100" width="152" height="5" rx="2" fill="#ffb26b"/>`;
  rows.forEach(([name, digit, icon], i) => {
    const y = 148 + i * 52;
    out += `<g transform="translate(448 ${y - 8})">${icon}</g>
      ${T(484, y + 2, name, 16, '#5b2a1e', 800, 'start')}
      ${star(578, y - 8, 12, '#ffb703')}
      ${T(606, y + 12, digit, 44, '#d64533')}`;
  });
  out += T(516, 336, '★ = today’s bake', 14, '#8a4a33', 800);
  return out;
}

function catChef(won) {
  return `
  <g class="bob">
    <g transform="translate(826 452)"><g class="tail">
      <path d="M0 0 Q52 -4 58 -70 Q62 -108 38 -124" stroke="#f2a65a" stroke-width="30" fill="none" stroke-linecap="round"/>
      <path d="M48 -48 l13 7 M54 -86 l13 5" stroke="#d97f36" stroke-width="9" stroke-linecap="round"/>
    </g></g>
    <ellipse cx="742" cy="478" rx="104" ry="20" fill="rgba(120,60,30,.18)"/>
    <path d="M662 486 Q650 356 742 348 Q834 356 822 486Z" fill="#f6b26b"/>
    <path d="M684 486 Q690 392 742 388 Q794 392 800 486Z" fill="#fff8ec"/>
    <path d="M684 420 L800 420" stroke="#ff8a6b" stroke-width="10"/>
    ${star(742, 452, 15, '#ffb703')}
    <path d="M664 398 Q612 420 596 462" stroke="#f2a65a" stroke-width="34" fill="none" stroke-linecap="round"/>
    <path d="M820 398 Q868 414 884 448" stroke="#f2a65a" stroke-width="34" fill="none" stroke-linecap="round"/>
    <ellipse cx="742" cy="282" rx="96" ry="84" fill="#f9c784"/>
    <path d="M664 232 L646 158 L716 196Z" fill="#f6b26b"/>
    <path d="M820 232 L838 158 L768 196Z" fill="#f6b26b"/>
    <path d="M670 214 L660 178 L696 198Z M814 214 L824 178 L788 198Z" fill="#ffb3a0"/>
    <g>
      <ellipse cx="742" cy="196" rx="86" ry="34" fill="#ffffff"/>
      <circle cx="688" cy="168" r="40" fill="#ffffff"/><circle cx="742" cy="150" r="48" fill="#ffffff"/><circle cx="796" cy="168" r="40" fill="#ffffff"/>
      <rect x="664" y="196" width="156" height="30" rx="12" fill="#eef6f5"/>
      ${star(742, 212, 11, '#ff8a6b')}
    </g>
    <ellipse cx="742" cy="318" rx="52" ry="36" fill="#fff3df"/>
    ${won
      ? `<path d="M690 278 q14 -16 28 0 M766 278 q14 -16 28 0" stroke="#43302a" stroke-width="7" fill="none" stroke-linecap="round"/>`
      : `<circle cx="704" cy="278" r="11" fill="#43302a"/><circle cx="780" cy="278" r="11" fill="#43302a"/>
         <circle cx="708" cy="274" r="4" fill="#fff"/><circle cx="784" cy="274" r="4" fill="#fff"/>`}
    <path d="M732 306 Q742 298 752 306 Q742 318 732 306Z" fill="#e56b7a"/>
    <path d="M742 314 Q742 326 728 328 M742 314 Q742 326 756 328" stroke="#43302a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="672" cy="310" rx="17" ry="11" fill="#ffab9e" opacity=".85"/>
    <ellipse cx="812" cy="310" rx="17" ry="11" fill="#ffab9e" opacity=".85"/>
    <path d="M650 300 L628 295 M652 320 L630 323 M838 300 L870 294 M836 320 L866 324" stroke="#d97f36" stroke-width="5" stroke-linecap="round"/>
    <g>
      <ellipse cx="828" cy="474" rx="54" ry="12" fill="#9ad1c8"/>
      <ellipse cx="828" cy="468" rx="54" ry="12" fill="#c9f2e4"/>
      ${croissant(800, 450, 0.8)}${croissant(838, 444, 0.9)}${muffin(868, 450, 0.72, '#ff7d9c', '#ff8a6b')}
    </g>
  </g>`;
}

function counterAndCase(state) {
  return `
  <rect x="372" y="452" width="520" height="26" rx="10" fill="#b96a26"/>
  <rect x="386" y="478" width="492" height="90" fill="#ffcf9e"/>
  <path d="M386 510 L878 510" stroke="#e8a866" stroke-width="6"/>
  <g>
    <rect x="396" y="372" width="196" height="82" rx="14" fill="rgba(190,235,240,.55)" stroke="#7fc8bc" stroke-width="6"/>
    ${croissant(438, 420, 0.9)}${muffin(498, 418, 0.9)}${donut(554, 416, 0.9)}
    <rect x="396" y="372" width="196" height="16" rx="8" fill="#7fc8bc"/>
  </g>
`;
}

function doughBowl(state) {
  return `
  <g>
    <path d="M588 458 L600 404 L684 404 L696 458Z" fill="#2a9d8f"/>
    <ellipse cx="642" cy="404" rx="48" ry="14" fill="#fff3df"/>
    <ellipse cx="642" cy="400" rx="37" ry="11" fill="#ffe3b3"/>
    ${state.keyTaken ? '' : `<g transform="rotate(-24 660 392)"><circle cx="660" cy="376" r="11" fill="none" stroke="#c99700" stroke-width="7"/><rect x="656" y="385" width="8" height="28" fill="#c99700"/><rect x="664" y="402" width="11" height="7" fill="#c99700"/></g>`}
    <g class="steam"><path d="M618 388 q-8 -16 0 -30 q8 -14 0 -28" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    <g class="steam" style="animation-delay:1.1s"><path d="M652 388 q-8 -16 0 -30 q8 -14 0 -28" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  </g>`;
}

function shelvesAndClock() {
  const jar = (x, c) => `<g><rect x="${x}" y="18" width="32" height="48" rx="9" fill="${c}"/><rect x="${x - 2}" y="9" width="36" height="12" rx="6" fill="#8a4a33"/><circle cx="${x + 16}" cy="42" r="8" fill="rgba(255,255,255,.55)"/></g>`;
  const lamp = (x) => `<g><path d="M${x} 0 L${x} 34" stroke="#8a4a33" stroke-width="5"/><path d="M${x - 30} 62 L${x} 30 L${x + 30} 62Z" fill="#ff8a6b"/><circle cx="${x}" cy="66" r="10" fill="#ffe08a"/></g>`;
  return `
  ${lamp(706)}${lamp(806)}
  ${jar(952, '#ff8a6b')}${jar(1012, '#7fc8bc')}${jar(1072, '#ffd166')}${jar(1132, '#ff7d9c')}
  <g>
    <circle cx="854" cy="118" r="37" fill="#fff8ec" stroke="#14665e" stroke-width="8"/>
    <path d="M854 118 L854 93 M854 118 L874 128" stroke="#43302a" stroke-width="6" stroke-linecap="round"/>
    <circle cx="854" cy="118" r="5" fill="#d64533"/>
    ${star(854, 92, 6, '#ffb703')}
  </g>`;
}

function ovenVault(state) {
  const open = state.locks[2];
  const rays = open ? `<g class="rays" style="transform-origin:1120px 292px">${Array.from({ length: 12 }, (_, i) =>
    `<path d="M1120 292 L${1120 + 210 * Math.cos(i * Math.PI / 6)} ${292 + 210 * Math.sin(i * Math.PI / 6)}" stroke="#ffe08a" stroke-width="16" stroke-linecap="round" opacity=".55"/>`).join('')}</g>` : '';
  return `
  ${rays}
  <rect x="898" y="66" width="348" height="470" rx="34" fill="#ff8a6b"/>
  <rect x="914" y="82" width="316" height="438" rx="26" fill="#ffb26b"/>
  ${T(1072, 122, 'SUNRISE OVEN', 25, '#7a2e1a', 900, 'middle', 2)}
  <circle cx="1072" cy="292" r="146" fill="#14665e"/>
  <circle cx="1072" cy="292" r="132" fill="${open ? '#fff0a0' : '#5b2a1e'}"/>
  ${open ? `<circle cx="1120" cy="292" r="80" fill="#ffdf6b"/><circle cx="1120" cy="292" r="58" fill="#fff6c8"/>
    <g fill="#ffffff"><ellipse cx="1010" cy="352" rx="66" ry="22"/><ellipse cx="1140" cy="362" rx="72" ry="24"/></g>
    ${croissant(1120, 302, 1.1)}` : ''}
  <g class="doorOpen" style="transform:${open ? 'translateX(-118px) rotate(-9deg)' : 'none'};transform-origin:940px 292px">
    <circle cx="1072" cy="292" r="126" fill="#1d8a7a"/>
    <circle cx="1072" cy="292" r="104" fill="#2a9d8f"/>
    <circle cx="1072" cy="292" r="58" fill="#14665e"/>
    <g stroke="#ffe9b8" stroke-width="13" stroke-linecap="round">
      <path d="M1072 246 L1072 338 M1026 292 L1118 292 M1040 260 L1104 324 M1104 260 L1040 324"/>
    </g>
    <circle cx="1072" cy="292" r="19" fill="#ffd166" stroke="#b96a26" stroke-width="6"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4;
      return `<circle cx="${1072 + 116 * Math.cos(a)}" cy="${292 + 116 * Math.sin(a)}" r="8" fill="#ffe9b8"/>`;
    }).join('')}
  </g>
  <g>
    <rect x="922" y="452" width="108" height="62" rx="14" fill="#43302a"/>
    ${T(976, 480, state.locks[1] ? 'OPEN' : '• • • •', 24, state.locks[1] ? '#7dffb0' : '#ffe08a')}
    ${T(976, 503, 'KEYPAD', 13, '#ffd9a8', 800, 'middle', 2)}
  </g>
  <g>
    <circle cx="1148" cy="472" r="32" fill="#fff8ec" stroke="#14665e" stroke-width="8"/>
    <path d="M1126 451 A32 32 0 0 1 1170 451" stroke="#22b07d" stroke-width="11" fill="none"/>
    <path d="M1148 472 L${state.crankIn ? 1148 : 1129} ${state.crankIn ? 448 : 455}" stroke="#d64533" stroke-width="7" stroke-linecap="round"/>
    <circle cx="1148" cy="472" r="7" fill="#43302a"/>
    ${T(1148, 522, 'HEAT DIAL', 12, '#7a2e1a', 900, 'middle', 1)}
  </g>
  <g transform="translate(1074 420) scale(0.88)">
    <path d="M-26 6 L-26 -22 A26 26 0 0 1 26 -22 L26 6" fill="none" stroke="${state.locks[0] ? '#9ad1c8' : '#8a6d1f'}" stroke-width="13"
      style="transform:${state.locks[0] ? 'rotate(-32deg) translateY(-8px)' : 'none'};transform-origin:-26px 6px"/>
    <rect x="-40" y="2" width="80" height="62" rx="15" fill="${state.locks[0] ? '#7fc8bc' : '#ffd166'}" stroke="#b96a26" stroke-width="6"/>
    <circle cx="0" cy="26" r="10" fill="#5b2a1e"/><rect x="-5" y="30" width="10" height="18" rx="4" fill="#5b2a1e"/>
  </g>`;
}

export function roomSvg(state) {
  const won = state.locks.every(Boolean);
  return `
  <rect width="1280" height="568" fill="#fff0d9"/>
  <rect y="486" width="1280" height="82" fill="#1d8a7a"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${i * 170} 568 L${i * 170 + 90} 486" stroke="rgba(255,255,255,.16)" stroke-width="10"/>`).join('')}
  <rect y="486" width="1280" height="10" fill="#14665e"/>
  ${[70, 300, 530, 760].map((x) => `<path d="M${x} 0 L${x + 30} 44 L${x + 60} 0" fill="#ffb3a0" opacity=".8"/>`).join('')}
  ${windowSky(won)}
  ${recipeBoard()}
  ${shelvesAndClock()}
  ${counterAndCase(state)}
  ${catChef(won)}
  ${doughBowl(state)}
  ${ovenVault(state)}
  <rect class="hot" data-act="window" x="44" y="36" width="316" height="440" rx="120"><title>Dawn window</title></rect>
  <rect class="hot" data-act="board" x="392" y="36" width="248" height="316" rx="20"><title>Recipe board</title></rect>
  <rect class="hot" data-act="cat" x="636" y="96" width="224" height="396" rx="90"><title>Miso the cat chef</title></rect>
  <rect class="hot" data-act="case" x="396" y="366" width="196" height="92" rx="14"><title>Pastry case</title></rect>
  <rect class="hot" data-act="dough" x="582" y="352" width="120" height="110" rx="18"><title>Dough bowl</title></rect>
  <rect class="hot" data-act="shelf" x="944" y="4" width="232" height="64" rx="14"><title>Ingredient jars</title></rect>
  <rect class="hot" data-act="padlock" x="1018" y="392" width="108" height="108" rx="20"><title>Brass padlock — lock 1</title></rect>
  <rect class="hot" data-act="keypad" x="920" y="444" width="134" height="80" rx="14"><title>Keypad — lock 2</title></rect>
  <rect class="hot" data-act="dial" x="1092" y="440" width="92" height="92" rx="20"><title>Heat dial — lock 3</title></rect>`;
}
