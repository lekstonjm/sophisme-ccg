// Aide : légende des icônes et des mots-clés, partagée entre « Comment jouer » et l'écran de débat.
import { FAMILIES, RARITIES, CYCLE, BEATS, BEATS_WHY, FIGURES } from './data/cards.js';

export const ICONS = [
  ['😩', 'Renoncement', "La jauge du débatteur. À 25, il concède le débat (sans être convaincu pour autant)."],
  ['🎭', 'Mauvaise foi', "Le « mana ». Chaque carte coûte de la Mauvaise foi (chiffre violet en haut à gauche de la carte). Vous en avez 2 au premier tour, puis le maximum augmente de 1 par tour (jusqu'à 10) et la réserve se recharge au début de chaque tour. Les petits points violets montrent ce qu'il reste."],
  ['🛡️', 'Aplomb', "Un bouclier : il absorbe le Renoncement avant qu'il n'atteigne la jauge."],
  ['🃏', 'Main', 'Le nombre de cartes en main (8 maximum : au-delà, la carte piochée est oubliée).'],
  ['📚', 'Bibliothèque', "Les cartes qui restent à piocher. Quand elle est vide, vous ressortez vos vieux arguments : la défausse est remélangée, mais le public soupire (+2 Renoncement, puis +4, +6…). Les cartes meulées, elles, sont oubliées pour de bon."],
  ['💸', 'Coût augmenté', 'Vos cartes coûtent plus cher ce tour-ci (⏳ : au prochain tour).'],
  ['🏷️', 'Réduction', 'Votre prochaine carte coûte moins cher.'],
  ['💪', 'Bonus', 'Votre prochain sophisme offensif inflige des dégâts supplémentaires.'],
  ['♻️', 'Élément de langage', 'Vos prochains sophismes reviendront dans votre main après avoir été joués.'],
  ['🔄', 'Charge de la preuve', "La prochaine attaque reçue sera renvoyée à l'adversaire."],
  ['🤐', 'Silence', 'Ce débatteur ne piochera pas au début de son prochain tour.'],
  ['😔', 'Culpabilité', "Le prochain argument adverse est retourné : ses effets s'appliquent contre celui qui l'a joué."],
  ['🔇', 'Bâillon', 'Ce débatteur ne pourra rien jouer à son prochain tour (il pioche quand même).'],
  ['🗃️', 'Recyclage', "La prochaine carte S'abriter 🎓 jouée retourne dans la bibliothèque au lieu de la défausse."],
  ['🗞️', 'Bobard', "Une rumeur glissée dans votre main. Tant qu'elle y reste, +1 Renoncement à chaque début de tour. Jouez-la (1 Mauvaise foi) pour la démentir : elle disparaît et vous piochez."],
  ['⏱️', 'Posture', "Un effet durable (l'icône de la carte, puis « dégâts × tours restants ») qui inflige du Renoncement au début de chacun de vos tours."],
];

export const KEYWORDS = [
  ['Chercher dans la bibliothèque', 'Choisissez une carte de votre deck et ajoutez-la à votre main.'],
  ['Défausser', "L'adversaire oublie des cartes de sa main, au hasard."],
  ['Riposte ⚔️', "Répondez au dernier sophisme adverse avec la technique qui le bat (voir la roue) : +2 dégâts, ou +2 Aplomb si votre carte n'attaque pas. Les cartes concernées brillent en rouge dans votre main."],
  ['Figure ✨', 'Jouez dans le même tour deux techniques complémentaires (reliées en pointillés sur la roue) : la figure se déclenche avec un effet bonus. Les cartes qui la complètent brillent en rose.'],
  ['Meule', "L'adversaire perd le fil : des cartes du dessus de sa bibliothèque sont oubliées pour de bon. Elles ne reviendront même pas quand il rabâchera."],
  ['Coup bas 🥊', "Une attaque bon marché et efficace… qui éclabousse : vous subissez 1 Renoncement en la jouant. 6 Coups bas maximum par deck."],
  ["Fin d'émission ⏰", "Après 11 tours chacun, la régie s'impatiente : chaque tour coûte du Renoncement (+1, +2, +3…) et les soins comme l'Aplomb ne fonctionnent plus. Les débats ne s'éternisent pas."],
  ['Enchaînement', "Jouer deux sophismes offensifs de la même famille d'affilée, dans le même tour : le second inflige +1."],
  ['Effet Streisand', "Si l'adversaire vous fait défausser cette carte, c'est lui qui encaisse."],
  ['Rebondissement', "Tous les trois tours, Voltaire annonce un imprévu du direct qui touche les deux débatteurs : coupure pub, fact-checking, sondage express…"],
  ['Coup de grâce', "Le Renoncement monte à 25 : K.O. rhétorique. Personne n'a changé d'avis, mais quelqu'un a perdu."],
  ['Inflige … et … à vous', 'Les deux débatteurs encaissent : à manier avec précaution quand votre jauge est haute.'],
];

/** La roue des techniques : flèches = « bat », pointillés = figures. */
export function wheelSVG() {
  const cx = 170, cy = 160, R = 112, nr = 27;
  const pos = CYCLE.map((f, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / 5;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  });
  const at = f => pos[CYCLE.indexOf(f)];
  const seg = (a, b, pad) => {
    const [x1, y1] = a, [x2, y2] = b, d = Math.hypot(x2 - x1, y2 - y1);
    const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    return [x1 + ux * pad, y1 + uy * pad, x2 - ux * pad, y2 - uy * pad];
  };
  const star = FIGURES.map(fig => {
    const [x1, y1, x2, y2] = seg(at(fig.fams[0]), at(fig.fams[1]), nr + 2);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ff5ad1" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  }).join('');
  const arrows = Object.entries(BEATS).map(([a, b]) => {
    const [x1, y1, x2, y2] = seg(at(a), at(b), nr + 4);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ff3b3b" stroke-width="4" marker-end="url(#ah)"/>`;
  }).join('');
  const nodes = CYCLE.map((f, i) => {
    const [x, y] = pos[i], F = FAMILIES[f];
    const ly = y > cy + 20 ? y + nr + 15 : y - nr - 7;
    return `<circle cx="${x}" cy="${y}" r="${nr}" fill="${F.color}" stroke="#111" stroke-width="3"/>
      <text x="${x}" y="${y + 8}" text-anchor="middle" font-size="24">${F.icon}</text>
      <text x="${x}" y="${i === 0 ? y - nr - 7 : ly}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">${F.label}</text>`;
  }).join('');
  return `<svg class="wheel" viewBox="0 0 340 320" role="img" aria-label="Roue des techniques de mauvaise foi">
    <defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ff3b3b"/></marker></defs>
    ${star}${arrows}${nodes}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="11" fill="#ff3b3b" font-weight="800">→ bat</text>
    <text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="11" fill="#ff5ad1" font-weight="800">┄ figure</text>
  </svg>`;
}

export function wheelHTML() {
  return `<h3>La roue de la mauvaise foi</h3>
    <p>Cinq grandes techniques. Chacune <b>bat</b> la suivante (flèche rouge) : c'est la <b>Riposte</b>. Deux techniques non voisines se complètent (pointillés roses) : ensemble dans le même tour, elles forment une <b>Figure</b>.</p>
    ${wheelSVG()}
    <ul class="fam-roles">${CYCLE.map(f => { const F = FAMILIES[f], B = FAMILIES[BEATS[f]]; return `<li><span class="ico" style="background:${F.color}">${F.icon}</span><b>${F.label}</b> — <i>${F.motto}</i><br>
      Effet dominant : <b>${F.role}</b>. ${F.roleText}<br>
      <small>Bat ${B.icon} ${B.label} : ${BEATS_WHY[f]}</small></li>`; }).join('')}
      <li><span class="ico" style="background:${FAMILIES.philo.color}">${FAMILIES.philo.icon}</span><b>${FAMILIES.philo.label}</b> — <i>${FAMILIES.philo.motto}</i></li>
    </ul>
    <h3>Les figures</h3>
    <dl>${FIGURES.map(fig => `<dt>✨ ${fig.name} ${fig.fams.map(f => FAMILIES[f].icon).join(' + ')}</dt><dd><i>${fig.ex}</i> ${fig.text}</dd>`).join('')}</dl>`;
}

export function legendHTML() {
  return `<div class="legend">
    <h3>Les icônes</h3>
    <dl>${ICONS.map(([i, t, d]) => `<dt>${i} ${t}</dt><dd>${d}</dd>`).join('')}</dl>
    ${wheelHTML()}
    <p>L'icône sous le nom de la carte indique sa technique. Elle compte aussi pour l'<b>Enchaînement</b> : deux sophismes offensifs de la même technique joués d'affilée, et le second inflige +1.</p>
    <h3>La rareté</h3>
    <p>Le petit losange en bas à droite de la carte : gris = ${RARITIES.C.label.toLowerCase()}, bleu = ${RARITIES.PC.label.toLowerCase()}, or = ${RARITIES.R.label.toLowerCase()}, arc-en-ciel = ${RARITIES.L.label.toLowerCase()}.</p>
    <h3>Mots-clés</h3>
    <dl>${KEYWORDS.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>
  </div>`;
}
