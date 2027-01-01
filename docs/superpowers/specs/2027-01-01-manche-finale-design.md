# Conception : manche finale (lot 13)

Date : 1er janvier 2027. Statut : validé.

## But

Garder le suspense jusqu'au bout : les dernières chansons comptent double.

**À ne pas faire :**

- faire perdre des points ;
- ajouter un départage en cas d'égalité ;
- changer le calcul des victoires ou le fichier du palmarès.

## Décisions validées

| Sujet | Choix |
|---|---|
| Nombre de chansons doublées | Choisi à l'accueil |
| Ce qui compte double | Tout |
| Style pendant la manche | Bandeau et cadre jaunes |
| Annonce | Un écran avec le classement |
| « Continuer avec ces scores » | Une nouvelle manche finale à la fin de chaque reprise |
| Nombres proposés | 1, 2, 3 ou 5, avec 3 choisi au départ |

## Ce que l'on voit

### À l'accueil

« Manche finale » est une règle en plus, compatible avec toutes les autres. Quand elle est choisie, une ligne apparaît dessous : « Combien de chansons doublées à la fin ? », avec 1, 2, 3 et 5. Le choix est gardé pour la fois suivante.

### L'annonce

Elle s'affiche avant la première chanson doublée, musique arrêtée : « Manche finale ! », « Les 3 dernières chansons comptent double. » et le classement. Avec une seule chanson : « La dernière chanson compte double. »

« C'est parti ! » lance la chanson, au salon ou sur le téléphone du maître du jeu. La flèche droite du clavier marche aussi. Les téléphones des joueurs affichent « La manche finale va commencer ».

### Pendant la manche

- **Salon :** bandeau et cadre jaunes, « Manche finale, points doublés. Chanson 8 sur 10 ».
- **Boutons de points :** ils affichent leur valeur, « Titre +2 ».
- **Maître du jeu :** « Points doublés » et les valeurs doublées.
- **Joueurs :** « Points doublés » au-dessus du buzzer, du quiz ou de la question de l'année.

## Points

| Réponse | Chanson normale | Manche finale |
|---|---|---|
| Titre, artiste, film… | 1 | 2 |
| Bonus décennie | 1 | 2 |
| Extrait court, réponse principale | 3, 2 ou 1 | 6, 4 ou 2 |
| Quiz et coup de pouce, par bonne réponse | 1 | 2 |
| Année exacte | 1 | 2 |
| Boutons « − » et « + » près du score | 1 | 1 |

## Règles

- **Chansons comptées :** les dernières de la partie prévue. Pour 10 chansons et 3 doublées : les 8, 9 et 10.
- **Changer de chanson :** la remplaçante est doublée aussi, sans nouvelle annonce.
- **Partie arrêtée avant la fin :** pas de manche finale, ou une manche plus courte.
- **Moins de titres que prévu :** la manche est placée à la fin de la partie raccourcie. Si des titres deviennent introuvables en cours de route, elle peut être plus courte.
- **Réglage changé en pleine partie :** il s'applique à partir de la chanson suivante. La chanson en cours garde sa valeur.
- **Page rechargée :** une chanson doublée reste doublée. Si la page est rechargée pendant l'annonce, on retrouve la chanson précédente, puis l'annonce revient.
- **Palmarès et chansons de la partie :** inchangés. Les scores sont simplement plus élevés.

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Marquer la chanson au moment où elle démarre (retenue)** | Sa valeur ne change plus, même après un rechargement ou un réglage modifié | Une donnée de plus dans la partie enregistrée |
| Recalculer à chaque affichage | Rien à enregistrer | Changer un réglage modifierait la valeur de la chanson en cours |
| Doubler les scores à la fin | Très simple | Pas de suspense, scores faux pendant la manche |

## Réalisation

- **`js/accueil.js`, `js/base.js`, `index.html` :** la règle, le nombre et l'écran d'annonce.
- **`js/partie.js` :** marque de la chanson, annonce, valeur des réponses, bandeau.
- **`js/quiz.js`, `js/annee.js` :** points doublés et textes « +2 ».
- **`js/maitre.js`, `js/buzzers.js`, `maitre.html`, `buzzer.html` :** annonce, « Points doublés », bouton de lancement.
- **`css/style.css` :** annonce, bandeau et cadre, dans les quatre ambiances.
- **Parties enregistrées avant ce lot :** elles se reprennent normalement.

## Tests

Un nouveau parcours, `finale` :

1. chaque nombre possible : les bonnes chansons sont doublées, une seule annonce ;
2. points : sans option, décennie, extrait court, buzzers, quiz, coup de pouce, année exacte, équipes ;
3. retirer un point donné par erreur retire bien 2 points ;
4. lancement depuis le salon, le clavier et le téléphone du maître du jeu ; un double appui ne saute rien ;
5. changement de chanson, rechargement, réglage modifié, reprise avec les mêmes scores ;
6. partie courte ou arrêtée ;
7. les joueurs ne reçoivent jamais la réponse pendant l'annonce ;
8. sans la règle, rien ne change : la partie de référence reste identique, sauf le nouveau bouton de l'accueil ;
9. place à l'écran jusqu'à 10 joueurs et contrastes, dans les quatre ambiances et sur petit téléphone.

La suite complète doit aussi passer.

## Documentation

- **Livret « Règle du jeu » :** la manche finale est ajoutée, dans le même style, et le PDF en ligne est remplacé. L'affiche, gardée sur l'ordinateur, est mise à jour aussi.
- **README et feuille de route :** mis à jour. La feuille de route indiquera que le nouveau design est en ligne.
