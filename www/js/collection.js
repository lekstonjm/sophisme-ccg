// Collection (« Sophismopédie ») et construction de deck.
import { COLLECTIBLE as CARDS, CARD, FAMILIES, RARITIES, DECK_SIZE, describe, COUP_BAS_MAX, coupBasCount } from './data/cards.js';
import { state, save, owned } from './state.js';
import { app, topbar, modal, toast } from './ui.js';
import { cardHTML, esc } from './cardview.js';

let filter = 'all';
const RORDER = { C: 0, PC: 1, R: 2, L: 3 };
const inDeck = id => state.deck.filter(x => x === id).length;
const maxCopies = id => Math.min(owned(id), RARITIES[CARD[id].rarity].max);

export function renderCollection() {
  const total = CARDS.length;
  const have = CARDS.filter(c => owned(c.id)).length;
  const list = CARDS
    .filter(c => filter === 'all' || (filter === 'owned' ? owned(c.id) : c.family === filter))
    .sort((a, b) => a.cost - b.cost || RORDER[a.rarity] - RORDER[b.rarity] || a.name.localeCompare(b.name));

  const deckCounts = {};
  state.deck.forEach(id => (deckCounts[id] = (deckCounts[id] || 0) + 1));
  const deckRows = Object.entries(deckCounts)
    .sort(([a], [b]) => CARD[a].cost - CARD[b].cost || CARD[a].name.localeCompare(CARD[b].name))
    .map(([id, n]) => `<li data-id="${id}" class="rar-${CARD[id].rarity}" style="--fam:${FAMILIES[CARD[id].family].color}">
        <span class="dc">${CARD[id].cost}</span><span class="dn">${esc(CARD[id].name)}</span><span class="dx">×${n}</span></li>`).join('');
  const curve = [0, 0, 0, 0, 0, 0, 0, 0];
  state.deck.forEach(id => curve[Math.min(7, CARD[id].cost)]++);
  const cmax = Math.max(1, ...curve);

  app().innerHTML = `${topbar('Collection & Deck')}
  <main class="collection">
    <section class="coll-main">
      <div class="coll-head">
        <p>Sophismopédie : <b>${have}/${total}</b> sophismes découverts.</p>
        <div class="filters">
          ${[['all', 'Tous'], ['owned', 'Possédés'], ...Object.entries(FAMILIES).map(([k, f]) => [k, `${f.icon} <small>${f.label}</small>`])]
            .map(([k, l]) => `<button class="chip ${filter === k ? 'on' : ''}" data-f="${k}" title="${FAMILIES[k]?.label || l}">${l}</button>`).join('')}
        </div>
      </div>
      <div class="grid">
        ${list.map(c => {
          const n = owned(c.id);
          const d = inDeck(c.id);
          return `<div class="grid-cell ${d ? 'indeck' : ''}">${cardHTML(c.id, { locked: !n, count: n || null })}${d ? `<span class="deck-mark">${d} dans le deck</span>` : ''}</div>`;
        }).join('')}
      </div>
    </section>
    <aside class="deck-panel">
      <h2>Votre deck <span class="${state.deck.length === DECK_SIZE ? 'ok' : 'ko'}">${state.deck.length}/${DECK_SIZE}</span></h2>
      <div class="curve">${curve.map((n, i) => `<div><i style="height:${(n / cmax) * 100}%"></i><small>${i === 7 ? '7+' : i}</small></div>`).join('')}</div>
      <p class="cb-count ${coupBasCount(state.deck) > COUP_BAS_MAX ? 'ko' : ''}" title="Les Coups bas sont limités à ${COUP_BAS_MAX} par deck">🥊 Coups bas : ${coupBasCount(state.deck)}/${COUP_BAS_MAX}</p>
      <ul class="deck-list">${deckRows || '<li class="empty">Deck vide. Même Diogène a plus d\'arguments, et il vit dans un tonneau.</li>'}</ul>
      <div class="deck-actions">
        <button class="btn small" id="auto">Remplissage auto</button>
        <button class="btn small" id="clear">Vider</button>
      </div>
      <p class="hint">Touchez une carte pour la lire et l'ajouter. Touchez une ligne du deck pour la retirer. 20 cartes, 2 exemplaires max (1 pour les légendaires), ${COUP_BAS_MAX} Coups bas 🥊 max.</p>
    </aside>
  </main>`;

  app().querySelectorAll('.chip').forEach(b => b.onclick = () => { filter = b.dataset.f; renderCollection(); });
  app().querySelectorAll('.grid .card').forEach(el => el.onclick = () => detail(el.dataset.id));
  app().querySelectorAll('.deck-list li[data-id]').forEach(li => li.onclick = () => { remove(li.dataset.id); renderCollection(); });
  document.getElementById('auto').onclick = () => { autoFill(); renderCollection(); };
  document.getElementById('clear').onclick = async () => {
    if (await modal('<p>Vider le deck ? Vous pourrez toujours improviser, comme d\'habitude.</p>', [{ label: 'Non', value: false }, { label: 'Vider', cls: 'danger', value: true }])) {
      state.deck = []; save(); renderCollection();
    }
  };
}

function add(id) {
  if (state.deck.length >= DECK_SIZE) return toast('Deck plein (20 cartes). Retirez-en une d\'abord.');
  if (inDeck(id) >= maxCopies(id)) return toast(owned(id) <= inDeck(id) ? 'Vous ne possédez pas d\'autre exemplaire.' : 'Limite d\'exemplaires atteinte.');
  if (CARD[id].coupBas && coupBasCount(state.deck) >= COUP_BAS_MAX) return toast(`Déjà ${COUP_BAS_MAX} Coups bas dans le deck. Au-delà, plus aucun plateau ne vous invite.`);
  state.deck.push(id); save();
}
function remove(id) {
  const i = state.deck.lastIndexOf(id);
  if (i >= 0) { state.deck.splice(i, 1); save(); }
}

/** Met un deck existant en conformité (Coups bas en trop retirés, puis complété). */
export function fixDeck() {
  let changed = false;
  while (coupBasCount(state.deck) > COUP_BAS_MAX) {
    const i = state.deck.findLastIndex(id => CARD[id]?.coupBas);
    state.deck.splice(i, 1); changed = true;
  }
  if (changed) autoFill();
  return changed;
}

export function autoFill() {
  const pool = CARDS.filter(c => owned(c.id)).sort((a, b) => RORDER[b.rarity] - RORDER[a.rarity] || a.cost - b.cost);
  let guard = 0;
  while (state.deck.length < DECK_SIZE && guard++ < 200) {
    const c = pool.find(c => inDeck(c.id) < maxCopies(c.id) && !(c.coupBas && coupBasCount(state.deck) >= COUP_BAS_MAX));
    if (!c) break;
    state.deck.push(c.id);
  }
  save();
}

export async function detail(id) {
  const c = CARD[id];
  const n = owned(id);
  if (!n) {
    await modal(`<div class="detail">${cardHTML(id, { locked: true, extraClass: 'big' })}<p>Ce sophisme reste à découvrir. Peut-être dans un booster du Sophistore ? (C'est un appel à la consommation, pas un sophisme. Quoique.)</p></div>`, [{ label: 'Fermer', value: null }]);
    return;
  }
  const d = inDeck(id);
  const v = await modal(`<div class="detail">${cardHTML(id, { extraClass: 'big' })}
      <div class="detail-txt"><h2>${esc(c.name)}</h2>
      <p class="def">${esc(c.def)}</p>
      <p class="rules">${describe(c)}</p>
      <p class="meta">${FAMILIES[c.family].icon} ${FAMILIES[c.family].label} · ${RARITIES[c.rarity].label} · possédée ×${n} · dans le deck ×${d}</p>
      ${state.deck.length >= DECK_SIZE && d < maxCopies(id) ? '<p class="meta">⚠️ Deck plein : retirez une carte du deck pour faire de la place.</p>' : ''}</div></div>`,
  [{ label: '− Retirer', value: 'rm', disabled: !d }, { label: '+ Ajouter au deck', cls: 'primary', value: 'add', disabled: d >= maxCopies(id) || state.deck.length >= DECK_SIZE }]);
  if (v === 'add') add(id);
  if (v === 'rm') remove(id);
  if (v) renderCollection();
}
