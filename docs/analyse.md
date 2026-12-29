# Analyse : Le blind test de Noël

Date : 23 décembre 2026. Statut : proposition à valider.
Version analysée : `index.html` du commit `8ddfbbe`, plus récente que le fichier `Blind test de Noel.html` fourni.

## 1. En bref

- L'application est déjà jouable. Priorité : la mettre en ligne telle quelle, puis l'améliorer.
- Les 570 titres du catalogue ont tous donné un extrait le jour du test.
- Les trois défauts de fiabilité repérés (n° 1, 2 et 4) sont corrigés depuis.
- Architecture conseillée : site statique découpé en modules JavaScript natifs, sans framework, sans serveur ni étape de build.
- Amélioration la plus rentable : enregistrer l'identifiant Apple de chaque titre. Cela supprime presque toute l'attente et fige la bonne version de chaque chanson.

### Hypothèses à confirmer

1. On joue dans la même pièce, sur un seul écran, avec un animateur qui attribue les points.
2. L'usage est familial et non commercial.
3. Tu développes, ce document sert de référence.

Si l'hypothèse 1 est fausse (téléphones utilisés comme buzzers, par exemple), l'architecture change : voir l'option C en partie 5.

## 2. Le fichier fourni et le repo

Le repo `cpelhate/BlindText` existe déjà. Il est public et contient une version plus avancée que le fichier fourni. **Ne pas écraser `index.html` avec le fichier fourni.** Le repo ajoute :

- « Changer de catégorie » en cours de partie, avec conservation des scores ;
- « Continuer avec ces scores » et « Repartir à zéro » au podium ;
- une double confirmation avant d'effacer les scores ;
- un titre déjà joué dans la partie ne revient pas ;
- la balise `noindex`, qui demande aux moteurs de recherche de ne pas référencer la page.

Aucun projet Vercel lié au repo n'a été trouvé, alors que le README annonce un déploiement à chaque push.

## 3. Fonctionnement actuel

### Parcours

```
Accueil ──► Jeu ──► Podium ──► Accueil (scores gardés ou remis à zéro)
   │         └────► Accueil (changer de catégorie, scores gardés)
   └──► Vérification des extraits ──► Accueil
```

### Règles

| Sujet | Règle |
|---|---|
| Joueurs | 1 à 10 joueurs ou équipes, 14 caractères maximum, noms uniques |
| Durée | 10, 15, 20 ou 30 chansons |
| Points | 2 points possibles par chanson, selon la catégorie, plus des boutons +1 et −1 |
| Tirage | Catégories alternées ; titres déjà joués placés en fin de liste |
| Changer de chanson | Sans effet sur le compteur si personne n'a marqué |
| Égalités | Même rang, message adapté |
| Clavier | Espace : lecture ou pause. Flèche droite : révéler, puis suivante |

### Catalogue

| Catégorie | ≤ 60 | 70 | 80 | 90 | 2000 | ≥ 2010 | Total |
|---|---|---|---|---|---|---|---|
| Chansons | 43 | 41 | 45 | 41 | 45 | 28 | 243 |
| BO de films | 13 | 16 | 19 | 15 | 14 | 17 | 94 |
| Séries françaises | 6 | 4 | 3 | 3 | 2 | 5 | 23 |
| Séries du monde | 11 | 11 | 12 | 15 | 15 | 16 | 80 |
| Dessins animés | 2 | 6 | 24 | 5 | 0 | 2 | 39 |
| Disney | 10 | 1 | 3 | 20 | 2 | 13 | 49 |
| Chansons de Noël | 18 | 9 | 7 | 1 | 0 | 7 | 42 |

Points faibles : séries françaises, dessins animés après 1990, Noël de 1990 à 2009. Aucun doublon exact repéré.

### Recherche des extraits

1. Recherche chez Apple (iTunes), au plus une toutes les 3,1 secondes.
2. Recherche chez Deezer si Apple ne donne rien, et systématiquement pour les séries, dessins animés et Disney.
3. Un score choisit le meilleur résultat et écarte karaokés, reprises et remix.
4. Mise en cache dans le navigateur : 3 jours pour Apple, 10 minutes pour Deezer, dont les liens expirent.

### Données dans le navigateur (`localStorage`)

| Clé | Contenu |
|---|---|
| `bt2-cfg` | Catégories, décennies, durée, noms |
| `bt2-partie` | Partie en cours |
| `bt2-cache` | Extraits trouvés |
| `bt2-exclus` | Titres retirés par l'utilisateur |
| `bt2-joues` | 250 derniers titres joués |
| `bt2-buzz` | Code des buzzers, valable 12 heures |
| `bt-buzzer` | Sur le téléphone : son identifiant et le nom choisi |
| `bt2-mj` | Secret du canal du maître du jeu, valable 12 heures |
| `bt-maitre` | Sur le téléphone du maître du jeu : son identifiant, l'invitation scannée et le même secret |

Conserver ces clés, ou prévoir une migration, pour ne pas perdre les réglages existants.

## 4. Vérifications et constats

### Ce qui a été testé

- Début de partie réel dans le navigateur : lecture, points, révélation, reprise après rechargement, podium. Aucune erreur dans la console.
- Extraits : 563 titres trouvés avec Deezer seul, les 7 autres avec Apple. **Limite :** le test prouve qu'un extrait est trouvé, pas que c'est la bonne version. Seule l'écoute le confirme.
- Récupération Apple par identifiants : 99 titres en une requête d'environ 1 seconde, tous avec extrait. Apple autorise cet appel depuis un navigateur.

Non testés : Safari, iPhone, téléviseur, longue partie complète.

### Problèmes, par priorité

| N° | Priorité | Constat | Origine | Correction |
|---|---|---|---|---|
| 1 | Corrigé | Recharger la page au podium efface les scores (reproduit) | `finir()` supprime `bt2-partie` dès l'affichage | Enregistrer la partie avec `fini: true` ; ne supprimer que sur « Repartir à zéro » |
| 2 | Corrigé | Après une longue pause, un extrait Deezer peut avoir expiré (lecture du code) | Le lien est conservé dans la partie et dans la chanson préparée d'avance | Redemander l'extrait du même titre avant de le remplacer |
| 3 | Moyenne | Vérifier tout le catalogue prend environ 30 minutes (570 × 3,1 s) | Une recherche Apple par titre | Identifiants Apple, voir partie 6 |
| 4 | Corrigé | Au clavier, Espace n'active jamais le bouton sélectionné pendant le jeu (lecture du code) | L'écouteur global intercepte la touche | Laisser Espace au bouton choisi avec Tab ; après un clic de souris, Espace reste lecture ou pause |
| 5 | Basse | Script, styles, polices et catalogue dans un seul fichier de 114 Ko | Choix d'origine | Découpage, voir partie 5 |
| 6 | Basse | Aucun test automatisé | Choix d'origine | Tests sur le tirage, les scores et le choix d'extrait |

### Dépendances et droits

- Apple et Deezer peuvent modifier ou limiter leurs services sans préavis. Garder les deux sources.
- Les conditions d'Apple et de Deezer n'ont pas été relues pour cette analyse. Le faire avant toute diffusion large ou commerciale.
- Deezer n'autorise pas les appels directs depuis le navigateur (pas d'en-tête CORS). Le code charge donc sa réponse comme un script (JSONP), ce qui oblige à lui faire confiance. Pour Apple, un `fetch` classique suffit.
- Aucune clé n'est utilisée. Les prénoms restent dans le navigateur.

## 5. Architecture

| Option | Avantages | Inconvénients |
|---|---|---|
| A. Garder un seul fichier | Rien à faire, fonctionne en double-cliquant | Difficile à tester et à faire évoluer |
| **B. Modules JavaScript natifs, sans build (conseillée)** | Code lisible et testable, déploiement immédiat, aucune dépendance | Un petit serveur local est nécessaire pour développer |
| C. Next.js avec base temps réel | Permet téléphones buzzers et scores partagés | Serveur, coûts et maintenance ; inutile sur un seul écran |

**Choix retenu depuis :** ni A ni B, mais des scripts classiques chargés dans l'ordre, sans réécriture. Voir [la conception du découpage](superpowers/specs/2026-12-29-decoupage-tests-design.md). La suite de cette partie est conservée pour mémoire.

**Choix proposé à l'origine : B.** L'état du jeu est simple et l'interface tient en quatre écrans : un framework n'apporterait rien ici.

```
index.html
css/style.css
fonts/                  Bagel Fat One, Figtree
js/
  main.js               démarrage et navigation
  catalogue.js          titres et conversion en objets
  extraits.js           Apple, Deezer, cache, choix du meilleur résultat
  partie.js             règles pures : tirage, points, rangs, reprise
  ecrans.js             accueil, jeu, podium, vérification
  stockage.js           localStorage
tests/                  node --test, sans dépendance
docs/analyse.md
```

Règle à tenir : `partie.js` et la fonction de choix d'extrait ne touchent ni à la page ni au réseau. C'est ce qui les rend testables.

## 6. Identifiants Apple dans le catalogue

Aujourd'hui, chaque titre est recherché par son nom au moment de jouer. Proposition :

1. Un script lancé à la main recherche chaque titre et enregistre son identifiant Apple.
2. Tu écoutes et corriges les titres douteux une fois pour toutes.
3. Au début d'une partie, l'application récupère tous les extraits utiles en une requête.
4. Un titre sans identifiant, ou dont l'identifiant ne répond plus, repasse par la recherche actuelle.

Ne stocker que l'identifiant, pas l'adresse de l'extrait, qui peut changer.

## 7. Plan de développement

### Lot 0 : mise en ligne

- Lier le repo à Vercel : preset « Other », aucune commande de build, dossier racine.
- Vérifier : une partie de 10 chansons fonctionne sur l'adresse Vercel, sur l'ordinateur de la soirée.

### Lot 1 : fiabilité (fait)

- Corriger les problèmes 1, 2 et 4.
- Vérifier : recharger au podium conserve les scores ; une partie en pause depuis 20 minutes reprend sur le même titre ; Espace active le bouton sélectionné.

### Lot 2 : découpage et tests (fait, devenu le lot 1 de la nouvelle feuille de route)

- Passer à l'option B sans changer le comportement.
- Vérifier : tests verts et parcours identique, avec les réglages existants conservés.

### Lot 3 : identifiants Apple

- Script, relecture, récupération groupée.
- Vérifier : une partie de 30 chansons démarre avec une seule requête Apple quand tous les titres ont un identifiant.

### Lot 4 : catalogue

- Compléter les cases faibles du tableau de la partie 3.
- Vérifier : au moins 5 titres dans chaque case que l'on souhaite proposer.

### Hors périmètre

Comptes, classement en ligne, reconnaissance vocale, éditeur de catalogue.

### Buzzers sur téléphone (ajouté depuis)

Option désactivée par défaut, avec Ably. Voir [la conception](superpowers/specs/2026-12-23-buzzer-design.md). Le jeu reste un site statique, plus une fonction Vercel : `api/jeton.js`.

### Téléphone du maître du jeu (ajouté depuis)

Option désactivée par défaut, page `maitre.html`. Voir [la conception et la suite de la feuille de route](superpowers/specs/2026-12-29-maitre-du-jeu-design.md), puis [le jugement des réponses et le fond clair](superpowers/specs/2026-12-29-jugement-points-design.md).

## 8. Méthode Git et Vercel

- `main` correspond à la version en ligne. Une branche par lot, puis une pull request.
- Une fois le repo lié, Vercel crée une adresse de test par branche. Y tester le son avant de fusionner.
- En cas de problème pendant la soirée : revenir au déploiement précédent depuis Vercel.
- Ne pas versionner `.claude/settings.local.json` (réglages propres à ton poste).

Pour développer en local à partir du lot 2 :

```powershell
npx http-server . -p 5178 -a 127.0.0.1
```
