# Conception : année exacte (lot 10)

Date : 31 décembre 2026. Statut : validé. Suite du [lot 9](2026-12-31-vraies-equipes-design.md).

## But

Une fois la réponse révélée, le maître du jeu peut lancer une question en plus : « En quelle année ? ». Tous ceux qui ont un téléphone tapent l'année en 10 secondes. L'année exacte rapporte 1 point.

**À ne pas faire :**

- donner un demi-point pour une année proche ;
- rendre la question obligatoire à chaque chanson ;
- deviner une année dont on n'est pas sûr.

## Décisions validées

| Sujet | Choix |
|---|---|
| Qui répond | Tous les joueurs ; en équipes, le capitaine |
| Qui lance | Le maître du jeu |
| Temps | 10 secondes |
| Saisie | Des chiffres seulement, avec le clavier numérique du téléphone |
| Points | 1 point pour l'année exacte |
| Films, séries, dessins animés, Disney | L'année de l'œuvre, comme pour le bonus décennie |
| Chansons | L'année de la toute première sortie, en single ou en album |
| Musique | Elle continue pendant les 10 secondes |

## Choix proposés, acceptés

| Sujet | Proposition | Raison |
|---|---|---|
| Dessins animés | Première diffusion **en France** : Goldorak, 1978 et non 1975 | C'est déjà la règle du bonus décennie |
| Séries | Première diffusion dans le pays d'origine | Même règle que le catalogue actuel |
| Reprises | Première sortie de la version de l'artiste affiché : « Santiano » par Hugues Aufray, pas le chant de marins | C'est la chanson que l'on entend |
| Musique arrêtée par un buzz | Lancer la question la relance | Sans cela, il n'y aurait souvent pas de musique |
| Fin du temps | L'année s'affiche toute seule | Un appui de moins pour le maître du jeu |
| Personne n'a trouvé la chanson | La question reste possible après la révélation | L'année est une question à part |
| Année tapée mais non validée | Envoyée à la fin si elle a 4 chiffres | 10 secondes, c'est court |
| « Nos chansons » | Champ « Année », facultatif et vide au départ. Sans année, pas de question | L'année d'Apple est souvent celle d'une réédition |
| Année incertaine | Pas de question pour ce titre | Mieux vaut aucune question qu'une réponse fausse |

## Déroulement

1. **À l'accueil,** « Année exacte » s'ajoute aux règles. Elle relie les téléphones, comme les buzzers, et se combine avec toutes les autres règles.
2. **Après la révélation,** le maître du jeu voit l'année et le bouton « Lancer la question de l'année ». Il peut aussi passer à la suite. Le salon a le même bouton, en secours.
3. **Pendant 10 secondes,** le salon affiche « En quelle année ? », le temps qui reste et qui a répondu, sans montrer les réponses.
4. **Sur le téléphone,** on tape 4 chiffres, puis « Valider ». « Modifier » reste possible jusqu'à la fin.
5. **À la fin,** le salon montre l'année et la réponse de chacun. Le point est ajouté tout seul.

Le maître du jeu peut afficher l'année avant la fin.

## Règles

- **Une seule fois par chanson.** Le bouton disparaît ensuite.
- **Temps :** il court même si la musique est mise en pause ou si l'extrait se termine.
- **Réponse tardive :** acceptée jusqu'à 1 seconde après la fin, pour le délai du réseau, comme au quiz. L'année ne s'affiche qu'ensuite.
- **Joueur sans téléphone :** il ne répond pas. Le salon et le maître du jeu peuvent toujours ajouter un point à la main.
- **Équipes :** les membres voient la réponse du capitaine. Un nouveau capitaine garde la réponse envoyée et peut la changer.
- **Aucun téléphone relié :** le bouton est inactif.
- **Chanson suivante pendant la question :** impossible ; il faut d'abord afficher l'année.
- **Salon rechargé pendant la question :** elle est annulée sans point, et peut être relancée.
- **Secret :** l'année n'est envoyée aux joueurs qu'à la fin. Le maître du jeu la voit dès le début de la chanson.
- **Décennie :** elle reste affichée après la révélation, comme aujourd'hui. C'est un indice voulu.
- **Fin de partie :** « Voir les chansons » indique l'année et qui l'a trouvée, si la question a été posée.

## Établir les 570 années

C'est la partie la plus longue. Aucune source ne suffit seule :

| Source | Mesure | Conclusion |
|---|---|---|
| Apple | 30 chansons : bonne décennie pour 25 des 29 trouvées | Trop d'années de réédition |
| MusicBrainz | 36 chansons, deux passages : 18 obtenues, 18 dans la bonne décennie ; les autres refusées, service saturé | Fiable, mais lent |
| Wikidata | Service limité pendant l'essai : pas de conclusion | À reprendre lentement, pour films et séries |

La bonne décennie ne prouve pas la bonne année : c'est un premier filtre.

**Méthode :**

1. Je propose une année pour chaque titre.
2. Je la compare à une source extérieure : MusicBrainz pour les chansons, Wikidata pour les films, les séries et Disney. Pour la diffusion des dessins animés en France, je cherche une source française.
3. L'année est gardée si les deux sont d'accord et si elle correspond à la décennie du catalogue.
4. Tous les autres titres vont dans une liste courte, avec les années possibles et leur source. **C'est toi qui tranches.** Sans réponse, le titre reste sans année.

Cas à prévoir dans cette liste : une sortie en fin d'année suivie d'un album l'année d'après, une série précédée d'un téléfilm (Columbo, 1968 ou 1971), un chant de Noël chanté par beaucoup d'artistes. Si une année contredit la décennie du catalogue, je te signale aussi l'erreur du catalogue.

## Approches étudiées

**Où ranger les années :**

| Solution | Pour | Contre |
|---|---|---|
| **Un fichier à part, `js/annees.js` (retenue)** | Rien ne change dans le catalogue | Un titre ajouté demande une ligne dans deux fichiers |
| Dans chaque ligne du catalogue | Tout au même endroit | La ligne sert d'identifiant : parties en pause, titres déjà joués et titres écartés seraient à convertir |
| Demander l'année à Apple pendant la partie | Aucune liste à faire | Années souvent fausses |

**Comment poser la question :**

| Solution | Pour | Contre |
|---|---|---|
| **Une question à part, après la révélation (retenue)** | Ne touche ni au jugement ni au quiz | Un état de plus à gérer |
| Réutiliser la question du quiz | Moins de code en apparence | Le quiz s'arrête avec la musique, dure 20 secondes et se termine à la révélation : tout est différent |

## Code

- `js/annees.js` (nouveau) : une année par titre du catalogue. Un film ou une série n'y figure qu'une fois.
- `js/annee.js` (nouveau) : lancement, compte à rebours, réponses, correction. Le salon reste seul arbitre.
- `js/partie.js` : bouton, affichage, point. Le résultat est enregistré à part de `j.p`, qui contient déjà titre, artiste et décennie.
- `js/buzzers.js` : message `annee` des téléphones, question ajoutée à l'état envoyé. Seule la réponse du capitaine est acceptée.
- `js/accueil.js`, `js/base.js`, `index.html`, `css/style.css` : la règle et son texte.
- `js/maitre.js`, `maitre.html` : année, bouton, suivi des réponses.
- `buzzer.html` : saisie, attente, résultat.
- `js/perso.js` : champ « Année ». Une année saisie règle aussi la décennie.
- `js/palmares.js` : année dans les chansons de la partie.
- Aucun changement pour `api/jeton.js`. Réglages, partie en pause, palmarès et « Nos chansons » conservés.

## Vérifications

1. Règle désactivée : tests et parties de référence inchangés.
2. Années : 4 chiffres, cohérentes avec la décennie, aucun titre inconnu ; liste des titres sans année affichée.
3. Bonne réponse, mauvaise, aucune, modifiée, tapée sans valider, envoyée trop tard.
4. Lettres, 3 chiffres ou message trafiqué : refusés par le salon, pas seulement par le téléphone.
5. Musique : continue, relancée après un buzz, extrait terminé pendant la question.
6. Équipes : réponse d'un membre refusée, capitaine changé ou déconnecté pendant les 10 secondes.
7. Avec chaque règle : bonus décennie, extrait court, buzzers, quiz, coup de pouce ; et sans aucune autre.
8. Salon ou téléphone rechargé pendant la question ; point jamais compté deux fois.
9. L'année n'apparaît dans aucun message aux joueurs avant la fin.
10. Contraste d'au moins 4,5, aucun débordement, champ visible au-dessus du clavier sur un petit écran.
11. Après la mise en ligne : essai sur iPhone et Android.

## Limites

- **iPhone :** Safari n'ouvre le clavier qu'après un appui sur le champ. Il faut donc toucher le champ avant de taper.
- **Triche :** le catalogue est public dans le code du site, donc les années aussi, comme les titres aujourd'hui.
- **Années discutables :** même avec deux sources, une erreur reste possible. Le maître du jeu peut corriger les points.
