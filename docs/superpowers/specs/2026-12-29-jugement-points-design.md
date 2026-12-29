# Conception : jugement, points et fond clair (lot 3)

Date : 29 décembre 2026. Statut : validée le 29 décembre 2026. Branche : `jugement-points`. Suite du [lot 2](2026-12-29-maitre-du-jeu-design.md).

## But

Le maître du jeu juge les réponses, donne les points et relance la musique depuis son téléphone, avec ou sans buzzers. L'application devient lisible sur tous les écrans : fond clair, boutons clairs, texte foncé.

**À ne pas faire :**

- changer les règles quand aucun maître du jeu n'est connecté ;
- retirer des boutons de l'écran du salon, qui restent un secours ;
- retirer un point pour une erreur.

## Décisions de l'utilisateur

| Sujet | Décision |
|---|---|
| Erreur | Joueur bloqué 5 secondes, sans perte de point |
| Réponse partielle | Le maître du jeu choisit entre révéler et relancer pour le reste |
| Sans buzzers | Même parcours : il touche le prénom de celui qui répond |
| Couleurs | Fond clair |

**Choix par défaut, validés avec ce document :**

1. Quand tout est trouvé, la réponse se révèle aussitôt.
2. Une réponse à moitié juste donne le point, sans blocage.
3. Une partie déjà trouvée n'est plus à gagner.
4. Le buzzer d'un joueur bloqué est gris, avec un compte à rebours.
5. « Corriger les points » ajoute ou retire 1 point à chacun.

## Parcours

1. La musique joue. Un joueur buzze ou, sans buzzers, le maître du jeu touche son prénom. La musique s'arrête.
2. Le téléphone propose les parties encore à trouver, avec leurs points.
3. Trois suites possibles :

| Jugement | Effet |
|---|---|
| Faux | Joueur bloqué 5 secondes, musique relancée là où elle s'était arrêtée, buzzers ouverts aux autres |
| Juste en partie | Points donnés, puis « Relancer pour : artiste » ou « Révéler la réponse » |
| Tout est trouvé | Points donnés, réponse révélée au salon |

- **Avec buzzers, joueur sans téléphone :** son prénom reste proposé, pour qu'il puisse répondre à voix haute.
- **Erreur de prénom, sans buzzers :** « Je me suis trompé de joueur » relance la musique sans blocage.
- **Points :** les valeurs suivent les règles actives, par exemple « Titre +3 » avec « Extrait court ».
- **Intitulés :** ceux du salon, comme « Film » ou « Titre ou artiste ».
- **Correction :** possible pendant la chanson et après la révélation.

## Fonctionnement technique

| Fichier | Changement |
|---|---|
| `index.html` | Jugement, blocage, nouvelles couleurs |
| `maitre.html` | Écrans de jugement et de correction, nouvelles couleurs |
| `buzzer.html` | Compte à rebours du blocage, bouton inactif éclairci |

- **Scores :** les ordres du téléphone utilisent les mêmes calculs que les boutons du salon. Une partie est « trouvée » dès qu'un joueur en a le point, qu'il vienne du téléphone ou du salon.
- **Blocage :** l'écran du salon le décide et ignore un buzz trop tôt. Il envoie la durée restante, pas une heure, car les horloges des téléphones diffèrent.
- **Départ du blocage :** au moment où la musique repart.
- **Double appui :** un jugement déjà traité est ignoré, donc un point n'est jamais donné deux fois.
- **Sans maître du jeu :** relancer la musique au salon rouvre les buzzers à tous, comme aujourd'hui.

### Cas difficiles

| Cas | Comportement |
|---|---|
| Un seul joueur, bloqué | La musique continue, il peut répondre après 5 secondes |
| Téléphone du maître du jeu déconnecté pendant un jugement | Les points se donnent au salon ; au retour, le téléphone reprend l'état du salon |
| Salon rechargé pendant un jugement | La chanson et les scores sont gardés, le jugement et le blocage sont abandonnés |
| Point donné au salon pendant un jugement | Le téléphone se met à jour |
| Changement de chanson | Jugement et blocages effacés |

## Couleurs

| Élément | Couleur |
|---|---|
| Fond | Blanc verdâtre `#f4faf6`, texte `#0a2a22` |
| Bouton principal | Orange `#ffb02e`, texte foncé |
| Autres boutons | Vert très clair `#cfeee0`, bord vert foncé |
| « Faux » | Rose clair `#ffc9d1`, texte foncé |
| Choix coché | Fond blanc, coche « ✓ », bord plus foncé que dans la maquette |
| Joueurs | Leur couleur en fond plein, texte foncé, bord vert foncé |

- **Écrans concernés :** tous ceux du salon (accueil, jeu, podium, vérification) et le téléphone du maître du jeu.
- **Page des buzzers :** elle garde son fond vert, avec un bouton inactif plus clair.
- **Seuils de contraste :** 4,5 pour 1 pour tout texte, 3 pour 1 pour le bord d'un bouton actif.

## Vérifications

1. Parties complètes jugées du téléphone, avec et sans buzzers, à 1, 3 et 10 joueurs.
2. Scores identiques sur les deux écrans après chaque jugement, pour chaque combinaison de règles et chaque catégorie.
3. Blocage : un buzz avant 5 secondes est refusé, un buzz après est accepté, les autres joueurs peuvent buzzer entre-temps.
4. Réponse partielle, puis relance : seule la partie restante est à gagner.
5. Double appui sur « Valider » ou « Faux » : un seul effet.
6. Coupures réseau et rechargements pendant un jugement.
7. Tout le parcours des buzzers, avec et sans maître du jeu.
8. Sans maître du jeu : parcours et scores identiques à la version en ligne.
9. Contrastes mesurés sur tous les écrans ; affichage à 10 joueurs en 1366 × 768 et sur un petit téléphone.
10. Essai réel par l'utilisateur, sur un iPhone et un Android.

## Suite

Lot 1 (découpage et tests automatiques), puis lots 4 à 7, dans l'ordre prévu au lot 2.
