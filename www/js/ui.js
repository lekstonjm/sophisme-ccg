// Utilitaires d'interface : écrans, modales, toasts.
import { state, save } from './state.js';
import { sfx } from './audio.js';

export const app = () => document.getElementById('app');
const fast = () => state.reading === 'fast' || (!state.reading && state.fast);
export const sleep = ms => new Promise(r => setTimeout(r, fast() ? ms / 2.5 : ms));

export function topbar(title, { back = '#home' } = {}) {
  return `<header class="topbar">
    ${back ? `<a class="btn-icon" href="${back}" aria-label="Retour">◀</a>` : '<span></span>'}
    <h1>${title}</h1>
    <span class="coins" title="Crédits de Crédibilité">🪙 <b id="coins">${state.coins}</b></span>
  </header>`;
}

export function refreshCoins() {
  const el = document.getElementById('coins');
  if (el) el.textContent = state.coins;
}

export function addCoins(n) {
  state.coins += n; save(); refreshCoins();
  if (n > 0) sfx.coin();
}

export function toast(msg, ms = 2400) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, ms);
}

/** Ouvre une modale. buttons: [{label, cls, value}] ; résout avec la value du bouton cliqué (ou null si fermée). */
export function modal(html, buttons = [{ label: 'OK', value: true }], { cls = '', closable = true } = {}) {
  return new Promise(resolve => {
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap';
    wrap.innerHTML = `<div class="modal ${cls}">${closable ? '<button class="modal-x" aria-label="Fermer">✕</button>' : ''}
      <div class="modal-body">${html}</div>
      <div class="modal-actions">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}" ${b.disabled ? 'disabled' : ''}>${b.label}</button>`).join('')}</div></div>`;
    const close = v => { wrap.classList.add('closing'); setTimeout(() => wrap.remove(), 180); resolve(v); };
    wrap.addEventListener('click', e => {
      const b = e.target.closest('[data-i]');
      if (b) { sfx.click(); close(buttons[+b.dataset.i].value); }
      else if (closable && (e.target === wrap || e.target.closest('.modal-x'))) close(null);
    });
    document.body.appendChild(wrap);
    wrap._close = close;
  });
}
