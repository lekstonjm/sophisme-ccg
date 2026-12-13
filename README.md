# Sophisme !? — le CCG de la mauvaise foi

Jeu de cartes à collectionner (PWA) où deux contradicteurs s'affrontent sur des débats d'opinion
(l'immortalité de l'âme, l'IA dans le jeu vidéo, le goût du matcha…) à coups de **sophismes**.
Personne n'est jamais convaincu : on gagne quand l'adversaire **renonce**.

## Le jeu

- **Débats** : uniquement des philosophes célèbres, en style manga poussé à fond. 7 adversaires à débloquer :
  Diogène, Socrate, Descartes, Simone de Beauvoir, Kant, Nietzsche et Arthur Schopenhauer (boss), sur 9 sujets,
  sous la modération de Voltaire. Votre position est tirée au sort : vos convictions n'ont aucune importance.
- **Avatars** : vous incarnez Protagoras, puis chaque philosophe vaincu devient jouable.
- **Cartes** : 44 sophismes (ad hominem, homme de paille, pente glissante, Gish gallop…) répartis
  en 6 familles et 4 raretés, dont 9 philosophes légendaires qui déclenchent un cut-in d'attaque spéciale.
- **Ressources** : la *Mauvaise foi* (mana, +1 par tour, max 10), la jauge de *Renoncement*
  (à 20, on concède) et l'*Aplomb* (bouclier).
- **Effets** : chercher une carte dans la bibliothèque, faire défausser, postures sur plusieurs tours,
  taxe sur les cartes adverses, silence, rejouer la carte précédente…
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
  js/data/           cartes, sujets, adversaires
tests/sim.mjs        validation des données + simulation IA contre IA (équilibrage)
```

## Développement

```sh
python3 -m http.server 8000 -d www   # puis http://localhost:8000
npm test                             # simulation et vérifications
```

Ajouter une carte : une entrée dans `www/js/data/cards.js` (le texte de règle est généré depuis `ops`).
Ajouter un sujet : une entrée dans `www/js/data/topics.js`.

## Déploiement

Le workflow `.github/workflows/deploy.yml` publie `www/` sur GitHub Pages à chaque push sur `main`
(après les tests). Prérequis, une seule fois : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
