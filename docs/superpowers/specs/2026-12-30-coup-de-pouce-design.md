# Conception : coup de pouce après 30 secondes (lot 8)

Date : 30 décembre 2026. Statut : validé. Suite du [lot 7](2026-12-30-nos-chansons-design.md).

## But

Débloquer une chanson que personne ne trouve : au bout de 30 secondes, quatre réponses au choix s'affichent, et tous ceux qui ont juste marquent.

**À ne pas faire :**

- changer le quiz ou une partie sans cette option ;
- rendre les téléphones obligatoires ;
- ajouter un réglage de durée.

## Décisions validées

| Sujet | Choix |
|---|---|
| Musique pendant les choix | L'extrait repart du début |
| Les 30 secondes | Comptées depuis le début de la musique, arrêtées pendant un buzz ou une pause |
| Une partie déjà trouvée | Pas de coup de pouce |
| Points | 1 point pour la réponse principale ; l'artiste n'est plus à gagner |
| Temps pour choisir | 20 secondes, comme le quiz |
| Buzzers pendant les choix | Remplacés par les réponses |
| Joueur sans téléphone | La partie se lance, il ne profite pas du coup de pouce |
| Déclenchement | Automatique ; le maître du jeu peut l'avancer ou l'annuler |

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Passer la chanson en mode quiz (retenue)** | Mêmes réponses, même temps, mêmes écrans, déjà éprouvés | Le code du quiz doit dépendre de la chanson en cours, et non du seul réglage |
| Écrire un mécanisme à part | Le quiz n'est pas touché | Deux codes presque identiques à entretenir |

## Option

- « Coup de pouce » s'ajoute aux règles de l'accueil.
- Compatible avec les buzzers, le maître du jeu et le bonus décennie.
- Incompatible avec le quiz et l'extrait court : activer l'un désactive l'autre.
- L'activer relie les téléphones et affiche le QR code, même sans buzzers.

## Déroulement

1. **La chanson commence normalement.** Le salon affiche « Coup de pouce dans 12 secondes » pendant les 15 dernières secondes. Sans l'option Buzzers, les téléphones affichent « Écoutez bien… ».
2. **Le compte suit la musique.** Il s'arrête pendant un buzz, un jugement ou une pause. Si l'extrait se termine avant 30 secondes, il continue.
3. **À 30 secondes,** si personne n'a rien trouvé et qu'au moins un téléphone de joueur est connecté : les buzzers se ferment, l'extrait repart du début et les quatre réponses s'affichent.
4. **Chacun choisit pendant 20 secondes,** et peut changer d'avis. Avec le bonus décennie, une deuxième question s'ajoute.
5. **Le maître du jeu, ou le salon, révèle.** Les points sont automatiques, comme dans le quiz.

## Règles

- **Une partie est trouvée avant 30 secondes :** le coup de pouce est annulé. Si le point est retiré, le compte reprend.
- **Aucun téléphone connecté à 30 secondes :** la chanson continue normalement. Le coup de pouce s'affiche si un téléphone revient avant la révélation.
- **Joueur bloqué après une erreur :** il peut répondre au coup de pouce.
- **Joueur sans téléphone :** il apparaît « Sans téléphone ». Le salon ou le maître du jeu peut lui donner un point avec « + ».
- **Avancer ou annuler :** deux boutons, « Coup de pouce maintenant » et « Pas de coup de pouce », sur le téléphone du maître du jeu et à l'écran du salon. Annuler ne vaut que pour la chanson en cours.
- **Une fois les choix affichés,** on ne peut plus annuler ni revenir aux buzzers pour cette chanson.
- **Page rechargée :** avant les choix, le compte repart de 30 secondes ; pendant les choix, les mêmes réponses reviennent et chacun répond de nouveau.
- **Récapitulatif :** pour une chanson finie au coup de pouce, l'artiste n'est pas compté comme « pas trouvé ».
- **Bonne réponse secrète :** elle n'est envoyée aux téléphones des joueurs qu'à la révélation.

## Code

- `js/quiz.js` : le mode quiz vaut si l'option Quiz est active, ou si le coup de pouce de la chanson a commencé. Une seule fonction le décide ; elle remplace les tests de `cfg.quiz` liés à la chanson.
- `js/pouce.js` (nouveau) : compte à rebours, déclenchement, avance et annulation.
- `js/partie.js`, `js/buzzers.js`, `js/maitre.js`, `js/palmares.js` : affichage, fermeture des buzzers, ordres du maître du jeu, récapitulatif.
- `js/accueil.js`, `js/base.js`, `index.html`, `css/style.css` : la règle, les deux boutons et le texte du compte.
- `maitre.html` : le compte et les deux boutons. `buzzer.html` : il passe déjà des buzzers aux réponses selon ce qu'envoie le salon ; changement minime ou nul.
- `G.pouce`, enregistré avec la partie : état du coup de pouce pour la chanson en cours. Une partie commencée avant ce lot se reprend sans lui.
- Aucun changement pour `api/jeton.js`.

## Vérifications

1. Sans l'option : tests et parties de référence inchangés, écrans de jeu identiques ; quiz inchangé.
2. Déclenchement à 30 secondes, avec buzzers et à voix haute ; pause, buzz faux, extrait plus court.
3. Pas de coup de pouce : partie trouvée, annulation, aucun téléphone ; reprise si le point est retiré.
4. Avancer depuis le salon et depuis le téléphone du maître du jeu.
5. Points, bonus décennie, joueur bloqué, joueur sans téléphone, égalité entre plusieurs gagnants.
6. Buzz arrivé au moment exact du déclenchement : ignoré, sans arrêter la musique.
7. Rechargement avant et pendant les choix ; coupure et retour d'un téléphone ; changement de chanson pendant le compte.
8. Récapitulatif et palmarès.
9. La bonne réponse n'apparaît dans aucun message aux joueurs avant la révélation.
10. Contraste d'au moins 4,5 et aucun débordement, avec 10 joueurs et tous les titres.
11. Après la mise en ligne : une partie réelle avec Ably.

## Limites

- Sans Internet, pas de coup de pouce : la partie continue normalement.
- À voix haute sans maître du jeu, le salon ne sait pas que quelqu'un est en train de répondre : il faut mettre la musique en pause.
