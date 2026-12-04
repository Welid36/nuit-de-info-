# Red Bull — Wings Experience

Site vitrine interactif en 3D autour des sports extrêmes (Formule 1, motocross, FMX, cliff diving), réalisé pour la **Nuit de l'Info 2026**.

> **Concept publicitaire non officiel, à but pédagogique uniquement.** Ce projet n'est ni affilié à Red Bull ni approuvé par la marque.

## Fonctionnalités

- **Canette 3D** dans l'en-tête : on la fait tourner à la souris ou au doigt, avec 4 saveurs (Original, Red, Tropical, Sugarfree).
- **Formule 1 en 3D** : la caméra tourne autour de la voiture au défilement, avec un compteur (vitesse, rapport, régime) et un bouton *Boost*.
- **Moto de motocross en 3D** : un bouton déclenche un backflip.
- **Mode jour / nuit** : les éclairages et les environnements 3D changent selon le thème. Le choix est mémorisé.
- **3 langues** : français, anglais et arabe (affichage de droite à gauche).
- **Section cinématique et galerie** de photos réelles avec effets de parallaxe et défilement horizontal.
- **Bac à sable de gravité** en 2D : on fait tomber des canettes, on les attrape et on les lance, avec les modes *Zéro G*, *Secouer* et *Effacer*.
- Compteurs animés, apparitions au défilement, barre de progression « énergie ».
- **Responsive** : mise en page adaptée aux téléphones (dès 320 px), aux tablettes et aux ordinateurs. Sous 1100 px, un menu burger remplace les liens, et le cadrage des scènes 3D s'élargit sur les écrans étroits.
- Respect du réglage *réduire les animations* (`prefers-reduced-motion`) et repli sans 3D pour les anciens navigateurs.

## Lancer le projet

Aucune installation ni étape de build n'est nécessaire : c'est du HTML, CSS et JavaScript pur.

1. Ouvrir `index.html` dans un navigateur récent (Chrome, Edge, Brave, Firefox).
2. Une **connexion internet** est nécessaire : la bibliothèque 3D [three.js](https://threejs.org/) (v0.160) est chargée depuis le CDN jsDelivr.

Pour un serveur local (facultatif) :

```bash
python -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

```
redbulle-v2/
├── index.html          # Page unique + les 3 scènes 3D (module three.js en bas du fichier)
├── css/
│   └── style.css       # Mise en page, thèmes clair/sombre, animations
├── js/
│   ├── app.js          # Langues FR/EN/AR, thème, apparitions, compteurs, parallaxe, galerie
│   └── playground.js   # Bac à sable de gravité (canvas 2D)
└── assets/img/         # Photos (galerie, cartes, section cinématique)
    └── _originals/     # Versions pleine taille de fmx.jpg et can.jpg (non utilisées par le site)
```

## Performances et mémoire

Le site est optimisé pour tourner sur des machines modestes (testé sur un PC avec 8 Go de RAM) :

- **Une scène 3D n'existe que lorsqu'elle est proche de l'écran.** Son moteur WebGL est préparé environ 600 px avant qu'elle apparaisse. À plus de 1400 px de l'écran, il est détruit : contexte, cartes d'environnement et ombres sont libérés. En haut de page, seule la canette est en mémoire.
- Chaque scène ne calcule que l'éclairage d'environnement du thème affiché (jour *ou* nuit). L'autre n'est calculé qu'au premier changement de thème.
- Une seule boucle d'animation pour toutes les scènes. Seules les scènes visibles sont dessinées, et rien n'est dessiné quand l'onglet est caché.
- Densité de pixels plafonnée à 1,5, antialiasing désactivé, ombres simples en 512 px.
- Images en chargement différé (`loading="lazy"`), 1280 px au maximum.

Mesure dans Brave (haut de page, après avoir parcouru tout le site) : environ 214 Mo de mémoire GPU, contre environ 330 Mo avant ces optimisations.

## Crédits photos

Toutes les photos proviennent de **Wikimedia Commons** :

| Photo | Auteur | Licence |
|---|---|---|
| F1 Dutch GP 2024 | Steffen Prößdorf | CC BY-SA 4.0 |
| RB20 Suzuka | BWard 1997 | CC BY 4.0 |
| RB19 | Calreyn88 | CC BY-SA 4.0 |
| RB20 Chinese GP garage | Liyicheng2004 | CC BY-SA 4.0 |
| Motocross 2008 | Christopher Schmid | CC BY 2.0 |
| FMX Air Race 2018 | Japanbird | CC BY-SA 4.0 |
| FMX backflip | Petervanastharod | CC BY-SA 4.0 |
| Cliff Diving Wolfgangsee | Tigerente | CC0 |
| Canette | VincentLR | CC BY-SA 4.0 |

Les modèles 3D (canette, F1, moto) sont construits directement en code avec three.js, sans fichier de modèle externe.
