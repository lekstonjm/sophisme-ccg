// Portraits vectoriels générés (bustes façon visual novel de prétoire).
// expr : 'normal' | 'hurt' | 'smug' | 'angry'

const CHARS = {
  player: { skin: '#f2c9a0', hair: '#3b2a20', hairStyle: 'messy', suit: '#2c4a8a', tie: '#c0392b', shirt: '#fff', brows: '#2a1d15' },
  gerard: { skin: '#f0b48e', hair: '#9a9a9a', hairStyle: 'sides', suit: '#7a3b2e', shirt: '#e8d7b0', collar: 'open', mustache: '#8a8a8a', nose: '#e0786a', hat: 'beret', hatColor: '#222', brows: '#777' },
  jade: { skin: '#f6d2b8', hair: '#f0cf72', hairStyle: 'long', suit: '#f4a6c1', shirt: '#fde', collar: 'round', headband: '#7fd6c2', earrings: '#ffd700', lashes: true, lips: '#e0607e', brows: '#b98d3a' },
  polemix: { skin: '#e8b896', hair: '#c8c8c8', hairStyle: 'slick', suit: '#1d1d24', tie: '#e6c229', shirt: '#fff', glasses: 'square', brows: '#999' },
  socrate: { skin: '#d9a57c', hair: '#eee', hairStyle: 'bald', beard: '#eee', beardStyle: 'big', suit: '#f2efe6', toga: true, brows: '#ddd', nose: '#c98a64' },
  schopenhauer: { skin: '#efc6a6', hair: '#f2f2f2', hairStyle: 'tufts', beard: '#f2f2f2', beardStyle: 'whiskers', suit: '#1b1b1b', shirt: '#fff', cravat: '#fff', brows: '#ddd', frown: true },
  diogene: { skin: '#c98d62', hair: '#555', hairStyle: 'wild', beard: '#555', beardStyle: 'big', suit: '#8b6b45', toga: true, brows: '#333' },
  gorgias: { skin: '#e0ad84', hair: '#2b2b2b', hairStyle: 'curly', beard: '#2b2b2b', beardStyle: 'short', suit: '#5b3fa0', toga: true, brows: '#222' },
  zenon: { skin: '#e3b38a', hair: '#6b5a48', hairStyle: 'curly', beard: '#6b5a48', beardStyle: 'pointy', suit: '#3f7f6b', toga: true, brows: '#4a3d30' },
};

const S = 'stroke="#111" stroke-width="3" stroke-linejoin="round"';

function hair(c) {
  const h = c.hair;
  switch (c.hairStyle) {
    case 'messy': return `<path d="M52 92 C44 50 70 22 100 24 C134 22 160 48 150 94 L142 74 L134 86 L128 64 L118 80 L108 58 L96 78 L86 58 L76 80 L68 62 L62 84 Z" fill="${h}" ${S}/>`;
    case 'sides': return `<path d="M54 98 C48 80 52 70 60 66 L64 100 Z M146 98 C152 80 148 70 140 66 L136 100 Z" fill="${h}" ${S}/>`;
    case 'long': return `<path d="M50 160 C36 100 46 30 100 28 C154 30 164 100 150 160 L138 160 C146 110 140 80 130 66 C110 70 80 70 68 62 C58 90 56 120 62 160 Z" fill="${h}" ${S}/>`;
    case 'slick': return `<path d="M54 90 C50 48 76 30 104 30 C136 30 154 52 148 90 C144 70 136 58 120 54 C100 50 74 52 62 64 Z" fill="${h}" ${S}/><path d="M70 50 C90 40 120 40 138 54" fill="none" stroke="#888" stroke-width="2"/>`;
    case 'bald': return `<path d="M56 100 C50 86 54 78 60 76 L62 100 Z M144 100 C150 86 146 78 140 76 L138 100 Z" fill="${h}" ${S}/>`;
    case 'tufts': return `<path d="M58 96 C36 92 34 60 52 58 C46 70 56 74 62 70 C56 84 64 90 64 96 Z M142 96 C164 92 166 60 148 58 C154 70 144 74 138 70 C144 84 136 90 136 96 Z" fill="${h}" ${S}/>`;
    case 'wild': return `<path d="M46 100 C30 70 50 20 100 22 C150 20 170 70 154 100 L146 80 C150 60 140 44 128 40 L120 52 L110 36 L98 50 L86 36 L76 52 L66 42 C56 52 54 70 56 82 Z" fill="${h}" ${S}/>`;
    case 'curly': return `<path d="M54 90 C40 70 50 34 76 30 C84 18 116 18 124 30 C150 34 160 70 146 90 C146 76 140 64 132 60 C120 56 80 56 68 60 C60 64 54 76 54 90 Z" fill="${h}" ${S}/><g fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"><circle cx="78" cy="42" r="6"/><circle cx="100" cy="34" r="6"/><circle cx="122" cy="42" r="6"/></g>`;
    default: return '';
  }
}

function eyes(c, expr) {
  const b = c.brows;
  let brows, eye;
  if (expr === 'hurt') {
    brows = `<path d="M70 82 L92 90 M130 82 L108 90" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`;
    eye = `<path d="M72 100 L90 96 L72 92 M128 100 L110 96 L128 92" fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (expr === 'smug') {
    brows = `<path d="M70 84 Q81 78 92 84 M108 80 Q119 74 130 82" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`;
    eye = `<path d="M72 98 Q81 92 90 98 M110 98 Q119 92 128 98" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/><ellipse cx="81" cy="99" rx="4" ry="2.5" fill="#111"/><ellipse cx="119" cy="99" rx="4" ry="2.5" fill="#111"/>`;
  } else if (expr === 'angry' || c.frown) {
    brows = `<path d="M68 80 L92 90 M132 80 L108 90" stroke="${b}" stroke-width="6" stroke-linecap="round"/>`;
    eye = `<ellipse cx="81" cy="98" rx="6" ry="5" fill="#fff" stroke="#111" stroke-width="2.5"/><ellipse cx="119" cy="98" rx="6" ry="5" fill="#fff" stroke="#111" stroke-width="2.5"/><circle cx="82" cy="98" r="3" fill="#111"/><circle cx="118" cy="98" r="3" fill="#111"/>`;
  } else {
    brows = `<path d="M70 84 Q81 78 92 84 M108 84 Q119 78 130 84" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`;
    eye = `<ellipse cx="81" cy="98" rx="6" ry="7" fill="#fff" stroke="#111" stroke-width="2.5"/><ellipse cx="119" cy="98" rx="6" ry="7" fill="#fff" stroke="#111" stroke-width="2.5"/><circle cx="82" cy="99" r="3.5" fill="#111"/><circle cx="118" cy="99" r="3.5" fill="#111"/>`;
  }
  if (c.lashes && expr !== 'hurt') eye += `<path d="M73 91 L70 87 M89 91 L92 87 M111 91 L108 87 M127 91 L130 87" stroke="#111" stroke-width="2"/>`;
  return brows + eye;
}

function mouth(c, expr) {
  const col = c.lips || '#7a2a22';
  if (c.beardStyle === 'big') return expr === 'hurt' ? `<ellipse cx="100" cy="132" rx="7" ry="5" fill="#3a1a14"/>` : '';
  if (expr === 'hurt') return `<path d="M86 134 Q100 122 114 134 Q100 130 86 134 Z" fill="${col}" stroke="#111" stroke-width="2.5"/>`;
  if (expr === 'smug') return `<path d="M86 128 Q104 138 116 124" fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>`;
  if (expr === 'angry' || c.frown) return `<path d="M86 134 Q100 126 114 134" fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>`;
  return `<path d="M88 128 Q100 136 112 128" fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>`;
}

function beard(c) {
  if (!c.beard) return '';
  const f = c.beard;
  switch (c.beardStyle) {
    case 'big': return `<path d="M60 108 C58 150 76 182 100 186 C124 182 142 150 140 108 C132 126 120 124 100 126 C80 124 68 126 60 108 Z" fill="${f}" ${S}/><path d="M84 122 Q100 116 116 122" stroke="#111" stroke-width="2.5" fill="none"/>`;
    case 'whiskers': return `<path d="M58 96 C50 120 54 146 76 150 C78 138 74 124 70 112 Z M142 96 C150 120 146 146 124 150 C122 138 126 124 130 112 Z" fill="${f}" ${S}/>`;
    case 'short': return `<path d="M64 112 C66 146 84 160 100 160 C116 160 134 146 136 112 C128 136 116 142 100 142 C84 142 72 136 64 112 Z" fill="${f}" ${S}/>`;
    case 'pointy': return `<path d="M68 118 C74 146 92 176 100 180 C108 176 126 146 132 118 C122 136 112 140 100 140 C88 140 78 136 68 118 Z" fill="${f}" ${S}/>`;
    default: return '';
  }
}

function body(c) {
  if (c.toga) {
    return `<path d="M20 200 C24 160 56 148 80 146 L120 146 C144 148 176 160 180 200 Z" fill="${c.suit}" ${S}/>
      <path d="M60 152 C90 170 120 190 132 200 M120 150 C130 170 150 186 160 200" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/>`;
  }
  let s = `<path d="M18 200 C22 162 54 150 80 146 L120 146 C146 150 178 162 182 200 Z" fill="${c.suit}" ${S}/>`;
  if (c.collar === 'round') {
    s += `<path d="M78 146 Q100 168 122 146" fill="${c.shirt}" ${S}/>`;
  } else {
    s += `<path d="M80 146 L100 200 L120 146 Z" fill="${c.shirt}" ${S}/>`;
    s += `<path d="M80 146 L70 160 L92 176 Z M120 146 L130 160 L108 176 Z" fill="${c.suit}" ${S}/>`;
  }
  if (c.tie) s += `<path d="M94 150 L106 150 L110 200 L90 200 Z" fill="${c.tie}" ${S}/><path d="M94 150 L106 150 L102 160 L98 160 Z" fill="${c.tie}" ${S}/>`;
  if (c.cravat) s += `<path d="M86 148 C92 168 108 168 114 148 C108 158 92 158 86 148 Z" fill="${c.cravat}" ${S}/><circle cx="100" cy="166" r="6" fill="${c.cravat}" ${S}/>`;
  return s;
}

function extras(c, expr) {
  let s = '';
  if (c.mustache) s += `<path d="M76 122 C84 112 96 114 100 118 C104 114 116 112 124 122 C114 124 106 124 100 122 C94 124 86 124 76 122 Z" fill="${c.mustache}" ${S}/>`;
  if (c.glasses) s += `<g fill="rgba(200,230,255,.25)" stroke="#111" stroke-width="3"><rect x="68" y="88" width="26" height="20" rx="3"/><rect x="106" y="88" width="26" height="20" rx="3"/><path d="M94 96 L106 96"/></g>`;
  if (c.hat === 'beret') s += `<path d="M52 70 C50 40 150 36 152 66 C146 58 60 58 52 70 Z" fill="${c.hatColor}" ${S}/><path d="M100 38 L104 28" stroke="#111" stroke-width="4"/>`;
  if (c.headband) s += `<path d="M56 66 C76 52 126 52 146 66" fill="none" stroke="${c.headband}" stroke-width="9" stroke-linecap="round"/>`;
  if (c.earrings) s += `<circle cx="56" cy="124" r="6" fill="none" stroke="${c.earrings}" stroke-width="3"/><circle cx="144" cy="124" r="6" fill="none" stroke="${c.earrings}" stroke-width="3"/>`;
  if (expr === 'hurt') s += `<path d="M150 70 C156 82 160 88 154 94 C148 96 144 88 150 70 Z" fill="#8fd3ff" stroke="#111" stroke-width="2"/>`;
  if (expr === 'smug' || expr === 'normal') s += `<ellipse cx="72" cy="114" rx="7" ry="3.5" fill="#e88" opacity=".35"/><ellipse cx="128" cy="114" rx="7" ry="3.5" fill="#e88" opacity=".35"/>`;
  return s;
}

export function portrait(id, expr = 'normal', flip = false) {
  const c = CHARS[id] || CHARS.player;
  const nose = c.nose
    ? `<ellipse cx="100" cy="112" rx="7" ry="6" fill="${c.nose}" stroke="#111" stroke-width="2.5"/>`
    : `<path d="M100 102 L96 116 L103 116" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const backHair = c.hairStyle === 'long' ? hair(c) : '';
  const frontHair = c.hairStyle === 'long'
    ? `<path d="M60 76 C70 46 130 44 142 74 C124 62 96 58 60 76 Z" fill="${c.hair}" ${S}/>`
    : hair(c);
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="portrait-svg"${flip ? ' style="transform:scaleX(-1)"' : ''}>
    ${backHair}
    ${body(c)}
    <path d="M86 130 L86 150 L114 150 L114 130 Z" fill="${c.skin}" ${S}/>
    <ellipse cx="54" cy="104" rx="8" ry="12" fill="${c.skin}" ${S}/><ellipse cx="146" cy="104" rx="8" ry="12" fill="${c.skin}" ${S}/>
    <path d="M56 92 C56 50 76 40 100 40 C124 40 144 50 144 92 C144 126 126 146 100 146 C74 146 56 126 56 92 Z" fill="${c.skin}" ${S}/>
    ${beard(c)}
    ${eyes(c, expr)}
    ${nose}
    ${mouth(c, expr)}
    ${frontHair}
    ${extras(c, expr)}
  </svg>`;
}
