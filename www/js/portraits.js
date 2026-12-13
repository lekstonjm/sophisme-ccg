// Portraits manga générés en SVG : philosophes célèbres, traits poussés à fond.
// expr : 'normal' | 'smug' | 'angry' | 'hurt'

let UID = 0;
const K = '#111';
const S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const S2 = `stroke="${K}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const mirror = inner => `<g transform="translate(200 0) scale(-1 1)">${inner}</g>`;
const both = inner => inner + mirror(inner);

// ---------------------------------------------------------------- tenues
function toga(c) {
  return `<path d="M14 200 C18 170 48 158 78 156 L122 156 C152 158 182 170 186 200 Z" fill="${c.cloth}" ${S}/>
    <path d="M30 176 C76 166 124 186 150 200 L112 200 C88 186 60 180 30 176 Z" fill="${c.trim}" ${S2}/>
    <path d="M60 170 C90 176 110 186 124 198" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3"/>
    <circle cx="62" cy="168" r="7" fill="#f2c14e" ${S2}/><circle cx="60" cy="166" r="2" fill="#fff"/>`;
}
function coat(c) {
  let s = `<path d="M14 200 C18 170 50 158 78 156 L122 156 C150 158 182 170 186 200 Z" fill="${c.cloth}" ${S}/>
    <path d="M84 158 L100 198 L116 158 Z" fill="${c.shirt || '#fff'}" ${S2}/>
    ${both(`<path d="M84 158 L70 170 L96 196 Z" fill="${c.lapel || c.cloth}" ${S2}/>`)}
    <path d="M40 176 C46 186 48 194 48 200 M160 176 C154 186 152 194 152 200" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="3"/>`;
  if (c.tie) s += `<path d="M95 160 L105 160 L108 196 L100 200 L92 196 Z" fill="${c.tie}" ${S2}/>`;
  if (c.collar === 'rabat') s += `<path d="M70 160 L100 180 L130 160 L138 174 L100 196 L62 174 Z" fill="#fff" ${S2}/><path d="M100 180 L100 196" stroke="#bbb" stroke-width="2"/>`;
  if (c.collar === 'jabot') s += `<path d="M90 162 C84 170 94 174 88 182 C94 180 98 184 100 190 C102 184 106 180 112 182 C106 174 116 170 110 162 Z" fill="#fff" ${S2}/>`;
  if (c.collar === 'cravat') s += `<path d="M82 160 C88 176 112 176 118 160 C112 170 88 170 82 160 Z" fill="#fff" ${S2}/><path d="M86 178 L100 172 L114 178 L108 192 L100 184 L92 192 Z" fill="#fff" ${S2}/>`;
  if (c.collar === 'high') s += both(`<path d="M80 150 L74 176 L92 168 L90 152 Z" fill="${c.cloth}" ${S2}/>`);
  return s;
}
function barrel() {
  return `<path d="M22 200 C18 180 26 166 44 160 L156 160 C174 166 182 180 178 200 Z" fill="#9a6230" ${S}/>
    ${[50, 75, 100, 125, 150].map(x => `<path d="M${x} 162 C${x + (x - 100) * .08} 180 ${x + (x - 100) * .1} 192 ${x + (x - 100) * .1} 200" stroke="#5a3418" stroke-width="2" fill="none"/>`).join('')}
    <path d="M30 172 C76 164 124 164 170 172 L172 180 C124 172 76 172 28 180 Z" fill="#555" ${S2}/>
    <path d="M22 192 C76 184 124 184 178 192 L178 200 L22 200 Z" fill="#555" ${S2}/>`;
}

// ---------------------------------------------------------------- yeux
function eyes(c, expr, u) {
  const iris = `url(#${u}i)`;
  const white = 'M67 101 Q82 86 99 96 L98 113 Q85 122 70 115 Z';
  const lash = `<path d="M62 104 Q78 80 101 94 L100 97 Q82 88 67 106 Z" fill="${K}"/><path d="M64 101 L58 98 L63 106 Z" fill="${K}"/>`;
  const lower = `<path d="M75 118 Q86 121 96 114" fill="none" stroke="${K}" stroke-width="1.6" stroke-linecap="round"/>`;
  let eye;
  if (expr === 'hurt') {
    eye = `<path d="${white}" fill="#fff"/><circle cx="84" cy="104" r="2.8" fill="${K}"/>${lash}${lower}`;
  } else {
    const small = expr === 'angry' || c.intense;
    eye = `<path d="${white}" fill="#fff"/>
      <g clip-path="url(#${u}c)">
        <ellipse cx="85" cy="105" rx="${small ? 8 : 10.5}" ry="${small ? 10 : 13.5}" fill="${iris}" stroke="${K}" stroke-width="1.5"/>
        <ellipse cx="85" cy="106" rx="${small ? 2.2 : 4.5}" ry="${small ? 3.2 : 6.5}" fill="${K}"/>
        <path d="M76 112 Q85 120 94 112" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2"/>
        <ellipse cx="80" cy="99" rx="${small ? 2.2 : 4}" ry="${small ? 2.8 : 5}" fill="#fff"/><circle cx="90" cy="111" r="2" fill="#fff"/>
        ${c.intense ? `<path d="M60 90 L104 90 L104 100 L60 104 Z" fill="#000" opacity=".35"/>` : ''}
      </g>${lash}${lower}`;
    if (c.lashes) eye += `<path d="M64 101 L57 93 M68 96 L63 88 M74 92 L72 84" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`;
    if (expr === 'smug') eye += `<path d="M58 92 L104 88 L102 103 Q84 98 64 108 Z" fill="${c.skin}"/><path d="M62 108 Q82 96 101 101 L101 105 Q83 101 64 111 Z" fill="${K}"/>`;
  }
  const bw = c.bushy ? 8 : 4.5;
  const brow = {
    normal: c.grumpy ? 'M64 80 L96 88' : 'M66 82 Q80 74 95 80',
    smug: c.grumpy ? 'M64 80 L96 86' : 'M66 80 Q80 70 95 78',
    angry: 'M62 76 L98 90',
    hurt: 'M66 86 L95 76',
  }[expr];
  return `<defs><clipPath id="${u}c"><path d="${white}"/></clipPath>
      <linearGradient id="${u}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".9"/><stop offset=".35" stop-color="${c.eyes}"/><stop offset="1" stop-color="${c.eyes2 || '#fff'}"/></linearGradient></defs>
    ${both(`<g transform="translate(-4 0) translate(84 104) scale(.9) translate(-84 -104)">${eye}</g><path d="${brow}" fill="none" stroke="${c.brows || c.hair}" stroke-width="${bw}" stroke-linecap="round"/>`)}`;
}

// ---------------------------------------------------------------- bouche, nez
function mouth(c, expr) {
  const lip = c.lips;
  switch (expr) {
    case 'smug': return `<path d="M88 136 Q102 143 113 131" fill="none" stroke="${lip || K}" stroke-width="3"/><path d="M103 140 L106 146 L108 139 Z" fill="#fff" ${S2}/>`;
    case 'angry': return `<path d="M86 131 Q100 126 114 131 L109 147 Q100 152 91 147 Z" fill="#6a0d1a" ${S2}/><path d="M88 132 Q100 128 112 132 L111 137 Q100 134 89 137 Z" fill="#fff"/><path d="M94 146 Q100 141 106 146" fill="#e0606e"/>`;
    case 'hurt': return `<path d="M86 141 Q91 134 96 141 Q100 147 104 141 Q109 134 114 141 L112 146 Q100 150 88 146 Z" fill="#6a0d1a" ${S2}/>`;
    default: return `<path d="M92 137 Q100 142 108 137" fill="none" stroke="${lip || K}" stroke-width="${lip ? 3.5 : 2.5}"/>`;
  }
}
function nose(c) {
  const sh = c.shade;
  switch (c.nose) {
    case 'snub': return `<path d="M92 124 Q100 110 108 124 Q100 131 92 124 Z" fill="${sh}" ${S2}/><circle cx="96" cy="124" r="1.8" fill="${K}"/><circle cx="104" cy="124" r="1.8" fill="${K}"/>`;
    case 'long': return `<path d="M101 104 L91 128 L104 128" fill="none" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M101 104 L94 126 L101 126 Z" fill="${sh}"/>`;
    case 'big': return `<path d="M101 110 L94 127 Q100 131 106 127" fill="none" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/>`;
    default: return `<path d="M102 116 L98 125 L103 125" fill="none" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`;
  }
}

// ---------------------------------------------------------------- effets
const star = (x, y, r, col = '#fff') => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z" fill="${col}" stroke="${K}" stroke-width="1.2"/>`;
function fx(c, expr) {
  if (expr === 'hurt') {
    return `<g stroke="#3a4a9a" stroke-width="3" opacity=".75" stroke-linecap="round">${[78, 86, 94, 102, 110, 118].map((x, i) => `<path d="M${x} ${50 + (i % 2) * 4} L${x} ${80 - (i % 3) * 4}"/>`).join('')}</g>
      <path d="M150 64 C158 80 162 90 154 98 C146 100 140 90 150 64 Z" fill="#9fd8ff" ${S2}/><path d="M150 78 L151 88" stroke="#fff" stroke-width="2"/>
      <path d="M40 90 C46 100 48 106 43 110 C38 111 35 104 40 90 Z" fill="#9fd8ff" ${S2}/>`;
  }
  if (expr === 'angry') {
    return `<g transform="translate(130 58)" stroke="#e0102a" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M-10 -3 Q-3 -3 -3 -10"/><path d="M3 -10 Q3 -3 10 -3"/><path d="M10 3 Q3 3 3 10"/><path d="M-3 10 Q-3 3 -10 3"/></g>
      ${both('<path d="M60 116 L56 122 M66 118 L62 124" stroke="#e0102a" stroke-width="2.5" stroke-linecap="round"/>')}`;
  }
  if (expr === 'smug') {
    return `${both('<path d="M70 118 L66 125 M76 118 L72 125 M82 118 L78 125" stroke="#e0607e" stroke-width="2" stroke-linecap="round"/>')}
      ${star(160, 56, 10)}${star(172, 80, 6, '#ffe680')}${star(32, 66, 7, '#ffe680')}`;
  }
  return '';
}

// ---------------------------------------------------------------- éléments récurrents
const shine = (d, w = 4) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${w}" stroke-linecap="round"/>`;
const scalp = `<ellipse cx="86" cy="54" rx="14" ry="6" fill="#fff" opacity=".7" transform="rotate(-22 86 54)"/><circle cx="104" cy="48" r="3" fill="#fff" opacity=".7"/>`;
function laurel() {
  let s = '';
  for (let a = -170; a <= -10; a += 13) {
    const r = (a * Math.PI) / 180;
    const x = 100 + 50 * Math.cos(r), y = 92 + 50 * Math.sin(r) * 0.92;
    s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="3.4" fill="#3aa856" ${S2} transform="rotate(${a + 90 + (a < -90 ? -35 : 35)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return s;
}
function spikyHalo(cx, cy, r1, r2, n, from, to, close) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    const r = i % 2 ? r1 : r2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a) * 0.95).toFixed(1)}`);
  }
  return `M${pts.join(' L')} ${close} Z`;
}

// ---------------------------------------------------------------- personnages
const CHARS = {
  protagoras: {
    name: 'Protagoras', skin: '#f5cfa8', shade: '#dca77e', hair: '#6b3e1f', eyes: '#e0a020', eyes2: '#fff3a0',
    outfit: toga, cloth: '#f4f1e8', trim: '#7a3fb0',
    back: c => `<path d="M56 104 C44 60 70 28 100 28 C130 28 156 60 144 104 L132 100 L68 100 Z" fill="${c.hair}" ${S}/>`,
    front: c => `<path d="M58 94 C48 52 72 28 100 28 C128 28 152 52 142 94 L135 70 L129 86 L120 62 L114 82 L104 58 L97 80 L86 60 L81 84 L72 64 L65 86 Z" fill="${c.hair}" ${S}/>
      ${shine('M74 42 Q88 33 104 35')}${shine('M114 38 Q122 41 128 47', 3)}${laurel()}`,
  },
  diogene: {
    name: 'Diogène', skin: '#d8a070', shade: '#b07a4c', hair: '#5d5750', eyes: '#3ccf6a', eyes2: '#d8ffb0', intense: true,
    outfit: () => barrel(),
    back: c => `<path d="${spikyHalo(100, 84, 70, 46, 26, 160, 380, 'L140 112 L60 112')}" fill="${c.hair}" ${S}/>`,
    front: c => `<path d="M60 92 C54 56 76 38 100 38 C124 38 146 56 140 92 L133 70 L126 88 L117 64 L108 86 L99 60 L91 86 L80 64 L74 88 L66 72 Z" fill="${c.hair}" ${S}/>${shine('M78 48 Q90 42 102 44', 3)}`,
    beard: c => `<path d="M63 110 L65 136 L71 131 L75 153 L84 146 L90 168 L100 156 L110 168 L116 146 L125 153 L129 131 L135 136 L137 110 C128 136 116 146 100 146 C84 146 72 136 63 110 Z" fill="${c.hair}" ${S}/>`,
    acc: () => `<g transform="translate(168 150)"><circle r="26" fill="#ffd34d" opacity=".35"/><path d="M-9 -16 L9 -16 L12 14 L-12 14 Z" fill="#ffe680" ${S2}/><path d="M-12 -16 L12 -16 L0 -26 Z" fill="#444" ${S2}/><path d="M-12 14 L12 14 L10 20 L-10 20 Z" fill="#444" ${S2}/><path d="M0 -8 C6 0 4 6 0 8 C-4 6 -6 0 0 -8 Z" fill="#ff8a00"/></g>`,
  },
  socrate: {
    name: 'Socrate', skin: '#e3b088', shade: '#c08860', hair: '#f4f4f4', brows: '#f4f4f4', eyes: '#8a5a2a', eyes2: '#ffd9a0', bushy: true, nose: 'snub',
    outfit: toga, cloth: '#f4f1e8', trim: '#2f6fd1', mouthOver: true,
    back: c => both(`<path d="M60 106 C44 100 44 76 56 70 C56 82 62 90 66 96 Z" fill="${c.hair}" ${S}/>`),
    front: () => scalp,
    beard: c => `<path d="M60 108 C52 126 56 146 66 154 C64 168 78 178 88 172 C94 186 108 186 114 172 C124 178 138 168 134 154 C144 146 148 126 140 108 C132 130 118 138 100 138 C82 138 68 130 60 108 Z" fill="${c.hair}" ${S}/>
      <path d="M80 150 Q86 160 82 168 M100 152 Q104 164 100 176 M120 150 Q114 160 118 168" fill="none" stroke="#c8c8d0" stroke-width="2.5"/>
      <path d="M82 131 C90 124 98 127 100 130 C102 127 110 124 118 131 C110 136 104 134 100 132 C96 134 90 136 82 131 Z" fill="${c.hair}" ${S2}/>`,
  },
  descartes: {
    name: 'Descartes', skin: '#f2cdaa', shade: '#d6a682', hair: '#2a1e18', eyes: '#2e5fd0', eyes2: '#bfe0ff',
    outfit: coat, cloth: '#1e1e26', collar: 'rabat',
    back: c => `<path d="M100 32 C66 32 44 60 56 96 C52 122 44 152 52 178 C58 188 72 188 72 176 C66 150 66 124 68 104 L132 104 C134 124 134 150 128 176 C128 188 142 188 148 178 C156 152 148 122 144 96 C156 60 134 32 100 32 Z" fill="${c.hair}" ${S}/>
      ${both('<path d="M56 120 q8 4 0 10 q-8 4 0 10 q8 4 0 10 q-8 4 0 10" fill="none" stroke="#5a4030" stroke-width="2.5"/>')}`,
    front: c => `<path d="M60 94 C54 60 76 38 100 38 C124 38 146 60 140 94 C134 70 118 56 100 50 C82 56 66 70 60 94 Z" fill="${c.hair}" ${S}/>${shine('M70 60 Q80 46 96 42', 3)}${shine('M110 44 Q124 50 130 62', 3)}`,
    beard: c => `<path d="M84 130 C92 125 98 127 100 129 C102 127 108 125 116 130 C120 126 124 124 126 126 C120 134 110 133 100 131 C90 133 80 134 74 126 C76 124 80 126 84 130 Z" fill="${c.hair}" ${S2}/><path d="M96 146 L100 160 L104 146 Z" fill="${c.hair}" ${S2}/>`,
    acc: () => `<text x="160" y="60" font-family="Impact, sans-serif" font-size="34" fill="#fff" stroke="${K}" stroke-width="2">?</text><text x="28" y="70" font-family="Impact, sans-serif" font-size="22" fill="#fff" stroke="${K}" stroke-width="1.5">?</text>`,
  },
  beauvoir: {
    name: 'Simone de Beauvoir', skin: '#f6d6bd', shade: '#dfae90', hair: '#3a2418', eyes: '#b07a2a', eyes2: '#ffe0a0', lashes: true, lips: '#c0283a',
    outfit: coat, cloth: '#24575a', shirt: '#f4efe6', lapel: '#1d4648',
    back: c => both(`<path d="M60 96 C54 118 58 134 68 134 L66 100 Z" fill="${c.hair}" ${S}/>`),
    front: c => `${both(`<path d="M60 96 C60 78 68 68 82 66 C76 76 74 86 74 100 Z" fill="${c.hair}" ${S}/>`)}
      <path d="M54 84 C46 44 74 18 100 18 C126 18 154 44 146 84 C136 70 120 64 100 64 C80 64 64 70 54 84 Z" fill="#d8452e" ${S}/>
      <path d="M64 70 C80 44 112 32 138 54 M60 58 C84 34 120 28 142 66 M70 40 C90 30 112 28 128 34" fill="none" stroke="#8a1e10" stroke-width="2.5"/>
      ${shine('M70 46 Q86 30 106 28', 3)}
      <path d="M86 58 C88 46 112 46 114 58 C110 66 90 66 86 58 Z" fill="#e65c42" ${S2}/>
      ${both('<circle cx="56" cy="122" r="5" fill="#f2c14e" stroke="#111" stroke-width="1.5"/>')}`,
  },
  kant: {
    name: 'Emmanuel Kant', skin: '#f3d4b8', shade: '#d8ac8a', hair: '#f2f0ec', brows: '#bdb8c8', eyes: '#3aa8e8', eyes2: '#d8f4ff', nose: 'long',
    outfit: coat, cloth: '#6a4a2a', collar: 'jabot',
    back: c => `<path d="M58 98 C48 62 70 34 100 34 C130 34 152 62 142 98 Z" fill="${c.hair}" ${S}/>
      ${both(`<ellipse cx="55" cy="98" rx="11" ry="7" fill="${c.hair}" ${S2}/><ellipse cx="55" cy="112" rx="11" ry="7" fill="${c.hair}" ${S2}/><path d="M48 98 q6 -4 12 0 M48 112 q6 -4 12 0" fill="none" stroke="#c9c6d6" stroke-width="2"/>`)}`,
    front: c => `<path d="M62 90 C58 58 78 40 100 40 C122 40 142 58 138 90 C132 68 118 56 100 56 C82 56 68 68 62 90 Z" fill="${c.hair}" ${S}/>
      <path d="M74 62 Q88 48 100 46 M86 66 Q98 54 112 50 M104 58 Q116 52 128 56" fill="none" stroke="#c9c6d6" stroke-width="2"/>`,
    acc: () => `<g transform="translate(150 182)"><path d="M-30 -18 Q-14 -4 -8 -6" fill="none" stroke="#f2c14e" stroke-width="2"/><circle r="11" fill="#f2c14e" ${S2}/><circle r="7" fill="#fff" stroke="#111" stroke-width="1"/><path d="M0 0 L0 -5 M0 0 L4 2" stroke="#111" stroke-width="1.5"/></g>`,
  },
  nietzsche: {
    name: 'Friedrich Nietzsche', skin: '#eec6a4', shade: '#cf9e7c', hair: '#4a2e1c', eyes: '#a24ae8', eyes2: '#f0c8ff', intense: true, nose: 'big', grumpy: true, bushy: true,
    outfit: coat, cloth: '#232030', collar: 'high', shirt: '#ddd',
    back: c => `<path d="M58 92 C48 54 72 24 104 24 C136 26 154 56 142 92 Z" fill="${c.hair}" ${S}/>`,
    front: c => `<path d="M60 88 C52 48 78 20 110 18 C142 18 158 48 140 88 C138 64 128 50 112 46 C92 44 70 56 60 88 Z" fill="${c.hair}" ${S}/>
      <path d="M70 56 C84 34 114 26 138 42 M80 50 C98 34 124 32 144 54" fill="none" stroke="#2a180e" stroke-width="2.5"/>${shine('M84 30 Q104 22 124 26')}`,
    beard: c => `<path d="M62 126 C64 110 86 110 100 119 C114 110 136 110 138 126 C142 142 130 154 120 148 C112 141 106 139 100 141 C94 139 88 141 80 148 C70 154 58 142 62 126 Z" fill="${c.hair}" ${S}/>
      <path d="M72 124 Q80 134 76 144 M84 120 Q90 132 88 142 M116 120 Q110 132 112 142 M128 124 Q120 134 124 144" fill="none" stroke="#2a180e" stroke-width="2"/>`,
    acc: () => `<g transform="translate(160 168) rotate(-30)"><rect x="-4" y="-6" width="8" height="40" rx="2" fill="#8a5a2b" ${S2}/><rect x="-16" y="-20" width="32" height="16" rx="3" fill="#888" ${S2}/><path d="M-14 -17 L14 -17" stroke="#fff" stroke-width="2" opacity=".7"/></g>`,
  },
  schopenhauer: {
    name: 'Arthur Schopenhauer', skin: '#efc8a8', shade: '#d09e7e', hair: '#f6f6f6', brows: '#f6f6f6', eyes: '#7f90aa', eyes2: '#e6eeff', grumpy: true, bushy: true, nose: 'big',
    outfit: coat, cloth: '#1b1b1b', collar: 'cravat',
    back: c => both(`<path d="M64 102 C48 104 30 94 32 78 L42 84 C34 70 40 56 50 52 L54 64 C52 52 62 44 72 46 C62 58 64 76 66 88 Z" fill="${c.hair}" ${S}/>`),
    front: () => `${scalp}<path d="M84 62 Q100 58 116 62 M88 70 Q100 67 112 70" fill="none" stroke="#b07c5c" stroke-width="2"/>`,
    beard: c => both(`<path d="M61 100 C56 126 62 148 84 154 C86 140 78 128 74 110 Z" fill="${c.hair}" ${S}/><path d="M64 114 Q68 132 78 146" fill="none" stroke="#c4c8d8" stroke-width="2"/>`),
    acc: () => `<g transform="translate(36 158)"><circle cx="-8" cy="8" r="11" fill="#fff" ${S2}/><circle cx="10" cy="10" r="11" fill="#fff" ${S2}/><circle cx="0" cy="-6" r="12" fill="#fff" ${S2}/><circle cx="-12" cy="-6" r="6" fill="#fff" ${S2}/><circle cx="12" cy="-6" r="6" fill="#fff" ${S2}/><circle cx="0" cy="-20" r="7" fill="#fff" ${S2}/><circle cx="-4" cy="-6" r="1.8" fill="#111"/><circle cx="4" cy="-6" r="1.8" fill="#111"/><circle cx="0" cy="-1" r="2" fill="#111"/></g>`,
  },
  voltaire: {
    name: 'Voltaire', skin: '#f0cfae', shade: '#d4a684', hair: '#a8784a', eyes: '#3a9a6a', eyes2: '#d0ffe0', nose: 'long', lips: '#a0303a',
    outfit: coat, cloth: '#9a2a2a', collar: 'jabot',
    back: c => `<path d="M58 96 C44 60 68 34 100 34 C132 34 156 60 142 96 C152 118 152 142 142 154 C134 144 134 122 132 104 L68 104 C66 122 66 144 58 154 C48 142 48 118 58 96 Z" fill="${c.hair}" ${S}/>
      ${both('<path d="M54 112 q8 4 0 10 q-8 4 0 10 q8 4 0 10" fill="none" stroke="#7a5030" stroke-width="2.5"/>')}`,
    front: c => `<path d="M62 92 C58 60 78 42 100 42 C122 42 142 60 138 92 C130 70 116 60 100 60 C84 60 70 70 62 92 Z" fill="${c.hair}" ${S}/>${shine('M74 56 Q86 46 100 46', 3)}`,
  },
  machiavel: {
    name: 'Nicolas Machiavel', skin: '#efc9a6', shade: '#cf9e7e', hair: '#1c1612', eyes: '#c0222a', eyes2: '#ffb0b0', intense: true, nose: 'long', lips: '#8a2a2a',
    outfit: coat, cloth: '#7a1018', lapel: '#5a0a10', shirt: '#1c1612', collar: 'high',
    back: c => `<path d="M58 100 C50 70 64 52 80 50 L120 50 C136 52 150 70 142 100 Z" fill="${c.hair}" ${S}/>`,
    front: c => `<path d="M60 96 C58 80 62 70 70 66 C68 78 70 88 72 98 Z M140 96 C142 80 138 70 130 66 C132 78 130 88 128 98 Z" fill="${c.hair}" ${S}/>
      <path d="M52 76 C48 44 72 26 100 26 C128 26 152 44 148 76 C134 66 118 62 100 62 C82 62 66 66 52 76 Z" fill="#b0141e" ${S}/>
      <path d="M54 72 C70 60 130 60 146 72 L148 80 C130 70 70 70 52 80 Z" fill="#8a0e16" ${S2}/>
      ${shine('M70 40 Q88 30 110 32')}`,
    acc: () => `<g transform="translate(160 150)"><path d="M-14 6 L-10 -10 L-4 0 L0 -14 L4 0 L10 -10 L14 6 Z" fill="#f2c14e" ${S2}/><circle cx="0" cy="-14" r="2.5" fill="#e63946"/></g>`,
  },
  gorgias: {
    name: 'Gorgias', skin: '#e4b088', shade: '#c48c64', hair: '#1f1f2a', eyes: '#d03a5a', eyes2: '#ffd0e0',
    outfit: toga, cloth: '#5b3fa0', trim: '#f2c14e',
    back: c => `<path d="M100 30 C64 30 42 62 56 100 C50 130 40 160 48 190 L76 190 C66 150 66 124 68 104 L132 104 C134 124 134 150 124 190 L152 190 C160 160 150 130 144 100 C158 62 136 30 100 30 Z" fill="${c.hair}" ${S}/>`,
    front: c => `<path d="M60 96 C52 54 78 34 100 34 C122 34 148 54 140 96 L130 70 L118 84 L110 58 L100 80 L90 58 L82 84 L70 70 Z" fill="${c.hair}" ${S}/>${shine('M74 50 Q90 38 108 40')}`,
    beard: c => `<path d="M66 116 C70 146 86 158 100 158 C114 158 130 146 134 116 C126 138 114 144 100 144 C86 144 74 138 66 116 Z" fill="${c.hair}" ${S}/>`,
  },
  zenon: {
    name: "Zénon d'Élée", skin: '#e8b88e', shade: '#c8946a', hair: '#7a5a3a', eyes: '#2aa0a0', eyes2: '#c0fff4',
    outfit: toga, cloth: '#3f8f6b', trim: '#f4f1e8',
    back: c => `<path d="M56 104 C44 60 70 30 100 30 C130 30 156 60 144 104 Z" fill="${c.hair}" ${S}/>`,
    front: c => `<path d="M58 92 C50 52 74 32 100 32 C126 32 150 52 142 92 C140 76 134 66 126 62 C120 72 110 64 104 56 C96 66 86 66 80 58 C72 64 64 74 58 92 Z" fill="${c.hair}" ${S}/>
      <g fill="none" stroke="#4a3420" stroke-width="2"><circle cx="78" cy="44" r="6"/><circle cx="100" cy="38" r="6"/><circle cx="122" cy="44" r="6"/></g>`,
    beard: c => `<path d="M68 118 C74 148 92 176 100 182 C108 176 126 148 132 118 C122 136 112 142 100 142 C88 142 78 136 68 118 Z" fill="${c.hair}" ${S}/>`,
    acc: () => `<g transform="translate(160 160)"><ellipse rx="20" ry="13" fill="#6a9a3a" ${S2}/><path d="M-12 -4 L0 -10 L12 -4 M-14 4 L14 4" stroke="#3a5a1a" stroke-width="2" fill="none"/><circle cx="24" cy="-4" r="6" fill="#a8c878" ${S2}/><circle cx="26" cy="-5" r="1.3" fill="#111"/></g>`,
  },
};

export const PHILOSOPHERS = Object.fromEntries(Object.entries(CHARS).map(([k, v]) => [k, v.name]));

export function portrait(id, expr = 'normal') {
  const c = CHARS[id] || CHARS.protagoras;
  const u = `pt${++UID}`;
  const face = 'M62 86 C62 58 80 42 100 42 C120 42 138 58 138 86 C138 112 132 130 120 144 C112 154 104 162 100 163 C96 162 88 154 80 144 C68 130 62 112 62 86 Z';
  const beard = c.beard ? c.beard(c) : '';
  const m = mouth(c, expr);
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="portrait-svg">
    ${c.back ? c.back(c) : ''}
    ${c.outfit(c)}
    <path d="M87 140 L87 166 L113 166 L113 140 Z" fill="${c.skin}" ${S}/>
    <path d="M87 146 L113 146 L113 156 C104 162 96 162 87 154 Z" fill="${c.shade}"/>
    ${both(`<path d="M64 106 C53 102 52 124 65 126 Z" fill="${c.skin}" ${S2}/><path d="M60 110 Q57 116 62 121" fill="none" stroke="${c.shade}" stroke-width="2"/>`)}
    <path d="${face}" fill="${c.skin}" ${S}/>
    <path d="M137 92 C136 116 130 132 120 144 C112 154 104 162 100 163 C112 150 128 128 131 92 Z" fill="${c.shade}" opacity=".7"/>
    ${eyes(c, expr, u)}
    ${nose(c)}
    ${c.mouthOver ? beard + m : m + beard}
    ${c.front ? c.front(c) : ''}
    ${c.acc ? c.acc(c) : ''}
    ${fx(c, expr)}
  </svg>`;
}
