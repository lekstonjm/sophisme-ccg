# Sophisme !? — le CCG de la mauvaise foi

Jeu de cartes à collectionner (PWA) où deux contradicteurs s'affrontent sur des débats d'opinion
(l'immortalité de l'âme, l'IA dans le jeu vidéo, le goût du matcha…) à coups de **sophismes**.
Personne n'est jamais convaincu : on gagne quand l'adversaire **renonce**.

## Le jeu

- **Débats** : uniquement des philosophes célèbres, en style manga poussé à fond. 7 adversaires à débloquer :
  Diogène, Socrate, Descartes, Simone de Beauvoir, Kant, Nietzsche et Arthur Schopenhauer (boss), sur 9 sujets,
  sous la modération de Voltaire. Votre position est tirée au sort : vos convictions n'ont aucune importance.
- **Avatars** : vous incarnez Protagoras, puis chaque philosophe vaincu devient jouable.
- **Cartes** : 62 sophismes (ad hominem, homme de paille, pente glissante, Gish gallop, coût irrécupérable,
  tireur d'élite texan…) répartis en 6 familles et 4 raretés, dont 10 philosophes légendaires qui déclenchent
  un cut-in d'attaque spéciale. Chaque carte a au moins 4 répliques qui mettent le sophisme en scène
  (`www/js/data/quotes.js`), sans répétition immédiate.
- **La roue de la mauvaise foi** : 5 techniques, chacune avec son effet dominant —
  🎯 *Discréditer* (frapper), 🐟 *Détourner* (désorganiser, meule), 🎓 *S'abriter* (se protéger),
  🌀 *Embrouiller* (piocher), 💥 *Émouvoir* (faire monter la pression). Chacune en bat une autre
  (**Riposte** : +2) et les paires non voisines forment des **Figures** (Alarmisme, Bûcher médiatique,
  Procès d'intention, Enfumage, Langue de bois). Chaque adversaire a son style.
- **Ressources** : la *Mauvaise foi* (mana, 2 au premier tour puis +1 par tour, max 10), la jauge de
  *Renoncement* (à 25, on concède) et l'*Aplomb* (bouclier).
- **Garde-fous d'équilibrage** : les *Coups bas* 🥊 (attaques bon marché et efficaces) éclaboussent leur
  auteur (+1) et sont limités à 6 par deck ; une bibliothèque vide se remélange au prix d'une pénalité
  croissante ; après 11 tours chacun, la *fin d'émission* fait monter le Renoncement et coupe soins et
  Aplomb, pour que les débats ne s'éternisent pas.
- **Effets** : chercher une carte dans la bibliothèque, faire défausser, postures sur plusieurs tours,
  taxe sur les cartes adverses, silence, rejouer la carte précédente, dégâts partagés (vous aussi encaissez),
  cartes qui reviennent en main, renvoi d'attaque, vol de carte, réduction de coût, récupération dans la défausse…
  culpabilité (le prochain argument adverse se retourne contre son auteur), bâillon (l'adversaire ne joue pas
  son prochain tour), « sur le bout de la langue » (piocher 2, en garder 1), recyclage des arguments d'autorité,
  effet Streisand (punit celui qui vous fait défausser), loi de Brandolini (des *Bobards* à démentir)…
  Deux sophismes offensifs de la même famille d'affilée déclenchent un **Enchaînement** (+1).
- **Rebondissements** : tous les trois tours, Voltaire annonce un imprévu du direct (coupure pub, fact-checking,
  sondage express, panne de prompteur…) ; le coup de grâce se termine en K.O. rhétorique.
- **Lecture** : rythme réglable pendant le débat (posé, normal, rapide, manuel).
- **Sophistore** : faux magasin en ligne de boosters payés en *Crédits de Crédibilité* (monnaie fictive
  gagnée en débattant), échantillon gratuit quotidien, revente des doublons.
- **PWA** : installable, jouable hors ligne, sauvegarde dans le navigateur (localStorage).

## Structure

```
www/                 site statique déployé tel quel (aucune étape de build)
  index.html, sw.js, manifest.webmanifest, icons/, css/
  js/engine.js       moteur de débat, indépendant du DOM
  js/ai.js           IA de l'adversaire
  js/battle.js       écran de débat (dialogues façon prétoire)
  js/shop.js         Sophistore et ouverture des boosters
  js/collection.js   collection et construction du deck
  js/portraits.js    portraits manga SVG générés (expressions : normal, smug, angry, hurt)
  js/data/           cartes, répliques (quotes.js), dialogues (lines.js), sujets, adversaires
  js/help.js         légende des icônes et des mots-clés
tests/sim.mjs        validation des données, tests des effets, simulation IA contre IA (équilibrage)
tests/meta.mjs       decks types (agressif, défensif, meule…) les uns contre les autres
```

## Développement

```sh
python3 -m http.server 8000 -d www   # puis http://localhost:8000
npm test                             # simulation et vérifications
N=200 npm run meta                   # tableau du méta par archétype
```

Ajouter une carte : une entrée dans `www/js/data/cards.js` (le texte de règle est généré depuis `ops`).
Ajouter un sujet : une entrée dans `www/js/data/topics.js`.

## Déploiement

Le workflow `.github/workflows/deploy.yml` publie `www/` sur GitHub Pages à chaque push sur `main`
(après les tests). Prérequis, une seule fois : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
