// Routeur et écran d'accueil.
import { state, save, reset } from './state.js';
import { app, modal, toast } from './ui.js';
import { renderShop } from './shop.js';
import { renderCollection, fixDeck } from './collection.js';
import { renderDebateSelect, battleActive, confirmQuit, avatarId } from './battle.js';
import { portrait, PHILOSOPHERS } from './portraits.js';
import { AVATARS, OPPONENTS } from './data/opponents.js';
import { esc } from './cardview.js';
import { COLLECTIBLE as CARDS } from './data/cards.js';
import { legendHTML } from './help.js';

function renderHome() {
  const have = CARDS.filter(c => state.collection[c.id]).length;
  app().innerHTML = `<main class="home">
    <div class="home-hero">
      <div class="hero-portraits">
        <div class="hp left" id="avatar" title="Changer de philosophe">${portrait(avatarId(), 'smug')}</div>
        <div class="vs">VS</div>
        <div class="hp right">${portrait(nextOpp(), 'angry')}</div>
      </div>
      <h1 class="logo">SOPHISME<span>!?</span></h1>
      <p class="you">Vous incarnez <b>${esc(PHILOSOPHERS[avatarId()])}</b></p>
      <p class="tagline">Le jeu de cartes à collectionner de la mauvaise foi.<br><small>Personne n'a jamais été convaincu. Mais certains ont renoncé.</small></p>
    </div>
    <nav class="home-menu">
      <a class="btn big primary" href="#debate">⚖️ Débattre</a>
      <a class="btn big" href="#shop">🛒 Sophistore</a>
      <a class="btn big" href="#collection">📚 Collection & Deck</a>
      <a class="btn big" href="#howto">❓ Comment jouer</a>
    </nav>
    <div class="home-stats">
      <span>🪙 <b>${state.coins}</b> Crédits de Crédibilité</span>
      <span>🃏 ${have}/${CARDS.length} sophismes</span>
      <span>🏆 ${state.stats.wins}/${state.stats.debates} débats gagnés</span>
    </div>
    <div class="home-foot">
      <button class="btn-text" id="rename">🎭 Changer de philosophe</button>
      <button class="btn-text" id="mute">${state.muted ? '🔇 Son coupé' : '🔊 Son activé'}</button>
      <button class="btn-text" id="reset">🗑️ Réinitialiser</button>
    </div>
  </main>`;
  document.getElementById('mute').onclick = () => { state.muted = !state.muted; save(); renderHome(); };
  document.getElementById('rename').onclick = chooseAvatar;
  document.getElementById('avatar').onclick = chooseAvatar;
  document.getElementById('reset').onclick = async () => {
    if (await modal('<p>Tout effacer ? Collection, deck, crédits… Comme un philosophe qui découvre le doute méthodique.</p>',
      [{ label: 'Annuler', value: false }, { label: 'Tout effacer', cls: 'danger', value: true }])) { reset(); renderHome(); toast('Table rase. Descartes serait fier.'); }
  };
}

function nextOpp() {
  const o = OPPONENTS.find(o => !state.beaten[o.id] && o.portrait !== avatarId()) || OPPONENTS[OPPONENTS.length - 1];
  return o.portrait;
}

async function chooseAvatar() {
  const p = modal(`<h2>Choisissez votre philosophe</h2><p class="small">Battez un philosophe pour pouvoir l'incarner.</p>
    <div class="avatars">${AVATARS.map(a => {
      const ok = !a.unlock || state.beaten[a.unlock];
      return `<button class="avatar ${a.id === avatarId() ? 'on' : ''}" data-a="${a.id}" ${ok ? '' : 'disabled'}>
        <div class="av-img">${portrait(a.id, a.id === avatarId() ? 'smug' : 'normal')}</div>
        <b>${ok ? esc(PHILOSOPHERS[a.id]) : '???'}</b><small>${ok ? esc(a.motto) : 'À vaincre en débat'}</small></button>`;
    }).join('')}</div>`, [], { cls: 'wide' });
  const wrap = document.querySelector('.modal-wrap:last-child');
  wrap.querySelectorAll('.avatar:not(:disabled)').forEach(b => b.onclick = () => wrap._close(b.dataset.a));
  const v = await p;
  if (v) { state.avatar = v; save(); renderHome(); toast(`Vous incarnez désormais ${esc(PHILOSOPHERS[v])}.`); }
}

function renderHowto() {
  app().innerHTML = `<header class="topbar"><a class="btn-icon" href="#home">◀</a><h1>Comment jouer</h1><span></span></header>
  <main class="howto">
    <section><h2>🎯 Le but</h2><p>Deux contradicteurs s'affrontent sur un sujet d'opinion. Personne ne cherche la vérité : il s'agit de faire <b>renoncer</b> l'autre. Quand la jauge de <b>Renoncement</b> d'un débatteur atteint <b>25</b>, il concède le débat… sans jamais être convaincu.</p></section>
    <section><h2>🎭 La Mauvaise foi</h2><p>Chaque sophisme coûte de la <b>Mauvaise foi</b> (le chiffre en haut à gauche de la carte). Vous en avez 2 au premier tour, puis 1 de plus à chaque tour (max 10), et elle se recharge entièrement au début de votre tour.</p></section>
    <section><h2>🃏 Un tour de parole</h2><ol><li>Vous piochez une carte.</li><li>Touchez une carte pour la sélectionner, touchez-la à nouveau pour la jouer.</li><li>Appuyez sur <b>Fin du tour</b> quand vous êtes à court d'arguments (ou de mauvaise foi).</li></ol></section>
    <section><h2>📖 Lire le débat</h2><p>Chaque sophisme joué s'accompagne d'une réplique qui le met en scène, tirée parmi plusieurs variantes. Sur la scène, le bouton de rythme règle la lecture : 🐢 posée, ▶️ normale, ⏩ rapide, ou 👆 manuelle (rien n'avance tant que vous ne touchez pas la scène). Touchez la scène pour passer une réplique.</p>
      <p>Touchez le bandeau d'un débatteur (sa jauge, ses icônes) pour voir le détail de sa situation, ou ❔ pour la légende.</p></section>
    <section><h2>🔎 Légende et règles</h2>${legendHTML()}</section>
    <section><h2>🛒 Collection</h2><p>Gagnez des <b>Crédits de Crédibilité</b> 🪙 en débattant, puis dépensez-les au <b>Sophistore</b> pour acheter des boosters. Construisez un deck de 20 cartes (2 exemplaires max, 1 pour les légendaires, 6 Coups bas 🥊 max). Battre certains adversaires pour la première fois débloque leur carte signature.</p></section>
    <section><h2>📖 Avertissement</h2><p>Toutes les techniques de ce jeu sont des <b>sophismes</b> : des raisonnements fallacieux. Les reconnaître, c'est s'en protéger. Les utiliser dans la vraie vie, c'est devenir Schopenhauer (le caniche en moins).</p></section>
  </main>`;
}

const routes = { home: renderHome, shop: renderShop, collection: renderCollection, debate: renderDebateSelect, howto: renderHowto };
let current = null;

function route() {
  const r = (location.hash || '#home').slice(1);
  // Une modale ne survit pas à un changement d'écran
  document.querySelectorAll('.modal-wrap, .opening').forEach(w => (w._close ? w._close(null) : w.remove()));
  if (r === 'battle') {
    if (!battleActive()) { location.replace('#home'); }
    current = r;
    return;
  }
  if (current === 'battle' && battleActive()) {
    // On ne quitte pas un débat en plein milieu sans le dire
    history.replaceState(null, '', '#battle');
    confirmQuit();
    return;
  }
  current = r;
  (routes[r] || renderHome)();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
if (fixDeck()) setTimeout(() => toast('Nouvelle règle : 6 Coups bas 🥊 max par deck. Votre deck a été ajusté.'), 800);
route();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
