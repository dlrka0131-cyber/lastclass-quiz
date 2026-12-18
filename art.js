// 낱말 예습 그림 (직접 그린 SVG, viewBox 200x160)
(function () {
  const I = '#23324a', R = '#e2484f', G = '#2f9e6a', Y = '#f5b301', B = '#4a8fe0', S = '#e9edf4', W = '#fff';
  const sv = b => '<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">' + b + '</svg>';
  const t = (x, y, s, txt, c = I, w = 800) => `<text x="${x}" y="${y}" font-family="Pretendard, sans-serif" font-weight="${w}" font-size="${s}" fill="${c}" text-anchor="middle">${txt}</text>`;
  const monitor = (x, y, w, h, inner = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#dff1ff" stroke="${I}" stroke-width="5"/>${inner}<path d="M${x + w / 2 - 10} ${y + h} v14 M${x + w / 2 - 24} ${y + h + 16} h48" stroke="${I}" stroke-width="5"/>`;
  const virus = (cx, cy, r) => { let s = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x1 = cx + Math.cos(a) * r, y1 = cy + Math.sin(a) * r, x2 = cx + Math.cos(a) * (r + 10), y2 = cy + Math.sin(a) * (r + 10); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${G}" stroke-width="4"/><circle cx="${x2}" cy="${y2}" r="4" fill="${G}"/>`; } return s + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#7bc96f" stroke="${G}" stroke-width="4"/><circle cx="${cx - 6}" cy="${cy - 4}" r="3" fill="${I}"/><circle cx="${cx + 6}" cy="${cy - 4}" r="3" fill="${I}"/><path d="M${cx - 6} ${cy + 8} q6 -5 12 0" stroke="${I}" stroke-width="3" fill="none"/>`; };
  const key = (x, y, w, label, fill = W, fs = 16) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="6" fill="${fill}" stroke="${I}" stroke-width="3"/><rect x="${x}" y="${y + 24}" width="${w}" height="6" rx="3" fill="${I}" opacity=".25"/>` + (label ? t(x + w / 2, y + 21, fs, label) : '');
  const bugBody = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M-30 -10 l-18 -10 M-32 8 l-20 0 M-30 24 l-18 12 M30 -10 l18 -10 M32 8 l20 0 M30 24 l18 12 M-8 -40 l-10 -16 M8 -40 l10 -16" stroke="${I}" stroke-width="5"/><ellipse cx="0" cy="8" rx="32" ry="38" fill="${G}" stroke="${I}" stroke-width="5"/><line x1="0" y1="-28" x2="0" y2="44" stroke="${I}" stroke-width="4"/><circle cx="0" cy="-34" r="15" fill="${I}"/><circle cx="-14" cy="6" r="6" fill="${I}"/><circle cx="14" cy="20" r="6" fill="${I}"/></g>`;

  const A = {
    mouse: sv(`<path d="M100 42 C100 18 140 30 150 16 S176 10 188 22" fill="none" stroke="${I}" stroke-width="5"/>
      <circle cx="72" cy="52" r="14" fill="#f7b6c2" stroke="${I}" stroke-width="5"/><circle cx="128" cy="52" r="14" fill="#f7b6c2" stroke="${I}" stroke-width="5"/>
      <ellipse cx="100" cy="98" rx="40" ry="54" fill="${S}" stroke="${I}" stroke-width="5"/><path d="M100 44 V88 M60 88 H140" stroke="${I}" stroke-width="5"/>
      <rect x="95" y="58" width="10" height="18" rx="5" fill="${I}"/>${t(160, 150, 15, '꼬리 = 선', R)}`),
    bug: sv(`<rect x="10" y="20" width="80" height="10" rx="5" fill="#cfd6e2"/><rect x="10" y="40" width="60" height="10" rx="5" fill="#cfd6e2"/><rect x="10" y="60" width="70" height="10" rx="5" fill="${R}" opacity=".6"/><rect x="10" y="80" width="50" height="10" rx="5" fill="#cfd6e2"/>
      ${bugBody(140, 90, 1)}${t(45, 120, 16, '오류!', R)}`),
    debug: sv(`${bugBody(78, 74, .55)}<circle cx="80" cy="72" r="46" fill="${W}" fill-opacity=".35" stroke="${I}" stroke-width="8"/><line x1="114" y1="106" x2="160" y2="150" stroke="${I}" stroke-width="16"/>
      <path d="M50 42 L110 102" stroke="${R}" stroke-width="8"/><circle cx="165" cy="38" r="24" fill="${G}"/><path d="M153 38 l9 9 l16 -18" stroke="${W}" stroke-width="7" fill="none"/>`),
    virus: sv(monitor(18, 30, 110, 80, `<path d="M45 55 l14 14 M59 55 l-14 14 M88 55 l14 14 M102 55 l-14 14" stroke="${I}" stroke-width="5"/><path d="M50 95 q8 -8 16 0 q8 8 16 0 q8 -8 16 0" stroke="${I}" stroke-width="4" fill="none"/>`) + virus(160, 50, 20) + t(160, 105, 15, '콜록!', R)),
    vaccine: sv(`<path d="M70 20 L130 20 Q130 20 140 30 L140 80 Q140 125 100 145 Q60 125 60 80 L60 30 Q60 20 70 20 Z" fill="${B}" stroke="${I}" stroke-width="5"/><path d="M80 80 l14 15 l28 -32" stroke="${W}" stroke-width="10" fill="none"/>
      <g opacity=".9">${virus(170, 120, 13)}</g><line x1="150" y1="100" x2="190" y2="140" stroke="${R}" stroke-width="6"/><line x1="190" y1="100" x2="150" y2="140" stroke="${R}" stroke-width="6"/>`),
    chip: sv(`${[0, 1, 2, 3].map(k => `<line x1="${30 + k * 14}" y1="35" x2="${30 + k * 14}" y2="125" stroke="#8a97ab" stroke-width="5"/><line x1="10" y1="${45 + k * 14}" x2="100" y2="${45 + k * 14}" stroke="#8a97ab" stroke-width="5"/>`).join('')}
      <rect x="20" y="40" width="70" height="70" rx="8" fill="${I}"/><rect x="36" y="56" width="38" height="38" rx="4" fill="#4a5a75"/>
      ${t(118, 84, 30, '=', I)}<path d="M140 60 q20 -22 46 -6 q10 26 -6 46 q-28 12 -44 -6 q-10 -18 4 -34 z" fill="${Y}" stroke="#c98a00" stroke-width="4"/><path d="M152 72 q10 6 20 0 M150 88 q12 6 24 -2" stroke="#c98a00" stroke-width="3" fill="none"/>`),
    binary: sv(`<circle cx="60" cy="62" r="34" fill="#cfd6e2" stroke="${I}" stroke-width="5"/><rect x="46" y="94" width="28" height="22" rx="4" fill="#8a97ab" stroke="${I}" stroke-width="4"/>${t(60, 74, 34, '0', I, 900)}${t(60, 145, 15, '꺼짐')}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * Math.PI / 4; return `<line x1="${140 + Math.cos(a) * 44}" y1="${62 + Math.sin(a) * 44}" x2="${140 + Math.cos(a) * 56}" y2="${62 + Math.sin(a) * 56}" stroke="${Y}" stroke-width="5"/>`; }).join('')}
      <circle cx="140" cy="62" r="34" fill="#ffe27a" stroke="${I}" stroke-width="5"/><rect x="126" y="94" width="28" height="22" rx="4" fill="#8a97ab" stroke="${I}" stroke-width="4"/>${t(140, 74, 34, '1', I, 900)}${t(140, 145, 15, '켜짐')}`),
    window: sv(`<rect x="40" y="20" width="120" height="110" rx="6" fill="#bfe3ff" stroke="${I}" stroke-width="6"/><path d="M100 20 V130 M40 75 H160" stroke="${I}" stroke-width="6"/>
      <path d="M40 20 q20 50 0 110 M160 20 q-20 50 0 110" fill="${R}" opacity=".8"/><circle cx="130" cy="45" r="10" fill="${Y}"/><path d="M30 138 H170" stroke="${I}" stroke-width="8"/>`),
    net: sv(`<path d="M20 30 Q100 60 180 30 M20 80 Q100 110 180 80 M20 130 Q100 160 180 130" fill="none" stroke="#8a97ab" stroke-width="3"/><path d="M30 20 Q60 80 30 150 M100 20 Q130 80 100 150 M170 20 Q200 80 170 150" fill="none" stroke="#8a97ab" stroke-width="3"/>
      ${[[30, 36], [100, 50], [170, 36], [30, 86], [100, 100], [170, 86]].map(([x, y]) => `<rect x="${x - 16}" y="${y - 12}" width="32" height="22" rx="3" fill="#dff1ff" stroke="${I}" stroke-width="3"/><rect x="${x - 6}" y="${y + 10}" width="12" height="4" fill="${I}"/>`).join('')}
      ${t(100, 150, 16, '그물처럼 연결!', G)}`),
    web: sv(`${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * Math.PI / 4; return `<line x1="100" y1="80" x2="${100 + Math.cos(a) * 66}" y2="${80 + Math.sin(a) * 66}" stroke="#8a97ab" stroke-width="3"/>`; }).join('')}
      ${[16, 32, 48, 62].map(r => `<polygon points="${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * Math.PI / 4; return (100 + Math.cos(a) * r) + ',' + (80 + Math.sin(a) * r); }).join(' ')}" fill="none" stroke="#8a97ab" stroke-width="3"/>`).join('')}
      <line x1="150" y1="10" x2="150" y2="38" stroke="${I}" stroke-width="2"/><circle cx="150" cy="46" r="10" fill="${I}"/><path d="M140 42 l-10 -6 M140 48 l-11 2 M160 42 l10 -6 M160 48 l11 2" stroke="${I}" stroke-width="3"/>
      ${t(100, 158, 15, 'www = 거미줄', R)}`),
    cloud: sv(`<path d="M50 70 a26 26 0 0 1 30 -32 a34 34 0 0 1 62 8 a24 24 0 0 1 8 47 H55 a22 22 0 0 1 -5 -23 z" fill="${W}" stroke="${B}" stroke-width="6"/>
      <rect x="75" y="52" width="26" height="20" rx="3" fill="${Y}"/><rect x="108" y="56" width="26" height="20" rx="3" fill="${R}" opacity=".8"/>
      <rect x="84" y="108" width="32" height="48" rx="6" fill="${I}"/><rect x="88" y="114" width="24" height="34" rx="2" fill="#dff1ff"/><path d="M60 125 v-20 m-8 8 l8 -8 l8 8 M140 105 v20 m-8 -8 l8 8 l8 -8" stroke="${G}" stroke-width="5" fill="none"/>`),
    download: sv(`<path d="M55 50 a20 20 0 0 1 24 -24 a28 28 0 0 1 50 6 a20 20 0 0 1 6 38 H60 a18 18 0 0 1 -5 -20 z" fill="${W}" stroke="${B}" stroke-width="5"/>
      <path d="M100 60 V108 M84 92 L100 108 L116 92" stroke="${G}" stroke-width="9" fill="none"/>
      <rect x="55" y="112" width="90" height="32" rx="4" fill="#dff1ff" stroke="${I}" stroke-width="5"/><path d="M40 150 H160" stroke="${I}" stroke-width="7"/>${t(162, 100, 13, '내려받기', G)}`),
    qr: sv(`<rect x="20" y="20" width="110" height="110" rx="6" fill="${W}" stroke="${I}" stroke-width="4"/>
      ${[[28, 28], [92, 28], [28, 92]].map(([x, y]) => `<rect x="${x}" y="${y}" width="30" height="30" fill="${I}"/><rect x="${x + 6}" y="${y + 6}" width="18" height="18" fill="${W}"/><rect x="${x + 10}" y="${y + 10}" width="10" height="10" fill="${I}"/>`).join('')}
      ${[[66, 30], [74, 46], [66, 62], [82, 70], [98, 70], [66, 82], [74, 98], [90, 92], [106, 104], [98, 114], [114, 86], [66, 110]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="9" fill="${I}"/>`).join('')}
      <rect x="145" y="40" width="44" height="80" rx="8" fill="${I}"/><rect x="150" y="50" width="34" height="56" rx="3" fill="#dff1ff"/><circle cx="167" cy="78" r="10" fill="none" stroke="${R}" stroke-width="3"/>${t(100, 152, 15, '찰칵 → 사이트로!', R)}`),
    shortcut: sv(`<rect x="22" y="22" width="60" height="76" rx="6" fill="${W}" stroke="${I}" stroke-width="5"/><path d="M34 42 h36 M34 56 h36 M34 70 h24" stroke="#8a97ab" stroke-width="5"/>
      <path d="M92 60 h26 m-10 -10 l10 10 l-10 10" stroke="${G}" stroke-width="6" fill="none"/>
      <rect x="128" y="22" width="60" height="76" rx="6" fill="${W}" stroke="${I}" stroke-width="5"/><path d="M140 42 h36 M140 56 h36 M140 70 h24" stroke="#8a97ab" stroke-width="5"/>
      ${key(20, 116, 46, 'Ctrl')}${t(76, 138, 18, '+')}${key(86, 116, 30, 'C')}${t(150, 138, 14, '복사!', G)}`),
    home: sv(`<path d="M30 80 L100 22 L170 80" fill="none" stroke="${I}" stroke-width="7"/><rect x="48" y="74" width="104" height="70" fill="${Y}" stroke="${I}" stroke-width="6"/><rect x="88" y="100" width="24" height="44" fill="${R}" stroke="${I}" stroke-width="4"/>
      ${key(118, 8, 64, 'Home')}`),
    dino: sv(`<path d="M10 146 H190" stroke="#8a97ab" stroke-width="4"/><rect x="150" y="96" width="14" height="50" rx="5" fill="${G}"/><rect x="138" y="110" width="10" height="20" rx="4" fill="${G}"/><rect x="166" y="104" width="10" height="20" rx="4" fill="${G}"/>
      <g fill="#535353"><rect x="80" y="26" width="46" height="32" rx="4"/><rect x="60" y="54" width="44" height="52" rx="4"/><polygon points="62,62 22,88 62,98"/><rect x="66" y="104" width="12" height="26"/><rect x="88" y="104" width="12" height="26"/><rect x="100" y="70" width="16" height="7"/><rect x="104" y="48" width="22" height="6"/></g>
      <rect x="90" y="33" width="8" height="8" fill="${W}"/>${t(150, 30, 14, '인터넷 끊김!', R)}`),
    algo: sv(`${[['1', '물 끓이기', 20], ['2', '면 넣기', 80], ['3', '3분 기다리기', 140]].map(([n, s, x], k) => `<rect x="${x - 12}" y="30" width="56" height="86" rx="10" fill="${[B, Y, G][k]}" stroke="${I}" stroke-width="4"/>${t(x + 16, 72, 32, n, W, 900)}${t(x + 16, 136, 11, s)}`).join('')}
      <path d="M68 73 h10 m-5 -5 l5 5 l-5 5 M128 73 h10 m-5 -5 l5 5 l-5 5" stroke="${I}" stroke-width="4" fill="none"/>${t(100, 20, 15, '라면 끓이는 순서', R)}`),
    mousepad: sv(`<rect x="20" y="40" width="160" height="100" rx="16" fill="${B}" stroke="${I}" stroke-width="5"/><ellipse cx="110" cy="88" rx="24" ry="32" fill="${S}" stroke="${I}" stroke-width="4"/><path d="M110 56 V80 M86 80 H134" stroke="${I}" stroke-width="4"/><path d="M110 56 C110 30 140 34 150 20" fill="none" stroke="${I}" stroke-width="4"/>`),
    keyboard: sv(`<rect x="10" y="40" width="180" height="90" rx="10" fill="#cfd6e2" stroke="${I}" stroke-width="5"/>
      ${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => `<rect x="${20 + c * 18}" y="${50 + r * 18}" width="14" height="14" rx="3" fill="${W}"/>`).join('')).join('')}
      <rect x="40" y="104" width="90" height="16" rx="3" fill="${W}"/>
      ${[[158, 74, '↑'], [140, 100, '←'], [158, 100, '↓'], [176, 100, '→']].map(([x, y, a]) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="3" fill="${Y}" stroke="${I}" stroke-width="2"/>${t(x, y + 5, 12, a)}`).join('')}${t(150, 150, 15, '화살표 4개', R)}`),
    space: sv(`<rect x="10" y="30" width="180" height="100" rx="10" fill="#cfd6e2" stroke="${I}" stroke-width="5"/>
      ${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(c => `<rect x="${20 + c * 18.5}" y="${40 + r * 20}" width="14" height="15" rx="3" fill="${W}"/>`).join('')).join('')}
      <rect x="45" y="102" width="110" height="20" rx="4" fill="${Y}" stroke="${I}" stroke-width="3"/>${t(100, 150, 15, '제일 긴 키!', R)}`),
    enter: sv(`<path d="M80 20 H170 V130 H40 V75 H80 Z" fill="${W}" stroke="${I}" stroke-width="6"/><path d="M145 45 V95 H80 m14 -14 l-14 14 l14 14" stroke="${G}" stroke-width="8" fill="none"/>${t(105, 150, 16, 'Enter = 줄 바꾸기', R)}`),
    monitor: sv(monitor(30, 15, 140, 100, `<circle cx="140" cy="40" r="11" fill="${Y}"/><path d="M38 108 L80 60 L105 85 L125 68 L162 108 Z" fill="${G}"/>`)),
    sound: sv(`<rect x="22" y="30" width="60" height="96" rx="10" fill="${I}"/><circle cx="52" cy="92" r="20" fill="#4a5a75" stroke="${S}" stroke-width="3"/><circle cx="52" cy="50" r="9" fill="#4a5a75" stroke="${S}" stroke-width="3"/>
      <path d="M90 62 q10 16 0 32 M100 52 q18 26 0 52" stroke="${B}" stroke-width="5" fill="none"/>
      <path d="M140 40 q0 50 -4 70 M180 40 q0 50 4 70" stroke="${I}" stroke-width="4" fill="none"/><path d="M140 40 q20 -26 40 0" stroke="${I}" stroke-width="4" fill="none"/><circle cx="136" cy="116" r="10" fill="${W}" stroke="${I}" stroke-width="4"/><circle cx="184" cy="116" r="10" fill="${W}" stroke="${I}" stroke-width="4"/>
      ${t(52, 152, 14, '모두 듣기')}${t(160, 152, 14, '나만 듣기')}`),
    notebook: sv(`<rect x="14" y="30" width="80" height="56" rx="5" fill="#dff1ff" stroke="${I}" stroke-width="5"/><path d="M4 96 H104 L96 86 H12 Z" fill="#cfd6e2" stroke="${I}" stroke-width="4"/>
      ${t(118, 72, 26, '=')}<rect x="134" y="26" width="56" height="76" rx="4" fill="${Y}" stroke="${I}" stroke-width="5"/><path d="M134 26 v76" stroke="${R}" stroke-width="8"/><path d="M146 48 h34 M146 62 h34 M146 76 h24" stroke="${W}" stroke-width="4"/>${t(54, 130, 15, '노트북')}${t(162, 130, 15, '공책')}`),
    paint: sv(`<path d="M40 30 q60 -20 110 20 q30 40 -10 60 q-20 8 -20 24 q-2 20 -40 14 q-60 -14 -60 -60 q0 -40 20 -58 z" fill="#f2e3c6" stroke="${I}" stroke-width="5"/>
      ${[[60, 55, R], [90, 42, Y], [120, 52, G], [62, 90, B]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>`).join('')}<circle cx="110" cy="98" r="9" fill="${W}" stroke="${I}" stroke-width="3"/>
      <path d="M150 140 L190 30" stroke="#a0522d" stroke-width="9"/><path d="M150 140 l-8 14 l14 -6 z" fill="${R}" stroke="${I}" stroke-width="3"/>`),
    trash: sv(`<rect x="60" y="48" width="80" height="96" rx="8" fill="#cfd6e2" stroke="${I}" stroke-width="5"/><path d="M80 66 v60 M100 66 v60 M120 66 v60" stroke="#8a97ab" stroke-width="5"/>
      <rect x="50" y="34" width="100" height="14" rx="5" fill="#8a97ab" stroke="${I}" stroke-width="5"/><rect x="88" y="22" width="24" height="12" rx="4" fill="none" stroke="${I}" stroke-width="5"/>
      <rect x="150" y="100" width="34" height="42" rx="3" fill="${W}" stroke="${I}" stroke-width="4" transform="rotate(14 167 121)"/><path d="M160 112 h18 M158 124 h18" stroke="#8a97ab" stroke-width="3" transform="rotate(14 167 121)"/>`),
    password: sv(`<path d="M70 72 V50 a30 30 0 0 1 60 0 V72" fill="none" stroke="${I}" stroke-width="10"/><rect x="50" y="70" width="100" height="76" rx="12" fill="${Y}" stroke="${I}" stroke-width="5"/><circle cx="100" cy="100" r="10" fill="${I}"/><rect x="96" y="104" width="8" height="20" rx="3" fill="${I}"/>
      ${t(170, 40, 22, '* * *', R, 900)}`),
    turtle: sv(`<ellipse cx="96" cy="100" rx="56" ry="36" fill="${G}" stroke="${I}" stroke-width="5"/><path d="M60 100 l18 -22 h36 l18 22 l-18 22 h-36 z" fill="#7bc96f" stroke="${I}" stroke-width="3"/>
      <ellipse cx="164" cy="96" rx="18" ry="14" fill="#9bd77f" stroke="${I}" stroke-width="5"/><circle cx="170" cy="92" r="3" fill="${I}"/>
      <ellipse cx="64" cy="134" rx="12" ry="8" fill="#9bd77f" stroke="${I}" stroke-width="4"/><ellipse cx="128" cy="134" rx="12" ry="8" fill="#9bd77f" stroke="${I}" stroke-width="4"/>
      <circle cx="60" cy="34" r="20" fill="none" stroke="#cfd6e2" stroke-width="7"/><path d="M60 14 a20 20 0 0 1 20 20" fill="none" stroke="${B}" stroke-width="7"/>${t(150, 30, 15, '느릿느릿…', R)}`),
    block: sv(`${[[30, 26, Y, '시작하기'], [30, 62, B, '앞으로 가기'], [30, 98, G, '반복하기']].map(([x, y, c, s]) => `<path d="M${x} ${y} h20 l6 6 h14 l6 -6 h94 v32 h-94 l-6 6 h-14 l-6 -6 h-20 z" fill="${c}" stroke="${I}" stroke-width="3"/>${t(x + 70, y + 22, 15, s, W)}`).join('')}`)
  };
  window.ART = A;
})();
