// Adversaires : uniquement des philosophes célèbres, du cynique au pessimiste en chef.
export const OPPONENTS = [
  {
    id: 'diogene', name: 'Diogène', title: 'Le Cynique — vit dans un tonneau', portrait: 'diogene',
    reward: 80, noise: 3, voice: 150, unlockCard: 'diogene',
    intro: "*sort du tonneau* Ôte-toi de mon soleil. Ah, tu viens débattre ? Je cherche un homme depuis des années avec ma lanterne. Ce n'est toujours pas toi.",
    win: "*retourne dans son tonneau* Bon. Je vais aller aboyer sur Platon.",
    lose: "Tu as gagné. Je te laisserais bien ma lanterne, mais elle cherche encore.",
    style: 'bucher', deck: ['ad_hominem', 'ad_hominem', 'genetique', 'genetique', 'tu_quoque', 'circonstanciel', 'peur', 'peur', 'ridicule', 'pitie', 'pitie', 'surenchere', 'surenchere', 'streisand', 'nauseam', 'hareng', 'hareng', 'post_hoc', 'post_hoc', 'juste_milieu'],
  },
  {
    id: 'socrate', name: 'Socrate', title: "Le Taon d'Athènes — ne sait rien, et le sait", portrait: 'socrate',
    reward: 110, noise: 3, voice: 95, unlockCard: 'socrate', edge: 1, shield: 2,
    intro: "Ô mon ami, tu sembles si sûr de toi. Instruis-moi donc, moi qui ne sais rien… *ses yeux brillent dangereusement*",
    win: "Tu vois ? Tu ne savais pas. Moi non plus. Mais moi, je le savais.",
    lose: "Hmm. Quelqu'un aurait-il une coupe de ciguë ? Pour me détendre.",
    style: 'enfumage', deck: ['faux_dilemme', 'faux_dilemme', 'post_hoc', 'post_hoc', 'generalisation', 'generalisation', 'circulaire', 'charge_preuve', 'ecossais', 'ecossais', 'hareng', 'hareng', 'paille', 'paille', 'whatabout', 'juste_milieu', 'bout_langue', 'culpabilite', 'juste_milieu', 'nirvana'],
  },
  {
    id: 'descartes', name: 'René Descartes', title: 'Le Douteur Méthodique — perruque incluse', portrait: 'descartes',
    reward: 140, noise: 1.8, voice: 120, unlockCard: 'descartes', shield: 5,
    intro: "Je doute de tout. De ce débat, de ce sujet, de ton existence même. Mais je pense, donc je vais gagner.",
    win: "Je pense, donc je suis. Tu renonces, donc tu n'es plus. Logique.",
    lose: "Un malin génie a certainement truqué ce débat. Je vais méditer là-dessus. Dans un poêle.",
    style: 'logique', deck: ['meta', 'ignorance', 'texan', 'texan', 'simplification', 'faux_dilemme', 'faux_dilemme', 'generalisation', 'generalisation', 'post_hoc', 'post_hoc', 'juste_milieu', 'circulaire', 'charge_preuve', 'ecossais', 'nirvana', 'cout_irrecuperable', 'brandolini', 'bout_langue', 'descartes'],
  },
  {
    id: 'beauvoir', fem: true, name: 'Simone de Beauvoir', title: "L'Existentialiste — turban de combat", portrait: 'beauvoir',
    reward: 170, noise: 1.5, voice: 260, unlockCard: 'beauvoir', shield: 6,
    intro: "On ne naît pas contradicteur, on le devient. Toi, tu es en bonne voie. Commençons.",
    win: "L'existence précède l'essence. Ta défaite, elle, précédait le débat.",
    lose: "Soit. Je consignerai cette défaite dans mes Mémoires. Tome 4, page 812, en note de bas de page.",
    style: 'proces', deck: ['circonstanciel', 'circonstanciel', 'puits', 'puits', 'tu_quoque', 'ad_hominem', 'ad_hominem', 'genetique', 'cout_irrecuperable', 'faux_dilemme', 'faux_dilemme', 'ignorance', 'generalisation', 'generalisation', 'ecossais', 'charge_preuve', 'nirvana', 'culpabilite', 'streisand', 'beauvoir'],
  },
  {
    id: 'kant', name: 'Emmanuel Kant', title: "Le Ponctuel — n'a jamais quitté Königsberg", portrait: 'kant',
    reward: 200, noise: 1.2, voice: 135, unlockCard: 'kant',
    intro: "Il est 15 h 30 précises. Le débat commence. Agis de telle sorte que ta mauvaise foi puisse être érigée en loi universelle.",
    win: "Parfait. Il est 15 h 47. Je peux aller faire ma promenade.",
    lose: "Inacceptable. Ce débat a duré deux minutes de plus que prévu. Les voisins vont régler leurs horloges de travers.",
    style: 'langue_bois', deck: ['autorite', 'autorite', 'ca_argument', 'ca_argument', 'tradition', 'tradition', 'populum', 'survivant', 'faux_expert', 'etudes', 'nature', 'element_langage', 'motte', 'whatabout', 'whatabout', 'hareng', 'poteaux', 'bouche_cousue', 'noyer', 'kant'],
  },
  {
    id: 'nietzsche', name: 'Friedrich Nietzsche', title: 'Le Philosophe au Marteau — moustache légendaire', portrait: 'nietzsche',
    reward: 250, noise: 0.9, voice: 85, unlockCard: 'nietzsche', shield: 3, edge: 1, shield: 8,
    intro: "Quand tu regardes longtemps l'abîme de mon argumentation, l'abîme regarde aussi en toi. Prépare-toi : je philosophe au marteau.",
    win: "Ce qui ne m'a pas tué m'a rendu plus fort. Toi, en revanche…",
    lose: "Dieu est mort. Et maintenant ma dignité aussi. Quelle semaine.",
    style: 'alarmisme', deck: ['godwin', 'gish', 'surenchere', 'ridicule', 'consequences', 'consequences', 'peur', 'peur', 'populum', 'populum', 'faux_expert', 'etudes', 'clash', 'pente', 'pente', 'streisand', 'autorite', 'autorite', 'brandolini', 'nietzsche'],
  },
  {
    id: 'schopenhauer', name: 'Arthur Schopenhauer', title: "Le Pessimiste — auteur de « L'Art d'avoir toujours raison »", portrait: 'schopenhauer',
    reward: 300, noise: 0.6, voice: 80, unlockCard: 'schopenhauer', shield: 5, edge: 1, shield: 8,
    intro: "La vérité ? Quelle naïveté. Il ne s'agit pas d'avoir raison, il s'agit de GAGNER, jeune insolent. J'ai écrit 38 stratagèmes pour cela. Mon caniche, Atma, en connaît 12.",
    win: "Stratagème 38, comme toujours. La vie est souffrance, surtout la vôtre.",
    lose: "Vous avez gagné. Ceci confirme simplement que le monde est absurde. Viens, Atma.",
    style: 'tout', deck: ['godwin', 'puits', 'puits', 'circonstanciel', 'motte', 'motte', 'question_piege', 'bouche_cousue', 'recuperation', 'faux_expert', 'faux_expert', 'etudes', 'meta', 'meta', 'ignorance', 'gish', 'consequences', 'culpabilite', 'ridicule', 'schopenhauer'],
  },
];
export const OPP = Object.fromEntries(OPPONENTS.map(o => [o.id, o]));

// Philosophes jouables : Protagoras d'office, les autres une fois battus.
export const AVATARS = [
  { id: 'protagoras', unlock: null, motto: "« L'homme est la mesure de toute chose. » Surtout moi." },
  { id: 'diogene', unlock: 'diogene', motto: 'Débat depuis son tonneau. Ne se lave pas, ne cède pas.' },
  { id: 'socrate', unlock: 'socrate', motto: 'Pose des questions jusqu\'à ce que tout le monde pleure.' },
  { id: 'descartes', unlock: 'descartes', motto: 'Doute de tout, sauf de lui-même.' },
  { id: 'beauvoir', unlock: 'beauvoir', motto: 'Ne naît pas d\'accord avec vous. Ne le deviendra pas.' },
  { id: 'kant', unlock: 'kant', motto: 'Toujours à l\'heure. Toujours catégorique.' },
  { id: 'nietzsche', unlock: 'nietzsche', motto: 'Argumente au marteau. La moustache fait le reste.' },
  { id: 'schopenhauer', unlock: 'schopenhauer', motto: '38 stratagèmes et un caniche.' },
];
