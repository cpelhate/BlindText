# Conception : découpage du code et tests automatiques (lot 1)

Date : 29 décembre 2026. Statut : validée le 29 décembre 2026. Branche : `decoupage-tests`. Suite du [lot 3](2026-12-29-jugement-points-design.md).

## But

Rendre les lots suivants plus sûrs à développer :

- ranger `index.html` en fichiers courts, un par sujet ;
- garder dans le projet les contrôles utilisés pour les lots 2 et 3, et les relancer avant chaque mise en ligne.

**À ne pas faire :**

- changer quoi que ce soit à l'écran, aux règles ou aux données enregistrées ;
- réécrire ou « améliorer » le code au passage ;
- ajouter une étape de construction du site.

## État actuel

`index.html` pèse environ 130 Ko : 59 Ko de polices, 22 Ko de catalogue, 36 Ko de code de jeu, le reste en styles et en structure. Le code de jeu tient en 380 lignes, mais buzzers, scores et maître du jeu s'y mêlent. Les contrôles des lots 2 et 3 sont dans un dossier temporaire, qui peut disparaître.

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Scripts classiques, chargés dans l'ordre (conseillée)** | Code déplacé sans être modifié, donc risque minimal. Le jeu s'ouvre toujours par double-clic | Les fichiers partagent les mêmes variables |
| Modules JavaScript | Dépendances explicites entre fichiers | Oblige à réécrire l'accès aux variables partagées (`G`, `cfg`, `bz`, `mj`…), soit environ 270 endroits. Le double-clic ne marche plus |
| Ne rien découper, ajouter seulement les tests | Le plus rapide | `index.html` continue de grossir à chaque lot |

**Changement d'avis :** l'analyse de départ conseillait les modules. Depuis, les buzzers et le maître du jeu ont ajouté beaucoup de variables partagées. Les modules demanderaient une réécriture risquée pour un gain faible sur 380 lignes.

## Découpage

| Fichier | Contenu |
|---|---|
| `index.html` | Structure des écrans et liste des scripts |
| `css/style.css` | Styles |
| `fonts/` | Les deux polices, en vrais fichiers |
| `js/catalogue.js` | Les 570 titres, les décennies, les couleurs |
| `js/base.js` | Outils communs, réglages et état enregistrés |
| `js/extraits.js` | Recherche Apple et Deezer, choix du bon extrait |
| `js/accueil.js` | Navigation et écran d'accueil |
| `js/partie.js` | Tirage, jugement, lecture, scores, podium |
| `js/verification.js` | Écran « Vérifier les extraits » |
| `js/buzzers.js` | Buzzers |
| `js/maitre.js` | Lien avec le téléphone du maître du jeu, puis démarrage |

`maitre.html`, `buzzer.html` et `api/jeton.js` ne changent pas : ils sont courts et indépendants.

**Preuve que rien n'a changé :** mis bout à bout dans l'ordre, les fichiers de `js/` redonnent exactement le script actuel. Même contrôle pour les styles, hors adresses des polices.

## Tests

| Niveau | Contenu | Outil |
|---|---|---|
| Rapides, sans navigateur | Tirage des titres, points, choix du bon extrait, droits des jetons, format du catalogue (identifiants uniques, décennies valides) | Node seul |
| Parcours, dans Chrome | Les contrôles des lots 2 et 3, avec le faux service de buzzers | Playwright |
| Référence sans maître du jeu | Textes et scores d'une partie de 10 chansons, sur les 8 combinaisons de règles, comparés à un relevé enregistré | Playwright |

- **Rangement :** tout est dans `tests/`, avec sa propre liste d'outils. Le site n'en dépend pas, et Vercel ne publie pas ce dossier.
- **Sur ton PC :** une seule commande, en une minute environ.
- **Sur GitHub :** les tests se lancent à chaque pull request, qui affiche une coche verte ou une croix rouge. C'est gratuit, le repo étant public.
- **Musique :** les tests utilisent un son fabriqué. Ils ne dépendent donc ni d'Apple ni de Deezer.
- **Après une mise en ligne :** le parcours court avec le vrai Ably est gardé, lancé à la main.

**Limite :** ces tests simulent les téléphones dans Chrome. Ils ne remplacent pas un essai sur un vrai iPhone ou dans Safari.

## Risques

| Risque | Parade |
|---|---|
| Réglages ou scores perdus | Mêmes noms d'enregistrement ; test avec des données créées par la version actuelle |
| Un fichier ne se charge pas | Contrôle de tous les fichiers sur l'adresse en ligne après la fusion |
| Texte affiché un instant avec une autre police | Polices chargées en priorité, rendu comparé à l'actuel |
| Problème en ligne | Retour à la version précédente depuis Vercel |

## Vérifications

1. Les scripts mis bout à bout sont identiques au script actuel.
2. Captures identiques avant et après : accueil, jeu, réponse révélée, podium et vérification.
3. Partie commencée avec la version actuelle, puis reprise avec la nouvelle : même chanson, mêmes scores, mêmes réglages.
4. Tous les tests réussissent sur le PC et sur GitHub.
5. Une erreur introduite volontairement dans les points fait bien échouer les tests.
6. Ouverture par double-clic : une partie sans buzzers fonctionne.
7. Après la mise en ligne : parcours court avec le vrai Ably.

## Choix par défaut, à corriger si besoin

1. Scripts classiques plutôt que modules.
2. Tests lancés automatiquement sur GitHub. Une croix rouge avertit, sans empêcher de fusionner.
3. Pages des téléphones laissées telles quelles.

## Suite

Lot 4 : récapitulatif de la partie et palmarès. Il ajoutera ses propres fichiers et ses propres tests.
