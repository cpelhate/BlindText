# Conception : jouer toute l'année (lot 5)

Date : 29 décembre 2026. Statut : validé. Suite du [lot 4](2026-12-29-recapitulatif-palmares-design.md).

## But

Jouer hors des fêtes sans que tout rappelle Noël, et donner au jeu le ton de la soirée.

**À ne pas faire :**

- changer les règles, les points, le palmarès, les couleurs des joueurs ou des disques ;
- ajouter des chansons propres à une ambiance ;
- proposer un fond sombre ou des couleurs à composer soi-même.

## Décisions validées

| Sujet | Choix |
|---|---|
| Ambiances | Toute l'année, Noël, Anniversaire, Été |
| Disque « Chansons de Noël » | Proposé seulement dans l'ambiance Noël |
| Première ouverture | Noël en décembre, « Toute l'année » le reste du temps, puis le dernier choix |
| Pages des téléphones | Couleurs actuelles, titre « Le blind test » |
| Titre personnalisé | Oui, 30 caractères au plus |

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Changer les couleurs communes de la page (retenue)** | Tous les écrans suivent d'un coup, peu de code | Quelques couleurs fixes à relier d'abord |
| Une feuille de styles par ambiance | Liberté totale | Quatre versions à entretenir, risque d'écarts |

## Ambiances

| Ambiance | Titre | Contour | Fond | Boutons | Texte | Bouton principal |
|---|---|---|---|---|---|---|
| Toute l'année | Le grand blind test | `#3d2f7d` | `#f7f5fd` | `#e0daf7` | `#1b1440` | `#ffb02e` |
| Noël | Le blind test de Noël | `#0d4a3c` | `#f4faf6` | `#cfeee0` | `#0a2a22` | `#ffb02e` |
| Anniversaire | Le blind test d'anniversaire | `#8a1f55` | `#fff6f9` | `#fbd9e6` | `#3a0a22` | `#ffb02e` |
| Été | Le blind test de l'été | `#0b4f6c` | `#f2fafd` | `#cdeaf5` | `#06283a` | `#ffd23f` |

Noël garde exactement les couleurs actuelles. Contraste calculé des textes : 6,6 au minimum sur les couleurs des joueurs, 7,2 ailleurs, pour un seuil de 4,5.

## Écran d'accueil

- Sous « Quelles décennies ? » : « Quelle ambiance ? », quatre boutons, puis « Votre titre, si vous voulez ».
- Le changement est immédiat, sur tous les écrans du salon.
- Le titre personnalisé remplace celui de l'ambiance, à l'accueil et dans l'onglet du navigateur. Vide, il laisse la place au titre de l'ambiance. Il reste en place si l'on change d'ambiance.
- Un titre long passe à la ligne sans déborder.

## Règles

- **Tant qu'aucune ambiance n'a été choisie,** la date décide : l'habillage passe donc de Noël à « Toute l'année » le 1er janvier. Dès le premier choix, il ne change plus tout seul.
- **Quitter l'ambiance Noël** cache le disque, mais retient s'il était choisi. Il est retrouvé tel quel au retour.
- **Si « Chansons de Noël » était le seul disque choisi,** le jeu demande de choisir un disque, comme aujourd'hui.
- **Partie en cours avec des chansons de Noël :** en changeant d'ambiance, elle reprend à la chanson suivante, sans Noël. Les scores restent. C'est la règle actuelle quand on change de disques.
- **Récapitulatif et palmarès :** les chansons de Noël déjà jouées y restent visibles.
- **Titres de Noël présents dans d'autres disques :** ils ne sont pas filtrés.

## Données

Deux réglages de plus dans `bt2-cfg` : `ambiance` et `titre`. Les réglages existants sont conservés. Le titre personnalisé reste dans le navigateur du salon : il n'est pas envoyé aux téléphones.

## Code

- `js/accueil.js` : liste des ambiances, réglage et titre ; « Chansons de Noël » compté seulement dans l'ambiance Noël.
- `js/partie.js`, `js/verification.js` : vérifier les disques réellement proposés, pas seulement ceux enregistrés.
- `css/style.css`, `index.html` : relier les quelques couleurs fixes (lignes de séparation, anneau, texte d'aide) à celles de l'ambiance.
- `maitre.html`, `buzzer.html` : titre « Le blind test ».

## Vérifications

1. Ambiance Noël : captures identiques à la version en ligne, hors nouveau réglage.
2. Les quatre ambiances, sur tous les écrans du salon : contraste d'au moins 4,5, mesuré dans la page.
3. Première ouverture en décembre, en janvier et en juillet ; choix gardé après rechargement.
4. Disque de Noël : caché, retrouvé, seul choisi, partie en cours.
5. Titre personnalisé : vide, 30 caractères sans espace, caractères spéciaux, rechargement.
6. Pas d'éclair de l'ancienne couleur au chargement de la page.
7. Réglages, partie en cours et palmarès de la version en ligne conservés.
8. Tous les tests existants réussissent, avec une ambiance fixée pour ne pas dépendre de la date.

## Limites

- Les téléphones gardent le vert actuel dans toutes les ambiances.
- L'ambiance est propre à un navigateur, comme les autres réglages.

## Suite

Lot 6 : quiz à choix multiples.
