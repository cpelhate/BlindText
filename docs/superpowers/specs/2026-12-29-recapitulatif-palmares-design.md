# Conception : récapitulatif de la partie et palmarès (lot 4)

Date : 29 décembre 2026. Statut : validée le 29 décembre 2026. Suite du [lot 1](2026-12-29-decoupage-tests-design.md).

## But

- Après une partie, retrouver les chansons jouées et qui a trouvé quoi.
- D'une soirée à l'autre, garder les victoires, pour la revanche.
- Avec 10 joueurs, voir tous les prénoms sur le téléphone du maître du jeu.

**À ne pas faire :** compte utilisateur, base de données en ligne, statistiques détaillées, bouton pour copier ou envoyer la liste.

## Décisions validées

| Sujet | Choix |
|---|---|
| « Continuer avec ces scores » | La suite compte comme la même partie : une seule victoire |
| Égalité en tête | Une victoire pour chaque premier |
| Partie arrêtée avant la fin | Elle compte si quelqu'un a marqué. On peut la retirer |
| Points ajoutés avec + et − | Dans le score, sans être rattachés à une chanson |
| Envoi de la liste | Non, consultation à l'écran |

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Tout garder dans le navigateur du salon (retenue)** | Rien à installer, gratuit, fonctionne comme les réglages actuels | Lié à un ordinateur et à un navigateur |
| Base de données en ligne | Palmarès visible partout | Compte, protection des prénoms et maintenance, pour un usage familial |

## Écrans

### Fin de partie

Le podium ne change pas. Deux boutons s'ajoutent : « Voir les chansons » et « Palmarès ».

### Les chansons de la partie

- Une ligne par chanson, dans l'ordre joué : numéro, bouton d'écoute, titre, artiste, puis le prénom de ceux qui ont trouvé chaque partie de la réponse.
- Ce qui n'a pas été trouvé est écrit en toutes lettres : « Pas trouvé : artiste », ou « Personne n'a trouvé ».
- En haut : « 10 chansons, 17 réponses trouvées sur 20. » La maquette comptait des points. Compter les réponses reste juste avec l'extrait court, où une réponse vaut 1 à 3 points.
- Filtre : « Toutes » ou « Pas trouvées en entier ».
- Un seul extrait à la fois. Quitter l'écran arrête la musique.
- Après un rechargement au podium, le récapitulatif reste accessible depuis l'accueil, à côté de « Continuer la partie », tant qu'une nouvelle partie n'est pas lancée.

### Palmarès

- Accessible depuis le podium et depuis l'accueil.
- En haut, une case par joueur : ses victoires et son nombre de parties, du plus grand nombre de victoires au plus petit.
- Dessous, les parties, de la plus récente à la plus ancienne : date, gagnant, nombre de chansons, scores.
- « Retirer » demande un second appui, comme « Terminer la partie ».
- Sans aucune partie : « Aucune partie terminée pour l'instant. »

### Téléphone du maître du jeu, au-delà de 6 joueurs

- Titre un peu plus petit, et ligne « interprété par… » limitée à une ligne.
- But : aucun prénom caché derrière « Révéler », pour les 570 titres, sur un écran de 375 × 660.
- L'affichage jusqu'à 6 joueurs ne change pas.

## Règles

- **Chanson notée au moment où on la quitte :** les corrections de points faites avant sont donc prises en compte.
- **Chanson remplacée avec « Changer de chanson » :** absente du récapitulatif si personne n'a marqué dessus.
- **Partie arrêtée en cours de chanson :** cette chanson n'est notée que si elle a été révélée ou a donné des points.
- **Partie du palmarès :** enregistrée à l'arrivée au podium. Après « Continuer avec ces scores », la même ligne est mise à jour au podium suivant.
- **« Repartir à zéro » :** le palmarès garde la partie.
- **Score nul pour tout le monde :** rien n'est ajouté au palmarès.
- **Joueur :** reconnu à son prénom, sans tenir compte des majuscules.
- **Partie commencée avant la mise à jour :** elle continue normalement. Seules les chansons jouées ensuite apparaissent dans le récapitulatif.

## Données

- Dans la partie enregistrée (`bt2-partie`) : un identifiant de partie et la liste des chansons notées, avec les prénoms par partie de réponse.
- Nouvelle donnée `bt2-palmares` : pour chaque partie, identifiant, date, nombre de chansons, prénoms et scores. Les 200 dernières parties sont gardées.
- Rien n'est envoyé en ligne. Les prénoms restent dans le navigateur, et le palmarès n'est pas transmis aux téléphones.

## Code

- Un nouveau fichier, `js/palmares.js` : récapitulatif et palmarès.
- `js/partie.js` : noter la chanson quittée, enregistrer la partie au podium.
- `index.html`, `css/style.css` : deux écrans et leurs boutons.
- `maitre.html` : fiche resserrée au-delà de 6 joueurs.

## Vérifications

1. Partie de 10 chansons : chaque ligne du récapitulatif correspond à ce qui a été attribué, y compris après une correction.
2. Chanson remplacée, partie arrêtée, partie reprise avec d'autres disques : aucune ligne en trop ou manquante.
3. Podium, suite, second podium : une seule ligne au palmarès, au score final.
4. Égalité, score nul, retrait, joueur absent d'une partie sur deux : victoires et parties exactes.
5. Partie commencée avec la version en ligne, puis terminée avec la nouvelle : scores intacts, aucune erreur.
6. Les 570 titres à 10 joueurs : aucun prénom caché, avec un nom d'interprète court puis long.
7. Contrastes d'au moins 4,5 sur les nouveaux écrans ; 30 chansons et 10 joueurs lisibles sur l'écran du salon.
8. Tous les tests existants réussissent. La partie de référence n'est modifiée que pour les nouveaux boutons du podium.

## Limites

- Le palmarès commence vide : les anciennes parties n'ont pas été gardées.
- Il disparaît si les données du navigateur sont effacées, et ne suit pas sur un autre ordinateur.
- Un extrait devenu introuvable ne peut pas être réécouté : la ligne reste, avec un message.

## Suite

Lot 5 : ambiances hors Noël.
