# Conception : vraies équipes (lot 9)

Date : 31 décembre 2026. Statut : validé. Suite du [lot 8](2026-12-30-coup-de-pouce-design.md).

## But

Jouer à plus de 10 : chacun a son téléphone, et les membres d'une équipe partagent un score.

**À ne pas faire :**

- changer le mode actuel, « Chacun pour soi » ;
- tirer les équipes au sort ;
- compter des points par personne à l'intérieur d'une équipe.

## Décisions validées

| Sujet | Choix |
|---|---|
| Réponse fausse au buzzer | Toute l'équipe est bloquée 5 secondes |
| Quiz et coup de pouce | Seul le capitaine répond |
| Téléphones au quiz | Chaque membre doit avoir le sien |
| Palmarès | La victoire compte pour le nom de l'équipe |
| Limites | De 2 à 6 équipes, 8 téléphones au plus par équipe |

## Choix proposés, acceptés

| Sujet | Choix | Raison |
|---|---|---|
| Qui est capitaine | Le premier membre relié ; il peut passer le rôle à un autre | Rien à régler au salon |
| Capitaine déconnecté | Le membre relié depuis le plus longtemps le remplace aussitôt | L'équipe n'est jamais bloquée |
| Nombre de joueurs par équipe | Demandé au salon, seulement avec le quiz | Sans ce nombre, le jeu ne peut pas savoir qu'un téléphone manque |
| Buzzers | Tous les membres peuvent buzzer, pas seulement le capitaine | Garde la vitesse du jeu |
| Coup de pouce | Un capitaine relié suffit | Même règle qu'aujourd'hui : téléphones non obligatoires |

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **L'équipe reste un joueur, avec plusieurs téléphones (retenue)** | Scores, jugement, podium et palmarès presque inchangés | Le lien entre un nom et un téléphone doit accepter plusieurs téléphones |
| Des joueurs regroupés en équipes | Points par personne possibles | Touche tout le code des scores, pour un besoin écarté |
| Un seul téléphone par équipe | Existe déjà | Ne répond pas à la demande |

## Déroulement

1. **Au salon,** « Qui joue ? » propose « Chacun pour soi » ou « En équipes ». Chaque mode garde sa propre liste de noms.
2. **Sur son téléphone,** chacun scanne le même QR code, tape son prénom, puis choisit son équipe. Une équipe de 8 est affichée « complète ».
3. **Au buzzer,** le premier appui l'emporte. Le salon affiche « Léa a buzzé ! Pour Les Rennes ». Le maître du jeu juge, et les points vont à l'équipe.
4. **Au quiz et au coup de pouce,** le capitaine choisit. Les autres voient son choix sans pouvoir le changer.
5. **Au podium,** les équipes s'affichent avec leurs membres.

## Règles

- **Lancer une partie en équipes :** il faut au moins 2 équipes. Avec le quiz, la partie attend le nombre de téléphones annoncé et dit ce qui manque : « Il manque 1 téléphone chez Les Lutins. »
- **Téléphone perdu pendant un quiz :** la partie continue.
- **Prénoms :** 14 caractères au plus, uniques dans une équipe. Un prénom déjà pris est refusé avec un message.
- **Changer d'équipe :** possible à tout moment. Un appui ou une réponse déjà envoyés restent à l'ancienne équipe.
- **Nouveau capitaine pendant une question :** le choix déjà envoyé est gardé, et le nouveau capitaine peut le changer.
- **Équipe bloquée :** un buzz de n'importe quel membre est ignoré pendant les 5 secondes.
- **Équipe sans téléphone :** possible hors quiz. Le maître du jeu ou le salon désigne l'équipe, comme aujourd'hui.
- **Palmarès :** une équipe est reconnue à son nom, comme un joueur. Elle est marquée « équipe » pour ne pas la confondre avec un prénom.
- **Partie en pause :** elle reprend dans son mode. Changer de mode oblige à commencer une nouvelle partie.
- **Prénoms des membres :** ils ne sont pas enregistrés au palmarès.

## Service en ligne

48 téléphones au plus, le salon et le maître du jeu : une cinquantaine de connexions. L'offre gratuite d'Ably en accepte au moins 200, et 6 millions de messages par mois. Une simulation à 48 téléphones le confirmera pendant le développement.

## Code

- `js/equipes.js` (nouveau) : `bz.eq` associe une équipe à une liste de téléphones ordonnée, avec prénom. Le premier est le capitaine.
- `js/buzzers.js` : `bz.pris` garde un téléphone par nom ; en équipes, c'est celui du capitaine. Les arrivées sont regroupées, pour rester loin de la limite d'Ably (50 messages par seconde).
- `js/quiz.js` : seule la réponse du capitaine est acceptée ; le salon le vérifie, pas seulement le téléphone.
- `js/accueil.js`, `js/base.js`, `index.html`, `css/style.css` : choix du mode, liste des équipes, nombre de joueurs.
- `js/partie.js`, `js/maitre.js`, `js/palmares.js` : membres affichés, textes « pour l'équipe », marque « équipe ».
- `buzzer.html` : prénom, choix de l'équipe, rôle de capitaine. `maitre.html` : textes seulement.
- Aucun changement pour `api/jeton.js`.
- Réglages, partie en cours et palmarès existants conservés.

## Vérifications

1. « Chacun pour soi » : tests et parties de référence inchangés.
2. Rejoindre, prénom pris, équipe complète, changer d'équipe, retour après une coupure.
3. Deux membres et deux équipes qui buzzent presque ensemble : un seul gagnant, bon prénom, bonne équipe.
4. Réponse fausse : tous les téléphones de l'équipe sont bloqués, pas ceux des autres.
5. Quiz et coup de pouce : la réponse d'un membre non capitaine est refusée par le salon ; passage du rôle ; capitaine déconnecté en pleine question.
6. Lancement du quiz avec un téléphone manquant.
7. Rechargement du salon : équipes et capitaines retrouvés.
8. Podium, égalité, chansons de la partie, palmarès avec d'anciennes parties.
9. La bonne réponse n'apparaît dans aucun message aux joueurs avant la révélation.
10. Contraste d'au moins 4,5 et aucun débordement avec 6 équipes de 8, noms de 14 caractères, polices larges.
11. 48 téléphones simulés ; après la mise en ligne, une partie réelle avec Ably.

## Limites

- Le jeu ne voit pas qui joue sans téléphone.
- Deux personnes d'une même équipe avec le même prénom doivent se distinguer, par exemple « Léa B ».
