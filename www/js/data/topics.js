// Sujets de débat. {these}/{antithese} sont remplacées par la position de l'orateur / de son adversaire.
export const TOPICS = [
  { id: 'ame', question: "L'âme est-elle immortelle ?", sujet: "l'immortalité de l'âme",
    pour: "l'âme est immortelle", contre: "l'âme meurt avec le corps",
    autorite: 'Platon', peur: 'plus personne ne rangera sa chambre puisque rien n\'a de sens',
    tradition: "Les Égyptiens momifiaient même leurs chats, ce n'était pas pour rien" },
  { id: 'ia', question: "Faut-il utiliser l'IA pour développer des jeux vidéo ?", sujet: "l'IA dans le jeu vidéo",
    pour: "l'IA va sauver le jeu vidéo", contre: "l'IA va tuer le jeu vidéo",
    autorite: 'un PDG en sweat à capuche', peur: 'les PNJ se syndiqueront',
    tradition: 'Pong a été codé à la main, à la sueur du front' },
  { id: 'matcha', question: 'Le thé matcha a-t-il bon goût ?', sujet: 'le matcha',
    pour: 'le matcha est délicieux', contre: "le matcha a le goût d'une pelouse fraîchement tondue",
    autorite: 'un moine zen de 112 ans', peur: 'on boira tous des smoothies au gazon',
    tradition: "Au Japon, on en boit depuis le XIIᵉ siècle, ils ne sont pas fous" },
  { id: 'ananas', question: "L'ananas a-t-il sa place sur la pizza ?", sujet: "l'ananas sur la pizza",
    pour: "l'ananas sublime la pizza", contre: "l'ananas sur la pizza est un crime contre l'humanité",
    autorite: 'un pizzaïolo napolitain très énervé', peur: 'on mettra du Nutella dans la raclette',
    tradition: "Ma nonna n'a jamais posé un fruit sur une pizza, paix à son âme" },
  { id: 'chocolatine', question: 'Pain au chocolat ou chocolatine ?', sujet: 'la viennoiserie au chocolat',
    pour: 'on dit « chocolatine »', contre: 'on dit « pain au chocolat »',
    autorite: 'le boulanger de mon quartier', peur: 'on dira « croissant au raisin » pour un pain aux raisins',
    tradition: 'Mon grand-père le disait déjà en 1952' },
  { id: 'teletravail', question: 'Le télétravail rend-il plus productif ?', sujet: 'le télétravail',
    pour: 'le télétravail rend plus productif', contre: 'le télétravail est une sieste déguisée',
    autorite: 'un consultant LinkedIn', peur: "plus personne ne saura où sont les toilettes au bureau",
    tradition: 'Nos ancêtres allaient au bureau à pied, dans la neige, en montée dans les deux sens' },
  { id: 'libre_arbitre', question: 'Le libre arbitre existe-t-il ?', sujet: 'le libre arbitre',
    pour: 'nous sommes libres de nos choix', contre: 'tout est déterminé à l\'avance',
    autorite: 'Spinoza (enfin, je crois)', peur: 'plus personne ne sera responsable de ses chaussettes sales',
    tradition: "On a toujours puni les coupables, ce n'est pas pour qu'ils n'y soient pour rien" },
  { id: 'chats', question: 'Les chats sont-ils supérieurs aux chiens ?', sujet: 'la supériorité féline',
    pour: 'les chats sont supérieurs aux chiens', contre: 'les chiens sont supérieurs aux chats',
    autorite: "l'Égypte ancienne tout entière", peur: 'les chats prendront le pouvoir — si ce n\'est pas déjà fait',
    tradition: "L'homme vit avec le chien depuis 15 000 ans, il doit bien y avoir une raison" },
  { id: 'lait_the', question: 'Faut-il verser le lait avant le thé ?', sujet: 'le lait dans le thé',
    pour: 'le lait se verse avant le thé', contre: 'le lait se verse après le thé',
    autorite: 'la reine d\'Angleterre (probablement)', peur: 'on mettra le sucre avant la tasse',
    tradition: 'Depuis 1700, la porcelaine anglaise a des exigences' },
];

export const TRAVERS = [
  'porte des chaussettes dans ses sandales', 'applaudit quand l\'avion atterrit', 'met du ketchup sur ses pâtes',
  'répond « ok. » avec un point final', 'a un fond d\'écran de dauphin', 'organise des réunions qui auraient pu être un mail',
  'regarde les séries en accéléré', 'mange sa pizza avec une fourchette', 'dit « au jour d\'aujourd\'hui »',
  'met des majuscules partout dans ses mails',
];
export const DIVERSIONS = [
  'le prix du beurre', 'la fin de Game of Thrones', 'mon cousin qui fait du CrossFit', 'la météo en Bretagne',
  'les impôts', 'le dernier épisode de ma série', 'les pigeons, qui sont des drones du gouvernement', 'le cours du bitcoin',
];

export const HIT_REACTIONS = [
  "Gnnngh ! Ça n'a aucun rapport, mais ça pique !",
  'Je… je refuse de répondre à ça.',
  "C'est un sophisme ! …Mais il est bien envoyé.",
  "Ma foi vacille. Mon opinion, elle, reste intacte.",
  "Comment ose-t-il… avec un tel aplomb…",
  "Je sens mes convictions se fissurer. Non. Elles tiennent. Elles tiennent !",
  "Ce n'est même pas un argument ! …Pourquoi ça marche ?!",
];

const pick = a => a[Math.floor(Math.random() * a.length)];

/** Remplit une réplique. speakerPour = true si l'orateur défend la thèse « pour ». */
export function fillQuote(tpl, topic, speakerPour) {
  const these = speakerPour ? topic.pour : topic.contre;
  const anti = speakerPour ? topic.contre : topic.pour;
  const out = tpl
    .replaceAll('{sujet}', topic.sujet)
    .replaceAll('{these}', these)
    .replaceAll('{antithese}', anti)
    .replaceAll('{autorite}', topic.autorite)
    .replaceAll('{peur}', topic.peur)
    .replaceAll('{tradition}', topic.tradition)
    .replace('{travers}', pick(TRAVERS))
    .replace('{diversion}', pick(DIVERSIONS));
  // Majuscule en début de phrase
  return out.replace(/(^|[.!?]\s+)([a-zàâçéèêëîïôûùüÿœ])/g, (m, p, c) => p + c.toUpperCase());
}
export { pick };
