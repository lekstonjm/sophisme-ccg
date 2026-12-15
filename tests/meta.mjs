// Méta : decks types (agressif, défensif, meule…) les uns contre les autres et contre les adversaires.
// Objectif : aucun archétype au-dessus d'environ 65 % de moyenne. Lancer : N=200 npm run meta
import { Engine, makeSide } from '../www/js/engine.js';
import { aiTurn } from '../www/js/ai.js';
import { OPPONENTS } from '../www/js/data/opponents.js';
import { CARD, RARITIES, STARTER_DECK, COUP_BAS_MAX } from '../www/js/data/cards.js';
import { START_MANA } from '../www/js/engine.js';
import assert from 'node:assert/strict';
const D = s => s.split(/\s+/).filter(Boolean);
export const DECKS = {
  aggro_cheap: D('genetique genetique ad_hominem ad_hominem paille paille post_hoc post_hoc autorite autorite faux_dilemme faux_dilemme ecossais ecossais streisand streisand whatabout whatabout peur peur'),
  aggro: D('genetique genetique post_hoc post_hoc ad_hominem ad_hominem paille paille peur peur populum populum clash clash godwin godwin consequences consequences nietzsche machiavel'),
  abri: D('tradition tradition nature nature autorite autorite populum populum etudes etudes faux_expert faux_expert ca_argument ca_argument survivant survivant motte motte whatabout kant'),
  meule: D('hareng hareng noyer noyer motte motte poteaux poteaux paille paille whatabout whatabout question_piege question_piege bouche_cousue recuperation recuperation element_langage bout_langue socrate'),
  pression: D('pente pente peur peur consequences consequences nauseam nauseam surenchere surenchere ridicule ridicule pitie pitie disque_raye culpabilite streisand streisand gish zenon'),
  pioche: D('post_hoc post_hoc faux_dilemme faux_dilemme juste_milieu juste_milieu texan texan ecossais ecossais charge_preuve charge_preuve circulaire generalisation generalisation meta ignorance simplification nirvana descartes'),
  starter: STARTER_DECK,
};
for (const [k, d] of Object.entries(DECKS)) {
  if (d.length !== 20) throw k + ' ' + d.length;
  const cnt = {}; for (const id of d) { if (!CARD[id]) throw id; cnt[id] = (cnt[id] || 0) + 1; if (cnt[id] > RARITIES[CARD[id].rarity].max) throw k + ' copies ' + id; }
  if (d.filter(id => CARD[id].coupBas).length > COUP_BAS_MAX) throw k + ' coup bas';
}
async function game(a, b, { shield = 0, edge = 0, noise = 1 } = {}) {
  const p = makeSide({ id: 'p', name: 'A', deckIds: a, pour: true, ai: true });
  const o = makeSide({ id: 'o', name: 'B', deckIds: b, pour: false, ai: true });
  o.shield = shield; o.maxMana = START_MANA + edge;
  const e = new Engine(p, o);
  const first = Math.random() < .5 ? p : o; await e.setup(first);
  let s = first, t = 0;
  while (!e.over && t < 200) { await e.beginTurn(s); await aiTurn(e, s, s === o ? noise : 1); await e.endTurn(s); s = e.foe(s); t++; }
  return [e.over.winner === p, t];
}
const N = +process.env.N || 300;
const names = Object.keys(DECKS);
console.log('ligne contre colonne (% victoires)\n' + ''.padEnd(10) + names.map(n => n.padStart(9)).join('') + '  moy.');
for (const a of names) {
  let row = a.padEnd(10), tot = 0; let len = 0;
  for (const b of names) { let w = 0; for (let i = 0; i < N; i++) { const [x, tt] = await game(DECKS[a], DECKS[b]); if (x) w++; len += tt; } row += String(Math.round(100 * w / N)).padStart(9); if (a !== b) tot += w / N; }
  const avg = 100 * tot / (names.length - 1);
  assert(avg < 80, `${a} domine le méta (${avg.toFixed(0)} %)`);
  console.log(row + String(Math.round(avg)).padStart(6) + '  (' + (len / N / names.length).toFixed(1) + ' demi-tours)');
}
console.log('\ncontre les adversaires du jeu');
console.log(''.padEnd(10) + OPPONENTS.map(o => o.id.slice(0, 8).padStart(9)).join(''));
for (const a of names) {
  let row = a.padEnd(10);
  for (const o of OPPONENTS) { let w = 0, t = 0; for (let i = 0; i < N; i++) { const [x, tt] = await game(DECKS[a], o.deck, o); if (x) w++; t += tt; } row += String(Math.round(100 * w / N)).padStart(9); }
  console.log(row);
}
