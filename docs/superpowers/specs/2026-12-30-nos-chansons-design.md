# Conception : ajouter ses propres chansons (lot 7)

Date : 30 décembre 2026. Statut : validé. Suite du [lot 6](2026-12-29-quiz-design.md).

## But

Jouer avec des titres absents du catalogue, comme les chansons de la famille.

**À ne pas faire :**

- modifier les 570 titres du catalogue ;
- accepter ses propres enregistrements (fichiers audio) ;
- laisser les joueurs ajouter des titres depuis leur téléphone ;
- créer un compte ou un stockage en ligne.

## Décisions validées

| Sujet | Choix |
|---|---|
| Rangement | Un disque à part, « Nos chansons » |
| Autre ordinateur | Un fichier à enregistrer, puis à ouvrir sur l'autre |
| Qui ajoute | Seulement l'écran du salon |
| Titre et artiste | Modifiables |
| Nombre | 200 chansons au plus |
| Quiz avec moins de 4 chansons | Mauvaises réponses complétées avec le disque Chansons |

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Garder l'identifiant de l'enregistrement choisi (retenue)** | On rejoue exactement ce qui a été écouté | Si l'enregistrement disparaît, il faut un secours |
| Garder seulement le titre et l'artiste, et chercher à chaque partie | Aucun code de lecture en plus | Peut tomber sur une autre version, ou ne rien trouver |

Secours : si l'enregistrement n'existe plus, le jeu cherche par titre et artiste, comme pour le catalogue.

## Écran d'accueil

- Un bouton « Ajouter nos chansons » sous les disques, puis « Gérer nos chansons » dès qu'il y en a une.
- Le disque « Nos chansons » apparaît avec la première chanson, déjà sélectionné. Il suit les mêmes règles que les autres : décennies, nombre de titres, mélange.

## Écran « Nos chansons »

1. **Chercher :** un champ « Titre et artiste ». Les résultats d'Apple s'affichent, complétés par Deezer s'il y en a moins de trois. Dix au plus, sans doublon de titre, artiste et album.
2. **Écouter :** un seul extrait à la fois.
3. **Vérifier :** titre, artiste et décennie sont modifiables avant l'ajout.
4. **Ajouter :** la chanson rejoint la liste, du plus récent au plus ancien.
5. **Corriger ou retirer :** à tout moment dans la liste. « Retirer » demande un deuxième appui, comme dans le palmarès.
6. **Enregistrer la liste / Ouvrir une liste :** pour changer d'ordinateur.

Un rappel indique que les réponses sont visibles sur cet écran.

## Règles

- **Décennie :** proposée d'après la date fournie, avec la mention « à vérifier », car c'est souvent celle de l'album et non de la chanson.
- **Nettoyage :** les mentions entre parenthèses ou après un tiret, comme « (Live) » ou « - Remastered 2011 », sont retirées du titre proposé. On peut les remettre.
- **Longueurs :** 45 caractères pour le titre et pour l'artiste. C'est l'ordre de grandeur du catalogue, pour lequel les écrans sont mesurés.
- **Doublons :** même titre et même artiste déjà dans la liste, l'ajout est refusé. Déjà dans le catalogue, le jeu prévient et laisse ajouter.
- **200 chansons :** au-delà, l'ajout est refusé avec un message.
- **Retirer ou corriger une chanson pendant une partie en pause :** les scores restent. Si c'est la chanson en cours, la partie reprend à la suivante. Une chanson retirée disparaît aussi du récapitulatif.
- **Ajouter une chanson pendant une partie en pause :** si le disque était déjà choisi, elle n'entre que dans la partie suivante.
- **Quiz :** s'il manque des mauvaises réponses, elles viennent du disque Chansons.
- **Ouvrir une liste :** les chansons du fichier s'ajoutent, sans remplacer la liste ni créer de doublon. Un bilan s'affiche : « 12 chansons ajoutées, 3 déjà présentes. » Un fichier qui ne convient pas est refusé en entier, sans rien changer.
- **Extrait introuvable pendant une partie :** la chanson est sautée, comme aujourd'hui.

## Données

- Nouvelle clé `bt2-perso`, dans le navigateur du salon : liste de `{ref, a, b, d}`. `ref` : source et identifiant (`a:1234` pour Apple, `d:1234` pour Deezer) ; `a` : titre ; `b` : artiste ; `d` : décennie.
- Le fichier enregistré, `nos-chansons.json`, contient la même liste et un numéro de version.
- Un fichier peut venir de n'importe où : chaque champ est vérifié (type, longueur, décennie connue, forme de `ref`), et rien n'est affiché sans être neutralisé.

## Code

- `js/perso.js` (nouveau) : liste, recherche, ajout, corrections, fichier.
- `js/catalogue.js` : le disque « Nos chansons », vide au départ.
- `js/extraits.js` : lecture d'un enregistrement par son identifiant, puis secours par recherche.
- `js/accueil.js`, `js/partie.js`, `js/quiz.js` : disque masqué s'il est vide, chanson en cours retirée, réponses complétées.
- `index.html`, `css/style.css` : le nouvel écran.
- Aucun changement pour les pages des téléphones ni pour `api/jeton.js`.

## Vérifications

1. Sans chanson ajoutée : tests et parties de référence inchangés, écrans de jeu identiques.
2. Recherche : résultats, aucun résultat, hors ligne, Apple en panne avec Deezer en secours, deux recherches rapprochées.
3. Ajout : nettoyage du titre, décennie, doublon, limite de 200, rechargement.
4. L'enregistrement joué est celui qui a été choisi ; secours s'il a disparu.
5. Partie : disque seul et mélangé, buzzers, maître du jeu, quiz avec 1, 3 et 4 chansons, bonus décennie.
6. Corriger et retirer pendant une partie en pause, dont la chanson en cours.
7. Fichier : aller-retour complet, fusion, fichier abîmé, contenu piégé.
8. Contraste d'au moins 4,5 dans les quatre ambiances ; aucun débordement au salon et sur téléphone, avec les textes les plus longs.
9. Après la mise en ligne : recherche et partie réelles avec quelques titres.

## Limites

- Seuls les titres présents chez Apple ou Deezer, avec un extrait d'environ 30 secondes.
- Effacer les données du navigateur efface la liste : le fichier sert aussi de sauvegarde.
- Le jeu espace ses recherches d'environ 3 secondes, à cause de la limite d'Apple.

## Suite

Dernier lot prévu. Ensuite, rediscuter de l'idée mise de côté : proposer des choix sur les téléphones si personne n'a répondu au bout de 30 secondes.
