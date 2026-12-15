// Simulation IA contre IA : vérifie que le moteur ne plante pas et que les parties se terminent.
import { Engine, makeSide, START_MANA, OVERTIME } from '../www/js/engine.js';
import { aiTurn } from '../www/js/ai.js';
import { OPPONENTS } from '../www/js/data/opponents.js';
import { CARDS, CARD, STARTER_DECK, DECK_SIZE, COUP_BAS_MAX, coupBasCount, RARITIES } from '../www/js/data/cards.js';
import { TOPICS, fillQuote, cardQuotes } from '../www/js/data/topics.js';
import * as LINES from '../www/js/data/lines.js';
import { QUOTES } from '../www/js/data/quotes.js';
import assert from 'node:assert/strict';

for (const id of Object.keys(QUOTES)) assert(CARD[id], `quotes.js : carte inconnue ${id}`);
const lines = [...LINES.MOD_INTRO, ...LINES.CONCEDE, ...LINES.STANCE_OPP, ...LINES.STANCE_P];
for (const c of CARDS) {
  assert(cardQuotes(c.id).length >= 3, `${c.id} : moins de 3 répliques`);
  lines.push(...cardQuotes(c.id));
}
for (const tpl of lines) for (const t of TOPICS) for (const pour of [true, false]) for (let k = 0; k < 3; k++) {
  const q = fillQuote(tpl, t, pour);
  assert(!/[{}]/.test(q), `placeholder non remplacé : ${q}`);
  assert(!/\b(de|à) (le|les)\b|\bque (on|il|elle|un|une)\b/i.test(q), `contraction manquante : ${q}`);
}
for (const o of OPPONENTS) {
  assert.equal(o.deck.length, DECK_SIZE, `${o.id} deck size`);
  for (const id of o.deck) assert(CARD[id], `${o.id}: carte inconnue ${id}`);
}
assert.equal(STARTER_DECK.length, DECK_SIZE);
assert(coupBasCount(STARTER_DECK) <= COUP_BAS_MAX, 'starter : trop de Coups bas');
for (const o of OPPONENTS) {
  assert(coupBasCount(o.deck) <= COUP_BAS_MAX, `${o.id} : trop de Coups bas`);
  const cnt = {};
  for (const id of o.deck) { cnt[id] = (cnt[id] || 0) + 1; assert(cnt[id] <= RARITIES[CARD[id].rarity].max, `${o.id} : trop de ${id}`); }
}

// ----- Tests ciblés des effets -----
async function duel(pHand, oHand) {
  const p = makeSide({ id: 'p', name: 'A', deckIds: Array(10).fill('hareng'), pour: true, ai: true });
  const o = makeSide({ id: 'o', name: 'B', deckIds: Array(10).fill('hareng'), pour: false, ai: true });
  const e = new Engine(p, o);
  let uid = 1e6;
  p.hand = pHand.map(id => ({ uid: ++uid, id })); o.hand = oHand.map(id => ({ uid: ++uid, id }));
  p.mana = o.mana = 10; e.current = p;
  return { e, p, o };
}
{ // Culpabilité : l'Ad Hominem adverse se retourne
  const { e, p, o } = await duel(['culpabilite'], ['ad_hominem']);
  await e.play(p, p.hand[0]); e.current = o;
  await e.play(o, o.hand[0]);
  assert.equal(o.reno, 3); assert.equal(p.reno, 0); assert.equal(p.counter, 0);
}
{ // Bâillon : rien de jouable au tour suivant, puis retour à la normale
  const { e, p, o } = await duel(['bouche_cousue'], ['hareng']);
  await e.play(p, p.hand[0]); await e.endTurn(p);
  await e.beginTurn(o);
  assert(o.muted && !e.canPlay(o, o.hand[0]));
  await e.endTurn(o); assert(!o.muted);
}
{ // Bout de la langue : 2 cartes, 1 gardée, 1 défaussée
  const { e, p } = await duel(['bout_langue'], []);
  await e.play(p, p.hand[0]);
  assert.equal(p.hand.length, 1); assert.equal(p.deck.length, 8); assert.equal(p.grave.length, 2);
}
{ // Ça, c'est un argument : la carte d'Autorité suivante retourne dans la pioche
  const { e, p } = await duel(['ca_argument', 'autorite'], []);
  p.deck.push({ uid: 9e6, id: 'tradition' });
  await e.play(p, p.hand[0]);
  const n = p.deck.length;
  await e.play(p, p.hand.find(c => c.id === 'autorite'));
  assert.equal(p.deck.length, n + 1); assert(!p.recycle);
}
{ // Effet Streisand
  const { e, p, o } = await duel(['circonstanciel'], ['streisand']);
  await e.play(p, p.hand[0]);
  assert.equal(p.reno, 4); assert.equal(o.reno, 3);
}
{ // Brandolini : bobards en main, +1 par tour, démentis en les jouant
  const { e, p, o } = await duel(['brandolini'], []);
  await e.play(p, p.hand[0]); await e.endTurn(p);
  assert.equal(o.hand.filter(c => c.id === 'bobard').length, 2);
  await e.beginTurn(o);
  assert.equal(o.reno, 1 + 2);
  await e.play(o, o.hand.find(c => c.id === 'bobard'));
  assert(!o.grave.some(c => c.id === 'bobard'));
}
{ // Riposte : Détourner (🐟) bat Émouvoir (💥) => +2
  const { e, p, o } = await duel(['paille'], ['peur']);
  o.lastCardFamily = 'emotion';
  await e.play(p, p.hand[0]);
  assert.equal(o.reno, 3 + 2); assert.equal(o.lastCardFamily, null);
}
{ // Figure : Discréditer + Émouvoir = Bûcher médiatique (1 dégât + défausse)
  const { e, p, o } = await duel(['ad_hominem', 'surenchere'], ['hareng', 'hareng']);
  await e.play(p, p.hand[0]);
  await e.play(p, p.hand[0]);
  assert.deepEqual(p.figuresThisTurn, ['bucher']);
  assert.equal(o.hand.length, 1);
  assert.equal(o.reno, 3 + 5 + 1);
}
{ // Meule
  const { e, p, o } = await duel(['noyer'], []);
  await e.play(p, p.hand[0]);
  assert.equal(o.deck.length, 8); assert.equal(o.grave.length, 0);
}
{ // Coup bas : ça éclabousse
  const { e, p, o } = await duel(['ad_hominem'], []);
  await e.play(p, p.hand[0]);
  assert.equal(o.reno, 3); assert.equal(p.reno, 1);
}
{ // Bibliothèque vide : on rabâche (défausse remélangée, +2 puis +4)
  const { e, p } = await duel([], []);
  p.grave = p.deck.splice(0); p.grave.length = 3;
  await e.draw(p);
  assert.equal(p.reno, 2); assert.equal(p.deck.length, 2); assert.equal(p.hand.length, 1);
  p.grave = p.deck.splice(0);
  await e.draw(p);
  assert.equal(p.reno, 2 + 4);
}
{ // Fin d'émission : Renoncement croissant, plus de soins ni d'Aplomb
  const { e, p } = await duel(['tradition'], []);
  e.turn = OVERTIME + 2; p.reno = 5;
  await e.beginTurn(p);
  assert.equal(p.reno, 5 + 3);
  await e.play(p, p.hand.find(c => c.id === 'tradition'));
  assert.equal(p.reno, 8); assert.equal(p.shield, 0);
}
console.log('effets : OK');

async function game(deckA, deckB, shield = 0, edge = 0, noise = 1) {
  const p = makeSide({ id: 'p', name: 'A', deckIds: deckA, pour: true, ai: true });
  const o = makeSide({ id: 'o', name: 'B', deckIds: deckB, pour: false, ai: true });
  o.shield = shield; o.maxMana = START_MANA + edge;
  const e = new Engine(p, o);
  const first = Math.random() < 0.5 ? p : o;
  await e.setup(first);
  let s = first, turns = 0;
  while (!e.over && turns < 200) {
    await e.beginTurn(s);
    await aiTurn(e, s, s === o ? noise : 1);
    await e.endTurn(s);
    s = e.foe(s); turns++;
  }
  assert(e.over, 'partie non terminée');
  return { winner: e.over.winner.name, turns };
}

const N = Number(process.env.N || 200);
for (const { id: name, deck, shield, edge, noise } of OPPONENTS) {
  let w = 0, t = 0;
  for (let i = 0; i < N; i++) { const r = await game(STARTER_DECK, deck, shield, edge, noise); if (r.winner === 'A') w++; t += r.turns; }
  console.log(`starter vs ${name.padEnd(13)} : ${(100 * w / N).toFixed(0).padStart(3)}% victoires, ${(t / N).toFixed(1)} demi-tours`);
}
console.log('OK');
