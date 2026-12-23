# Le blind test de Noël

Blind test à jouer en famille sur un seul écran : 7 catégories, filtre par décennies, points par joueur, scores conservés quand on change de catégorie.

## Fonctionnement

Le jeu tient dans `index.html` : pas de serveur, pas de clé, pas d'étape de build. Seule l'option Buzzers utilise un service en ligne. Les extraits de 30 secondes viennent des recherches publiques d'Apple (iTunes) et de Deezer.

Les scores et les réglages sont enregistrés dans le navigateur de l'ordinateur qui fait tourner la partie. Ils ne sont pas partagés entre appareils, sauf les noms des joueurs si l'option Buzzers est active.

## Règles en option

À activer sur l'accueil, séparément ou ensemble :

- **Bonus décennie** : 1 point de plus pour la bonne décennie, cachée jusqu'à la révélation. Indisponible si une seule décennie est choisie.
- **Extrait court** : la réponse principale vaut 3 points après 3 secondes, 2 après 10 secondes, 1 avec tout l'extrait. La seconde réponse vaut toujours 1 point.
- **Buzzers** : chaque joueur scanne le QR code, choisit son nom et buzze depuis son téléphone. Le premier appui met la musique en pause. Relancer la musique rouvre les buzzers.

### Mettre en service les buzzers

Les téléphones passent par [Ably](https://ably.com), gratuit pour cet usage.

1. Créez un compte et une application Ably, puis une clé API limitée à `publish`, `subscribe` et `presence`.
2. Dans Vercel, ajoutez la variable d'environnement `ABLY_API_KEY`, puis redéployez.

Ne mettez jamais la clé dans ce repo, qui est public. Fichiers concernés : `buzzer.html` (page du téléphone) et `api/jeton.js` (accès temporaire à une partie).

## Ajouter ou retirer une chanson

Dans `index.html`, cherchez `LES CHANSONS`. Une ligne = un titre, rangé par catégorie et par décennie. Le format est rappelé au-dessus de chaque catégorie.

## Mise en ligne

Chaque push sur `main` met à jour la version en ligne via Vercel.
