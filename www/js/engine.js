// Moteur de débat, indépendant du DOM (testable en Node).
import { CARD } from './data/cards.js';

export const MAX_RENO = 20;
export const HAND_MAX = 8;
export const MANA_CAP = 10;
export const START_HAND = 4;

let uidc = 0;
export function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function makeSide({ id, name, deckIds, pour, ai = false }) {
  return {
    id, name, pour, ai,
    deck: shuffle(deckIds.map(cid => ({ uid: ++uidc, id: cid }))),
    hand: [], grave: [],
    reno: 0, shield: 0, mana: 0, maxMana: 0,
    buff: 0, tax: 0, pendingTax: 0, silenced: false, fatigue: 0,
    postures: [], prevCardId: null, lastDmg: 0, playedThisTurn: 0,
    retain: 0, reflect: 0, discount: 0, lastFamily: null,
  };
}

const noop = async () => {};
const HOOKS = ['play', 'hit', 'heal', 'shield', 'draw', 'discard', 'burn', 'log', 'update', 'end', 'posture', 'chooseTutor', 'turn', 'combo'];
const OFFENSIVE = ['dmg', 'hits', 'handDmg', 'mirror', 'both', 'sunk', 'combo'];

export class Engine {
  constructor(p, o, hooks = {}) {
    this.p = p; this.o = o;
    this.hooks = {};
    for (const h of HOOKS) this.hooks[h] = hooks[h] || noop;
    this.turn = 0;
    this.current = null;
    this.over = null; // { winner, loser }
    this.bonus = 0;
  }
  foe(s) { return s === this.p ? this.o : this.p; }
  cost(s, inst) { return Math.max(0, CARD[inst.id].cost + s.tax - s.discount); }
  canPlay(s, inst) { return !this.over && this.current === s && this.cost(s, inst) <= s.mana; }

  async setup(first) {
    for (let i = 0; i < START_HAND; i++) { await this.draw(this.p, true); await this.draw(this.o, true); }
    await this.draw(this.foe(first), true); // compensation pour le second joueur
    this.hooks.update();
  }

  async draw(s, silent = false) {
    if (!s.deck.length) {
      s.fatigue++;
      await this.hooks.log(`${s.name} est à court d'arguments et s'enlise (+${s.fatigue} Renoncement).`);
      await this.addReno(s, s.fatigue, null);
      return null;
    }
    const inst = s.deck.pop();
    if (s.hand.length >= HAND_MAX) {
      s.grave.push(inst);
      await this.hooks.burn(s, inst);
      await this.hooks.log(`${s.name} a trop d'arguments en tête et oublie ${CARD[inst.id].name}.`);
      return null;
    }
    s.hand.push(inst);
    if (!silent) await this.hooks.draw(s, inst);
    return inst;
  }

  async beginTurn(s) {
    if (this.over) return;
    this.turn++;
    this.current = s;
    s.maxMana = Math.min(s.maxMana + 1, MANA_CAP);
    s.mana = s.maxMana;
    s.tax = s.pendingTax; s.pendingTax = 0;
    s.playedThisTurn = 0;
    s.lastFamily = null;
    await this.hooks.turn(s);
    // Postures
    for (const p of [...s.postures]) {
      if (this.over) return;
      await this.hooks.posture(s, p);
      await this.damage(s, this.foe(s), p.n, { noBonus: true });
      p.turns--;
    }
    s.postures = s.postures.filter(p => p.turns > 0);
    if (this.over) return;
    if (s.silenced) {
      s.silenced = false;
      await this.hooks.log(`${s.name} est réduit au silence et ne pioche pas.`);
    } else {
      await this.draw(s);
    }
    this.hooks.update();
  }

  async endTurn(s) {
    s.tax = 0;
    this.current = null;
    this.hooks.update();
  }

  async play(s, inst) {
    if (!this.canPlay(s, inst)) return false;
    const card = CARD[inst.id];
    s.mana -= this.cost(s, inst);
    if (!card.ops.some(o => o.op === 'discount')) s.discount = 0;
    s.hand = s.hand.filter(c => c !== inst);
    s.grave.push(inst);
    s.playedThisTurn++;
    // Élément de langage : la carte reviendra en main
    const keep = s.retain > 0 && !card.ops.some(o => o.op === 'retain');
    if (keep) s.retain--;
    this.hooks.update();
    await this.hooks.play(s, inst);
    const prev = s.prevCardId;
    this.bonus = 0;
    const offensive = card.ops.some(o => OFFENSIVE.includes(o.op));
    if (offensive && s.buff) { this.bonus = s.buff; s.buff = 0; }
    // Enchaînement : même famille que la carte précédente du tour => +1
    if (offensive && s.lastFamily === card.family) {
      this.bonus += 1;
      await this.hooks.combo(s, card);
    }
    s.lastFamily = card.family;
    const dealt = await this.runOps(s, card, prev, 0);
    if (offensive) s.lastDmg = dealt;
    s.prevCardId = card.id;
    this.bonus = 0;
    if (keep && !this.over && s.grave.includes(inst)) {
      s.grave = s.grave.filter(c => c !== inst);
      if (s.hand.length < HAND_MAX) {
        s.hand.push(inst);
        await this.hooks.log(`${card.name} revient dans la main de ${s.name}. Ça resservira.`);
      }
    }
    this.hooks.update();
    return true;
  }

  async runOps(s, card, prev, depth) {
    const f = this.foe(s);
    let dealt = 0;
    for (const o of card.ops) {
      if (this.over) break;
      switch (o.op) {
        case 'dmg': dealt += await this.damage(s, f, o.n); break;
        case 'hits': for (let i = 0; i < o.times && !this.over; i++) dealt += await this.damage(s, f, o.n); break;
        case 'handDmg': dealt += await this.damage(s, f, Math.min(o.max, f.hand.length)); break;
        case 'mirror': dealt += await this.damage(s, f, Math.max(o.min || 0, f.lastDmg)); break;
        case 'self': await this.addReno(s, o.n, s); break;
        case 'both':
          dealt += await this.damage(s, f, o.n);
          if (!this.over) await this.damage(s, s, o.self, { noBonus: true, noReflect: true });
          break;
        case 'sunk': dealt += await this.damage(s, f, o.n + Math.floor(s.reno / o.per)); break;
        case 'combo': dealt += await this.damage(s, f, o.n + (s.playedThisTurn > 1 ? o.bonus : 0)); break;
        case 'retain': s.retain += o.n; await this.hooks.log(`${s.name} garde ses ${o.n > 1 ? `${o.n} prochains arguments` : 'prochain argument'} sous le coude.`); break;
        case 'reflect': s.reflect += o.n; await this.hooks.log(`${s.name} renverse la charge de la preuve : la prochaine attaque sera renvoyée.`); break;
        case 'discount': s.discount += o.n; await this.hooks.log(`La prochaine carte de ${s.name} coûte ${o.n} de moins.`); break;
        case 'steal': {
          for (let i = 0; i < o.n && f.hand.length; i++) {
            const [inst] = f.hand.splice(Math.floor(Math.random() * f.hand.length), 1);
            if (s.hand.length < HAND_MAX) { s.hand.push(inst); await this.hooks.log(`${s.name} s'approprie « ${CARD[inst.id].name} » de ${f.name}.`); }
            else { f.grave.push(inst); await this.hooks.discard(f, inst); }
          }
          break;
        }
        case 'scry': {
          const top = s.deck.slice(-o.n);
          if (!top.length) { await this.hooks.log(`${s.name} vise… mais n'a plus rien à viser.`); break; }
          let pick = s.ai ? bestTutor(top) : await this.hooks.chooseTutor(s, top, 'Tireur d\'élite : gardez une carte, les autres vont sous la pile');
          if (!pick || !top.includes(pick)) pick = bestTutor(top);
          s.deck = s.deck.filter(c => !top.includes(c));
          s.deck.unshift(...top.filter(c => c !== pick));
          if (s.hand.length < HAND_MAX) { s.hand.push(pick); await this.hooks.draw(s, pick, true); }
          else { s.grave.push(pick); await this.hooks.burn(s, pick); }
          break;
        }
        case 'recall': {
          const opts = s.grave.filter(c => !CARD[c.id].ops.some(x => x.op === 'recall'));
          if (!opts.length) { await this.hooks.log(`${s.name} cherche un ancien argument… aucun n'a survécu.`); break; }
          let pick = s.ai ? bestTutor(opts) : await this.hooks.chooseTutor(s, opts, 'Défausse : récupérez un argument qui a « survécu »');
          if (!pick || !opts.includes(pick)) pick = bestTutor(opts);
          s.grave = s.grave.filter(c => c !== pick);
          if (s.hand.length < HAND_MAX) { s.hand.push(pick); await this.hooks.draw(s, pick, true); }
          break;
        }
        case 'heal': {
          const n = Math.min(o.n, s.reno);
          s.reno -= n;
          await this.hooks.heal(s, n);
          break;
        }
        case 'shield': s.shield += o.n; await this.hooks.shield(s, o.n); break;
        case 'draw': for (let i = 0; i < o.n; i++) await this.draw(s); break;
        case 'tutor': {
          const opts = s.deck.filter(c => !o.family || CARD[c.id].family === o.family);
          if (!opts.length) { await this.hooks.log(`${s.name} cherche un argument… mais n'en trouve aucun.`); break; }
          let pick = s.ai ? bestTutor(opts) : await this.hooks.chooseTutor(s, opts);
          if (!pick || !opts.includes(pick)) pick = bestTutor(opts);
          s.deck = s.deck.filter(c => c !== pick);
          shuffle(s.deck);
          if (s.hand.length >= HAND_MAX) { s.grave.push(pick); await this.hooks.burn(s, pick); }
          else { s.hand.push(pick); await this.hooks.draw(s, pick, true); }
          break;
        }
        case 'discard':
          for (let i = 0; i < o.n && f.hand.length; i++) {
            const idx = Math.floor(Math.random() * f.hand.length);
            const [inst] = f.hand.splice(idx, 1);
            f.grave.push(inst);
            await this.hooks.discard(f, inst);
          }
          break;
        case 'buff': s.buff += o.n; await this.hooks.log(`${s.name} prépare son prochain sophisme (+${o.n}).`); break;
        case 'tax': f.pendingTax += o.n; await this.hooks.log(`Les cartes de ${f.name} coûteront +${o.n} au prochain tour.`); break;
        case 'mana': s.mana += o.n; await this.hooks.log(`${s.name} gagne ${o.n} Mauvaise foi.`); break;
        case 'dot': s.postures.push({ name: card.name, n: o.n, turns: o.turns, id: card.id }); await this.hooks.log(`${s.name} adopte une posture : ${card.name}.`); break;
        case 'echo': {
          const pc = prev && CARD[prev];
          if (!pc || depth > 0 || pc.ops.some(x => x.op === 'echo')) {
            await this.hooks.log('Le raisonnement tourne en rond… littéralement. Rien ne se passe.');
          } else {
            await this.hooks.log(`${s.name} reformule : ${pc.name} !`);
            dealt += await this.runOps(s, pc, null, depth + 1);
          }
          break;
        }
        case 'silence': f.silenced = true; await this.hooks.log(`${f.name} ne piochera pas au prochain tour.`); break;
        case 'cleanse':
          f.shield = 0; f.postures = []; f.buff = 0; f.reflect = 0; f.retain = 0;
          await this.hooks.log(`L'Aplomb et les postures de ${f.name} s'effondrent.`);
          break;
      }
      this.hooks.update();
    }
    return dealt;
  }

  async damage(src, tgt, n, { noBonus = false, noReflect = false } = {}) {
    if (this.over) return 0;
    if (!noBonus && this.bonus) { n += this.bonus; this.bonus = 0; }
    if (!noReflect && tgt.reflect > 0 && src !== tgt && n > 0) {
      tgt.reflect--;
      await this.hooks.log(`${tgt.name} renvoie l'attaque : « Prouve-le d'abord ! »`);
      return this.damage(tgt, src, n, { noBonus: true, noReflect: true });
    }
    const absorbed = Math.min(tgt.shield, n);
    tgt.shield -= absorbed;
    const rest = n - absorbed;
    tgt.reno = Math.min(MAX_RENO, tgt.reno + rest);
    await this.hooks.hit(tgt, rest, absorbed, src);
    this.check();
    return n;
  }

  async addReno(s, n, _src) {
    s.reno = Math.min(MAX_RENO, s.reno + n);
    await this.hooks.hit(s, n, 0, null);
    this.check();
  }

  check() {
    if (this.over) return;
    for (const s of [this.p, this.o]) {
      if (s.reno >= MAX_RENO) {
        this.over = { loser: s, winner: this.foe(s) };
        this.hooks.end(this.over);
        return;
      }
    }
  }
}

function bestTutor(opts) {
  return opts.reduce((a, b) => (CARD[b.id].cost > CARD[a.id].cost ? b : a));
}
