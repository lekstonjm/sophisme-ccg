// Dialogues hors cartes : cris, réactions, modérateur, concessions.

// Cris façon prétoire, par situation.
export const SHOUTS = {
  attack: ['OBJECTION !', 'FAUX !', 'TU TE TROMPES !', 'JAMAIS DE LA VIE !', 'COMMENT PEUT-ON SE TROMPER À CE POINT ?!',
    'ABSURDE !', "N'IMPORTE QUOI !", 'SOYONS SÉRIEUX !', 'ÇA SUFFIT !', 'RIDICULE !', 'MENSONGE !', 'ERREUR !'],
  defense: ['UN INSTANT !', 'PAS SI VITE !', 'MINUTE !', 'PERMETTEZ !', 'JE VOUS ARRÊTE !', 'TUT TUT TUT !', 'HOLÀ !'],
  legend: ['PRENDS ÇA !', "C'EST TERMINÉ !", 'ÉCHEC ET MAT !', 'PLACE AU MAÎTRE !', 'CONTEMPLE !'],
  both: ['ON VA TOUS Y PASSER !', 'TANT PIS POUR MOI !', 'KAMIKAZE !'],
  specific: { godwin: ['POINT GODWIN !'], gish: ['ET ENCORE !', 'JE NE FAIS QUE COMMENCER !'], meta: ['SOPHISME !'], question_piege: ['RÉPONDS !'], bouche_cousue: ['SILENCE !', 'JE NE TE COUPE PAS !', 'LAISSE-MOI FINIR !'], brandolini: ['IL PARAÎT QUE…', 'ON DIT QUE…'], streisand: ['CENSURE !', 'ON VEUT ME FAIRE TAIRE !'], culpabilite: ['QUELLE HONTE !', 'TU M\'AS BLESSÉ !'], bout_langue: ['ATTENDS…', 'EUH…'] },
  riposte: ['RIPOSTE !', "RETOUR À L'ENVOYEUR !", 'CONTRE !', 'PRIS À TON PROPRE PIÈGE !', "TU L'AS CHERCHÉ !", 'TOUCHÉ !'],
  // Quand l'Appel à la culpabilité retourne un argument
  counter: ['COMMENT OSES-TU ?!', 'TU N\'AS PAS HONTE ?!', 'RETOURNÉ !', 'ET VOILÀ, TU M\'AS FAIT DE LA PEINE !', 'C\'EST TOI LE PROBLÈME !'],
};

// Réactions propres à chaque philosophe quand il encaisse un gros coup.
export const OUCH = {
  protagoras: ["L'homme est la mesure de toute chose… et là, la mesure est pleine.", "Je pourrais plaider l'inverse ! …Mais pas tout de suite.", 'Aïe. Je facturerai cette humiliation à mes élèves.'],
  diogene: ['Grrr ! *aboie*', "Même mon tonneau n'a jamais eu aussi mal.", "J'éteins ma lanterne. Je ne veux pas voir ça."],
  socrate: ['Hmm… intéressant… Je ne sais pas… vraiment rien, là.', 'Même la ciguë avait meilleur goût.', 'Mon démon intérieur me dit de me taire. Je ne l\'écoute jamais.'],
  descartes: ['Je doute… de pouvoir encaisser ça.', 'Je souffre, donc je suis. Malheureusement.', 'Ma perruque… elle a bougé ?'],
  beauvoir: ['Je ne suis pas vaincue, je suis… en situation.', "L'enfer, c'est les autres. Jean-Paul avait raison, pour une fois.", 'Je note. Tout. Pour mes Mémoires.'],
  kant: ["Ceci n'était pas prévu dans mon emploi du temps !", "Cet argument n'est pas universalisable ! …Mais il fait mal.", 'Je vais être en retard pour ma promenade. Impardonnable.'],
  nietzsche: ['Ce qui ne me tue pas… me fait quand même très mal.', 'Ma moustache… frémit.', "L'abîme me regarde. Et il ricane."],
  schopenhauer: ['Évidemment. Le monde est souffrance. Vous en êtes la preuve.', 'Atma, mords-le. …Atma ?', 'Tout ceci confirme mon pessimisme. Merci.'],
};

// Voltaire intervient quand un débatteur franchit un cap de Renoncement.
export const MOD_INTRO = [
  'Bienvenue dans « Le Débat de la Mauvaise Foi » ! Je suis Voltaire, votre modérateur. Sujet du jour : {question}',
  "Mesdames et messieurs, bonsoir ! Ici Voltaire. Ce soir, nous allons enfin trancher : {question} (Non.)",
  'Voltaire, en direct du café Procope. La question qui divise la France ce soir : {question}',
];
export const MOD_START = [
  "« Je ne suis pas d'accord avec ce que vous direz, mais je me battrai pour que vous ayez le droit de le dire. » Je n'ai jamais écrit ça, mais ça fait bien. {first} ouvre le débat !",
  'Je rappelle les règles : pas d\'insultes, pas de mauvaise foi, pas de sophismes. (Rires dans la salle.) {first}, à vous.',
  "Le but est d'échanger sereinement et de s'écouter. Bon, on sait tous comment ça va finir. {first}, la parole est à vous.",
];
export const MOD_REMARKS = [
  'Mesdames et messieurs, le niveau du débat vient de passer sous la moquette.',
  'Je rappelle que les arguments sont autorisés. Pas obligatoires, mais autorisés.',
  "Magnifique. Je n'ai rien compris, mais c'était magnifique.",
  'On frôle la vérité ! …Non, fausse alerte.',
  "Écrasez l'infâme ! …Je parlais de la mauvaise foi, mais faites comme vous voulez.",
  "Il faut cultiver notre jardin. Et vous, vous cultivez surtout l'art de ne pas répondre.",
  'Si Dieu n\'existait pas, il faudrait l\'inventer. Comme vos statistiques.',
  'Tout est pour le mieux dans le meilleur des débats possibles. Pangloss serait ravi.',
];

export const CONCEDE = [
  '…Bon. Je concède. Mais je pense toujours que {these}.',
  "Très bien, je renonce. Ça ne veut pas dire que tu as raison. Ça veut dire que j'ai sommeil.",
  "J'abandonne ce débat. Pas mon opinion. Mon opinion va très bien, merci.",
  "Soit. Tu as gagné. Je vais de ce pas raconter partout que j'ai gagné.",
];

export const PASS = [
  'Je… réfléchis. Ne me pressez pas.',
  "Je passe. Mais c'est stratégique.",
  'Hmm. Silence éloquent, n\'est-ce pas ?',
  'Je garde mes meilleurs arguments pour plus tard. Beaucoup plus tard.',
];

export const HIT_REACTIONS = [
  "Gnnngh ! Ça n'a aucun rapport, mais ça pique !",
  'Je… je refuse de répondre à ça.',
  "C'est un sophisme ! …Mais il est bien envoyé.",
  'Ma foi vacille. Mon opinion, elle, reste intacte.',
  "Ce n'est même pas un argument ! …Pourquoi ça marche ?!",
  'Le public applaudit ?! Mais il n\'a rien dit !',
  'Je sens mes convictions se fissurer. Non. Elles tiennent. Elles tiennent !',
];

// Annonce des positions en début de débat.
export const STANCE_OPP = [
  'Je soutiens que {these}. C\'est une évidence.',
  'Ma position est simple : {these}. Et je suis là pour gagner, pas pour discuter.',
  'Disons-le clairement : {these}. Le reste n\'est que bavardage.',
];
export const STANCE_P = [
  'Et moi, je soutiens que {these}. Je n\'en démordrai pas.',
  'Permettez : {these}. Et j\'ai une main pleine de sophismes pour le prouver.',
  'Je défendrai jusqu\'au bout que {these}. Ce n\'est pas moi qui ai choisi, mais je m\'y tiendrai.',
];

// Annonces du modérateur avant un rebondissement de plateau.
export const EVENT_INTRO = [
  'Un instant, un instant ! Il se passe quelque chose sur le plateau…',
  'On m\'annonce un rebondissement en régie !',
  'Pardon de vous interrompre, mais la régie me signale…',
  'Mesdames et messieurs, imprévu du direct !',
];

// Le coup de grâce.
export const KO = ['RENONCEMENT !', 'K.O. RHÉTORIQUE !', 'FIN DU DÉBAT !', 'ARGUMENT MASSUE !', 'PLUS UN MOT !'];

// Réactions quand on est bâillonné.
export const MUTED = [
  "…Je peux parler ? Non ? D'accord. Je hoche la tête, alors.",
  "Mmmmh ! Mmmh mmh ! (Le bâillon n'aide pas à la clarté.)",
  "J'avais un argument génial. Vous ne le saurez jamais.",
  "Je lève la main depuis dix minutes. Personne ne me voit ?",
];

// Fin d'émission : le modérateur presse tout le monde.
export const OVERTIME_LINES = [
  "Mesdames et messieurs, la régie me signale que nous débordons. À partir de maintenant, chaque tour vous coûtera de plus en plus cher. Et on arrête de se justifier : plus de soins, plus d'Aplomb !",
  "On arrive à la fin de l'émission ! Le prochain programme attend, le public s'impatiente. Concluez, ou c'est le public qui conclura pour vous. Plus de soins, plus d'Aplomb.",
  "Je vous coupe : il nous reste trente secondes d'antenne. Chaque tour va désormais faire monter le Renoncement. Pas de temps pour vous refaire une santé !",
];
