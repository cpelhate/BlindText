# Conception : quiz à choix multiples (lot 6)

Date : 29 décembre 2026. Statut : validé. Suite du [lot 5](2026-12-29-ambiances-design.md).

## But

Permettre à tous de jouer, même sans retrouver un titre de mémoire : chaque joueur choisit sa réponse sur son téléphone, et tous ceux qui ont juste marquent.

**À ne pas faire :**

- changer le jeu normal, les buzzers ou le jugement par le maître du jeu ;
- mélanger quiz et buzzers dans une même partie ;
- proposer des choix au bout de 30 secondes dans une partie normale (voir « Mis de côté »).

## Décisions validées

| Sujet | Choix |
|---|---|
| Temps | 20 secondes, ou moins si tous les joueurs connectés ont répondu |
| Points | 1 point par bonne réponse, sans prime à la vitesse |
| Changer d'avis | Oui, jusqu'à la fin du temps |
| Révélation | Le maître du jeu décide quand |
| Affichage des réponses | Sur l'écran du salon et sur les téléphones des joueurs |
| Téléphone | Obligatoire pour chaque joueur |
| Autres options | Bonus décennie possible, avec une deuxième question. Buzzers et extrait court désactivés |

## Ce que ces choix donnent ensemble

- **À 20 secondes,** les réponses sont closes. Rien n'est révélé tant que le maître du jeu n'a pas appuyé.
- **Si tout le monde a répondu avant,** le salon et le maître du jeu voient « Tout le monde a répondu », et la révélation peut se faire sans attendre. Chacun peut encore changer d'avis jusque-là.
- **Le maître du jeu peut révéler à tout moment,** même s'il manque des réponses.
- **Sans téléphone de maître du jeu,** le bouton « Révéler la réponse » du salon fait la même chose.

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Réutiliser la connexion et la page des buzzers (retenue)** | Même QR code, même prénom, reconnexion déjà éprouvée | La page des joueurs a deux visages |
| Une page à part pour le quiz | Pages plus simples | Connexion en double à entretenir, deux QR codes à ne pas confondre |

Le salon reste seul arbitre : il tire les réponses, compte le temps et les points.

## Déroulement

1. **À l'accueil,** « Quiz » s'ajoute aux règles. L'activer désactive « Buzzers » et « Extrait court », et inversement.
2. **Les joueurs** scannent le QR code et choisissent leur prénom.
3. **« Lancer la partie »** est refusé tant qu'il manque un téléphone : « Il manque le téléphone de Papa. » Le QR code s'affiche.
4. **La musique démarre,** le temps aussi. Quatre réponses, A à D, apparaissent au salon et sur les téléphones.
5. **Chaque joueur** touche une réponse, et peut en changer. Le salon indique qui a répondu, jamais quoi.
6. **À la révélation,** la bonne réponse et l'artiste s'affichent, et chacun voit s'il a gagné.
7. **Chanson suivante,** comme aujourd'hui.

## Règles

- **Question posée :** la première chose demandée par le disque (titre, film, série, dessin animé ou chanson Disney).
- **Mauvaises réponses :** trois, du même disque, d'abord de la même décennie puis des plus proches. Les titres déjà joués dans la partie sont évités tant que possible. Jamais deux réponses identiques. Avec le bonus décennie, la proximité des décennies est ignorée : elle donnerait un indice.
- **Bonus décennie :** une deuxième question sur le même écran, avec les décennies choisies à l'accueil. 1 point de plus. Les 20 secondes valent pour les deux questions, et « a répondu » veut dire aux deux.
- **Pause :** le temps s'arrête avec la musique. « Réécouter » ne redonne pas de temps.
- **Joueur déconnecté en cours de partie :** la partie continue, sa réponse déjà reçue compte, et on ne l'attend plus. Il reprend sa place en rouvrant la page.
- **Salon sans Internet en cours de partie :** « Quiz hors ligne ». On peut attendre, ou révéler et passer à la suite.
- **Corriger un score :** les boutons « − » et « + » du salon et du maître du jeu restent. Les boutons « Titre » et « Artiste » sont masqués, puisque les points sont automatiques.
- **« Changer de chanson »** reste possible avant la révélation.
- **Recharger la page du salon** en pleine question la relance : mêmes réponses, 20 secondes, réponses reçues effacées.
- **Passer du quiz au jeu normal pendant une partie :** elle reprend à la chanson suivante, scores gardés. C'est la règle actuelle quand on change de règles.
- **Récapitulatif et palmarès :** ils marchent comme aujourd'hui.

## Écrans

- **Salon :** question, temps restant, quatre réponses, puis l'état de chaque joueur (« réfléchit », « a répondu », « déconnecté »). Avec le bonus, la ligne « Et la décennie ? » et ses choix.
- **Joueur :** la question et quatre grands boutons ; avec le bonus, les décennies en dessous. Tout doit tenir sans défiler sur un petit iPhone (375 × 660).
- **Maître du jeu :** la bonne réponse, qui a répondu, et un seul gros bouton : « Révéler maintenant », puis « Chanson suivante ». Pas de jugement.
- La bonne réponse est signalée par un texte et un contour, pas seulement par une couleur.

## Confidentialité

La bonne réponse n'est envoyée aux joueurs qu'à la révélation. Avant, leur téléphone ne reçoit que les quatre propositions, sans indication. Le maître du jeu garde son canal privé.

## Données

- `bt2-cfg` : un réglage de plus, `quiz`.
- `bt2-partie` : les quatre propositions de la chanson en cours, pour survivre à un rechargement.
- Aucun changement pour `api/jeton.js` : les droits actuels suffisent.

## Code

- `js/quiz.js` (nouveau) : tirage des propositions, temps, réponses reçues, points.
- `js/buzzers.js` : la connexion des joueurs sert aussi au quiz.
- `js/accueil.js`, `js/partie.js`, `js/maitre.js`, `index.html`, `css/style.css` : option, affichage et révélation.
- `buzzer.html`, `maitre.html` : écrans du quiz.

## Vérifications

1. Sans quiz : tests et parties de référence inchangés.
2. Propositions des 570 titres : quatre réponses différentes, une seule bonne, à une place variable.
3. Temps : fin à 20 secondes, pause, réponse arrivée trop tard refusée, tout le monde a répondu.
4. Réponses : changement d'avis, deux joueurs justes, aucun juste, sans réponse, bonus décennie.
5. Téléphones : départ refusé s'il en manque un, coupure et retour en pleine question, deux téléphones pour un prénom.
6. La bonne réponse n'apparaît dans aucun message envoyé aux joueurs avant la révélation.
7. Maître du jeu au téléphone, et salon seul.
8. Dix joueurs, tous les titres : rien de caché à 375 × 660, avec une police large aussi. Contraste d'au moins 4,5 dans les quatre ambiances.
9. Parties et réglages de la version en ligne conservés.
10. Après la mise en ligne : une partie avec le vrai Ably.

## Limites

- Sans Internet, pas de quiz ; le jeu normal reste disponible.
- Les réponses des joueurs passent par le canal commun. Aucun écran ne les montre, mais quelqu'un de très bricoleur pourrait les lire. Acceptable en famille.
- Avec peu de décennies choisies, les propositions peuvent venir d'autres décennies du même disque.

## Mis de côté

Dans une partie normale, proposer des choix sur le téléphone des joueurs si personne n'a répondu au bout de 30 secondes ; chaque joueur qui a juste marque les points. Une option à activer ou non. À rediscuter une fois les lots prévus terminés. À trancher alors : les extraits durent environ 30 secondes, donc la musique sera finie à ce moment-là.

## Suite

Lot 7 : ajouter ses propres chansons.
