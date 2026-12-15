// IA gloutonne : joue la carte la plus « rentable » tant qu'elle a de la Mauvaise foi.
import { CARD, BEATS, RIPOSTE_BONUS, figureFor } from './data/cards.js';
import { MAX_RENO, HAND_MAX } from './engine.js';

function estimate(e, s, card, depth = 0) {
  const f = e.foe(s);
  let v = 0, dmg = 0;
  for (const o of card.ops) {
    switch (o.op) {
      case 'dmg': dmg += o.n; break;
      case 'hits': dmg += o.n * o.times; break;
      case 'handDmg': dmg += Math.min(o.max, f.hand.length); break;
      case 'mirror': dmg += Math.max(o.min || 0, f.lastDmg); break;
      case 'self': v -= s.reno + o.n >= MAX_RENO ? 999 : o.n * 1.2; break;
      case 'heal': v += Math.min(o.n, s.reno) * (s.reno > 12 ? 1.4 : 0.7); break;
      case 'shield': v += o.n * (s.reno > 10 ? 1 : 0.7); break;
      case 'draw': v += s.deck.length > 5 ? o.n * (s.hand.length < HAND_MAX - 2 ? 1.4 : 0.2) : s.deck.length ? 0.1 : -2; break;
      case 'tutor': v += s.deck.length ? 2.2 : 0; break;
      case 'discard': v += Math.min(o.n, f.hand.length) * 1.5; break;
      case 'buff': v += o.n * 0.8; break;
      case 'tax': v += o.n * 1.4; break;
      case 'mana': v += s.hand.length > 1 ? o.n * 0.9 : 0; break;
      case 'dot': v += o.n * o.turns * 0.85; break;
      case 'echo': {
        const pc = s.prevCardId && CARD[s.prevCardId];
        v += pc && depth === 0 && !pc.ops.some(x => x.op === 'echo') ? estimate(e, s, pc, 1) * 0.9 : -1;
        break;
      }
      case 'silence': v += 1.5; break;
      case 'both': dmg += o.n; v -= s.reno + o.self >= MAX_RENO ? 999 : o.self * (s.reno > 12 ? 1.3 : 0.8); break;
      case 'sunk': dmg += o.n + Math.floor(s.reno / o.per); break;
      case 'combo': dmg += o.n + (s.playedThisTurn > 0 ? o.bonus : 0); break;
      case 'retain': v += s.hand.length > 1 ? 1.6 * o.n : 0; break;
      case 'reflect': v += 2.2; break;
      case 'discount': v += s.hand.some(c => CARD[c.id].cost > s.mana && CARD[c.id].cost - o.n <= s.mana) ? 2.5 : 0.3; break;
      case 'steal': v += f.hand.length ? 2.4 : 0; break;
      case 'scry': v += s.deck.length ? 1.8 : 0; break;
      case 'recall': v += s.grave.length > 1 ? 2 : 0; break;
      case 'counter': v += 2.6; break;
      case 'mill': v += Math.min(o.n, f.deck.length) * (f.deck.length <= 6 ? 1.2 : 0.45); break;
      case 'breach': v += f.shield; break;
      case 'gag': v += f.gagNext ? 0 : 3 + Math.min(f.maxMana + 1, 10) * 0.5; break;
      case 'recycle': v += 0.8; break;
      case 'bobard': v += Math.min(o.n, HAND_MAX - f.hand.length) * 1.6; break;
      case 'rumeur': v += 2; break; // démentir un bobard
      case 'cleanse': v += f.shield + f.buff + f.postures.reduce((a, p) => a + p.n * p.turns, 0) * 0.8; break;
    }
  }
  if (card.coupBas && depth === 0) v -= s.reno + 1 >= MAX_RENO ? 999 : 0.9;
  const riposte = depth === 0 && !card.token && f.lastCardFamily && BEATS[card.family] === f.lastCardFamily;
  if (dmg > 0) dmg += s.buff + (s.lastFamily === card.family ? 1 : 0) + (riposte ? RIPOSTE_BONUS : 0);
  else if (riposte) v += RIPOSTE_BONUS * 0.8;
  if (depth === 0 && card.family !== 'philo' && !card.token
    && s.familiesThisTurn?.some(g => { const fig = figureFor(card.family, g); return fig && !s.figuresThisTurn.includes(fig.id); })) v += 2.8;
  v += dmg;
  const need = MAX_RENO - f.reno + f.shield;
  if (dmg >= need) v += 1000; // coup de grâce
  return v;
}

export async function aiTurn(e, s, noise = 1, pause = async () => {}) {
  let guard = 0;
  while (!e.over && guard++ < 20) {
    const playable = s.hand.filter(c => e.canPlay(s, c));
    if (!playable.length) break;
    let best = null, bestV = -Infinity;
    const f = e.foe(s);
    for (const inst of playable) {
      const card = CARD[inst.id];
      let v = estimate(e, s, card);
      // Culpabilité adverse : la carte sera retournée, on sacrifie la plus faible
      if (f.counter > 0 && !card.token && !card.ops.some(o => o.op === 'counter')) v = 1.2 - estimate(e, f, card) * 0.6;
      v += Math.random() * noise - e.cost(s, inst) * 0.05;
      if (v > bestV) { bestV = v; best = inst; }
    }
    if (bestV <= 0.2) break;
    await pause();
    await e.play(s, best);
  }
}
