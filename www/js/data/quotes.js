// Variantes de répliques par carte (en plus de `quote` dans cards.js).
// Chaque réplique doit montrer le sophisme EN ACTION, pas seulement le nommer.
// Variables : {sujet} {these} {antithese} {autorite} {peur} {tradition} {travers} {diversion}
export const QUOTES = {
  ad_hominem: [
    "Tu prétends que {antithese} ? Venant de quelqu'un qui {travers} ? Sérieusement ?",
    "Je ne vais pas débattre de {sujet} avec quelqu'un qui {travers}. J'ai une réputation.",
    "On sait tous ce que tu vaux. Donc on sait ce que vaut ton avis sur {sujet}.",
  ],
  genetique: [
    "Tu tiens ça de ton beau-frère, non ? Alors c'est forcément faux.",
    "Cette idée a été inventée par des gens qui {travers}. Affaire classée.",
    "D'où tu sors ça ? D'une vidéo de quarante secondes ? Voilà, tout est dit.",
  ],
  circonstanciel: [
    "Bien sûr que tu défends l'idée que {antithese}. Ça t'arrange, avoue.",
    "Tu ne serais pas un peu payé pour dire ça, par hasard ?",
    "Avec ta situation, tu ne peux PAS être objectif sur {sujet}. Moi si. Évidemment.",
  ],
  tu_quoque: [
    "Tu me reproches ma mauvaise foi ? Et la tienne, elle est en vacances ?",
    "Facile de critiquer quand on {travers}, hein.",
    "Tu fais exactement la même chose. Donc j'ai le droit. C'est la règle.",
  ],
  puits: [
    "Avant que mon contradicteur ne parle : sachez qu'il ment souvent. Voilà, c'est à vous.",
    "Attention, ce que vous allez entendre sur {sujet} est financé par des intérêts obscurs. Je vous laisse la parole.",
    "Petite précision avant ton intervention : personne ne te croit. Bonne chance !",
  ],
  godwin: [
    "Tu sais qui d'autre pensait que {antithese} ? …Je ne dirai pas son nom. Mais il avait une moustache.",
    "Cette façon de penser, on l'a déjà vue. Dans les années 30. Je dis ça, je dis rien.",
    "Ah, ce discours sur {sujet}… Ça rappelle les heures les plus sombres de notre histoire.",
  ],
  hareng: [
    "Intéressant. Au fait, vous avez vu {diversion} ? Incroyable, non ?",
    "{sujet}, d'accord, mais le vrai problème de notre société, c'est {diversion}.",
    "Avant de répondre, j'aimerais qu'on parle cinq minutes de {diversion}. Juste cinq. Ou quarante.",
  ],
  paille: [
    "Donc, selon toi, il faudrait rendre {sujet} obligatoire dès la maternelle ? C'est délirant !",
    "Ce que tu dis en fait, c'est que tous ceux qui pensent que {these} sont des imbéciles. Tu m'insultes !",
    "Si je résume ta position : le chaos, l'anarchie, et {peur}. Merci, c'était limpide.",
  ],
  noyer: [
    "Écoute, je pense que, quelque part, au fond, structurellement, la question de {sujet} est une question… complexe. Voilà.",
    "Il faudrait d'abord définir chaque mot de la question. On s'y met ? On a jusqu'à jeudi ?",
    "Je répondrai à ta question par une autre question, qui appellera elle-même une réflexion sur la notion de réponse.",
  ],
  whatabout: [
    "Et quand quelqu'un de ton camp {travers}, personne ne dit rien ?",
    "Tu t'indignes pour {sujet}, mais pour {diversion}, silence radio. Curieux.",
    "Avant de me faire la leçon, balaie devant ta porte. Et devant celle de tes amis.",
  ],
  poteaux: [
    "Ton exemple ne compte pas. Ni celui-là. Ni le prochain, je te préviens.",
    "Oui, bon, tu as une preuve. Mais en as-tu DEUX ? Indépendantes ? Validées par {autorite} ?",
    "D'accord, tu as répondu à ma question. Mais entre-temps, ce n'est plus la question.",
  ],
  motte: [
    "Je dis juste qu'il faut se poser des questions sur {sujet}. C'est interdit de se poser des questions ?",
    "Quand je disais « {these} », je voulais dire « peut-être, parfois, selon les cas ». Évidemment.",
    "Moi, j'ai juste dit que le monde est complexe. Tu ne vas quand même pas contester ça ?",
  ],
  autorite: [
    "Je cite {autorite} : « {these} ». Fin de la discussion.",
    "Tu as lu {autorite} ? Non ? Alors je ne vois pas pourquoi on t'écouterait.",
    "Quand {autorite} parle, on se tait. Toi y compris.",
  ],
  populum: [
    "Fais un sondage dans la rue : tout le monde te dira que {these}. Tout le monde !",
    "Trois millions de vues pour la vidéo qui dit que {these}. Tu as combien de vues, toi ?",
    "La majorité a toujours raison. C'est pour ça qu'on l'appelle la majorité.",
  ],
  tradition: [
    "Mes parents pensaient que {these}, leurs parents aussi. Tu vas leur dire en face qu'ils avaient tort ?",
    "{tradition}. Tu ne vas pas balayer des siècles d'habitudes avec ton petit argument.",
    "Depuis la nuit des temps, {these}. Et la nuit des temps, c'est long.",
  ],
  nature: [
    "Les animaux ne se posent pas la question. Ils savent, eux, que {these}.",
    "C'est dans l'ordre des choses. Tu veux aller contre l'ordre des choses ?",
    "Rien de plus naturel que de penser que {these}. Je l'ai senti dans mes tripes. Elles sont bio.",
  ],
  nouveaute: [
    "Les jeunes, aujourd'hui, pensent tous que {these}. Tu veux être ringard ?",
    "C'est la dernière tendance. Et une tendance n'a jamais eu tort, par définition.",
    "Ton argument n'a même pas de version 2.0. Le mien a une appli.",
  ],
  etudes: [
    "Une étude de l'université de Quelque-Part prouve que {these}. Avec un graphique. En couleur.",
    "97 % des scientifiques sont d'accord avec moi. Les 3 % restants sont payés par {diversion}.",
    "C'est scientifiquement prouvé. Je n'ai pas la source sur moi, mais c'est prouvé.",
  ],
  faux_expert: [
    "Un ami kiné m'a confirmé que {these}. Il a fait deux ans de médecine. Presque.",
    "J'ai interrogé un astronaute à la retraite sur {sujet}. Il était formel.",
    "Mon garagiste a un avis très tranché sur {sujet}. Et il ne s'est jamais trompé sur mes freins.",
  ],
  post_hoc: [
    "J'ai commencé à croire que {these}, et le lendemain j'ai trouvé 20 € par terre. Voilà.",
    "Depuis que les gens pensent que {antithese}, les factures augmentent. Tu fais le lien ?",
    "Mon chat a éternué juste après que tu as parlé. Même lui n'est pas d'accord.",
  ],
  faux_dilemme: [
    "C'est simple : soit {these}, soit c'est la fin de tout. Il n'y a pas de troisième voie.",
    "Tu es avec moi ou contre moi. Et contre moi, c'est contre le bon sens.",
    "Soit tu acceptes que {these}, soit tu acceptes que {peur}. Je t'écoute.",
  ],
  generalisation: [
    "J'ai croisé deux personnes qui pensent que {antithese}. Deux ! C'est une épidémie.",
    "Chaque personne qui pense comme toi {travers}. J'en connais au moins une.",
    "Une fois, j'ai essayé {sujet}. Une fois. Mon avis est définitif.",
  ],
  juste_milieu: [
    "Coupons la poire en deux : tu as tort, mais à moitié.",
    "Soyons raisonnables : la vérité se situe entre mon avis et… mon avis.",
    "Je propose un compromis : on dit que {these}, mais doucement.",
  ],
  pente: [
    "Si on accepte que {antithese}, après ce sera {diversion}, puis {peur}. C'est mathématique.",
    "D'abord on dit que {antithese}, ensuite on ne dit plus bonjour, et enfin c'est l'anarchie.",
    "Un petit pas pour {sujet}, un grand plongeon vers {peur}.",
  ],
  circulaire: [
    "C'est vrai parce que c'est écrit. Et c'est écrit parce que c'est vrai.",
    "Le fait que {these} est la meilleure preuve que {these}. Tu ne peux pas lutter contre ça.",
    "Je le sais parce que je le sais. Mon intuition ne m'a jamais trompé, d'après mon intuition.",
  ],
  ecossais: [
    "Un vrai passionné de {sujet} saurait que {these}. Donc tu n'es pas un vrai passionné.",
    "Ceux qui pensent que {antithese} ? Ce ne sont pas de vrais experts, voilà tout.",
    "Ton contre-exemple ne compte pas : un vrai, un authentique, n'aurait jamais fait ça.",
  ],
  ignorance: [
    "Personne n'a jamais prouvé que {antithese}. Donc {these}. Logique.",
    "Tu n'as aucune preuve du contraire ? Alors j'ai raison par défaut.",
    "La science n'a pas tout expliqué sur {sujet}. Donc mon explication est la bonne.",
  ],
  peur: [
    "Tu sais ce qui arrive aux gens qui pensent que {antithese} ? Moi non plus, mais c'est sûrement horrible.",
    "Continue comme ça et dans dix ans, {peur}. Tu dormiras bien, toi ?",
    "Ce que tu proposes est dangereux. Je ne sais pas encore pourquoi, mais c'est dangereux.",
  ],
  pitie: [
    "Tu vas vraiment contredire quelqu'un qui a passé une semaine aussi difficile que la mienne ?",
    "Si tu savais tout ce que j'ai sacrifié pour défendre l'idée que {these}… *renifle*",
    "Pense à ma grand-mère. Elle croyait que {these}. Tu veux lui briser le cœur ?",
  ],
  ridicule: [
    "Attends, tu crois VRAIMENT que {antithese} ? *rit pendant onze secondes*",
    "Ha ! Tu devrais faire de la scène. Ton avis sur {sujet}, c'est un sketch.",
    "Mesdames et messieurs, il pense que {antithese}. Je n'ai rien à ajouter. *applaudit lentement*",
  ],
  nauseam: [
    "Je le dis et je le redirai : {these}. Et demain, je le redirai encore.",
    "Comme je le disais il y a cinq minutes, et il y a dix minutes : {these}.",
    "{these}. Tu veux que je le dise plus fort ? {these} !",
  ],
  consequences: [
    "Si {antithese}, alors la vie n'aurait plus de sens. Donc ce n'est pas vrai.",
    "Admettre que {antithese}, ce serait trop déprimant. Je refuse cette réalité.",
    "Imagine un monde où {antithese}. Horrible, hein ? Voilà : c'est faux.",
  ],
  gish: [
    "Un : {these}. Deux : {autorite}. Trois : {diversion}. Quatre : les études. Cinq — attends, j'en ai encore vingt.",
    "Je vais te donner douze raisons en trente secondes. Il te faudra trois heures pour y répondre. Prêt ?",
    "Et puis il y a {sujet}, et {diversion}, et {tradition}, et… tu notes ? Tu ne notes pas ?",
  ],
  question_piege: [
    "Pourquoi détestes-tu autant {sujet} ? Réponds simplement.",
    "Depuis quand as-tu cessé de dire des bêtises ? Ce matin ? Hier ?",
    "Tu reconnais que tu avais tort, ou tu continues à mentir ? Choisis.",
  ],
  meta: [
    "Ton argument est un sophisme ! Donc ta conclusion est fausse ! Donc {these} ! …Attendez.",
    "J'ai repéré une faute de logique chez toi. J'ai donc gagné. C'est ça, la logique.",
    "Ah ! Un homme de paille ! Ou un hareng rouge ! En tout cas, c'est un poisson, donc tu as tort.",
  ],
  clash: [
    "Je préfère perdre toute crédibilité plutôt que te laisser dire que {antithese} !",
    "*renverse la table* VOILÀ ce que je pense de ton avis sur {sujet} !",
    "On va régler ça comme des adultes : en criant plus fort l'un que l'autre !",
  ],
  nirvana: [
    "Tant qu'il n'existe pas de solution parfaite, aucune solution ne vaut rien. Même pas la mienne. Surtout pas la tienne.",
    "Si ça ne règle pas TOUT sur {sujet}, ça ne règle rien. Moi compris.",
    "Ton idée a un défaut. Une seule. Elle est donc à jeter, comme toutes les autres.",
  ],
  element_langage: [
    "Ce qui compte, c'est le concret, le terrain, les gens. Et {these}.",
    "Je n'ai pas de réponse, mais j'ai une formule. Elle resservira.",
    "Ma position est claire, constante et responsable : {these}. Je l'ai répétée ce matin à la radio.",
  ],
  disque_raye: [
    "Plus je le répète, plus c'est vrai. C'est prouvé. Je l'ai répété.",
    "{these}, {these}, {these}. Tu sens ? Ça commence à sonner juste.",
    "Si je le dis assez souvent, même toi tu finiras par penser que {these}.",
  ],
  charge_preuve: [
    "Ah, tu veux des preuves ? Commence par prouver que tu as le droit d'en demander.",
    "Je n'ai rien à démontrer. C'est toi qui débarques avec l'idée que {antithese}.",
    "Prouve-moi que {sujet} n'est pas exactement comme je le dis. Tu as une heure.",
  ],
  recuperation: [
    "Ce que tu viens de dire prouve en fait que {these}. Si, si. Réfléchis.",
    "Merci de m'avoir prêté cet argument. Je ne te le rendrai pas.",
    "C'est exactement ce que je disais ! Enfin, maintenant, c'est ce que je dis.",
  ],
  cout_irrecuperable: [
    "J'ai trop perdu dans ce débat pour avoir tort maintenant !",
    "Reculer ? Après tout ce que j'ai dit sur {sujet} ? Plutôt mourir sur cette colline.",
    "J'ai investi trop d'énergie dans l'idée que {these} pour la lâcher. Je double la mise.",
  ],
  surenchere: [
    "Tu crois que c'était fort ? Attends la suite sur {sujet}.",
    "J'en remets une couche. Puis une deuxième. Les couches, c'est mon métier.",
    "Et je vais plus loin : non seulement {these}, mais c'est une évidence COSMIQUE.",
  ],
  simplification: [
    "Il n'y a qu'une seule cause à tout ça. Et devine quoi : c'est celle qui m'arrange.",
    "Pas besoin de réfléchir, il suffit d'un peu de bon sens. Le mien.",
    "Résumons {sujet} en trois mots : j'ai raison.",
  ],
  texan: [
    "J'ai choisi les exemples qui m'arrangent. Comme tout le monde, non ?",
    "Sur cent cas, trois me donnent raison. Je te présente ces trois cas.",
    "J'ai tiré au hasard, et regarde : en plein dans la cible. Que j'ai dessinée après, d'accord.",
  ],
  survivant: [
    "Mon grand-père n'a jamais cru que {antithese} et il a vécu cent ans. Les autres ne sont plus là pour témoigner.",
    "Les gagnants ont tous pensé que {these}. Les perdants, on ne leur a pas demandé.",
    "Toutes les vieilles idées qui sont restées sont excellentes. La preuve : elles sont restées.",
  ],
  schopenhauer: [
    "Stratagème 38 : quand on a tort, on insulte. J'ai tort ? Peu importe. Vous êtes un cuistre.",
    "Votre argument sur {sujet} a la profondeur d'une flaque. Et encore : les flaques reflètent le ciel.",
    "La vie est souffrance. Vous écouter en est la preuve.",
  ],
  socrate: [
    "Dis-moi, mon ami : qu'est-ce que {sujet} ? …Non ? Alors comment peux-tu en parler ?",
    "Si tu sais ce qu'est {sujet}, peux-tu me le définir ? Et cette définition, peux-tu la définir ?",
    "Je ne fais qu'accoucher les esprits. Le tien semble… stérile, sur ce sujet.",
  ],
  diogene: [
    "*croque bruyamment une olive* Ton argument sur {sujet} ? Je l'ai cherché avec ma lanterne. Rien.",
    "Ôte-toi de mon soleil, et emporte ton avis sur {sujet} avec toi.",
    "Platon dirait que {antithese}. Platon dit beaucoup de choses. *aboie*",
  ],
  gorgias: [
    "Je pourrais te prouver que {these}, puis te prouver le contraire. Le premier est gratuit.",
    "La parole est un tyran puissant. Et je suis son chef de cabinet.",
    "Je n'ai pas besoin d'avoir raison sur {sujet}. J'ai besoin que tu le croies.",
  ],
  zenon: [
    "Ton argument n'atteindra jamais sa conclusion. Il en est toujours à la moitié de la moitié.",
    "Une flèche en vol est immobile à chaque instant. Ton raisonnement aussi.",
    "Tu ne m'as pas encore rattrapé. Et tu ne me rattraperas jamais. Mathématiquement.",
  ],
  descartes: [
    "Et si un malin génie t'avait fait croire que {antithese} ? Tu y as pensé ?",
    "Je pense, donc je suis. Tu penses que {antithese}, donc… tu n'es pas grand-chose.",
    "J'ai tout remis en doute, puis j'ai tout reconstruit. Et miracle : {these}.",
  ],
  beauvoir: [
    "On ne naît pas sûr de soi, on le devient. Toi, tu as sauté des étapes.",
    "Ton argument est enfermé dans son immanence. Le mien, lui, se transcende.",
    "Je l'écrirai dans mes Mémoires : ce jour-là, quelqu'un a cru que {antithese}.",
  ],
  kant: [
    "Si chacun pensait que {antithese}, le monde serait une contradiction. Je l'ai calculé avant ma promenade.",
    "Ton argument n'est pas universalisable. Le mien l'est : je l'ai testé sur moi-même.",
    "Le ciel étoilé au-dessus de moi, la loi morale en moi, et ton erreur sur {sujet} devant moi.",
  ],
  nietzsche: [
    "Ton opinion sur {sujet} est humaine, trop humaine. *frappe la table au marteau*",
    "Deviens ce que tu es : quelqu'un qui a tort.",
    "Je sonde ton idole au marteau… *TONG*… Creux. Comme prévu.",
  ],
  machiavel: [
    "Il vaut mieux être craint qu'aimé. Sur {sujet}, je ne suis ni l'un ni l'autre, mais je gagne.",
    "Tous les coups sont permis. Celui-ci en particulier.",
    "Le Prince ne se demande pas s'il a raison. Il se demande si on le croira. Et toi, tu y crois déjà.",
  ],
  culpabilite: [
    "Si tu m'attaques là-dessus, c'est toi qui auras ma déprime sur la conscience.",
    "Vas-y, attaque. Mais tu devras vivre avec ça.",
    "Je ne dis rien. Je te regarde juste. Avec déception.",
    "Des gens souffrent, et toi, tu ergotes sur {sujet}. Bravo. Vraiment.",
  ],
  bouche_cousue: [
    "Chut. Chut chut chut. C'est moi qui parle. Pendant tout le prochain tour aussi.",
    "Le micro est à moi. Le temps de parole aussi. Toi, tu as droit au hochement de tête.",
    "*parle par-dessus* … donc {these}, et je ne vois pas pourquoi on donnerait la parole à quelqu'un qui {travers}.",
    "Tu auras le droit de répondre. Après la page de pub. Après la fin de l'émission. Après la fin du monde.",
  ],
  bout_langue: [
    "Comment il s'appelle déjà, ce grand penseur qui disait que {these} ? Ça va me revenir.",
    "J'avais deux arguments. J'en garde un. L'autre était nul, de toute façon.",
    "Il y a une étude… non, un livre… non, un podcast… Bref, j'ai raison.",
    "Je l'ai sur le bout des lèvres… Non, de la langue… Enfin, tu vois l'idée.",
  ],
  ca_argument: [
    "Tu veux une référence ? J'en ai une. Toujours la même, mais elle marche.",
    "Quand on cite {autorite}, on ne discute pas. On recite.",
    "Ça, c'est un argument ! Je le range soigneusement, il resservira au prochain dîner.",
  ],
  streisand: [
    "Plus on veut m'empêcher de dire que {these}, plus je le dirai fort.",
    "Tu sais ce qui se passe quand on censure une idée sur {sujet} ? Elle fait le tour d'Internet.",
    "Ils ne veulent pas que vous sachiez que {these}. Partagez avant suppression !",
  ],
  brandolini: [
    "Dix secondes pour lancer une rumeur, dix ans pour la démentir. J'ai dix secondes.",
    "Il paraît que tu es quelqu'un qui {travers}. Je dis juste ce qu'on dit.",
    "Je ne dis pas que c'est vrai. Je dis que c'est possible. Maintenant, démens.",
  ],
  bobard: [
    "Je tiens à démentir formellement cette rumeur. Voilà. Ça m'a coûté un tour.",
    "C'est un bobard ! …Pourquoi ai-je l'impression d'avoir perdu quand même ?",
    "Je démens, je démens, mais plus je démens, plus on en parle.",
  ],
};
