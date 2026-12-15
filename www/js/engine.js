// Moteur de débat, indépendant du DOM (testable en Node).
import { CARD, BEATS, RIPOSTE_BONUS, figureFor, COUP_BAS_SELF } from './data/cards.js';

export const MAX_RENO = 25;
export const START_MANA = 1;   // Mauvaise foi max avant le premier tour (le 1er tour en donne donc 2)
export const OVERTIME = 22;    // demi-tours avant la « fin d'émission » (pression croissante)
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
    reno: 0, shield: 0, mana: 0, maxMana: START_MANA,
    buff: 0, tax: 0, pendingTax: 0, silenced: false, fatigue: 0,
    postures: [], prevCardId: null, lastDmg: 0, playedThisTurn: 0,
    retain: 0, reflect: 0, discount: 0, lastFamily: null,
    counter: 0, gagNext: false, muted: false, recycle: null,
    lastCardFamily: null, familiesThisTurn: [], figuresThisTurn: [],
  };
}

const noop = async () => {};
const HOOKS = ['play', 'hit', 'heal', 'shield', 'draw', 'discard', 'burn', 'log', 'update', 'end', 'posture', 'chooseTutor', 'turn', 'combo', 'counter', 'muted', 'event', 'riposte', 'figure', 'mill', 'overtime'];

// Rebondissements de plateau : annoncés par le modérateur, ils touchent les deux débatteurs.
export const EVENTS = [
  { id: 'pub', title: 'Coupure pub', text: "On marque une courte pause publicitaire. Profitez-en pour trouver de nouveaux arguments : chacun pioche une carte." },
  { id: 'factcheck', title: 'Fact-checking en direct', text: "Notre cellule de vérification a épluché vos propos. Chacun perd un argument au hasard. Ne me remerciez pas." },
  { id: 'siffle', title: 'Le public siffle le favori', text: "Le public n'aime pas ceux qui mènent trop facilement. Celui qui renonce le moins prend 2 points de Renoncement." },
  { id: 'question', title: 'Question du public', text: "Une question du public ! Elle n'a aucun rapport avec le sujet. Chacun gagne 2 Aplomb en faisant semblant d'y répondre." },
  { id: 'sondage', title: 'Sondage express', text: "Notre sondage en direct donne… un réflexe de compassion pour le plus mal en point : −3 Renoncement pour lui." },
  { id: 'prompteur', title: 'Panne de prompteur', text: "Le prompteur est tombé en panne. Improvisez ! La prochaine carte de chacun coûte 1 de moins." },
  { id: 'clash', title: 'Le producteur veut du clash', text: "On me dit dans l'oreillette que l'audience baisse. Le prochain sophisme de chacun inflige +2. Allez-y franchement." },
];
export const EVENT_EVERY = 6; // tous les 3 tours complets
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
  canPlay(s, inst) { return !this.over && this.current === s && !s.muted && this.cost(s, inst) <= s.mana; }

  async setup(first) {
    for (let i = 0; i < START_HAND; i++) { await this.draw(this.p, true); await this.draw(this.o, true); }
    await this.draw(this.foe(first), true); // compensation pour le second joueur
    this.hooks.update();
  }

  async draw(s, silent = false) {
    if (!s.deck.length && s.grave.length) {
      // Rabâcher : on ressort ses vieux arguments, mais le public les a déjà entendus
      s.reshuffles = (s.reshuffles || 0) + 1;
      s.deck = shuffle(s.grave.splice(0));
      const pen = 2 * s.reshuffles;
      await this.hooks.log(`${s.name} n'a plus rien de neuf et ressort ses vieux arguments (+${pen} Renoncement). Le public soupire.`);
      await this.addReno(s, pen, null);
      if (this.over) return null;
    }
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
    s.familiesThisTurn = []; s.figuresThisTurn = [];
    await this.hooks.turn(s);
    if (this.turn > 1 && this.turn % EVENT_EVERY === 1 && this.turn < OVERTIME) await this.event();
    if (this.over) return;
    // Fin d'émission : la régie s'impatiente, le Renoncement monte de plus en plus vite
    if (this.turn > OVERTIME) {
      const n = this.turn - OVERTIME;
      await this.hooks.overtime(s, n, this.turn === OVERTIME + 1);
      await this.addReno(s, n, null);
      if (this.over) return;
    }
    // Rumeurs (Bobards) : elles coûtent tant qu'on ne les a pas démenties
    const rumors = s.hand.filter(c => CARD[c.id].ops.some(o => o.op === 'rumeur')).length;
    if (rumors) {
      await this.hooks.log(`La rumeur enfle : ${s.name} traîne ${rumors} bobard${rumors > 1 ? 's' : ''} non démenti${rumors > 1 ? 's' : ''} (+${rumors}).`);
      await this.addReno(s, rumors, null);
      if (this.over) return;
    }
    if (s.gagNext) {
      s.gagNext = false; s.muted = true;
      await this.hooks.muted(s);
    }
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
    s.muted = false;
    this.current = null;
    this.hooks.update();
  }

  async play(s, inst) {
    if (!this.canPlay(s, inst)) return false;
    const card = CARD[inst.id];
    s.mana -= this.cost(s, inst);
    if (!card.ops.some(o => o.op === 'discount')) s.discount = 0;
    s.hand = s.hand.filter(c => c !== inst);
    if (!card.token) s.grave.push(inst); // un bobard démenti disparaît
    s.playedThisTurn++;
    const f = this.foe(s);
    // Appel à la culpabilité : l'adversaire retourne les effets de cette carte
    if (f.counter > 0 && !card.token && !card.ops.some(o => o.op === 'counter')) {
      f.counter--;
      this.hooks.update();
      await this.hooks.play(s, inst);
      await this.hooks.counter(f, s, card);
      this.bonus = 0;
      s.lastFamily = card.family;
      s.lastCardFamily = card.family;
      s.prevCardId = card.id;
      await this.runOps(f, card, null, 1);
      this.bonus = 0;
      this.hooks.update();
      return true;
    }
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
    // Riposte : votre technique bat celle du dernier argument adverse
    let riposte = false;
    if (!card.token && f.lastCardFamily && BEATS[card.family] === f.lastCardFamily) {
      riposte = true;
      await this.hooks.riposte(s, card, f.lastCardFamily);
      f.lastCardFamily = null;
      if (offensive) this.bonus += RIPOSTE_BONUS;
    }
    if (!card.token) s.lastCardFamily = card.family;
    const dealt = await this.runOps(s, card, prev, 0);
    if (offensive) s.lastDmg = dealt;
    this.bonus = 0;
    if (riposte && !offensive && !this.over) { s.shield += RIPOSTE_BONUS; await this.hooks.shield(s, RIPOSTE_BONUS); }
    // Figure : deux techniques complémentaires dans le même tour
    if (!card.token && card.family !== 'philo' && !this.over) {
      const fig = s.familiesThisTurn.map(g => figureFor(card.family, g)).find(x => x && !s.figuresThisTurn.includes(x.id));
      if (fig) {
        s.figuresThisTurn.push(fig.id);
        await this.hooks.figure(s, fig);
        await this.runOps(s, { name: fig.name, id: card.id, ops: fig.ops }, null, 1);
        this.bonus = 0;
      }
      if (!s.familiesThisTurn.includes(card.family)) s.familiesThisTurn.push(card.family);
    }
    s.prevCardId = card.id;
    this.bonus = 0;
    // Coup bas : ça éclabousse
    if (card.coupBas && !this.over) {
      await this.hooks.log(`Coup bas ! Le public a vu : ${s.name} y laisse un peu de crédibilité (+${COUP_BAS_SELF}).`);
      await this.addReno(s, COUP_BAS_SELF, s);
    }
    // Ça, c'est un argument ! : la carte d'Autorité retourne dans la pioche
    if (!keep && s.recycle && s.recycle.n > 0 && card.family === s.recycle.family && !card.ops.some(o => o.op === 'recycle') && s.grave.includes(inst) && !this.over) {
      s.recycle.n--;
      if (!s.recycle.n) s.recycle = null;
      s.grave = s.grave.filter(c => c !== inst);
      s.deck.splice(Math.floor(Math.random() * (s.deck.length + 1)), 0, inst);
      await this.hooks.log(`« ${card.name} » retourne dans la bibliothèque de ${s.name}. Ça, c'est un argument : il resservira.`);
    }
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
            else { f.grave.push(inst); await this.hooks.discard(f, inst); await this.streisand(f, s, inst); }
          }
          break;
        }
        case 'scry': {
          const top = s.deck.slice(-o.n);
          if (!top.length) { await this.hooks.log(`${s.name} vise… mais n'a plus rien à viser.`); break; }
          const title = o.discard ? 'Sur le bout de la langue : gardez une carte, l\'autre est oubliée' : 'Tireur d\'élite : gardez une carte, les autres vont sous la pile';
          let pick = s.ai ? bestTutor(top) : await this.hooks.chooseTutor(s, top, title);
          if (!pick || !top.includes(pick)) pick = bestTutor(top);
          s.deck = s.deck.filter(c => !top.includes(c));
          if (o.discard) {
            for (const c of top) if (c !== pick) { s.grave.push(c); await this.hooks.log(`${s.name} oublie « ${CARD[c.id].name} ». Ça lui reviendra. Ou pas.`); }
          } else s.deck.unshift(...top.filter(c => c !== pick));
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
          if (this.turn > OVERTIME) { await this.hooks.log("Fin d'émission : plus le temps de se justifier, aucun soin."); break; }
          const n = Math.min(o.n, s.reno);
          s.reno -= n;
          await this.hooks.heal(s, n);
          break;
        }
        case 'shield':
          if (this.turn > OVERTIME) { await this.hooks.log("Fin d'émission : l'Aplomb ne prend plus."); break; }
          s.shield += o.n; await this.hooks.shield(s, o.n); break;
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
          for (let i = 0; i < o.n && f.hand.length && !this.over; i++) {
            const idx = Math.floor(Math.random() * f.hand.length);
            const [inst] = f.hand.splice(idx, 1);
            if (!CARD[inst.id].token) f.grave.push(inst);
            await this.hooks.discard(f, inst);
            await this.streisand(f, s, inst);
          }
          break;
        case 'counter': s.counter += o.n; await this.hooks.log(`${s.name} prend un air profondément blessé : le prochain argument de ${f.name} se retournera contre lui.`); break;
        case 'gag': f.gagNext = true; await this.hooks.log(`${s.name} monopolise la parole : ${f.name} ne pourra rien jouer au prochain tour.`); break;
        case 'recycle': s.recycle = { family: o.family, n: (s.recycle?.family === o.family ? s.recycle.n : 0) + o.n }; await this.hooks.log(`La prochaine carte S'abriter de ${s.name} retournera dans sa bibliothèque.`); break;
        case 'bobard': {
          let k = 0;
          for (let i = 0; i < o.n; i++) if (f.hand.length < HAND_MAX) { f.hand.push({ uid: ++uidc, id: 'bobard' }); k++; }
          if (k) await this.hooks.log(`${s.name} lance ${k} bobard${k > 1 ? 's' : ''}. ${f.name} va devoir démentir… et ça coûte cher.`);
          break;
        }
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
        case 'mill': {
          // Les arguments meulés sont oubliés pour de bon (pas de défausse, pas de remélange)
          const milled = f.deck.splice(Math.max(0, f.deck.length - o.n));
          await this.hooks.mill(f, milled);
          break;
        }
        case 'breach':
          if (f.shield) { f.shield = 0; await this.hooks.log(`L'Aplomb de ${f.name} s'effondre.`); }
          break;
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

  // Effet Streisand : défausser cette carte de force se retourne contre le censeur
  async streisand(owner, censor, inst) {
    const st = CARD[inst.id].ops.find(o => o.op === 'streisand');
    if (!st || this.over || owner === censor) return;
    await this.hooks.log(`Effet Streisand ! En voulant faire taire « ${CARD[inst.id].name} », ${censor.name} lui fait une publicité monstre.`);
    await this.damage(owner, censor, st.n, { noBonus: true, noReflect: true });
  }

  async event() {
    const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    await this.hooks.event(ev);
    const both = [this.p, this.o];
    switch (ev.id) {
      case 'pub': for (const s of both) await this.draw(s); break;
      case 'factcheck':
        for (const s of both) if (s.hand.length) {
          const [inst] = s.hand.splice(Math.floor(Math.random() * s.hand.length), 1);
          if (!CARD[inst.id].token) s.grave.push(inst);
          await this.hooks.discard(s, inst);
        }
        break;
      case 'siffle': {
        const [a, b] = both;
        if (a.reno === b.reno) { for (const s of both) await this.addReno(s, 1, null); }
        else await this.addReno(a.reno < b.reno ? a : b, 2, null);
        break;
      }
      case 'question': for (const s of both) { s.shield += 2; await this.hooks.shield(s, 2); } break;
      case 'sondage': {
        const [a, b] = both;
        const t = a.reno === b.reno ? null : a.reno > b.reno ? a : b;
        if (t) { const n = Math.min(3, t.reno); t.reno -= n; await this.hooks.heal(t, n); }
        else for (const s of both) { const n = Math.min(1, s.reno); s.reno -= n; await this.hooks.heal(s, n); }
        break;
      }
      case 'prompteur': for (const s of both) s.discount += 1; break;
      case 'clash': for (const s of both) s.buff += 2; break;
    }
    this.hooks.update();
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
