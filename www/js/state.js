// Sauvegarde locale (localStorage).
import { STARTER_DECK } from './data/cards.js';

const KEY = 'sophisme-ccg-save-v1';
const LEGACY_OPPONENTS = ['gerard', 'polemix', 'jade'];

function fresh() {
  const collection = {};
  for (const id of STARTER_DECK) collection[id] = (collection[id] || 0) + 1;
  return {
    avatar: 'protagoras',
    coins: 300,
    collection,
    deck: [...STARTER_DECK],
    beaten: {},       // id adversaire -> nombre de victoires
    lastFree: 0,      // timestamp du dernier échantillon gratuit
    muted: false,
    fast: false,
    stats: { debates: 0, wins: 0, boosters: 0 },
    seen: {},         // cartes déjà vues (pour le badge « NOUVEAU »)
    tutorialDone: false,
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = { ...fresh(), ...JSON.parse(raw) };
      for (const id of LEGACY_OPPONENTS) delete s.beaten[id]; // anciens adversaires retirés
      return s;
    }
  } catch (e) { /* sauvegarde corrompue : on repart de zéro */ }
  return fresh();
}

export const state = load();
export function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
export function reset() { localStorage.removeItem(KEY); Object.assign(state, fresh()); save(); }
export const owned = id => state.collection[id] || 0;
export function addCard(id) { state.collection[id] = owned(id) + 1; }
