# Conception : buzzer sur téléphone

Date : 23 décembre 2026. Statut : à valider. À mettre en ligne après la soirée du 24 décembre 2026.

## But

Chaque joueur (ou équipe) buzze depuis son téléphone. Le premier appui met la musique en pause et affiche son nom sur l'écran principal. L'animateur garde la main sur les points.

**À ne pas faire :** changer le jeu quand l'option est désactivée ; attribuer des points automatiquement ; exposer la clé Ably, le repo étant public.

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Ably (choisie par l'utilisateur)** | Gratuit sans carte bancaire, presque aucun entretien | Compte à créer, petite fonction Vercel |
| Supabase Realtime | Gratuit, compte existant | Projet mis en pause après 7 jours sans activité |
| WebRTC (PeerJS) | Aucun compte | Peut échouer en 4G ou sur certains Wi-Fi |

## Parcours

1. À l'accueil, l'animateur active « Buzzers » dans « Des règles en plus ? ». Le QR code et le code de 6 caractères s'affichent.
2. Le joueur scanne, choisit son nom parmi ceux de la liste « Qui joue ? », puis voit un gros bouton. Un nom déjà pris est grisé.
3. La chanson démarre : les buzzers s'ouvrent.
4. Premier appui : musique en pause, « Léa a buzzé ! » sur l'écran principal, buzzers fermés pour tous.
5. L'animateur donne les points et révèle la réponse, ou relance la musique, ce qui rouvre les buzzers à tous, y compris au joueur qui vient de se tromper.
6. Révéler la réponse ferme les buzzers. La chanson suivante les rouvre.

Pendant la partie, un bouton « QR code » permet à un retardataire de rejoindre.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Option, QR code, arbitrage, affichage du nom |
| `buzzer.html` (nouveau) | Page du téléphone, légère, sans le catalogue |
| `api/jeton.js` (nouveau) | Fonction Vercel sans dépendance : signe un jeton Ably de courte durée, limité à la partie demandée |

La clé reste dans la variable Vercel `ABLY_API_KEY`. La bibliothèque Ably et celle du QR code ne sont chargées que si l'option est active, dans une version figée.

## Échanges

Un canal par partie, `bt:<code>`.

- **Écran vers téléphones, `etat` :** noms, noms pris, numéro de manche, buzzers ouverts ou non, gagnant. Renvoyé à chaque changement et à chaque arrivée d'un téléphone.
- **Téléphone vers écran, `rejoindre` et `buzz` :** identifiant du téléphone, nom ou numéro de manche.

L'écran principal décide seul. Le téléphone affiche ce que dit le dernier `etat`.

## Cas difficiles

| Cas | Comportement |
|---|---|
| Deux appuis presque simultanés | Le premier reçu par l'écran gagne, les suivants sont ignorés. L'écart de réseau entre téléphones n'est pas compensé |
| Appui en retard | Il porte un ancien numéro de manche : ignoré. Le numéro change à chaque réouverture |
| Téléphone en veille | Écran gardé allumé si le navigateur le permet. Au réveil, reconnexion et nom retrouvé |
| Réseau perdu | Bouton gris, « Reconnexion… ». Un appui hors ligne n'est pas mis en attente |
| Téléphone parti | Son nom redevient libre quand Ably signale son départ |
| Écran principal rechargé | Même code, repris du navigateur ; les téléphones restent dans la partie |
| Ably injoignable | Message discret ; le jeu continue sans buzzer |

## Accès

Code de 6 caractères tirés au hasard, sans caractères ambigus (0/O, 1/I), conservé 12 heures dans `bt2-buzz`. Il reste le même si l'on enchaîne les parties, pour éviter de rescanner.

Limites acceptées pour un usage familial : une personne qui a le code et sait programmer peut tricher, et `api/jeton` est public, donc quelqu'un pourrait consommer le quota gratuit. Sans carte bancaire enregistrée, cela ne coûte rien.

## Vérifications

1. Deux téléphones simulés rejoignent la partie avec deux noms différents ; un nom pris est refusé.
2. Deux appuis rapprochés : un seul gagnant, musique arrêtée, nom affiché.
3. Relance : buzzers rouverts. Chanson suivante : nouvelle manche, un ancien appui est ignoré.
4. Coupure réseau d'un téléphone, puis retour : même nom, bon état.
5. Écran principal rechargé : la partie et les téléphones reprennent.
6. Option désactivée : aucune requête vers Ably ou `api/jeton`, même parcours et mêmes scores qu'avant, y compris avec « Bonus décennie » et « Extrait court ».

## Choix laissés au développement

Textes exacts, vibration à l'appui si le téléphone la permet, disposition du QR code. Mettre à jour `docs/analyse.md` et `README.md`.
