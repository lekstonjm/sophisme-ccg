// Rendu HTML des cartes.
import { CARD, FAMILIES, RARITIES, describe } from './data/cards.js';
import { portrait } from './portraits.js';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function cardHTML(id, { cost, count, locked = false, extraClass = '', uid = '', isNew = false } = {}) {
  const c = CARD[id];
  const fam = FAMILIES[c.family];
  if (locked) {
    return `<div class="card locked rar-${c.rarity} ${extraClass}" data-id="${id}">
      <div class="card-inner"><div class="cost">${c.cost}</div><div class="art">❔</div>
      <div class="name">???</div><div class="fam">${c.token ? '🗞️ Rumeur' : `${fam.icon} ${fam.label}`}</div>
      <div class="text"><i>Pas encore dans votre collection.</i></div><div class="gem"></div></div></div>`;
  }
  const shownCost = cost ?? c.cost;
  const costCls = shownCost > c.cost ? ' up' : shownCost < c.cost ? ' down' : '';
  const txt = describe(c);
  const art = c.portrait ? `<div class="art art-portrait">${portrait(c.portrait, 'smug')}</div>` : `<div class="art">${c.art}</div>`;
  return `<div class="card fam-${c.family} rar-${c.rarity}${c.token ? ' token' : ''} ${extraClass}" data-id="${id}" ${uid ? `data-uid="${uid}"` : ''} style="--fam:${fam.color}">
    <div class="card-inner">
      <div class="cost${costCls}">${shownCost}</div>
      ${art}
      <div class="name">${esc(c.name)}</div>
      <div class="fam">${c.token ? '🗞️ Rumeur' : `${fam.icon} ${fam.label}`}</div>
      <div class="text${txt.replace(/<[^>]+>/g, '').length > 85 ? ' long' : ''}">${txt}</div>
      <div class="gem" title="${RARITIES[c.rarity].label}"></div>
      ${c.coupBas ? '<div class="cb" title="Coup bas : efficace, mais ça éclabousse (6 max par deck)">🥊</div>' : ''}
      ${count != null ? `<div class="count">×${count}</div>` : ''}
      ${isNew ? '<div class="new-badge">NOUVEAU</div>' : ''}
    </div></div>`;
}

export const cardBack = (extra = '') => `<div class="card back ${extra}"><div class="card-inner"><div class="back-logo">S<span>?!</span></div></div></div>`;
