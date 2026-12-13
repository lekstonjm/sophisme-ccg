// Sujets de débat. {these}/{antithese} sont remplacées par la position de l'orateur / de son adversaire.
export const TOPICS = [
  { id: 'ame', question: "L'âme est-elle immortelle ?", sujet: "l'immortalité de l'âme",
    pour: "l'âme est immortelle", contre: "l'âme meurt avec le corps",
    autorite: ['Platon', 'mon prof de philo de terminale', 'un moine tibétain très suivi sur Instagram'],
    peur: ["plus personne ne rangera sa chambre puisque rien n'a de sens", 'les fantômes réclameront le droit de vote', "on vendra des assurances-vie pour l'éternité"],
    tradition: ["Les Égyptiens momifiaient même leurs chats, ce n'était pas pour rien", "Toutes les religions le disent depuis toujours, elles ne peuvent pas toutes se tromper", "Ma grand-mère allumait un cierge chaque dimanche, ce n'était pas pour rien"] },
  { id: 'ia', question: "Faut-il utiliser l'IA pour développer des jeux vidéo ?", sujet: "l'IA dans le jeu vidéo",
    pour: "l'IA va sauver le jeu vidéo", contre: "l'IA va tuer le jeu vidéo",
    autorite: ['un PDG en sweat à capuche', 'un youtubeur tech en lunettes de soleil', "un rapport de 400 pages que personne n'a lu"],
    peur: ['les PNJ se syndiqueront', 'les jeux se joueront tout seuls pendant que nous travaillerons', 'les boss de fin réclameront des congés payés'],
    tradition: ['Pong a été codé à la main, à la sueur du front', 'Les vrais développeurs codaient en assembleur, sur papier quadrillé', 'Mon premier jeu tenait sur une disquette et il était parfait'] },
  { id: 'matcha', question: 'Le thé matcha a-t-il bon goût ?', sujet: 'le matcha',
    pour: 'le matcha est délicieux', contre: "le matcha a le goût d'une pelouse fraîchement tondue",
    autorite: ['un moine zen de 112 ans', 'une influenceuse en tenue de yoga', 'le serveur du salon de thé, qui avait l\'air très sûr de lui'],
    peur: ['nous boirons tous des smoothies au gazon', 'les tondeuses à gazon deviendront des cafetières', 'le café disparaîtra, et la civilisation avec lui'],
    tradition: ["Au Japon, on en boit depuis le XIIᵉ siècle, ils ne sont pas fous", "La cérémonie du thé dure quatre heures, ce n'est pas pour boire n'importe quoi", "Mon grand-père buvait du café noir et il n'a jamais eu besoin de poudre verte"] },
  { id: 'ananas', question: "L'ananas a-t-il sa place sur la pizza ?", sujet: "l'ananas sur la pizza",
    pour: "l'ananas sublime la pizza", contre: "l'ananas sur la pizza est un crime contre l'humanité",
    autorite: ['un pizzaïolo napolitain très énervé', 'un chef étoilé qui a vu un reportage', "l'inventeur de la pizza hawaïenne (qui était canadien)"],
    peur: ['on mettra du Nutella dans la raclette', 'les kiwis envahiront les quiches', 'plus rien ne sera sacré, pas même la raclette'],
    tradition: ["Ma nonna n'a jamais posé un fruit sur une pizza, paix à son âme", "En Italie, on se bat en duel pour moins que ça", 'La pizza a des règles depuis 1889'] },
  { id: 'chocolatine', question: 'Pain au chocolat ou chocolatine ?', sujet: 'la viennoiserie au chocolat',
    pour: 'on dit « chocolatine »', contre: 'on dit « pain au chocolat »',
    autorite: ['le boulanger de mon quartier', "l'Académie française (je crois)", "ma tante de Toulouse, qui ne s'est jamais trompée"],
    peur: ['on dira « croissant au raisin » pour un pain aux raisins', 'on dira « pain à la chocolatine »', 'la France se coupera en deux, comme une viennoiserie'],
    tradition: ['Mon grand-père le disait déjà en 1952', "Dans le Sud-Ouest, on le dit depuis le Moyen Âge, au moins", 'Louis XIV en mangeait déjà, c\'est bien connu'] },
  { id: 'teletravail', question: 'Le télétravail rend-il plus productif ?', sujet: 'le télétravail',
    pour: 'le télétravail rend plus productif', contre: 'le télétravail est une sieste déguisée',
    autorite: ['un consultant LinkedIn', 'mon manager, qui travaille de chez lui', 'une étude financée par un fabricant de canapés'],
    peur: ['plus personne ne saura où sont les toilettes au bureau', 'les plantes du bureau mourront de solitude', 'on fera des réunions en pyjama avec le PDG'],
    tradition: ['Nos ancêtres allaient au bureau à pied, dans la neige, en montée dans les deux sens', 'Mon père a pointé à 8 h pendant quarante ans sans se plaindre', 'Le bureau, c\'est sacré : il y a la machine à café'] },
  { id: 'libre_arbitre', question: 'Le libre arbitre existe-t-il ?', sujet: 'le libre arbitre',
    pour: 'nous sommes libres de nos choix', contre: "tout est déterminé à l'avance",
    autorite: ['Spinoza (enfin, je crois)', 'Sartre, entre deux cafés', 'mon horoscope'],
    peur: ['plus personne ne sera responsable de ses chaussettes sales', 'les juges seront remplacés par des météorologues', "mon chat pourra dire que ce n'est pas sa faute"],
    tradition: ["On a toujours puni les coupables, ce n'est pas pour qu'ils n'y soient pour rien", 'Mes ancêtres ont toujours choisi librement de faire comme leurs ancêtres', "On a toujours dit « c'est ton choix », ce n'est pas pour rien"] },
  { id: 'chats', question: 'Les chats sont-ils supérieurs aux chiens ?', sujet: 'la supériorité féline',
    pour: 'les chats sont supérieurs aux chiens', contre: 'les chiens sont supérieurs aux chats',
    autorite: ["l'Égypte ancienne tout entière", 'Internet, qui est composé à 80 % de chats', 'mon vétérinaire, qui a les deux'],
    peur: ["les chats prendront le pouvoir — si ce n'est pas déjà fait", "il faudra demander la permission pour s'asseoir sur son propre canapé", 'les croquettes coûteront plus cher que le caviar'],
    tradition: ["L'homme vit avec le chien depuis 15 000 ans, il doit bien y avoir une raison", "Les chats étaient des dieux en Égypte, et ils ne l'ont pas oublié", "Le chien est le meilleur ami de l'homme, c'est écrit sur les cartes postales"] },
  { id: 'lait_the', question: 'Faut-il verser le lait avant le thé ?', sujet: 'le lait dans le thé',
    pour: 'le lait se verse avant le thé', contre: 'le lait se verse après le thé',
    autorite: ["la reine d'Angleterre (probablement)", 'un majordome britannique très digne', 'un chimiste qui a publié un article là-dessus'],
    peur: ['on mettra le sucre avant la tasse', 'les Anglais rendront leurs tasses', 'on servira le thé dans des verres à moutarde'],
    tradition: ['Depuis 1700, la porcelaine anglaise a des exigences', "À l'heure du thé, à Londres, on ne plaisante pas", 'Ma grand-tante versait le lait en premier, et elle a vécu 103 ans'] },
];

export const TRAVERS = [
  'porte des chaussettes dans ses sandales', 'applaudit quand l\'avion atterrit', 'met du ketchup sur ses pâtes',
  'répond « ok. » avec un point final', 'a un fond d\'écran de dauphin', 'organise des réunions qui auraient pu être un mail',
  'regarde les séries en accéléré', 'mange sa pizza avec une fourchette', 'dit « au jour d\'aujourd\'hui »',
  'met des majuscules partout dans ses mails', 'like ses propres publications', 'met des émojis dans ses mails professionnels',
  'parle de lui à la troisième personne', 'réchauffe du poisson au micro-ondes du bureau', 'commente les films pendant les films',
];
export const DIVERSIONS = [
  'le prix du beurre', 'la fin de Game of Thrones', 'mon cousin qui fait du CrossFit', 'la météo en Bretagne',
  'les impôts', 'le dernier épisode de ma série', 'les pigeons, qui sont des drones du gouvernement', 'le cours du bitcoin',
  'le stationnement en centre-ville', 'les jeunes qui ne disent plus bonjour', 'la recette du vrai cassoulet', 'les trottinettes électriques',
];

import { CARD } from './cards.js';
import { QUOTES } from './quotes.js';

const pick = a => a[Math.floor(Math.random() * a.length)];
const val = v => (Array.isArray(v) ? pick(v) : v);

/** Pioche dans une liste en évitant de répéter les derniers éléments tirés (mémoire par clé). */
const recent = new Map();
export function pickFresh(key, list) {
  if (list.length <= 1) return list[0];
  const seen = recent.get(key) || [];
  const fresh = list.filter(x => !seen.includes(x));
  const choice = pick(fresh.length ? fresh : list);
  seen.push(choice);
  while (seen.length > Math.max(1, Math.floor(list.length * 0.6))) seen.shift();
  recent.set(key, seen);
  return choice;
}

/** Remplit une réplique. speakerPour = true si l'orateur défend la thèse « pour ». */
export function fillQuote(tpl, topic, speakerPour) {
  const these = speakerPour ? topic.pour : topic.contre;
  const anti = speakerPour ? topic.contre : topic.pour;
  const out = tpl
    .replaceAll('{sujet}', topic.sujet)
    .replaceAll('{these}', these)
    .replaceAll('{antithese}', anti)
    .replaceAll('{autorite}', val(topic.autorite))
    .replaceAll('{peur}', val(topic.peur))
    .replaceAll('{tradition}', val(topic.tradition))
    .replaceAll('{question}', topic.question)
    .replace('{travers}', pickFresh('travers', TRAVERS))
    .replace('{diversion}', pickFresh('diversion', DIVERSIONS));
  // Contractions (« de le matcha » → « du matcha ») puis majuscule en début de phrase
  return out
    .replace(/\b([qQ])ue (on|il|ils|elle|elles|un|une|en|à)\b/g, "$1u'$2")
    .replace(/\b([sS])i (il|ils)\b/g, "$1'$2")
    .replace(/\b([dD])e le\b/g, (m, d) => (d === 'D' ? 'Du' : 'du'))
    .replace(/\b([dD])e les\b/g, (m, d) => (d === 'D' ? 'Des' : 'des'))
    .replace(/(^|\s)([àÀ]) le\b/g, (m, sp, a) => `${sp}${a === 'À' ? 'Au' : 'au'}`)
    .replace(/(^|\s)([àÀ]) les\b/g, (m, sp, a) => `${sp}${a === 'À' ? 'Aux' : 'aux'}`)
    .replace(/(^|[.!?]\s+)([a-zàâçéèêëîïôûùüÿœ])/g, (m, p, c) => p + c.toUpperCase());
}

/** Toutes les répliques possibles d'une carte. */
export const cardQuotes = id => [CARD[id].quote, ...(QUOTES[id] || [])];
/** Une réplique de carte, sans répéter les plus récentes. */
export const cardLine = (id, topic, pour) => fillQuote(pickFresh(`card:${id}`, cardQuotes(id)), topic, pour);
export { pick };
