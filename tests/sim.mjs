// Simulation IA contre IA : vérifie que le moteur ne plante pas et que les parties se terminent.
import { Engine, makeSide } from '../www/js/engine.js';
import { aiTurn } from '../www/js/ai.js';
import { OPPONENTS } from '../www/js/data/opponents.js';
import { CARDS, CARD, STARTER_DECK, DECK_SIZE } from '../www/js/data/cards.js';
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

async function game(deckA, deckB, shield = 0) {
  const p = makeSide({ id: 'p', name: 'A', deckIds: deckA, pour: true, ai: true });
  const o = makeSide({ id: 'o', name: 'B', deckIds: deckB, pour: false, ai: true });
  o.shield = shield;
  const e = new Engine(p, o);
  const first = Math.random() < 0.5 ? p : o;
  await e.setup(first);
  let s = first, turns = 0;
  while (!e.over && turns < 200) {
    await e.beginTurn(s);
    await aiTurn(e, s, 1);
    await e.endTurn(s);
    s = e.foe(s); turns++;
  }
  assert(e.over, 'partie non terminée');
  return { winner: e.over.winner.name, turns };
}

const N = Number(process.env.N || 200);
for (const { id: name, deck, shield } of OPPONENTS) {
  let w = 0, t = 0;
  for (let i = 0; i < N; i++) { const r = await game(STARTER_DECK, deck, shield); if (r.winner === 'A') w++; t += r.turns; }
  console.log(`starter vs ${name.padEnd(13)} : ${(100 * w / N).toFixed(0).padStart(3)}% victoires, ${(t / N).toFixed(1)} demi-tours`);
}
console.log('OK');
