// Catalogue des sophismes.
// Chaque carte : id, name, cost, rarity, family, art (emoji), ops (effets), def (définition), quote (réplique, avec variables).
// Variables des répliques : {sujet} {these} {antithese} {autorite} {peur} {tradition} {travers} {diversion}

// Les cinq grandes techniques de mauvaise foi (+ les philosophes, hors cycle).
// role : l'effet dominant de la famille ; motto : son principe.
export const FAMILIES = {
  perso:   { label: 'Discréditer', icon: '🎯', color: '#d6453d', role: 'Frapper', motto: "Attaquer la personne, pas l'idée.", roleText: 'Gros dégâts directs, quitte à se salir les mains.' },
  diversion: { label: 'Détourner', icon: '🐟', color: '#2f7fd1', role: 'Désorganiser', motto: 'Changer de sujet ou de terrain.', roleText: "Faire défausser, perdre le fil (meule de la bibliothèque), voler, bâillonner." },
  autorite: { label: "S'abriter", icon: '🎓', color: '#d19b2f', role: 'Se protéger', motto: 'Se cacher derrière plus grand que soi.', roleText: "Aplomb, soin, aller chercher la bonne référence dans la bibliothèque." },
  logique: { label: 'Embrouiller', icon: '🌀', color: '#8a4fd1', role: 'Piocher', motto: "Donner l'apparence d'un raisonnement.", roleText: 'Piocher, trier sa bibliothèque, réduire les coûts, renvoyer les attaques.' },
  emotion: { label: 'Émouvoir', icon: '💥', color: '#e0782b', role: 'Faire monter la pression', motto: 'Remplacer la raison par la tripe.', roleText: 'Postures qui frappent tour après tour, bonus, escalade et coups risqués.' },
  philo:   { label: 'Philosophe', icon: '🏛️', color: '#1f9e7a', role: 'Tout', motto: 'Hors du cycle : les maîtres mélangent toutes les techniques.', roleText: 'Effets multiples et puissants.' },
};

// La roue : chaque technique en bat une autre (Riposte).
export const BEATS = { emotion: 'logique', logique: 'autorite', autorite: 'perso', perso: 'diversion', diversion: 'emotion' };
export const BEATEN_BY = Object.fromEntries(Object.entries(BEATS).map(([a, b]) => [b, a]));
export const CYCLE = ['emotion', 'logique', 'autorite', 'perso', 'diversion'];
export const RIPOSTE_BONUS = 2;
export const BEATS_WHY = {
  emotion: "« Tes syllogismes, dis-les aux familles des victimes. »",
  logique: "« Quelles études ? Prouve-le. »",
  autorite: "« Ce n'est pas moi qui le dis, c'est le prix Nobel. »",
  perso: "« Tu changes de sujet parce que tu sais que tu as tort. »",
  diversion: "« Très touchant. Et sinon, la météo ? »",
};

// Les figures : deux techniques complémentaires jouées dans le même tour.
export const FIGURES = [
  { id: 'alarmisme', name: 'Alarmisme', fams: ['emotion', 'autorite'], ex: '« Les experts sont terrifiés. »',
    ops: [{ op: 'tax', n: 1 }, { op: 'dmg', n: 1 }], text: 'Panique : 1 dégât, et les cartes adverses coûtent +1 au prochain tour.' },
  { id: 'bucher', name: 'Bûcher médiatique', fams: ['emotion', 'perso'], ex: "L'indignation générale contre une seule personne.",
    ops: [{ op: 'dmg', n: 1 }, { op: 'discard', n: 1 }], text: "1 dégât et l'adversaire défausse une carte." },
  { id: 'proces', name: "Procès d'intention", fams: ['logique', 'perso'], ex: "« Si tu penses ça, c'est que tu es… »",
    ops: [{ op: 'breach' }, { op: 'dmg', n: 1 }], text: "L'Aplomb adverse s'effondre, puis 1 dégât." },
  { id: 'enfumage', name: 'Enfumage', fams: ['logique', 'diversion'], ex: 'Plus personne ne sait de quoi on parle.',
    ops: [{ op: 'draw', n: 1 }, { op: 'mill', n: 1 }], text: "Vous piochez 1 carte, l'adversaire en perd 1 de sa bibliothèque." },
  { id: 'langue_bois', name: 'Langue de bois', fams: ['autorite', 'diversion'], ex: 'Le communiqué officiel qui ne dit rien.',
    ops: [{ op: 'shield', n: 2 }, { op: 'heal', n: 1 }], text: '+2 Aplomb et −1 Renoncement.' },
];
export const figureFor = (a, b) => FIGURES.find(f => f.fams.includes(a) && f.fams.includes(b) && a !== b) || null;

export const RARITIES = {
  C:  { label: 'Commune', weight: 70, sell: 5, max: 2 },
  PC: { label: 'Peu commune', weight: 22, sell: 15, max: 2 },
  R:  { label: 'Rare', weight: 7, sell: 50, max: 2 },
  L:  { label: 'Légendaire', weight: 1, sell: 200, max: 1 },
};

export const CARDS = [
  // ---------- Discréditer (Frapper) ----------
  { id: 'ad_hominem', name: 'Ad Hominem', cost: 2, rarity: 'C', family: 'perso', coupBas: true, art: '👉',
    ops: [{ op: 'dmg', n: 3 }],
    def: "Attaquer la personne plutôt que l'argument. Efficace, économique, indémodable.",
    quote: "Quelqu'un qui {travers} n'a aucune légitimité pour parler de {sujet}." },
  { id: 'genetique', name: 'Sophisme génétique', cost: 1, rarity: 'C', family: 'perso', coupBas: true, art: '🧬',
    ops: [{ op: 'dmg', n: 2 }],
    def: "Juger une idée sur son origine plutôt que sur son contenu.",
    quote: "Cette idée sur {sujet}, tu l'as lue sur un forum. Donc elle est fausse. CQFD." },
  { id: 'circonstanciel', name: 'Ad Hominem circonstanciel', cost: 3, rarity: 'C', family: 'perso', art: '💼',
    ops: [{ op: 'dmg', n: 3 }, { op: 'discard', n: 1 }],
    def: "Disqualifier quelqu'un en invoquant ses intérêts supposés.",
    quote: "Évidemment que tu dis que {antithese}. Tu as sûrement des actions là-dedans." },
  { id: 'tu_quoque', name: 'Tu Quoque', cost: 2, rarity: 'PC', family: 'perso', coupBas: true, art: '🪞',
    ops: [{ op: 'mirror', min: 2 }],
    def: "« Toi aussi ! » Répondre à une critique en accusant l'autre d'hypocrisie.",
    quote: "Et toi alors ? Tu n'as jamais rien dit de bête sur {sujet}, peut-être ?" },
  { id: 'puits', name: 'Empoisonner le puits', cost: 3, rarity: 'PC', family: 'perso', art: '☠️',
    ops: [{ op: 'dmg', n: 2 }, { op: 'tax', n: 1 }],
    def: "Discréditer l'adversaire AVANT qu'il ne parle. Comme ça, c'est fait.",
    quote: "Avant que mon adversaire ne s'exprime, rappelons qu'il {travers}. Voilà. Vous pouvez y aller." },
  { id: 'godwin', name: 'Reductio ad Hitlerum', cost: 4, rarity: 'R', family: 'perso', art: '🥨',
    ops: [{ op: 'dmg', n: 7 }, { op: 'self', n: 2 }],
    def: "Le point Godwin. Le débat est terminé, mais personne ne sait vraiment qui a gagné.",
    quote: "Vous savez qui d'autre avait un avis tranché sur {sujet} ? …Exactement." },

  // ---------- Détourner (Désorganiser) ----------
  { id: 'hareng', name: 'Hareng rouge', cost: 1, rarity: 'C', family: 'diversion', art: '🐟',
    ops: [{ op: 'mill', n: 1 }, { op: 'shield', n: 2 }],
    def: "Détourner l'attention vers un sujet sans rapport. Ça sent le poisson.",
    quote: "Oui, oui, {sujet}… Mais parlons plutôt de {diversion}. Hein ? Voilà." },
  { id: 'paille', name: 'Homme de paille', cost: 2, rarity: 'C', family: 'diversion', coupBas: true, art: '🌾',
    ops: [{ op: 'dmg', n: 3 }],
    def: "Caricaturer la position adverse pour mieux la démolir. Pratique : l'épouvantail ne répond jamais.",
    quote: "Donc si je comprends bien, tu veux qu'on brûle tous ceux qui pensent que {these} ?!" },
  { id: 'noyer', name: 'Noyer le poisson', cost: 2, rarity: 'C', family: 'diversion', art: '🌊',
    ops: [{ op: 'mill', n: 2 }, { op: 'draw', n: 1 }],
    def: "Répondre longuement sans jamais répondre. Un art.",
    quote: "C'est complexe, {sujet}. Il faut nuancer, contextualiser, mettre en perspective… et puis il est tard." },
  { id: 'whatabout', name: 'Whataboutisme', cost: 2, rarity: 'PC', family: 'diversion', art: '🙄',
    ops: [{ op: 'discard', n: 1 }, { op: 'dmg', n: 1 }],
    def: "« Et ça, alors ? » La meilleure défense, c'est de changer de sujet.",
    quote: "Ah, {sujet} te pose problème ? Et {diversion}, on en parle ?" },
  { id: 'poteaux', name: 'Déplacer les poteaux', cost: 3, rarity: 'PC', family: 'diversion', art: '🥅',
    ops: [{ op: 'mill', n: 2 }, { op: 'tax', n: 1 }, { op: 'heal', n: 1 }],
    def: "Exiger toujours plus de preuves dès qu'on vous en fournit.",
    quote: "D'accord, mais tant que tu n'as pas une étude sur cinquante ans en double aveugle sur {sujet}, ça ne prouve rien." },
  { id: 'motte', name: 'Motte castrale', cost: 3, rarity: 'R', family: 'diversion', art: '🏰',
    ops: [{ op: 'shield', n: 3 }, { op: 'mill', n: 2 }],
    def: "Défendre une thèse audacieuse, puis se replier sur une banalité inattaquable dès qu'on est contesté.",
    quote: "Je n'ai jamais dit que {these}. J'ai juste dit que {sujet}, c'est… un sujet. Indiscutable." },

  // ---------- S'abriter (Se protéger) ----------
  { id: 'autorite', name: "Argument d'autorité", cost: 2, rarity: 'C', family: 'autorite', art: '🎓',
    ops: [{ op: 'dmg', n: 2 }, { op: 'shield', n: 2 }],
    def: "Ad verecundiam : c'est vrai parce que quelqu'un d'important l'a dit.",
    quote: "{autorite} l'a dit. Tu te crois plus malin que {autorite}, peut-être ?" },
  { id: 'populum', name: 'Ad populum', cost: 3, rarity: 'C', family: 'autorite', art: '👥',
    ops: [{ op: 'dmg', n: 2 }, { op: 'shield', n: 3 }],
    def: "C'est vrai parce que beaucoup de gens le pensent. Les lemmings approuvent.",
    quote: "Des millions de gens pensent que {these}. Ils ne peuvent pas TOUS avoir tort." },
  { id: 'tradition', name: 'Appel à la tradition', cost: 2, rarity: 'C', family: 'autorite', art: '🏺',
    ops: [{ op: 'heal', n: 1 }, { op: 'shield', n: 2 }],
    def: "C'est bien parce que c'est ancien. Comme la peste.",
    quote: "On a toujours fait comme ça. {tradition}." },
  { id: 'nature', name: 'Appel à la nature', cost: 2, rarity: 'PC', family: 'autorite', art: '🌿',
    ops: [{ op: 'heal', n: 3 }],
    def: "C'est naturel, donc c'est bon. Comme la ciguë, l'arsenic et les moustiques.",
    quote: "Que {these}, c'est naturel. Et ce qui est naturel ne peut pas être mauvais." },
  { id: 'nouveaute', name: 'Appel à la nouveauté', cost: 1, rarity: 'PC', family: 'autorite', art: '✨',
    ops: [{ op: 'mana', n: 1 }, { op: 'draw', n: 1 }],
    def: "C'est bien parce que c'est nouveau. Disruptif. Agile. Web 4.0.",
    quote: "Penser que {antithese}, c'est tellement 2019. Moi je suis disruptif." },
  { id: 'etudes', name: '« Des études montrent »', cost: 3, rarity: 'PC', family: 'autorite', art: '📊',
    ops: [{ op: 'tutor' }, { op: 'shield', n: 2 }],
    def: "Citer des études qu'on n'a jamais lues. Ni personne d'ailleurs.",
    quote: "Des études montrent que {these}. Lesquelles ? Des études. Scientifiques." },
  { id: 'faux_expert', name: 'Le faux expert', cost: 4, rarity: 'R', family: 'autorite', art: '🥼',
    ops: [{ op: 'tutor' }, { op: 'dmg', n: 3 }],
    def: "Invoquer un expert… d'un tout autre domaine. Un dentiste en astrophysique, par exemple.",
    quote: "Mon ostéopathe, qui est aussi coach en crypto, est formel : {these}." },

  // ---------- Embrouiller (Piocher) ----------
  { id: 'post_hoc', name: 'Post hoc ergo propter hoc', cost: 1, rarity: 'C', family: 'logique', art: '🐓',
    ops: [{ op: 'dmg', n: 1 }, { op: 'draw', n: 1 }],
    def: "Après ceci, donc à cause de ceci. Le coq chante, le soleil se lève : le coq est donc très puissant.",
    quote: "Depuis qu'on parle de {sujet}, il pleut tous les week-ends. Coïncidence ? Je ne crois pas." },
  { id: 'faux_dilemme', name: 'Faux dilemme', cost: 2, rarity: 'C', family: 'logique', art: '⚖️',
    ops: [{ op: 'dmg', n: 2 }, { op: 'draw', n: 1 }],
    def: "Réduire le monde à deux options, dont une est horrible.",
    quote: "Soit tu admets que {these}, soit tu veux que {peur}. Choisis." },
  { id: 'generalisation', name: 'Généralisation hâtive', cost: 3, rarity: 'C', family: 'logique', art: '🔭',
    ops: [{ op: 'handDmg', max: 4 }],
    def: "Un cas, donc tous les cas. Mon oncle fume et il a 90 ans.",
    quote: "Mon voisin pense que {antithese} et il a perdu ses clés hier. Tous les mêmes." },
  { id: 'juste_milieu', name: 'Sophisme du juste milieu', cost: 1, rarity: 'C', family: 'logique', art: '🤷',
    ops: [{ op: 'heal', n: 1 }, { op: 'draw', n: 1 }],
    def: "La vérité est forcément entre les deux. Entre 2+2=4 et 2+2=6, il y a 5.",
    quote: "La vérité est sûrement quelque part entre « {these} » et « {antithese} ». Moi je dis ça, je dis rien." },
  { id: 'pente', name: 'Pente glissante', cost: 3, rarity: 'PC', family: 'emotion', art: '🛷',
    ops: [{ op: 'dot', n: 2, turns: 3 }],
    def: "Une petite étape mènera inévitablement à la catastrophe. Inévitablement.",
    quote: "Aujourd'hui {sujet}, demain {peur}, et après-demain l'effondrement de la civilisation." },
  { id: 'circulaire', name: 'Raisonnement circulaire', cost: 2, rarity: 'PC', family: 'logique', art: '🔁',
    ops: [{ op: 'echo' }],
    def: "La conclusion est dans la prémisse, qui est dans la conclusion, qui est dans…",
    quote: "J'ai raison parce que {these}. Et {these} parce que j'ai raison." },
  { id: 'ecossais', name: 'Aucun vrai Écossais', cost: 3, rarity: 'PC', family: 'logique', art: '🏴',
    ops: [{ op: 'dmg', n: 3 }, { op: 'discount', n: 1 }],
    def: "Exclure de la catégorie tout contre-exemple gênant.",
    quote: "Aucun VRAI connaisseur de {sujet} ne penserait que {antithese}." },
  { id: 'ignorance', name: "Appel à l'ignorance", cost: 3, rarity: 'PC', family: 'logique', art: '❓',
    ops: [{ op: 'dmg', n: 3 }, { op: 'silence' }],
    def: "Ce n'est pas prouvé faux, donc c'est vrai. Imparable.",
    quote: "Prouve-moi qu'il est faux que {these}. Tu ne peux pas ? Voilà." },

  // ---------- Émouvoir (Faire monter la pression) ----------
  { id: 'peur', name: 'Appel à la peur', cost: 3, rarity: 'C', family: 'emotion', art: '😱',
    ops: [{ op: 'dmg', n: 2 }, { op: 'dot', n: 1, turns: 3 }],
    def: "Faire peur plutôt que convaincre. Plus rapide.",
    quote: "Si on accepte que {antithese}, bientôt {peur}. Tu veux ça pour tes enfants ?" },
  { id: 'pitie', name: 'Appel à la pitié', cost: 2, rarity: 'C', family: 'emotion', art: '🥺',
    ops: [{ op: 'heal', n: 2 }, { op: 'buff', n: 2 }],
    def: "Émouvoir pour éviter d'argumenter. Mouchoirs fournis.",
    quote: "J'ai eu une enfance difficile, tu sais. Et {sujet}, c'est tout ce qui me reste." },
  { id: 'ridicule', name: 'Appel au ridicule', cost: 2, rarity: 'PC', family: 'emotion', coupBas: true, art: '🤡',
    ops: [{ op: 'dmg', n: 2 }, { op: 'buff', n: 2 }],
    def: "Tourner l'argument en dérision au lieu d'y répondre. Rires enregistrés.",
    quote: "Ha ! Ha ! « {antithese} » ?! Sérieusement ? Ha ! Ha ! Ha !" },
  { id: 'nauseam', name: 'Ad nauseam', cost: 2, rarity: 'PC', family: 'emotion', art: '📢',
    ops: [{ op: 'dmg', n: 1 }, { op: 'dot', n: 1, turns: 3 }],
    def: "Répéter jusqu'à ce que l'autre abandonne. Ou meure d'ennui.",
    quote: "{these}. Je répète : {these}. Je ré-pè-te : {these}." },
  { id: 'consequences', name: 'Appel aux conséquences', cost: 4, rarity: 'PC', family: 'emotion', art: '💔',
    ops: [{ op: 'dmg', n: 3 }, { op: 'dot', n: 2, turns: 2 }],
    def: "Si c'était vrai, ce serait trop triste. Donc c'est faux.",
    quote: "Si vraiment {antithese}, ce serait terrible. Donc ce n'est pas vrai. Logique." },
  { id: 'gish', name: 'Gish Gallop', cost: 5, rarity: 'R', family: 'emotion', art: '🐎',
    ops: [{ op: 'hits', n: 1, times: 5 }, { op: 'discard', n: 1 }],
    def: "Noyer l'adversaire sous un torrent d'arguments faibles. Il faut dix fois plus de temps pour les réfuter.",
    quote: "Premièrement {these}, deuxièmement {diversion}, troisièmement {autorite}, quatrièmement — ne m'interromps pas — quarantièmement…" },
  { id: 'question_piege', name: 'Question piège', cost: 3, rarity: 'R', family: 'diversion', art: '🪤',
    ops: [{ op: 'discard', n: 2 }, { op: 'dmg', n: 1 }],
    def: "Plurium interrogationum : une question qui présuppose la culpabilité.",
    quote: "As-tu enfin arrêté de raconter n'importe quoi sur {sujet} ? Oui ou non ?" },
  { id: 'meta', name: 'Sophisme du sophisme', cost: 3, rarity: 'R', family: 'logique', art: '🔍',
    ops: [{ op: 'cleanse' }, { op: 'dmg', n: 2 }],
    def: "Argumentum ad logicam : ton argument contient un sophisme, donc ta conclusion est fausse. (Ce qui est… un sophisme.)",
    quote: "OBJECTION ! Ton raisonnement sur {sujet} est fallacieux. Donc {these}. Je ne vois pas où est le problème." },

  // ---------- Philosophes (légendaires) ----------
  { id: 'schopenhauer', name: 'Schopenhauer — Stratagème 38', cost: 7, rarity: 'L', family: 'philo', art: '🦉', portrait: 'schopenhauer',
    ops: [{ op: 'dmg', n: 6 }, { op: 'discard', n: 1 }, { op: 'shield', n: 3 }],
    def: "« Si l'on s'aperçoit que l'adversaire est supérieur, on devient personnel, offensant, grossier. » — L'Art d'avoir toujours raison.",
    quote: "Puisque vous avez manifestement raison sur {sujet}, permettez-moi de vous dire que vous êtes un parfait imbécile." },
  { id: 'socrate', name: 'Socrate — Ironie socratique', cost: 5, rarity: 'L', family: 'philo', art: '🏺', portrait: 'socrate',
    ops: [{ op: 'discard', n: 2 }, { op: 'draw', n: 2 }, { op: 'dmg', n: 2 }],
    def: "Feindre l'ignorance pour mieux faire trébucher l'autre. Puis boire la ciguë, mais c'est optionnel.",
    quote: "Je sais que je ne sais rien. Mais toi, mon ami, sais-tu vraiment ce que tu sais de {sujet} ?" },
  { id: 'diogene', name: 'Diogène — Le poulet de Platon', cost: 4, rarity: 'L', family: 'philo', art: '🐔', portrait: 'diogene',
    ops: [{ op: 'cleanse' }, { op: 'dmg', n: 5 }],
    def: "Platon définit l'homme comme « un bipède sans plumes ». Diogène lui apporte un poulet plumé.",
    quote: "*jette un poulet plumé sur la table* Voici ton argument sur {sujet}. Bonne journée." },
  { id: 'gorgias', name: 'Gorgias — Le Sophiste', cost: 6, rarity: 'L', family: 'philo', art: '🗣️', portrait: 'gorgias',
    ops: [{ op: 'draw', n: 3 }, { op: 'mana', n: 3 }, { op: 'buff', n: 2 }],
    def: "« Rien n'existe ; si quelque chose existe, c'est inconnaissable ; si c'est connaissable, c'est incommunicable. » Bonne chance.",
    quote: "{sujet} n'existe pas. Et si ça existait, tu n'y comprendrais rien. Et si tu y comprenais quelque chose, je ne t'écouterais pas." },
  { id: 'zenon', name: "Zénon — Achille et la tortue", cost: 5, rarity: 'L', family: 'philo', art: '🐢', portrait: 'zenon',
    ops: [{ op: 'silence' }, { op: 'tax', n: 2 }, { op: 'dot', n: 1, turns: 4 }],
    def: "Pour atteindre la tortue, Achille doit d'abord parcourir la moitié du chemin, puis la moitié de la moitié… Votre argument n'arrivera jamais.",
    quote: "Avant d'arriver à ta conclusion sur {sujet}, tu dois parcourir la moitié de ton raisonnement. Puis la moitié de la moitié. Courage." },
  { id: 'descartes', name: 'Descartes — Doute hyperbolique', cost: 5, rarity: 'L', family: 'philo', art: '🤔', portrait: 'descartes',
    ops: [{ op: 'cleanse' }, { op: 'discard', n: 1 }, { op: 'draw', n: 2 }, { op: 'dmg', n: 2 }],
    def: "Douter de tout ce qui peut l'être. Surtout des arguments de l'adversaire. Jamais des siens.",
    quote: "Je doute de ton argument sur {sujet}. Je doute de toi. Je doute de cette table. Mais je ne doute pas que {these}." },
  { id: 'beauvoir', name: 'Beauvoir — On ne naît pas convaincu', cost: 5, rarity: 'L', family: 'philo', art: '📖', portrait: 'beauvoir',
    ops: [{ op: 'dmg', n: 4 }, { op: 'silence' }, { op: 'draw', n: 1 }],
    def: "« On ne naît pas femme, on le devient. » Ici détourné : on ne naît pas d'accord avec vous, et on ne le devient pas.",
    quote: "On ne naît pas convaincu que {antithese}, on le devient. Par paresse, généralement." },
  { id: 'kant', name: 'Kant — Impératif catégorique', cost: 5, rarity: 'L', family: 'philo', art: '⏱️', portrait: 'kant',
    ops: [{ op: 'heal', n: 2 }, { op: 'shield', n: 3 }, { op: 'tax', n: 1 }, { op: 'dmg', n: 2 }],
    def: "Agis seulement d'après la maxime grâce à laquelle tu peux vouloir qu'elle devienne une loi universelle. Ou au moins une règle de débat.",
    quote: "Si tout le monde pensait que {antithese}, l'univers s'effondrerait. Je l'ai vérifié, à 15 h 30 précises." },
  { id: 'nietzsche', name: 'Nietzsche — Philosopher au marteau', cost: 6, rarity: 'L', family: 'philo', art: '🔨', portrait: 'nietzsche',
    ops: [{ op: 'hits', n: 2, times: 3 }, { op: 'buff', n: 2 }],
    def: "Ausculter les idoles au marteau pour entendre si elles sonnent creux. Spoiler : elles sonnent creux.",
    quote: "Ce qui ne me tue pas me rend plus fort. Et ton avis sur {sujet}… ne me tue pas. *BONG* *BONG* *BONG*" },
  // ---------- Nouvelles mécaniques ----------
  { id: 'clash', name: 'Le Clash', cost: 3, rarity: 'PC', family: 'emotion', art: '🧨',
    ops: [{ op: 'both', n: 5, self: 2 }],
    def: "Monter le ton jusqu'à ce que tout le monde perde la face. Personne ne gagne, mais l'audience explose.",
    quote: "Tu veux la guerre sur {sujet} ? Tu vas l'avoir ! On va tous y laisser des plumes !" },
  { id: 'nirvana', name: 'Sophisme du nirvana', cost: 2, rarity: 'C', family: 'logique', art: '☁️',
    ops: [{ op: 'both', n: 3, self: 2 }, { op: 'draw', n: 1 }],
    def: "Rejeter toute solution parce qu'elle n'est pas parfaite. Y compris la sienne, mais ça, on le remarque moins.",
    quote: "Ta position sur {sujet} n'est pas parfaite. La mienne non plus. Donc on a tous les deux tort, mais toi davantage." },
  { id: 'element_langage', name: 'Élément de langage', cost: 1, rarity: 'PC', family: 'diversion', art: '🎙️',
    ops: [{ op: 'retain', n: 1 }],
    def: "Une phrase toute faite, répétée à l'identique sur tous les plateaux. Recyclable à l'infini.",
    quote: "Je le redis avec force et détermination : {these}. Notez-le bien, je le redirai." },
  { id: 'disque_raye', name: 'Disque rayé', cost: 3, rarity: 'R', family: 'emotion', art: '💿',
    ops: [{ op: 'buff', n: 2 }, { op: 'retain', n: 2 }],
    def: "Effet de vérité illusoire : à force d'être répété, un argument finit par sembler vrai.",
    quote: "{these}. Je l'ai déjà dit ? Je le redis. À force, ça deviendra vrai." },
  { id: 'charge_preuve', name: 'Renverser la charge de la preuve', cost: 2, rarity: 'PC', family: 'logique', art: '🔄',
    ops: [{ op: 'reflect', n: 1 }, { op: 'draw', n: 1 }],
    def: "Exiger de l'autre qu'il prouve que vous avez tort, plutôt que de prouver que vous avez raison.",
    quote: "Ce n'est pas à moi de prouver que {these}. C'est à toi de prouver le contraire. Vas-y, j'attends." },
  { id: 'recuperation', name: 'Récupération', cost: 3, rarity: 'R', family: 'diversion', art: '🧲',
    ops: [{ op: 'steal', n: 1 }, { op: 'dmg', n: 2 }],
    def: "S'approprier l'argument de l'adversaire et le retourner à son profit. Il ne l'a jamais vu venir.",
    quote: "Merci pour cet argument. Je le prends : il marche beaucoup mieux dans ma bouche." },
  { id: 'cout_irrecuperable', name: 'Coût irrécupérable', cost: 2, rarity: 'PC', family: 'logique', art: '🕳️',
    ops: [{ op: 'sunk', n: 1, per: 3 }],
    def: "Continuer à défendre une position parce qu'on y a déjà trop investi. Plus on s'enfonce, plus on s'acharne.",
    quote: "J'ai défendu que {these} pendant vingt ans. Ce n'est pas maintenant que je vais changer d'avis !" },
  { id: 'surenchere', name: 'Surenchère', cost: 2, rarity: 'C', family: 'emotion', coupBas: true, art: '📈',
    ops: [{ op: 'combo', n: 2, bonus: 3 }],
    def: "Chaque argument doit être plus outrancier que le précédent. L'escalade est le message.",
    quote: "Et ce n'est pas tout ! Sur {sujet}, c'est encore PIRE que ce que je viens de dire !" },
  { id: 'simplification', name: 'Simplification abusive', cost: 0, rarity: 'C', family: 'logique', art: '🧢',
    ops: [{ op: 'discount', n: 2 }],
    def: "Réduire un problème complexe à une formule de trois mots. Ça tient sur une casquette.",
    quote: "{sujet} ? C'est simple : {these}. Point. Suivant." },
  { id: 'texan', name: "Tireur d'élite texan", cost: 1, rarity: 'PC', family: 'logique', art: '🤠',
    ops: [{ op: 'scry', n: 3 }],
    def: "Tirer d'abord, dessiner la cible ensuite : ne garder que les données qui arrangent. On ne rate jamais.",
    quote: "Regarde : toutes les données confirment que {these}. Enfin, celles que j'ai gardées." },
  { id: 'survivant', name: 'Biais du survivant', cost: 2, rarity: 'PC', family: 'autorite', art: '🛟',
    ops: [{ op: 'recall', n: 1 }, { op: 'heal', n: 1 }],
    def: "Ne regarder que ceux qui ont réussi en oubliant tous les autres. Les perdants ne témoignent jamais.",
    quote: "Tous ceux qui ont réussi pensaient que {these}. Les autres ? On n'en parle pas, ils ont échoué." },
  { id: 'machiavel', name: 'Machiavel — La fin justifie les moyens', cost: 6, rarity: 'L', family: 'philo', art: '👑', portrait: 'machiavel',
    ops: [{ op: 'both', n: 7, self: 2 }, { op: 'retain', n: 1 }],
    def: "Peu importe la méthode pourvu qu'on gagne. (Machiavel n'a jamais écrit cette phrase. Ce qui est, en soi, assez machiavélique.)",
    quote: "La fin justifie les moyens. Et la fin de ce débat, c'est ta défaite. Les moyens, tu vas les sentir passer." },
  // ---------- Rebondissements ----------
  { id: 'culpabilite', name: 'Appel à la culpabilité', cost: 3, rarity: 'R', family: 'emotion', art: '😔',
    ops: [{ op: 'counter', n: 1 }, { op: 'draw', n: 1 }],
    def: "Faire de chaque critique une agression, et de chaque contradicteur un bourreau. Attaquer devient gênant.",
    quote: "Tu n'as pas honte de penser que {antithese} ? Avec tout ce qui se passe dans le monde ?" },
  { id: 'bouche_cousue', name: 'Bouche cousue', cost: 6, rarity: 'R', family: 'diversion', art: '🪡',
    ops: [{ op: 'gag' }],
    def: "Couper la parole, parler plus fort, reprendre le micro. Le débat est plus simple quand l'autre ne parle pas.",
    quote: "Laisse-moi finir. Non, laisse-moi finir. Je n'ai pas fini. Je ne finirai jamais." },
  { id: 'bout_langue', name: 'Sur le bout de la langue', cost: 1, rarity: 'C', family: 'diversion', art: '👅',
    ops: [{ op: 'scry', n: 2, discard: true }],
    def: "Promettre un argument imparable qu'on n'arrive pas à formuler. On en trouvera bien un autre en attendant.",
    quote: "J'ai un argument imparable sur {sujet}… il est là… sur le bout de la langue… attends…" },
  { id: 'ca_argument', name: "Ça, c'est un argument !", cost: 2, rarity: 'PC', family: 'autorite', art: '🗃️',
    ops: [{ op: 'tutor', family: 'autorite' }, { op: 'recycle', family: 'autorite', n: 1 }],
    def: "Ressortir la même citation prestigieuse à chaque débat. Elle a fait ses preuves : elle n'a jamais rien prouvé.",
    quote: "{autorite} l'a dit, et ça, c'est un argument. Je le ressortirai, d'ailleurs." },
  { id: 'streisand', name: 'Effet Streisand', cost: 2, rarity: 'PC', family: 'emotion', art: '📸',
    ops: [{ op: 'dmg', n: 2 }, { op: 'streisand', n: 4 }],
    def: "Plus on tente de censurer une information, plus elle se répand. Censurez à vos risques et périls.",
    quote: "Vas-y, essaie de faire taire mon argument. Tu verras ce qui arrive." },
  { id: 'brandolini', name: 'Loi de Brandolini', cost: 3, rarity: 'R', family: 'logique', art: '🐂',
    ops: [{ op: 'bobard', n: 2 }, { op: 'dmg', n: 1 }],
    def: "Il faut beaucoup plus d'énergie pour réfuter une ânerie que pour la produire. Produisez donc.",
    quote: "Je vais te dire deux ou trois choses fausses sur {sujet}. Bon courage pour les démentir." },
  { id: 'bobard', name: 'Bobard', cost: 1, rarity: 'C', family: 'diversion', art: '🗞️', token: true,
    ops: [{ op: 'rumeur', n: 1 }, { op: 'draw', n: 1 }],
    def: "Une rumeur vous concernant. Fausse, évidemment. Mais tant que vous ne la démentez pas, elle circule.",
    quote: "Non, ce n'est pas vrai ! Je n'ai jamais dit ça ! Enfin, pas comme ça." },
];

export const CARD = Object.fromEntries(CARDS.map(c => [c.id, c]));
/** Cartes qu'on peut posséder (les jetons comme les Bobards n'existent qu'en débat). */
export const COLLECTIBLE = CARDS.filter(c => !c.token);

const plural = (n, s, p = s + 's') => (n > 1 ? p : s);

/** Texte de règle généré depuis les effets. */
export function describeOp(o) {
  switch (o.op) {
    case 'dmg': return `Inflige <b>${o.n}</b> Renoncement.`;
    case 'hits': return `Inflige <b>${o.n}</b> Renoncement, <b>${o.times}</b> fois.`;
    case 'handDmg': return `Inflige 1 Renoncement par carte dans la main adverse (max ${o.max}).`;
    case 'mirror': return `Inflige autant que le dernier sophisme adverse (min ${o.min}).`;
    case 'self': return `Vous subissez ${o.n} Renoncement (la honte).`;
    case 'both': return `Inflige <b>${o.n}</b> Renoncement à l'adversaire… et <b>${o.self}</b> à vous.`;
    case 'sunk': return `Inflige ${o.n}, +1 par tranche de ${o.per} de votre propre Renoncement.`;
    case 'combo': return `Inflige ${o.n}. <b>+${o.bonus}</b> si vous avez déjà joué une carte ce tour.`;
    case 'retain': return o.n > 1 ? `Vos <b>${o.n}</b> prochains sophismes reviennent en main après usage.` : `Votre prochain sophisme revient en main après usage.`;
    case 'reflect': return `La prochaine attaque reçue est <b>renvoyée</b> à l'adversaire.`;
    case 'discount': return `Votre prochaine carte coûte <b>${o.n}</b> de moins.`;
    case 'steal': return `Volez ${o.n} carte au hasard dans la main adverse.`;
    case 'scry': return o.discard ? `Piochez ${o.n} cartes, gardez-en <b>une</b> : l'autre est défaussée.` : `Regardez les ${o.n} cartes du dessus de votre bibliothèque, gardez-en une.`;
    case 'recall': return `Récupérez une carte de votre défausse.`;
    case 'heal': return `Retire <b>${o.n}</b> de votre Renoncement.`;
    case 'shield': return `+<b>${o.n}</b> Aplomb.`;
    case 'draw': return `Piochez ${o.n} ${plural(o.n, 'carte')}.`;
    case 'tutor': return o.family ? `Cherchez une carte ${FAMILIES[o.family].label} dans votre bibliothèque.` : `Cherchez la carte de votre choix dans votre bibliothèque.`;
    case 'discard': return `L'adversaire défausse ${o.n} ${plural(o.n, 'carte')} au hasard.`;
    case 'buff': return `Votre prochain sophisme inflige +${o.n}.`;
    case 'tax': return `Cartes adverses : coût +${o.n} au prochain tour.`;
    case 'mana': return `+${o.n} Mauvaise foi ce tour-ci.`;
    case 'dot': return `Posture : inflige ${o.n} à chacun de vos ${o.turns} prochains tours.`;
    case 'echo': return `Rejoue les effets de votre carte précédente.`;
    case 'silence': return `L'adversaire ne pioche pas au prochain tour.`;
    case 'cleanse': return `Annule Aplomb, bonus et postures adverses.`;
    case 'mill': return `<b>Meule ${o.n}</b> : l'adversaire oublie pour de bon ${o.n} ${plural(o.n, 'carte')} de sa bibliothèque.`;
    case 'breach': return `L'Aplomb adverse s'effondre.`;
    case 'counter': return `<b>Culpabilité</b> : la prochaine carte adverse voit ses effets <b>retournés</b> contre son auteur.`;
    case 'gag': return `<b>Bâillon</b> : l'adversaire ne peut <b>rien jouer</b> à son prochain tour.`;
    case 'recycle': return `Votre prochaine carte ${FAMILIES[o.family].label} retourne dans votre bibliothèque après usage.`;
    case 'streisand': return `Si l'adversaire vous la fait défausser, <b>il</b> subit <b>${o.n}</b>.`;
    case 'bobard': return `Glisse ${o.n} <b>Bobards</b> dans la main adverse.`;
    case 'rumeur': return `Tant qu'elle est dans votre main : +${o.n} Renoncement à chaque début de tour. Jouez-la pour démentir.`;
    default: return '';
  }
}
export const describe = card => card.ops.map(describeOp).join(' ') + (card.coupBas ? ` <b>Coup bas</b> : vous subissez ${COUP_BAS_SELF}.` : '');
/** Coup bas : attaque bon marché et efficace, mais qui éclabousse. Limité par deck. */
export const COUP_BAS_SELF = 1;
export const COUP_BAS_MAX = 6;
export const coupBasCount = ids => ids.filter(id => CARD[id]?.coupBas).length;

/** Carte qui inflige des dégâts directs ? */
export const isOffensive = card => card.ops.some(o => ['dmg', 'hits', 'handDmg', 'mirror', 'dot', 'both', 'sunk', 'combo'].includes(o.op));

export const STARTER_DECK = [
  'ad_hominem', 'ad_hominem', 'genetique', 'genetique', 'hareng', 'hareng',
  'paille', 'paille', 'pitie', 'pitie', 'autorite', 'autorite',
  'tradition', 'tradition', 'post_hoc', 'post_hoc', 'peur', 'peur',
  'juste_milieu', 'juste_milieu',
];
export const DECK_SIZE = 20;
