// Aide : légende des icônes et des mots-clés, partagée entre « Comment jouer » et l'écran de débat.
import { FAMILIES, RARITIES } from './data/cards.js';

export const ICONS = [
  ['😩', 'Renoncement', "La jauge du débatteur. À 20, il concède le débat (sans être convaincu pour autant)."],
  ['🎭', 'Mauvaise foi', "Le « mana ». Chaque carte coûte de la Mauvaise foi (chiffre violet en haut à gauche de la carte). Le maximum augmente de 1 par tour (jusqu'à 10) et la réserve se recharge au début de chaque tour. Les petits points violets montrent ce qu'il reste."],
  ['🛡️', 'Aplomb', "Un bouclier : il absorbe le Renoncement avant qu'il n'atteigne la jauge."],
  ['🃏', 'Main', 'Le nombre de cartes en main (8 maximum : au-delà, la carte piochée est oubliée).'],
  ['📚', 'Bibliothèque', "Les cartes qui restent à piocher. Quand elle est vide, chaque pioche fait monter votre Renoncement (+1, puis +2, +3…) : vous vous enlisez."],
  ['💸', 'Coût augmenté', 'Vos cartes coûtent plus cher ce tour-ci (⏳ : au prochain tour).'],
  ['🏷️', 'Réduction', 'Votre prochaine carte coûte moins cher.'],
  ['💪', 'Bonus', 'Votre prochain sophisme offensif inflige des dégâts supplémentaires.'],
  ['♻️', 'Élément de langage', 'Vos prochains sophismes reviendront dans votre main après avoir été joués.'],
  ['🔄', 'Charge de la preuve', "La prochaine attaque reçue sera renvoyée à l'adversaire."],
  ['🤐', 'Silence', 'Ce débatteur ne piochera pas au début de son prochain tour.'],
  ['😔', 'Culpabilité', "Le prochain argument adverse est retourné : ses effets s'appliquent contre celui qui l'a joué."],
  ['🔇', 'Bâillon', 'Ce débatteur ne pourra rien jouer à son prochain tour (il pioche quand même).'],
  ['🗃️', 'Recyclage', "La prochaine carte d'Autorité jouée retourne dans la bibliothèque au lieu de la défausse."],
  ['🗞️', 'Bobard', "Une rumeur glissée dans votre main. Tant qu'elle y reste, +1 Renoncement à chaque début de tour. Jouez-la (1 Mauvaise foi) pour la démentir : elle disparaît et vous piochez."],
  ['⏱️', 'Posture', "Un effet durable (l'icône de la carte, puis « dégâts × tours restants ») qui inflige du Renoncement au début de chacun de vos tours."],
];

export const KEYWORDS = [
  ['Chercher dans la bibliothèque', 'Choisissez une carte de votre deck et ajoutez-la à votre main.'],
  ['Défausser', "L'adversaire oublie des cartes de sa main, au hasard."],
  ['Enchaînement', "Jouer deux sophismes offensifs de la même famille d'affilée, dans le même tour : le second inflige +1."],
  ['Effet Streisand', "Si l'adversaire vous fait défausser cette carte, c'est lui qui encaisse."],
  ['Rebondissement', "Tous les trois tours, Voltaire annonce un imprévu du direct qui touche les deux débatteurs : coupure pub, fact-checking, sondage express…"],
  ['Coup de grâce', "Le Renoncement monte à 20 : K.O. rhétorique. Personne n'a changé d'avis, mais quelqu'un a perdu."],
  ['Inflige … et … à vous', 'Les deux débatteurs encaissent : à manier avec précaution quand votre jauge est haute.'],
];

export function legendHTML() {
  return `<div class="legend">
    <h3>Les icônes</h3>
    <dl>${ICONS.map(([i, t, d]) => `<dt>${i} ${t}</dt><dd>${d}</dd>`).join('')}</dl>
    <h3>Les familles de sophismes</h3>
    <p>L'icône sous le nom de la carte indique sa famille. Elle compte pour l'<b>Enchaînement</b> : deux sophismes offensifs de la même famille joués d'affilée, et le second inflige +1.</p>
    <ul class="fams">${Object.values(FAMILIES).map(f => `<li><span style="background:${f.color}">${f.icon}</span> ${f.label}</li>`).join('')}</ul>
    <h3>La rareté</h3>
    <p>Le petit losange en bas à droite de la carte : gris = ${RARITIES.C.label.toLowerCase()}, bleu = ${RARITIES.PC.label.toLowerCase()}, or = ${RARITIES.R.label.toLowerCase()}, arc-en-ciel = ${RARITIES.L.label.toLowerCase()}.</p>
    <h3>Mots-clés</h3>
    <dl>${KEYWORDS.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>
  </div>`;
}
