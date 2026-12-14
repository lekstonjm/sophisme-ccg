// Le Sophistore : faux magasin en ligne de boosters.
import { COLLECTIBLE as CARDS, CARD, RARITIES } from './data/cards.js';
import { state, save, owned, addCard } from './state.js';
import { app, topbar, addCoins, modal, toast, sleep } from './ui.js';
import { cardHTML, cardBack } from './cardview.js';
import { sfx } from './audio.js';

const STD = { C: 70, PC: 24, R: 5, L: 1 };
export const BOOSTERS = [
  { id: 'comptoir', name: 'Booster « Café du Commerce »', price: 100, emoji: '☕', color: '#a8673a',
    slots: [STD, STD, STD, STD, { PC: 80, R: 17, L: 3 }],
    pitch: "5 sophismes dont 1 peu commun garanti. Les arguments qu'on entend au comptoir, emballés sous vide.",
    stars: 4, reviews: [['Bernard, 58 ans', "J'ai gagné tous les débats du dimanche. Ma famille ne me parle plus. 5/5."], ['Anonyme', "Contient de l'ad hominem. Comme le vendeur, d'ailleurs."]] },
  { id: 'plateau', name: 'Booster « Plateau TV »', price: 250, emoji: '📺', color: '#3a5fa8',
    slots: [STD, STD, { PC: 100 }, { PC: 100 }, { R: 85, L: 15 }],
    pitch: "5 sophismes dont 1 rare garanti. Vu à la télé, entre deux pages de pub. Pour briller en prime time.",
    stars: 5, reviews: [['Un chroniqueur', "Je ne l'ai pas lu, mais j'ai un avis très arrêté dessus."], ['Kévin', "Le Gish Gallop m'a permis de parler 40 min sans respirer."]] },
  { id: 'academie', name: 'Coffret « Académie »', price: 600, emoji: '🏛️', color: '#1f8a6a',
    slots: [{ R: 75, L: 25 }, { R: 75, L: 25 }, { R: 60, L: 40 }],
    pitch: "3 cartes rares ou légendaires. Des philosophes en chair et en os (surtout en os). Toge non incluse.",
    stars: 3, reviews: [['Platon', "Je n'apparais pas dans le coffret. Scandaleux. 1/5."], ['Diogène', "Vivait dans un tonneau, maintenant dans un booster. Progression."]] },
];
const FREE = { id: 'free', name: 'Échantillon gratuit', emoji: '🎁', color: '#c43c7a', slots: [STD, STD, STD] };
const FREE_DELAY = 20 * 3600 * 1000;

function rollRarity(w) {
  const tot = Object.values(w).reduce((a, b) => a + b, 0);
  let r = Math.random() * tot;
  for (const [k, v] of Object.entries(w)) { if ((r -= v) < 0) return k; }
  return 'C';
}
export function openBooster(b) {
  return b.slots.map(w => {
    const rar = rollRarity(w);
    const pool = CARDS.filter(c => c.rarity === rar);
    return pool[Math.floor(Math.random() * pool.length)].id;
  });
}

function duplicates() {
  let value = 0, n = 0;
  for (const [id, cnt] of Object.entries(state.collection)) {
    const r = RARITIES[CARD[id].rarity];
    const extra = cnt - r.max;
    if (extra > 0) { value += extra * r.sell; n += extra; }
  }
  return { value, n };
}

const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);

export function renderShop() {
  const freeReady = Date.now() - state.lastFree > FREE_DELAY;
  const dup = duplicates();
  const nextFree = Math.ceil((FREE_DELAY - (Date.now() - state.lastFree)) / 3600000);
  app().innerHTML = `${topbar('Sophistore')}
  <main class="shop">
    <div class="shop-banner">
      <div class="shop-logo">Sophi<span>store</span><small>.fr</small></div>
      <div class="shop-tag">Le n°1 du raisonnement fallacieux depuis 400 av. J.-C. · Livraison gratuite dans votre esprit · Satisfait ou… pas remboursé.</div>
    </div>
    <div class="promo">🔥 PROMO : <b>-0 %</b> sur tout le site ! Une offre historique. Faites vite, ou pas.</div>

    <section class="product free ${freeReady ? '' : 'disabled'}">
      <div class="pack" style="--pc:${FREE.color}"><span>${FREE.emoji}</span><b>GRATUIT</b></div>
      <div class="pinfo">
        <h2>Échantillon gratuit du jour</h2>
        <p>3 sophismes offerts. Le premier argument est gratuit, c'est comme ça qu'on devient accro.</p>
        <button class="btn primary" id="buy-free" ${freeReady ? '' : 'disabled'}>${freeReady ? 'Récupérer gratuitement' : `Revenez dans ${nextFree} h`}</button>
      </div>
    </section>

    ${BOOSTERS.map(b => `
    <section class="product">
      <div class="pack" style="--pc:${b.color}"><span>${b.emoji}</span><b>${b.name.replace(/Booster |Coffret /, '')}</b></div>
      <div class="pinfo">
        <h2>${b.name}</h2>
        <div class="stars">${stars(b.stars)} <small>(${(b.price * 37) % 991 + 12} avis vérifiés par nous-mêmes)</small></div>
        <p>${b.pitch}</p>
        <div class="price">${b.price} 🪙 <s>${Math.round(b.price * 1.0)} 🪙</s></div>
        <button class="btn primary buy" data-b="${b.id}" ${state.coins < b.price ? 'disabled' : ''}>Acheter maintenant</button>
        <details class="reviews"><summary>Avis clients</summary>
          ${b.reviews.map(([who, txt]) => `<blockquote>« ${txt} »<cite>— ${who}</cite></blockquote>`).join('')}
        </details>
      </div>
    </section>`).join('')}

    <section class="product resell">
      <div class="pack" style="--pc:#666"><span>♻️</span><b>Le Bon Sophisme</b></div>
      <div class="pinfo">
        <h2>Revendre vos doublons</h2>
        <p>Vous avez <b>${dup.n}</b> carte(s) en trop (au-delà de 2 exemplaires, 1 pour une légendaire). Un acheteur très motivé vous en propose <b>${dup.value} 🪙</b>. Il paie en « visibilité », mais on a converti.</p>
        <button class="btn" id="sell" ${dup.n ? '' : 'disabled'}>Revendre pour ${dup.value} 🪙</button>
      </div>
    </section>
    <p class="fineprint">* Crédits de Crédibilité (🪙) : monnaie fictive, gagnée en débattant. Aucun argent réel n'est utilisé, ni aucune crédibilité réelle d'ailleurs.</p>
  </main>`;

  app().querySelectorAll('.buy').forEach(btn => btn.onclick = () => buy(BOOSTERS.find(b => b.id === btn.dataset.b)));
  const f = document.getElementById('buy-free');
  if (f) f.onclick = async () => { state.lastFree = Date.now(); save(); await reveal(FREE, openBooster(FREE)); renderShop(); };
  document.getElementById('sell').onclick = sellDuplicates;
}

async function buy(b) {
  if (state.coins < b.price) return toast("Fonds insuffisants. Essayez l'appel à la pitié auprès de votre banquier.");
  const ok = await modal(`<h2>Confirmer la commande</h2>
    <p>${b.emoji} <b>${b.name}</b> — ${b.price} 🪙</p>
    <label class="check"><input type="checkbox" checked disabled> J'accepte les CGV que je n'ai pas lues</label>
    <label class="check"><input type="checkbox" checked disabled> J'accepte de recevoir la newsletter « Le Sophisme du jour »</label>`,
  [{ label: 'Annuler', value: false }, { label: `Payer ${b.price} 🪙`, cls: 'primary', value: true }]);
  if (!ok) return;
  addCoins(-b.price);
  state.stats.boosters++;
  save();
  await paying();
  await reveal(b, openBooster(b));
  renderShop();
}

async function paying() {
  const steps = ['Connexion à la banque de la Mauvaise Foi…', 'Vérification de votre absence d\'esprit critique…', 'Paiement accepté (sans preuve, comme d\'habitude).'];
  const wrap = document.createElement('div');
  wrap.className = 'modal-wrap';
  wrap.innerHTML = `<div class="modal paying"><div class="spinner"></div><p id="pay-step"></p></div>`;
  document.body.appendChild(wrap);
  for (const s of steps) { wrap.querySelector('#pay-step').textContent = s; await sleep(650); }
  wrap.remove();
}

/** Écran d'ouverture du booster. */
export function reveal(b, ids) {
  return new Promise(resolve => {
    const wrap = document.createElement('div');
    wrap.className = 'opening';
    const isNew = ids.map(id => !owned(id));
    ids.forEach(addCard);
    save();
    wrap.innerHTML = `<div class="opening-pack pack big" style="--pc:${b.color}"><span>${b.emoji}</span><b>${b.name}</b><small>Touchez pour ouvrir</small></div>
      <div class="opening-cards"></div>
      <div class="opening-actions hidden"><button class="btn" id="reveal-all">Tout révéler</button><button class="btn primary hidden" id="done">Continuer</button></div>`;
    document.body.appendChild(wrap);
    const pack = wrap.querySelector('.opening-pack');
    const cards = wrap.querySelector('.opening-cards');
    let left = ids.length;
    const flip = el => {
      if (el.classList.contains('flipped')) return;
      el.classList.add('flipped');
      const id = el.dataset.id;
      sfx.reveal(CARD[id].rarity);
      if (--left === 0) { wrap.querySelector('#done').classList.remove('hidden'); wrap.querySelector('#reveal-all').classList.add('hidden'); }
    };
    pack.onclick = () => {
      sfx.shout();
      pack.classList.add('burst');
      setTimeout(() => {
        pack.remove();
        cards.innerHTML = ids.map((id, i) => `<div class="flip rar-${CARD[id].rarity}" data-id="${id}" style="animation-delay:${i * 90}ms">
          <div class="flip-inner"><div class="flip-back">${cardBack()}</div><div class="flip-front">${cardHTML(id, { isNew: isNew[i] })}</div></div></div>`).join('');
        cards.querySelectorAll('.flip').forEach(el => el.onclick = () => flip(el));
        wrap.querySelector('.opening-actions').classList.remove('hidden');
      }, 450);
    };
    wrap.querySelector('#reveal-all').onclick = async () => {
      for (const el of cards.querySelectorAll('.flip:not(.flipped)')) { flip(el); await sleep(180); }
    };
    wrap.querySelector('#done').onclick = () => { wrap.remove(); resolve(ids); };
  });
}

async function sellDuplicates() {
  const { value, n } = duplicates();
  if (!n) return;
  const ok = await modal(`<h2>Revendre ${n} doublon(s) ?</h2><p>Vous recevrez <b>${value} 🪙</b>. Vos sophismes iront à quelqu'un qui en a besoin (un éditorialiste, probablement).</p>`,
    [{ label: 'Garder', value: false }, { label: 'Revendre', cls: 'primary', value: true }]);
  if (!ok) return;
  for (const [id, cnt] of Object.entries(state.collection)) {
    const max = RARITIES[CARD[id].rarity].max;
    if (cnt > max) state.collection[id] = max;
  }
  // Le deck ne peut pas contenir plus que la collection
  addCoins(value);
  save();
  toast(`+${value} 🪙 — Transaction aussi honnête qu'un argument d'autorité.`);
  renderShop();
}
