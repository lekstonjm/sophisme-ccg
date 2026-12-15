// Sélection du débat + écran de combat façon « prétoire ».
import { CARD, DECK_SIZE, COUP_BAS_MAX, coupBasCount, FAMILIES, isOffensive, BEATS, BEATEN_BY, FIGURES, figureFor } from './data/cards.js';
import { OPPONENTS, OPP } from './data/opponents.js';
import { TOPICS, fillQuote, cardLine, pickFresh, pick } from './data/topics.js';
import { SHOUTS, OUCH, MOD_INTRO, MOD_START, MOD_REMARKS, CONCEDE, PASS, HIT_REACTIONS, STANCE_OPP, STANCE_P, EVENT_INTRO, KO, MUTED, OVERTIME_LINES } from './data/lines.js';
import { legendHTML, ICONS } from './help.js';
import { Engine, makeSide, MAX_RENO, START_MANA } from './engine.js';
import { aiTurn } from './ai.js';
import { state, save, owned, addCard } from './state.js';
import { app, topbar, modal, toast, sleep, addCoins } from './ui.js';
import { cardHTML, esc } from './cardview.js';
import { portrait, PHILOSOPHERS } from './portraits.js';
import { sfx } from './audio.js';

const unlocked = i => i === 0 || !!state.beaten[OPPONENTS[i - 1].id];
export const avatarId = () => state.avatar || 'protagoras';
const MOD = { id: 'mod', name: 'Voltaire (modérateur)' };

// ---------------------------------------------------------------- Sélection
export function renderDebateSelect() {
  app().innerHTML = `${topbar('Choisir un débat')}
  <main class="select">
    <p class="lead">Choisissez votre contradicteur. Personne ne changera d'avis, mais quelqu'un finira par renoncer.</p>
    <div class="opps">
      ${OPPONENTS.map((o, i) => {
        const self = o.portrait === avatarId();
        const ok = unlocked(i) && !self;
        const wins = state.beaten[o.id] || 0;
        return `<button class="opp ${ok ? '' : 'locked'}" data-o="${o.id}" ${ok ? '' : 'disabled'}>
          <div class="opp-portrait">${ok || self ? portrait(o.portrait, 'smug') : '<span>🔒</span>'}</div>
          <div class="opp-info"><b>${ok || self ? o.name : '???'}</b><small>${ok ? o.title : self ? "C'est vous ! Débattre contre soi-même, c'est de la dialectique hégélienne. Changez d'avatar." : `Battez ${OPPONENTS[i - 1].name} pour débloquer`}</small>
          ${ok ? `<span class="opp-style">${styleLabel(o.style)}</span>` : ''}
          ${ok ? `<span class="opp-meta">Niveau ${i + 1} · gain ${o.reward} 🪙 ${wins ? `· ${wins} victoire(s)` : ''}${o.unlockCard && !wins ? ` · 🎁 carte « ${CARD[o.unlockCard].name} »` : ''}</span>` : ''}</div>
        </button>`;
      }).join('')}
    </div>
  </main>`;
  app().querySelectorAll('.opp:not(.locked)').forEach(b => b.onclick = () => chooseTopic(b.dataset.o));
}

function styleLabel(style) {
  const fig = FIGURES.find(f => f.id === style);
  if (fig) return `Style : <b>${fig.name}</b> ${fig.fams.map(f => FAMILIES[f].icon).join('')} — contrez avec ${[...new Set(fig.fams.map(f => BEATEN_BY[f]))].map(f => `${FAMILIES[f].icon} ${FAMILIES[f].label}`).join(' et ')}`;
  if (FAMILIES[style]) return `Style : <b>${FAMILIES[style].label}</b> ${FAMILIES[style].icon} pur — contrez avec ${FAMILIES[BEATEN_BY[style]].icon} ${FAMILIES[BEATEN_BY[style]].label}`;
  return 'Style : <b>toutes les techniques</b>. Bonne chance.';
}

async function chooseTopic(oppId) {
  if (state.deck.length !== DECK_SIZE) {
    const go = await modal(`<p>Votre deck contient <b>${state.deck.length}/${DECK_SIZE}</b> cartes. On ne part pas débattre sans un minimum de mauvaise foi.</p>`,
      [{ label: 'Annuler', value: false }, { label: 'Construire mon deck', cls: 'primary', value: true }]);
    if (go) location.hash = '#collection';
    return;
  }
  if (coupBasCount(state.deck) > COUP_BAS_MAX) {
    const go = await modal(`<p>Votre deck contient <b>${coupBasCount(state.deck)} Coups bas</b> 🥊 (maximum ${COUP_BAS_MAX}). Même Voltaire refuse de vous inviter.</p>`,
      [{ label: 'Annuler', value: false }, { label: 'Corriger mon deck', cls: 'primary', value: true }]);
    if (go) location.hash = '#collection';
    return;
  }
  const p = modal(`<h2>Sujet du débat</h2><div class="topics">
      <button class="topic rnd" data-t="random">🎲 Au hasard <small>(comme les opinions de Diogène sur l'hygiène)</small></button>
      ${TOPICS.map(t => `<button class="topic" data-t="${t.id}">${esc(t.question)}</button>`).join('')}</div>`, [], { cls: 'wide' });
  const wrap = document.querySelector('.modal-wrap:last-child');
  wrap.querySelectorAll('.topic').forEach(b => b.onclick = () => { sfx.click(); wrap._close(b.dataset.t); });
  const v = await p;
  if (!v) return;
  const topic = v === 'random' ? pick(TOPICS) : TOPICS.find(x => x.id === v);
  const pour = Math.random() < 0.5;
  await modal(`<h2>Tirage au sort de vos convictions…</h2>
    <p class="q">${esc(topic.question)}</p>
    <div class="stance-roll">Vous défendrez :<b>« ${esc(pour ? topic.pour : topic.contre)} »</b></div>
    <p class="small">Vos convictions personnelles n'ont strictement aucune importance. Comme dans la vraie vie.</p>`,
  [{ label: 'Entrer dans l\'arène', cls: 'primary', value: true }], { closable: false });
  startBattle(oppId, topic, pour);
}

// ---------------------------------------------------------------- Combat
let B = null; // état d'affichage du combat courant

export function startBattle(oppId, topic, pour) {
  const opp = OPP[oppId];
  const P = makeSide({ id: 'p', name: PHILOSOPHERS[avatarId()], deckIds: state.deck, pour });
  const O = makeSide({ id: 'o', name: opp.name, deckIds: opp.deck, pour: !pour, ai: true });
  O.shield = opp.shield || 0;
  O.maxMana = START_MANA + (opp.edge || 0); // l'expérience : un peu plus de Mauvaise foi d'entrée
  B = { opp, topic, P, O, busy: true, selected: null, log: [], ended: false, caps: {} };
  P.foeId = 'o'; O.foeId = 'p';
  const e = new Engine(P, O, hooks());
  B.e = e;
  location.hash = '#battle';
  renderBattleShell();
  intro();
}

export function battleActive() { return !!B && !B.ended; }
export async function confirmQuit() {
  if (await modal('<p>Abandonner le débat ? Vous concéderez sans être convaincu, ce qui est la tradition.</p>', [{ label: 'Continuer', value: false }, { label: 'Abandonner', cls: 'danger', value: true }])) {
    if (!B || B.ended) return;
    B.e.over = { loser: B.P, winner: B.O };
    finish();
  }
}

function renderBattleShell() {
  const { opp, topic } = B;
  app().innerHTML = `<div class="battle">
    <div class="hud hud-o" id="hud-o"></div>
    <div class="stage" id="stage">
      <div class="topic-banner">⚖️ ${esc(topic.question)}</div>
      <div class="stage-bg" id="stage-bg"></div>
      <div class="speedlines" id="speedlines"></div>
      <div class="actor" id="actor"></div>
      <div class="desk"></div>
      <div class="played" id="played"></div>
      <div class="shout" id="shout"></div>
      <div class="floaters" id="floaters"></div>
      <div class="cutin" id="cutin"></div>
      <div class="sfx-text" id="sfx-text"></div>
      <div class="ticker" id="ticker"></div>
      <div class="textbox hidden" id="textbox"><div class="nameplate" id="nameplate"></div><div class="tb-text" id="tbtext"></div><div class="tb-next">▼</div></div>
      <div class="stage-tools">
        <button class="btn-icon" id="b-log" title="Journal">📜</button>
        <button class="btn-icon" id="b-fast" title="Rythme de lecture">${READING[readingMode()].icon}</button>
        <button class="btn-icon" id="b-help" title="Légende des icônes">❔</button>
        <button class="btn-icon" id="b-quit" title="Abandonner">🏳️</button>
      </div>
    </div>
    <div class="hud hud-p" id="hud-p"></div>
    <div class="hand-wrap">
      <div class="hand" id="hand"></div>
      <button class="btn end-turn" id="end-turn" disabled>Fin du tour</button>
    </div>
  </div>`;
  document.getElementById('end-turn').onclick = onEndTurn;
  document.getElementById('b-log').onclick = () => modal(`<h2>Journal du débat</h2><ol class="log">${B.log.map(l => `<li>${l}</li>`).join('')}</ol>`, [{ label: 'Fermer', value: null }], { cls: 'wide' });
  document.getElementById('b-fast').onclick = ev => {
    ev.stopPropagation();
    const keys = Object.keys(READING);
    state.reading = keys[(keys.indexOf(readingMode()) + 1) % keys.length];
    save();
    ev.currentTarget.textContent = READING[state.reading].icon;
    toast(`${READING[state.reading].icon} ${READING[state.reading].label}`);
  };
  document.getElementById('b-help').onclick = ev => { ev.stopPropagation(); modal(`<h2>Légende</h2>${legendHTML()}`, [{ label: 'Compris', value: null }], { cls: 'wide' }); };
  document.getElementById('hud-o').onclick = () => explainSide(B.O);
  document.getElementById('hud-p').onclick = () => explainSide(B.P);
  document.getElementById('b-quit').onclick = confirmQuit;
  document.getElementById('stage').addEventListener('click', () => advance && advance());
  renderHud();
  renderHand();
}

// ----- Rythme de lecture -----
export const READING = {
  slow: { icon: '🐢', label: 'Lecture posée : on prend le temps de savourer chaque réplique.', type: 30, wait: t => Math.min(12000, 2600 + t.length * 60), pause: 1400 },
  normal: { icon: '▶️', label: 'Lecture normale.', type: 24, wait: t => Math.min(8000, 1700 + t.length * 42), pause: 1000 },
  fast: { icon: '⏩', label: 'Lecture rapide : pour les débatteurs pressés.', type: 8, wait: t => Math.min(2200, 500 + t.length * 10), pause: 350 },
  manual: { icon: '👆', label: 'Lecture manuelle : touchez la scène pour passer à la suite.', type: 24, wait: null, pause: 700 },
};
export const readingMode = () => (READING[state.reading] ? state.reading : state.fast ? 'fast' : 'normal');
const R = () => READING[readingMode()];

// ----- Dialogue (machine à écrire) -----
let advance = null;
function setActor(who, expr = 'normal') {
  const actor = document.getElementById('actor');
  const bg = document.getElementById('stage-bg');
  if (!actor) return;
  const side = who === 'mod' ? 'mod' : who.id;
  const html = who === 'mod' ? portrait('voltaire', expr === 'normal' ? 'smug' : expr) : portrait(who.id === 'p' ? avatarId() : B.opp.portrait, expr);
  if (actor.dataset.side !== side) {
    actor.className = `actor enter-${side === 'p' ? 'left' : 'right'}`;
    void actor.offsetWidth;
  }
  actor.dataset.side = side;
  actor.innerHTML = html;
  bg.className = `stage-bg side-${side}`;
}

async function say(who, text, { expr = 'normal', voice } = {}) {
  if (!document.getElementById('textbox')) return;
  setActor(who, expr);
  const tb = document.getElementById('textbox');
  tb.classList.remove('hidden');
  tb.classList.toggle('mod', who === 'mod');
  document.getElementById('nameplate').textContent = who === 'mod' ? MOD.name : who.name;
  const out = document.getElementById('tbtext');
  out.textContent = '';
  const pitch = voice || (who === 'mod' ? 170 : who.id === 'p' ? 220 : B.opp.voice);
  let skip = false;
  advance = () => { skip = true; };
  const step = R().type;
  for (let i = 0; i < text.length && !skip; i++) {
    out.textContent = text.slice(0, i + 1);
    if (i % 3 === 0 && /\S/.test(text[i])) sfx.blip(pitch);
    await new Promise(r => setTimeout(r, '.!?,…'.includes(text[i]) ? step * 5 : step));
  }
  out.textContent = text;
  tb.classList.add('done');
  tb.classList.toggle('manual', !R().wait);
  await new Promise(r => {
    const t = R().wait ? setTimeout(r, R().wait(text)) : null;
    advance = () => { clearTimeout(t); r(); };
  });
  tb.classList.remove('done', 'manual');
  advance = null;
}

function shoutFor(s, c) {
  const legend = c.rarity === 'L';
  const big = c.ops.some(o => (o.op === 'dmg' && o.n >= 4) || o.op === 'hits' || o.op === 'both');
  // On ne crie pas à chaque carte : première carte du tour, légendaires et gros coups, sinon de temps en temps.
  if (!legend && !big && s.playedThisTurn > 1 && Math.random() > 0.3) return null;
  if (SHOUTS.specific[c.id] && Math.random() < 0.6) return pickFresh(`shout:${c.id}`, SHOUTS.specific[c.id]);
  const kind = legend ? 'legend' : c.ops.some(o => o.op === 'both') ? 'both' : isOffensive(c) ? 'attack' : 'defense';
  return pickFresh(`shout:${kind}`, SHOUTS[kind]);
}

async function shout(text) {
  const el = document.getElementById('shout');
  if (!el || !text) return;
  el.innerHTML = `<div class="bubble ${text.length > 16 ? 'long' : ''}"><span>${text}</span></div>`;
  el.className = 'shout show';
  document.getElementById('stage').classList.add('shake', 'speed');
  sfx.shout();
  await sleep(750);
  el.className = 'shout';
  document.getElementById('stage')?.classList.remove('shake', 'speed');
}

// Coupure façon « attaque spéciale » : bandeau en diagonale, gros plan sur le regard.
async function cutin(s, c) {
  const el = document.getElementById('cutin');
  if (!el) return;
  const pid = s.id === 'p' ? avatarId() : B.opp.portrait;
  el.innerHTML = `<div class="cutin-band ${s.id === 'p' ? 'from-left' : 'from-right'}">
      <div class="cutin-eyes">${portrait(pid, 'angry')}</div>
      <div class="cutin-txt"><small>${esc(s.name)}</small>${esc(c.name.split(' — ')[1] || c.name)}</div></div>`;
  el.className = 'cutin show';
  document.getElementById('stage')?.classList.add('speed');
  sfx.shout();
  await sleep(1300);
  el.className = 'cutin';
  document.getElementById('stage')?.classList.remove('speed');
}

const ONO = ['BAM !', 'VLAN !', 'PAF !', 'KRAK !', 'BOUM !', 'TCHAC !', 'SHBAM !'];
function onomatopoeia(n) {
  const el = document.getElementById('sfx-text');
  if (!el) return;
  el.textContent = n >= 6 ? 'KA-BOOOM !!' : pick(ONO);
  el.style.setProperty('--rot', `${Math.round(Math.random() * 30 - 15)}deg`);
  el.style.setProperty('--x', `${Math.round(10 + Math.random() * 50)}%`);
  el.className = `sfx-text show ${n >= 4 ? 'big' : ''}`;
  setTimeout(() => { el.className = 'sfx-text'; }, 700);
}

function float(sideId, text, cls) {
  const hud = document.getElementById(`hud-${sideId}`);
  if (!hud) return;
  const f = document.createElement('div');
  f.className = `float ${cls}`;
  f.textContent = text;
  hud.appendChild(f);
  setTimeout(() => f.remove(), 1400);
}

function ticker(msg) {
  B.log.push(msg);
  const t = document.getElementById('ticker');
  if (!t) return;
  const d = document.createElement('div');
  d.innerHTML = msg;
  t.appendChild(d);
  setTimeout(() => d.remove(), 3200);
}

// ----- Hooks moteur -----
function hooks() {
  return {
    update: () => { renderHud(); renderHand(); },
    turn: async s => {
      ticker(s.id === 'p' ? '<b>— Votre tour —</b>' : `<b>— Tour de ${esc(s.name)} —</b>`);
      const el = document.createElement('div');
      el.className = 'turn-flash';
      el.textContent = s.id === 'p' ? 'À VOUS !' : `${s.name.toUpperCase()} PREND LA PAROLE`;
      document.getElementById('stage')?.appendChild(el);
      setTimeout(() => el.remove(), 1300);
      await sleep(500);
    },
    play: async (s, inst) => {
      const c = CARD[inst.id];
      B.log.push(`${esc(s.name)} joue <b>${esc(c.name)}</b>.`);
      const played = document.getElementById('played');
      if (played) { played.innerHTML = cardHTML(inst.id); played.className = 'played show'; }
      document.getElementById('textbox')?.classList.add('hidden');
      const legend = c.rarity === 'L';
      setActor(s, legend || isOffensive(c) ? 'angry' : 'smug');
      if (legend) await cutin(s, c);
      await shout(shoutFor(s, c));
      setActor(s, 'smug');
      await say(s, cardLine(c.id, B.topic, s.pour), { expr: 'smug' });
      if (played) played.className = 'played';
    },
    hit: async (tgt, rest, absorbed) => {
      renderHud();
      if (absorbed) { float(tgt.id, `🛡️ −${absorbed}`, 'block'); sfx.block(); }
      if (rest > 0) {
        float(tgt.id, `+${rest} 😩`, 'dmg');
        setActor(tgt, 'hurt');
        onomatopoeia(rest);
        const st = document.getElementById('stage');
        st?.classList.remove('flash'); void st?.offsetWidth; st?.classList.add('flash', 'shake');
        sfx.hit();
        await sleep(550);
        st?.classList.remove('shake');
        B.log.push(`${esc(tgt.name)} : +${rest} Renoncement (${tgt.reno}/${MAX_RENO}).`);
        if (tgt.reno >= MAX_RENO) return;
        if (rest >= 4 && Math.random() < 0.6) {
          const pid = tgt.id === 'p' ? avatarId() : B.opp.portrait;
          const line = OUCH[pid] && Math.random() < 0.6 ? pickFresh(`ouch:${pid}`, OUCH[pid]) : pickFresh('hit', HIT_REACTIONS);
          await say(tgt, line, { expr: 'hurt' });
        }
        // Voltaire commente les caps franchis (10 et 15)
        for (const cap of [10, 15]) {
          const k = `${tgt.id}${cap}`;
          if (tgt.reno >= cap && !B.caps[k]) { B.caps[k] = true; await say('mod', pickFresh('mod', MOD_REMARKS)); break; }
        }
      } else if (absorbed) await sleep(350);
    },
    heal: async (s, n) => { if (n) { float(s.id, `−${n} 😌`, 'heal'); sfx.heal(); ticker(`${esc(s.name)} se rassure (−${n} Renoncement).`); await sleep(400); } },
    shield: async (s, n) => { float(s.id, `+${n} 🛡️`, 'block'); sfx.block(); ticker(`${esc(s.name)} gagne ${n} Aplomb.`); await sleep(300); },
    draw: async (s, inst, tutored) => {
      if (s.id === 'p') { sfx.draw(); if (tutored) ticker(`Vous allez chercher <b>${esc(CARD[inst.id].name)}</b>.`); }
      else if (tutored) ticker(`${esc(s.name)} va chercher <b>${esc(CARD[inst.id].name)}</b>.`);
      renderHud(); renderHand();
      await sleep(120);
    },
    discard: async (s, inst) => {
      ticker(`${esc(s.name)} perd le fil et oublie <b>${esc(CARD[inst.id].name)}</b>.`);
      float(s.id, `🗑️ ${CARD[inst.id].name}`, 'discard');
      renderHand(); renderHud();
      await sleep(500);
    },
    burn: async (s, inst) => { float(s.id, `🔥 ${CARD[inst.id].name}`, 'discard'); },
    log: async msg => { ticker(esc(msg)); await sleep(350); },
    posture: async (s, p) => { ticker(`Posture « ${esc(p.name)} » de ${esc(s.name)} : +${p.n}.`); await sleep(250); },
    combo: async (s, c) => {
      ticker(`<b>Enchaînement !</b> ${FAMILIES[c.family].icon} ${FAMILIES[c.family].label} ×2 : +1`);
      float(s.foeId, `${FAMILIES[c.family].icon} ENCHAÎNEMENT`, 'combo');
      await sleep(300);
    },
    counter: async (owner, author, c) => {
      ticker(`<b>Culpabilité !</b> ${esc(owner.name)} retourne « ${esc(c.name)} » contre ${esc(author.name)}.`);
      float(owner.id, '😔 RETOURNÉ', 'counter');
      setActor(owner, 'angry');
      await shout(pickFresh('shout:counter', SHOUTS.counter));
      setActor(author, 'hurt');
      await sleep(400);
    },
    muted: async s => {
      ticker(`🔇 <b>${esc(s.name)}</b> est bâillonné${s.id === 'o' && B.opp.fem ? 'e' : ''} : rien ne peut être joué ce tour-ci.`);
      float(s.id, '🔇 BÂILLON', 'discard');
      await say(s, pickFresh('muted', MUTED), { expr: 'hurt' });
    },
    event: async ev => {
      await say('mod', pickFresh('evintro', EVENT_INTRO));
      const st = document.getElementById('stage');
      const el = document.createElement('div');
      el.className = 'event-banner';
      el.innerHTML = `<div><small>REBONDISSEMENT</small>${esc(ev.title.toUpperCase())}</div>`;
      st?.appendChild(el);
      sfx.shout();
      await sleep(1300);
      el.remove();
      await say('mod', ev.text);
    },
    riposte: async (s, c, target) => {
      const fam = FAMILIES[c.family], tf = FAMILIES[target];
      ticker(`<b>Riposte !</b> ${fam.icon} ${fam.label} bat ${tf.icon} ${tf.label} : ${isOffensive(c) ? '+2 dégâts' : '+2 Aplomb'}.`);
      float(s.id === 'p' ? 'o' : 'p', `⚔️ RIPOSTE ${fam.icon}>${tf.icon}`, 'combo');
      await shout(pickFresh('shout:riposte', SHOUTS.riposte));
    },
    figure: async (s, fig) => {
      ticker(`<b>Figure : ${esc(fig.name)} !</b> ${fig.fams.map(f => FAMILIES[f].icon).join(' + ')} — ${esc(fig.text)}`);
      const st = document.getElementById('stage');
      const el = document.createElement('div');
      el.className = 'event-banner figure';
      el.innerHTML = `<div><small>FIGURE ${fig.fams.map(f => FAMILIES[f].icon).join(' + ')}</small>${esc(fig.name.toUpperCase())} !</div>`;
      st?.appendChild(el);
      setActor(s, 'angry');
      sfx.shout();
      await sleep(1200);
      el.remove();
    },
    overtime: async (s, n, first) => {
      if (first) await say('mod', pickFresh('overtime', OVERTIME_LINES));
      ticker(`⏰ <b>Fin d'émission</b> : ${esc(s.name)} perd patience (+${n}). Plus de soins ni d'Aplomb.`);
      float(s.id, `⏰ +${n}`, 'dmg');
      await sleep(300);
    },
    mill: async (s, cards) => {
      if (!cards.length) { ticker(`${esc(s.name)} n'a plus rien à oublier.`); return; }
      ticker(`${esc(s.name)} perd le fil : ${cards.map(c => `« ${esc(CARD[c.id].name)} »`).join(', ')} ${cards.length > 1 ? 'sont oubliés' : 'est oublié'} pour de bon.`);
      float(s.id, `🌫️ −${cards.length} 📚`, 'discard');
      renderHud();
      await sleep(450);
    },
    chooseTutor: async (s, opts, title = "Bibliothèque : choisissez l'argument à aller chercher") => {
      const uniq = [...new Map(opts.map(o => [o.id, o])).values()];
      const html = `<h2>${esc(title.split(' : ')[0])}</h2><p>${esc(title.split(' : ')[1] || '')}</p><div class="tutor-grid">${uniq.map(o => cardHTML(o.id, { uid: o.uid })).join('')}</div>`;
      const p = modal(html, [], { cls: 'wide', closable: false });
      const wrap = document.querySelector('.modal-wrap:last-child');
      wrap.querySelectorAll('.card').forEach(el => el.onclick = () => wrap._close(+el.dataset.uid));
      const uid = await p;
      return opts.find(o => o.uid === uid);
    },
    end: () => {},
  };
}

// ----- Explication contextuelle d'un HUD -----
function explainSide(s) {
  const D = Object.fromEntries(ICONS.map(([i, t, d]) => [t, d]));
  const rows = [
    `<dt>😩 Renoncement : ${s.reno}/${MAX_RENO}</dt><dd>Encore ${MAX_RENO - s.reno} et ${esc(s.name)} concède le débat.</dd>`,
    `<dt>🎭 Mauvaise foi : ${s.mana}/${s.maxMana}</dt><dd>${D['Mauvaise foi']}</dd>`,
    `<dt>🛡️ Aplomb : ${s.shield}</dt><dd>${s.shield ? `Les ${s.shield} prochains points de Renoncement seront absorbés.` : "Aucune protection pour l'instant."}</dd>`,
    `<dt>🃏 Main : ${s.hand.length} · 📚 Bibliothèque : ${s.deck.length}</dt><dd>${D['Bibliothèque']}</dd>`,
  ];
  if (s.tax) rows.push(`<dt>💸 Coût +${s.tax}</dt><dd>Ses cartes coûtent ${s.tax} de plus ce tour-ci.</dd>`);
  if (s.pendingTax) rows.push(`<dt>💸 +${s.pendingTax} ⏳</dt><dd>Ses cartes coûteront ${s.pendingTax} de plus au prochain tour.</dd>`);
  if (s.discount) rows.push(`<dt>🏷️ −${s.discount}</dt><dd>Sa prochaine carte coûte ${s.discount} de moins.</dd>`);
  if (s.buff) rows.push(`<dt>💪 +${s.buff}</dt><dd>Son prochain sophisme offensif inflige ${s.buff} de plus.</dd>`);
  if (s.retain) rows.push(`<dt>♻️ ${s.retain}</dt><dd>${s.retain > 1 ? `Ses ${s.retain} prochains sophismes reviendront` : 'Son prochain sophisme reviendra'} en main après usage.</dd>`);
  if (s.reflect) rows.push(`<dt>🔄 Charge de la preuve</dt><dd>La prochaine attaque reçue sera renvoyée.</dd>`);
  if (s.lastCardFamily && BEATEN_BY[s.lastCardFamily]) {
    const lf = FAMILIES[s.lastCardFamily], bf = FAMILIES[BEATEN_BY[s.lastCardFamily]];
    rows.push(`<dt>${lf.icon}→${bf.icon} Dernière technique : ${lf.label}</dt><dd>Répondez avec une carte ${bf.icon} ${bf.label} pour une <b>Riposte</b> (+2 dégâts, ou +2 Aplomb si la carte n'attaque pas).</dd>`);
  }
  if (s.counter) rows.push(`<dt>😔 Culpabilité</dt><dd>Le prochain argument de l'adversaire sera retourné contre lui.</dd>`);
  if (s.gagNext) rows.push(`<dt>🔇 Bâillon</dt><dd>Ne pourra rien jouer à son prochain tour.</dd>`);
  if (s.muted) rows.push(`<dt>🔇 Bâillon</dt><dd>Ne peut rien jouer ce tour-ci.</dd>`);
  if (s.recycle) rows.push(`<dt>🗃️ Recyclage</dt><dd>Sa prochaine carte ${FAMILIES[s.recycle.family].label} retournera dans sa bibliothèque.</dd>`);
  if (rumors(s)) rows.push(`<dt>🗞️ Bobards : ${rumors(s)}</dt><dd>+${rumors(s)} Renoncement au début de chacun de ses tours tant qu'ils ne sont pas démentis (joués).</dd>`);
  if (s.silenced) rows.push(`<dt>🤐 Silence</dt><dd>Ne piochera pas au début du prochain tour.</dd>`);
  for (const p of s.postures) rows.push(`<dt>${CARD[p.id].art} Posture « ${esc(p.name)} »</dt><dd>Inflige ${p.n} au début de chacun de ses tours, encore ${p.turns} fois.</dd>`);
  modal(`<h2>${esc(s.name)}</h2><dl class="legend">${rows.join('')}</dl><p class="small">Touchez ❔ sur la scène pour la légende complète.</p>`, [{ label: 'OK', value: null }]);
}

const rumors = s => s.hand.filter(c => CARD[c.id].token).length;

// ----- Rendu HUD / main -----
function hudHTML(s) {
  const isP = s.id === 'p';
  const pct = (s.reno / MAX_RENO) * 100;
  const stance = s.pour ? B.topic.pour : B.topic.contre;
  const badges = [
    s.tax ? `<span class="badge bad" title="Vos cartes coûtent plus cher ce tour">💸 +${s.tax}</span>` : '',
    s.pendingTax ? `<span class="badge bad" title="Coût +${s.pendingTax} au prochain tour">💸 +${s.pendingTax}⏳</span>` : '',
    s.buff ? `<span class="badge good" title="Prochain sophisme renforcé">💪 +${s.buff}</span>` : '',
    s.silenced ? `<span class="badge bad" title="Ne piochera pas au prochain tour">🤐</span>` : '',
    s.discount ? `<span class="badge good" title="Prochaine carte moins chère">🏷️ −${s.discount}</span>` : '',
    s.retain ? `<span class="badge good" title="Prochains sophismes conservés">♻️ ${s.retain}</span>` : '',
    s.reflect ? `<span class="badge good" title="Prochaine attaque renvoyée">🔄</span>` : '',
    s.counter ? `<span class="badge good" title="Culpabilité : le prochain argument adverse sera retourné">😔${s.counter > 1 ? ` ${s.counter}` : ''}</span>` : '',
    s.gagNext || s.muted ? `<span class="badge bad" title="Bâillonné : ne peut rien jouer${s.muted ? ' ce tour-ci' : ' au prochain tour'}">🔇</span>` : '',
    s.recycle ? `<span class="badge good" title="Prochaine carte S'abriter 🎓 recyclée dans la bibliothèque">🗃️</span>` : '',
    s.lastCardFamily && FAMILIES[s.lastCardFamily] && BEATEN_BY[s.lastCardFamily] ? `<span class="badge last" title="Dernière technique : ${FAMILIES[s.lastCardFamily].label}. Battue par ${FAMILIES[BEATEN_BY[s.lastCardFamily]].label}">${FAMILIES[s.lastCardFamily].icon}→${FAMILIES[BEATEN_BY[s.lastCardFamily]].icon}</span>` : '',
    rumors(s) ? `<span class="badge bad" title="Bobards en main : +1 Renoncement par tour chacun">🗞️ ${rumors(s)}</span>` : '',
    ...s.postures.map(p => `<span class="badge good" title="${esc(p.name)} : ${p.n} par tour, ${p.turns} tour(s)">${CARD[p.id].art} ${p.n}×${p.turns}</span>`),
  ].join('');
  const pips = Array.from({ length: Math.max(s.maxMana, s.mana) }, (_, i) => `<i class="${i < s.mana ? 'on' : ''}"></i>`).join('');
  return `<div class="hud-portrait">${portrait(isP ? avatarId() : B.opp.portrait, s.reno >= 15 ? 'hurt' : 'normal')}</div>
    <div class="hud-info">
      <div class="hud-name"><b>${esc(s.name)}</b><small>« ${esc(stance)} »</small></div>
      <div class="gauge ${pct >= 75 ? 'danger' : ''}" title="Renoncement : à ${MAX_RENO}, on concède le débat"><i style="width:${pct}%"></i><span>Renoncement ${s.reno}/${MAX_RENO}</span></div>
      <div class="hud-stats">
        <span class="mf" title="Mauvaise foi (mana)">🎭 ${s.mana}/${s.maxMana} <span class="pips">${pips}</span></span>
        <span title="Aplomb : absorbe le Renoncement">🛡️ ${s.shield}</span>
        <span title="Cartes en main">🃏 ${s.hand.length}</span>
        <span title="Bibliothèque">📚 ${s.deck.length}</span>
        ${badges}
      </div>
    </div>`;
}

function renderHud() {
  if (!B) return;
  const ho = document.getElementById('hud-o'), hp = document.getElementById('hud-p');
  if (ho) ho.innerHTML = hudHTML(B.O);
  if (hp) hp.innerHTML = hudHTML(B.P);
  const et = document.getElementById('end-turn');
  if (et) {
    const myTurn = B.e.current === B.P && !B.busy && !B.e.over;
    et.disabled = !myTurn;
    et.classList.toggle('pulse', myTurn && !B.P.hand.some(c => B.e.canPlay(B.P, c)));
  }
}

function renderHand() {
  const h = document.getElementById('hand');
  if (!h || !B) return;
  const { e, P } = B;
  const myTurn = e.current === P && !B.busy && !e.over;
  h.innerHTML = P.hand.map(inst => {
    const can = myTurn && e.canPlay(P, inst);
    const c = CARD[inst.id];
    const rip = !c.token && B.O.lastCardFamily && BEATS[c.family] === B.O.lastCardFamily;
    const fig = myTurn && !c.token && c.family !== 'philo' && P.familiesThisTurn.some(g => { const f = figureFor(c.family, g); return f && !P.figuresThisTurn.includes(f.id); });
    return cardHTML(inst.id, { cost: e.cost(P, inst), uid: inst.uid, extraClass: `${can ? 'playable' : 'unplayable'} ${B.selected === inst.uid ? 'selected' : ''} ${rip ? 'riposte' : ''} ${fig ? 'figure' : ''}` });
  }).join('') || (e.turn ? '<p class="empty-hand">Plus aucun argument en main. Improvisez (ou passez).</p>' : '');
  h.querySelectorAll('.card').forEach(el => el.onclick = () => onCardClick(+el.dataset.uid));
}

async function onCardClick(uid) {
  const { e, P } = B;
  const inst = P.hand.find(c => c.uid === uid);
  if (!inst) return;
  if (B.selected !== uid) { B.selected = uid; sfx.click(); renderHand(); return; }
  if (B.busy || e.current !== P) return toast("Ce n'est pas votre tour de parole. (Pour une fois, écoutez.)");
  if (P.muted) return toast('Vous êtes bâillonné ce tour-ci. Hochez la tête et passez.');
  if (!e.canPlay(P, inst)) return toast(`Pas assez de Mauvaise foi (${e.cost(P, inst)} requise).`);
  B.selected = null;
  B.busy = true;
  renderHand();
  await e.play(P, inst);
  if (e.over) return finish();
  B.busy = false;
  renderHud(); renderHand();
}

async function onEndTurn() {
  const { e, P, O, opp } = B;
  if (B.busy || e.current !== P) return;
  B.busy = true; B.selected = null;
  await e.endTurn(P);
  renderHand();
  // Tour de l'IA
  await e.beginTurn(O);
  if (e.over) return finish();
  await aiTurn(e, O, opp.noise, () => new Promise(r => setTimeout(r, R().pause)));
  if (e.over) return finish();
  if (O.playedThisTurn === 0 && !O.muted) await say(O, pickFresh('pass', PASS));
  await e.endTurn(O);
  await startPlayerTurn();
}

async function startPlayerTurn() {
  const { e, P } = B;
  await e.beginTurn(P);
  if (e.over) return finish();
  B.busy = false;
  renderHud(); renderHand();
}

async function intro() {
  const { e, P, O, opp, topic } = B;
  await say('mod', fillQuote(pickFresh('modintro', MOD_INTRO), topic, true));
  await say(O, opp.intro);
  await say(O, fillQuote(pickFresh('stanceO', STANCE_OPP), topic, O.pour), { expr: 'smug' });
  await say(P, fillQuote(pickFresh('stanceP', STANCE_P), topic, P.pour));
  const first = Math.random() < 0.5 ? P : O;
  await say('mod', pickFresh('modstart', MOD_START).replace('{first}', first.name));
  await e.setup(first);
  if (first === P) await startPlayerTurn();
  else {
    // L'adversaire commence
    B.busy = true;
    await e.beginTurn(O);
    await aiTurn(e, O, opp.noise, () => new Promise(r => setTimeout(r, R().pause)));
    if (e.over) return finish();
    await e.endTurn(O);
    await startPlayerTurn();
  }
}

async function knockout(loser) {
  const st = document.getElementById('stage');
  if (!st) return;
  setActor(loser, 'hurt');
  document.getElementById('textbox')?.classList.add('hidden');
  const el = document.createElement('div');
  el.className = 'ko';
  el.innerHTML = `<span>${esc(pick(KO)).replace(' !', '\u00a0!').replace(' ', '<br>')}</span>`;
  st.appendChild(el);
  st.classList.add('shake', 'speed', 'flash');
  sfx.shout();
  await sleep(1700);
  st.classList.remove('shake', 'speed');
  el.remove();
}

async function finish() {
  if (!B || B.ended) return;
  B.ended = true;
  B.busy = true;
  renderHud(); renderHand();
  const { e, P, O, opp, topic } = B;
  const won = e.over.winner === P;
  await knockout(e.over.loser);
  state.stats.debates++;
  let reward, bonusCard = null;
  if (won) {
    state.stats.wins++;
    const first = !state.beaten[opp.id];
    state.beaten[opp.id] = (state.beaten[opp.id] || 0) + 1;
    reward = opp.reward;
    if (first && opp.unlockCard) { bonusCard = opp.unlockCard; addCard(bonusCard); }
    await say(O, fillQuote(pickFresh('concede', CONCEDE), topic, O.pour), { expr: 'hurt' });
    await say(O, opp.lose, { expr: 'hurt' });
    sfx.win();
  } else {
    reward = 20;
    await say(P, fillQuote(pickFresh('concede', CONCEDE), topic, P.pour), { expr: 'hurt' });
    await say(O, opp.win, { expr: 'smug' });
    sfx.lose();
  }
  addCoins(reward);
  save();
  const v = await modal(`<div class="result ${won ? 'won' : 'lost'}">
      <div class="result-title">${won ? 'DÉBAT REMPORTÉ' : 'DÉBAT CONCÉDÉ'}</div>
      <p>${won ? `${esc(opp.name)} renonce. ${opp.fem ? 'Elle' : 'Il'} n'a absolument pas changé d'avis, mais ${opp.fem ? 'elle' : 'il'} renonce.` : `Vous renoncez. Vos convictions sont intactes, votre dignité un peu moins.`}</p>
      <p class="reward">+${reward} 🪙 ${won ? '' : '<small>(prime de participation à la dégradation du débat public)</small>'}</p>
      ${bonusCard ? `<p>🎁 Carte débloquée :</p><div class="bonus-card">${cardHTML(bonusCard, { isNew: owned(bonusCard) === 1 })}</div>` : ''}
      <p class="small">Personne n'a été convaincu au cours de ce débat. Comme d'habitude.</p>
    </div>`,
  [{ label: 'Menu', value: 'home' }, { label: 'Autre débat', value: 'select' }, { label: 'Revanche', cls: 'primary', value: 'again' }], { closable: false });
  const again = v === 'again';
  B.ended = true;
  if (again) startBattle(opp.id, topic, Math.random() < 0.5);
  else location.hash = v === 'select' ? '#debate' : '#home';
}
