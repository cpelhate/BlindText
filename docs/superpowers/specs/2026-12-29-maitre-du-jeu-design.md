# Conception : téléphone du maître du jeu (lot 2)

Date : 29 décembre 2026. Statut : validée le 29 décembre 2026. Branche : `maitre-du-jeu`.

## But

Une personne anime la partie depuis son téléphone. Elle voit la réponse dès le début de la chanson et pilote l'écran du salon. Elle ne joue pas et ne marque pas de points.

**À ne pas faire :**

- laisser un joueur accéder aux réponses ;
- changer le jeu quand l'option est désactivée ;
- modifier `buzzer.html`, déjà éprouvé sur iPhone et Android.

## Décisions de l'utilisateur

| N° | Décision | Lot |
|---|---|---|
| 1 | Le maître du jeu anime seulement | 2 |
| 2 | Le rôle peut passer à un autre téléphone | 2 |
| 3 | Il juge la réponse et relance la musique si elle est fausse | 3 |
| 4 | L'écran du salon garde ses boutons, en secours | 2 |
| 5 | Tout fonctionne aussi sans buzzers, à voix haute | 2 et 3 |
| 6 | Après une erreur, le joueur est bloqué 5 secondes | 3 |
| 7 | Une erreur ne coûte pas de point | 3 |
| 8 | Si une seule partie de la réponse est trouvée, il choisit entre révéler et relancer pour le reste | 3 |
| 9 | Jusqu'à 10 joueurs, iPhone et Android | 2 et 3 |
| 12 | Toutes les fonctions A à F sont gardées ; le lot 2 passe avant le découpage du code | Tous |

## Périmètre du lot 2

**Inclus :** désignation, réponse et titre suivant, commandes de lecture, révélation, chanson suivante, passage du rôle, reprise après une coupure.

**Reporté au lot 3 :** points, « juste » ou « faux », blocage de 5 secondes. D'ici là, les points se donnent sur l'écran du salon, comme aujourd'hui.

## Parcours

1. À l'accueil, sous « Qui mène le jeu ? », choisir « Un téléphone ». Un QR code réservé au maître du jeu s'affiche.
2. Le premier téléphone qui le scanne prend le rôle. Le QR code disparaît et cesse de fonctionner.
3. La partie se lance sur l'écran du salon. Ce clic est nécessaire : sans lui, le navigateur bloque le son.
4. Le téléphone pilote ensuite la partie jusqu'au podium.

### Ce que montre le téléphone

| Situation | Affichage | Boutons |
|---|---|---|
| Avant la partie | « Lancez la partie sur l'écran du salon » | Passer le rôle |
| Recherche d'un extrait | « On cherche le disque… » | Aucun |
| Chanson en cours | Réponse, décennie, titre suivant | Pause ou Reprendre, Réécouter, Révéler, Changer de chanson |
| Option « Extrait court » | Idem | En plus : « 10 secondes, 2 points », puis « Tout l'extrait, 1 point » |
| Un joueur a buzzé | « Léa a buzzé », réponse | Relancer la musique, Révéler |
| Réponse révélée | Réponse, titre suivant | Pause ou Reprendre, Chanson suivante ou Voir le podium |
| Panne réseau du salon | Message de l'écran du salon | Réessayer |
| Podium | Nom du gagnant | Passer le rôle |

La décennie est toujours visible sur ce téléphone, même si « Bonus décennie » la cache au salon. Le titre suivant n'apparaît qu'une fois son extrait trouvé.

### Passer le rôle

- **Depuis le téléphone :** « Passer le rôle » affiche un nouveau QR code sur ce téléphone, hors de vue des joueurs. L'ancien garde le rôle jusqu'à ce que le nouveau soit connecté.
- **Depuis l'écran du salon, en secours :** « Changer de maître du jeu » affiche un nouveau QR code au salon.

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Page séparée et canal privé (choisie)** | Réponses inaccessibles aux joueurs, buzzers intacts | Une page de plus |
| Mode caché dans `buzzer.html` | Moins de fichiers | Risque de casser les buzzers |
| Réponses sur le canal des joueurs | Le plus simple | Un joueur peut les lire : exclu |

## Fonctionnement technique

| Fichier | Changement |
|---|---|
| `maitre.html` (nouveau) | Page du téléphone, même style que `buzzer.html` |
| `index.html` | Option, QR code, envoi de l'état, réception des commandes |
| `api/jeton.js` | Accès au canal d'invitation et au canal privé, à côté du canal des joueurs |
| `README.md`, `docs/analyse.md` | Mise à jour |

### Confidentialité

- **Invitation :** le QR code contient un secret aléatoire de 128 bits, à usage unique.
- **Canal privé :** en prenant le rôle, le téléphone fournit un second secret de 128 bits. Les réponses ne circulent que sur ce canal.
- **Écoute impossible :** le QR code contient l'empreinte d'un secret gardé par le salon. Il permet de se présenter, pas d'écouter qui se présente.
- **Joueurs :** leur accès reste limité au canal des buzzers, qui ne contient jamais la réponse avant la révélation.
- **Adresse :** le secret est placé après `#` dans le lien, donc absent des demandes de page au serveur. Il est transmis uniquement à `api/jeton` pour obtenir l'accès.

**Limite acceptée :** le QR code affiché au salon peut être scanné par un joueur plus rapide. L'écran indique alors qu'un maître du jeu est connecté, et « Changer de maître du jeu » lui retire le rôle.

### Échanges

- **Salon vers téléphone, `etat` :** situation, réponse, titre suivant, lecture en cours, joueur qui a buzzé, boutons disponibles, numéro d'étape. Envoyé à chaque changement et à chaque connexion.
- **Téléphone vers salon, `ordre` :** action demandée et numéro d'étape.

L'écran du salon reste seul arbitre. Il ignore un ordre dont le numéro d'étape est dépassé : un double appui, ou un appui simultané sur les deux écrans, ne saute pas de chanson.

Chaque ordre appelle les mêmes fonctions que les boutons du salon. Les règles ne sont pas écrites deux fois.

### Cas difficiles

| Cas | Comportement |
|---|---|
| Téléphone en veille ou sans réseau | Boutons inactifs, « Reconnexion… », puis reprise du rôle et de l'état |
| Appui hors ligne | Jamais envoyé en retard |
| Téléphone perdu ou déchargé | Les boutons du salon marchent toujours ; on peut changer de maître du jeu |
| Écran du salon rechargé | Même maître du jeu, sans rescanner. La partie se reprend par un clic au salon, ce que le téléphone indique |
| Service Ably injoignable | Message discret, la partie continue au salon |
| Buzzers désactivés | Le maître du jeu fonctionne seul |

## Vérifications

1. Un téléphone simulé prend le rôle ; un second qui scanne le même QR code est refusé.
2. Partie de 10 chansons pilotée du téléphone, du premier titre au podium.
3. Réponse affichée identique à celle révélée au salon, pour chaque catégorie.
4. Un téléphone de joueur ne reçoit la réponse à aucun moment avant la révélation, et `api/jeton` lui refuse le canal privé.
5. Double appui sur « Chanson suivante » : une seule chanson passée.
6. Passage du rôle en pleine chanson : l'ancien téléphone perd l'accès, y compris aux réponses suivantes.
7. Coupure réseau du téléphone, puis rechargement du salon : reprise au même endroit.
8. Avec et sans buzzers, avec et sans chaque option.
9. Option désactivée : aucune requête vers Ably ou `api/jeton`, parcours et scores inchangés.
10. Essai réel par l'utilisateur, sur un iPhone et un Android.

**À régler au début du lot :** les adresses d'essai Vercel demandent une connexion au compte Vercel, et la clé Ably doit y être disponible. Il faudra choisir comment ouvrir l'essai aux téléphones, avec l'accord de l'utilisateur.

## Choix faits à la rédaction, à corriger si besoin

- Le maître du jeu n'a pas de nom affiché, contrairement à la première maquette : une étape de moins au scan.
- « Lancer la partie », « Terminer la partie » et « Changer de catégorie » restent au salon.
- Les boutons « −1 » et « +1 » arrivent avec les points, au lot 3.
- Le rôle est gardé 12 heures, comme le code des buzzers.

## Suite de la feuille de route

| Ordre | Lot |
|---|---|
| 1 | Lot 2 : ce document |
| 2 | Lot 3 : jugement, points, blocage de 5 secondes. Maquette à prévoir pour 10 joueurs sans buzzers |
| 3 | Lot 1 : découpage du code et tests automatiques |
| 4 | Lot 4 : récapitulatif de la partie et palmarès |
| 5 | Lot 5 : ambiances hors Noël |
| 6 | Lot 6 : quiz à choix multiples |
| 7 | Lot 7 : ajout de ses propres chansons |

Chaque lot commence par une conception validée et finit par une pull request que l'utilisateur teste avant la mise en ligne.
