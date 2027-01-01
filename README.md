# Le blind test de Noël

Blind test à jouer en famille sur un seul écran : 7 catégories, filtre par décennies, points par joueur, scores conservés quand on change de catégorie.

## Fonctionnement

Le jeu est un site statique : `index.html`, ses styles dans `css/`, son code dans `js/` et ses polices dans `fonts/`. Pas de serveur, pas de clé, pas d'étape de build. Seules les options Buzzers, Quiz, Coup de pouce, Année exacte et maître du jeu utilisent un service en ligne. Les extraits de 30 secondes viennent des recherches publiques d'Apple (iTunes) et de Deezer.

Les scores et les réglages sont enregistrés dans le navigateur de l'ordinateur qui fait tourner la partie. Ils ne sont pas partagés entre appareils, sauf les noms des joueurs si les téléphones sont utilisés, et la chanson en cours, envoyée au seul téléphone du maître du jeu.

## Règle du jeu

À l'accueil, « Règle du jeu » ouvre le livret `regle-du-jeu.pdf` dans un nouvel onglet. Il ne suit pas les changements du jeu : mettez-le à jour quand une règle change.

## Ambiances

À l'accueil, « Quelle ambiance ? » change le titre et les couleurs de l'écran du salon : Toute l'année, Noël, Anniversaire ou Été. Un titre personnalisé peut remplacer celui de l'ambiance.

- Le disque « Chansons de Noël » n'est proposé que dans l'ambiance Noël.
- Sans choix, c'est Noël en décembre et « Toute l'année » le reste du temps.
- Les téléphones gardent les mêmes couleurs dans toutes les ambiances.
- Les titres et les couleurs sont dans `js/ambiance.js`.

## Nos chansons

À l'accueil, « Ajouter nos chansons » permet de chercher un titre chez Apple et Deezer, de l'écouter, puis de l'ajouter au disque « Nos chansons ».

- Le jeu rejoue exactement l'enregistrement choisi. S'il disparaît, il cherche par titre et artiste.
- Le titre, l'artiste et la décennie se corrigent à tout moment. La décennie proposée est souvent celle de l'album : vérifiez-la.
- L'année est facultative et fixe la décennie. Sans elle, la question « Année exacte » n'est pas posée pour cette chanson.
- 200 chansons au plus, 45 caractères pour le titre et pour l'artiste.
- La liste reste dans le navigateur de l'ordinateur du salon. « Enregistrer la liste » crée un fichier, qui sert de sauvegarde et s'ouvre sur un autre ordinateur.
- Le code est dans `js/perso.js`.

## Équipes

À l'accueil, « Qui joue ? » propose « Chacun pour soi » (10 noms au plus) ou « En équipes » : de 2 à 6 équipes, avec un score commun. Chaque mode garde sa liste de noms.

- Avec les buzzers, le quiz, le coup de pouce ou l'année exacte, chacun scanne le QR code, tape son prénom et choisit son équipe : 8 téléphones au plus par équipe.
- Tous les membres peuvent buzzer. Une réponse refusée par le maître du jeu bloque toute l'équipe 5 secondes.
- Au quiz, au coup de pouce et à l'année exacte, seul le capitaine répond. C'est le premier arrivé ; il peut passer le rôle, et il est remplacé s'il se déconnecte.
- Avec le quiz, indiquez le nombre de joueurs de chaque équipe : la partie attend que tous les téléphones soient connectés.
- Le code est dans `js/equipes.js`.

## Quiz

L'option « Quiz » propose quatre réponses sur le téléphone de chaque joueur et sur l'écran du salon. Tous ceux qui ont juste marquent 1 point, et 1 de plus avec le bonus décennie.

- Chaque joueur doit avoir son téléphone : la partie ne se lance pas s'il en manque un.
- Il y a 20 secondes pour répondre et changer d'avis ; le temps s'arrête quand la musique est en pause.
- La réponse s'affiche quand le maître du jeu, ou l'écran du salon, la révèle.
- Le quiz remplace les buzzers et l'extrait court. Il a besoin d'Internet.
- Le code est dans `js/quiz.js`.

## Coup de pouce

Avec l'option « Coup de pouce », si personne n'a rien trouvé après 30 secondes de musique, l'extrait repart et quatre réponses s'affichent au salon et sur les téléphones. Tous ceux qui ont juste marquent 1 point, et 1 de plus avec le bonus décennie.

- Le compte s'arrête pendant un buzz, un jugement ou une pause.
- Le maître du jeu, ou l'écran du salon, peut l'avancer ou l'annuler pour la chanson en cours.
- Un joueur sans téléphone peut jouer, mais ne profite pas du coup de pouce.
- Compatible avec les buzzers, pas avec le quiz ni l'extrait court. Il a besoin d'Internet.
- Le code est dans `js/pouce.js` ; les questions sont celles de `js/quiz.js`.

## Année exacte

Avec l'option « Année exacte », une fois la réponse révélée, le maître du jeu ou l'écran du salon peut lancer la question « En quelle année ? ». Chacun tape l'année sur son téléphone, en 10 secondes, pendant que la musique continue. L'année exacte rapporte 1 point.

- La question se pose une seule fois par chanson, et reste facultative. L'année peut être affichée avant la fin du temps.
- Une année tapée mais pas validée part toute seule à la fin, si elle a 4 chiffres.
- Un joueur sans téléphone ne répond pas. Se combine avec toutes les autres règles. Il a besoin d'Internet.
- L'année est celle de la première sortie pour une chanson, de l'œuvre pour un film, une série ou un Disney, et de la première diffusion en France pour un dessin animé.
- Un titre dont l'année n'est pas sûre n'a pas de question.
- Le code est dans `js/annee.js`, les années dans `js/annees.js`.

## Manche finale

Avec l'option « Manche finale », les dernières chansons de la partie comptent double : 1, 2, 3 ou 5, au choix à l'accueil. Un écran l'annonce avec le classement, puis « C'est parti ! » la lance, au salon ou sur le téléphone du maître du jeu.

- Tout est doublé : réponses, bonus décennie, extrait court, quiz, coup de pouce et année exacte. Les boutons « − » et « + » près du score restent à 1 point.
- Une chanson changée pendant la manche est remplacée par une chanson doublée.
- Chaque « Continuer avec ces scores » se termine par une nouvelle manche finale. Une partie arrêtée avant n'en a pas.
- Se combine avec toutes les autres règles.
- Le code est dans `js/partie.js`.

## Chansons de la partie et palmarès

Au podium, « Voir les chansons » montre qui a trouvé quoi et permet de réécouter chaque extrait. « Palmarès » garde les victoires d'une soirée à l'autre ; il est aussi accessible depuis l'accueil.

- « Continuer avec ces scores » prolonge la même partie : elle ne compte qu'une fois.
- Un joueur est reconnu à son prénom, une équipe à son nom : gardez la même orthographe d'une soirée à l'autre.
- Le palmarès reste dans le navigateur de l'ordinateur du salon : les 200 dernières parties. Effacer les données du navigateur l'efface aussi.
- « Enregistrer le palmarès » le copie dans un fichier. « Ouvrir un palmarès » ajoute les parties du fichier à celles de l'ordinateur, sans doublon. Une partie retirée revient si le fichier la contient encore.
- Le fichier contient les prénoms, les scores et les dates. Rien n'est envoyé en ligne.

## Maître du jeu

À l'accueil, sous « Qui mène le jeu ? », choisissez « Un téléphone ». Le premier téléphone qui scanne le QR code voit les réponses et pilote la partie : pause, réécouter, révéler, changer de chanson, chanson suivante. L'écran du salon garde tous ses boutons.

Il juge aussi les réponses. Quand un joueur buzze, ou qu'il touche le prénom de celui qui répond à voix haute, la musique s'arrête :

- **Juste :** il coche ce qui est trouvé et les points sont donnés. Si tout est trouvé, la réponse se révèle ; sinon, il relance la musique pour le reste ou révèle.
- **Faux :** la musique repart et le joueur est bloqué 5 secondes, sans perdre de point.
- **Corriger les points :** ajoute ou retire 1 point à un joueur.

« Passer le rôle », sur ce téléphone, affiche un QR code pour le suivant. Depuis le salon, « Changer de maître du jeu » retire le rôle aussitôt.

Les réponses passent par un canal que les téléphones des joueurs ne peuvent pas lire.

## Règles en option

À activer sur l'accueil, séparément ou ensemble :

- **Bonus décennie** : 1 point de plus pour la bonne décennie, cachée jusqu'à la révélation. Indisponible si une seule décennie est choisie.
- **Extrait court** : la réponse principale vaut 3 points après 3 secondes, 2 après 10 secondes, 1 avec tout l'extrait. La seconde réponse vaut toujours 1 point.
- **Buzzers** : chaque joueur scanne le QR code, choisit son nom et buzze depuis son téléphone. Le premier appui met la musique en pause. Relancer la musique rouvre les buzzers, sauf 5 secondes pour un joueur dont le maître du jeu a refusé la réponse.

### Mettre en service les téléphones

Les téléphones passent par [Ably](https://ably.com), gratuit pour cet usage.

1. Créez un compte et une application Ably, puis une clé API limitée à `publish`, `subscribe` et `presence`.
2. Dans Vercel, ajoutez la variable d'environnement `ABLY_API_KEY`, puis redéployez.

Ne mettez jamais la clé dans ce repo, qui est public. Fichiers concernés : `buzzer.html` (téléphone d'un joueur), `maitre.html` (téléphone du maître du jeu) et `api/jeton.js` (accès temporaire à une partie).

## Modifier le catalogue

Dans `js/catalogue.js`, cherchez `LES CHANSONS`. Une ligne = un titre, rangé par catégorie et par décennie. Le format est rappelé au-dessus de chaque catégorie. Pour la question « Année exacte », ajoutez l'année du titre dans `js/annees.js`.

Le jeu joue pour chaque titre l'enregistrement fixé dans `js/versions.js`, par son numéro chez Apple (ou chez Deezer, précédé de `d`). C'est le nombre qui suit `?i=` dans le lien de partage d'une chanson d'Apple Music. Un titre sans numéro est cherché pendant la partie, chez Apple puis chez Deezer.

## Tester

Il faut Node et Chrome. La première fois :

```powershell
npm ci --prefix tests
```

Ensuite, avant chaque mise en ligne (une minute environ) :

```powershell
npm test --prefix tests
```

Les tests se lancent aussi à chaque pull request sur GitHub. Ils simulent les téléphones et la musique : ils ne remplacent pas un essai sur de vrais appareils.

Après un changement voulu des textes, des règles ou du catalogue, mettez à jour la partie de référence avec `npm run enregistrer --prefix tests`, puis relisez les différences.

Pour savoir si Apple ou Deezer ont retiré un enregistrement fixé, lancez `npm run versions --prefix tests`.

Après une mise en ligne, `npm run en-ligne --prefix tests` joue une courte partie sur le site public avec le vrai service.

## Mise en ligne

Chaque push sur `main` met à jour la version en ligne via Vercel.
