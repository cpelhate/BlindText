# Design du site : Néon à plat

Conception du 1er janvier 2027. Style choisi : **B, Néon à plat**. Développé et testé, pas encore en ligne.

**But :** donner à tout le site les couleurs du livret « Règle du jeu », sans effet de lumière : fond violet, titres jaunes, cartes et boutons pleins.

**Ce qui ne change pas :** les règles, les textes, la place des boutons.

Les maquettes sont de vraies captures du jeu, avec les nouvelles couleurs posées par-dessus.

## Maquettes

### Accueil, jeu et podium

![Écrans principaux](maquettes-design/B1-ecrans-principaux.png)

### Quiz, année exacte et QR code

![Quiz et année exacte](maquettes-design/B2-quiz-et-annee.png)

### Équipes, chansons, palmarès, Nos chansons, vérification

![Équipes et listes](maquettes-design/B3-equipes-et-listes.png)

### Téléphones

![Téléphones](maquettes-design/B4-telephones.png)

### Ambiances

![Ambiances](maquettes-design/B5-ambiances.png)

Le coup de pouce n'a pas sa propre maquette : il reprend l'écran du quiz.

## Couleurs

| Rôle | Toute l'année | Noël | Anniversaire | Été |
|---|---|---|---|---|
| Fond | `#2a0b6b` | `#5c0a2c` | `#6b0a5c` | `#073a7a` |
| Disque non choisi, tour du vinyle | `#3d1490` | `#7d1440` | `#8c1679` | `#0f52a0` |
| Texte sur couleur claire ou vive | `#1d0640` | `#2e0315` | `#330329` | `#031c40` |
| Titre, bouton principal, choix actif | `#ffe83d` | `#ffe83d` | `#ffe83d` | `#ffe83d` |
| Centre du vinyle, ombre du bouton principal | `#ff2fa0` | `#2fd67b` | `#ff7a00` | `#ff6a3d` |
| Sous-titre | `#5ff0ff` | `#9dffb8` | `#ffc06b` | `#6ff3e0` |
| Texte discret, lien | `#cdb0ff` | `#ffb3c9` | `#ffb0ee` | `#a9d6ff` |

Les couleurs des joueurs et des disques ne changent pas.

## Règles de style

- **Polices :** Bagel Fat One pour les titres et les scores, Figtree pour le reste. Les téléphones utilisent aujourd'hui la police de l'appareil : ils prendraient les mêmes que le salon (45 Ko en tout).
- **Bouton principal :** jaune, avec une ombre nette de la couleur du vinyle.
- **Autres boutons et champs :** blancs, texte foncé, sans contour.
- **Choix actif :** jaune.
- **Bouton inactif :** violet moyen, texte pastel, pour ne pas le confondre avec un bouton actif.
- **Cartes des joueurs :** pleines, à la couleur du joueur, texte foncé.
- **Quiz :** quatre couleurs pleines. La bonne réponse est entourée de blanc et écrite en toutes lettres.
- **Buzzer :** grand bouton rose, ombre jaune.
- **Aucune lumière ni clignotement.**

## Lisibilité

Les fonds foncés portent du texte blanc, jaune ou pastel. Le texte foncé n'apparaît que sur des couleurs claires ou vives.

Sur toutes les maquettes, le contraste le plus faible est de 5,3. Le minimum conseillé est de 4,5.

## Défauts corrigés en même temps

Ils existaient avant ce changement, sur un écran de 1366 × 768, à six joueurs :

- **Prénoms coupés** (« Pa… », « Ma… ») : le prénom prend sa propre ligne. Vérifié sur maquette à six et à dix joueurs, avec le titre le plus long.
- **« Décennie » coupé en deux** sur les boutons de points : texte un peu plus petit pour qu'il tienne sur une ligne.

## Choix retenus

1. **Style :** Néon à plat (ton choix).
2. **Cartes des joueurs :** pleines et colorées, elles font partie de ce style.
3. **Téléphones :** toujours en violet, quelle que soit l'ambiance du salon (proposition acceptée).
4. **Prénoms coupés :** corrigés dans ce lot (proposition acceptée).

Les styles écartés restent consultables : [Néon fidèle](maquettes-design/A-neon-fidele.png) et [Néon de jour](maquettes-design/C-neon-de-jour.png).

## Étapes du développement

1. Salon : couleurs des ambiances, puis chaque écran.
2. Téléphones : buzzer et maître du jeu.
3. Prénoms et boutons de points.
4. Tests : couleurs attendues, contrastes et débordements sur tous les écrans et toutes les ambiances, puis la suite complète.

Un essai sur ton PC et sur de vrais téléphones reste nécessaire : je ne peux pas juger le rendu de ton écran.
