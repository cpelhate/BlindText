# Feuille de route

État au 2 janvier 2027. Version en ligne : https://blindtext-eight.vercel.app (`main`, commit `24f7b84`).

## En bref

- Les lots 1 à 13 sont en ligne. Les lots 9, « Vraies équipes », et 10, « Année exacte », restent à essayer sur de vrais appareils.
- Le livret « Règle du jeu » s'ouvre depuis l'accueil.
- Le design « Néon à plat » est en ligne. Il est décrit dans `design.md`.
- Le lot 14, « Catalogue », a ajouté 40 titres, en ligne. 16 autres, choisis à l'écoute, sont prêts mais pas encore en ligne.
- Aucun défaut connu, mais un risque extérieur : Deezer pourrait fermer son accès public en janvier 2027.

## Ce que le jeu sait faire

| Domaine | En ligne aujourd'hui |
|---|---|
| Chansons | 610 titres (626 avec la fin du lot 14), 7 disques, 6 périodes ; extraits de 30 secondes d'Apple et de Deezer |
| Nos chansons | Jusqu'à 200 titres ajoutés par la famille, avec sauvegarde dans un fichier |
| Joueurs | De 1 à 10 noms, ou de 2 à 6 équipes avec 8 téléphones au plus chacune |
| Parties | 10, 15, 20 ou 30 chansons ; pause, reprise et changement de disques sans perdre les scores |
| Points | Titre, artiste ou œuvre selon le disque ; correction à la main |
| Règles en option | Bonus décennie, extrait court, buzzers, quiz, coup de pouce, année exacte, manche finale |
| Maître du jeu | Un téléphone voit les réponses, pilote et juge ; le rôle se transmet |
| Fin de partie | Podium, chansons de la partie, palmarès des soirées |
| Ambiances | Toute l'année, Noël, Anniversaire, Été ; titre personnalisé |

### Règles qui se combinent

| | Buzzers | Quiz | Extrait court | Coup de pouce |
|---|---|---|---|---|
| **Bonus décennie** | oui | oui | oui | oui |
| **Buzzers** | | non | oui | oui |
| **Quiz** | | | non | non |
| **Extrait court** | | | | non |

Le maître du jeu, l'année exacte et la manche finale sont compatibles avec toutes les règles.

## Ce qui est livré

| Lot | Contenu | Mis en ligne |
|---|---|---|
| Avant les lots | Mise en ligne, corrections de fiabilité, bonus décennie, extrait court, buzzers | 23 décembre 2026 |
| 2 | Téléphone du maître du jeu | 29 décembre 2026 |
| 3 | Jugement des réponses, passage de l'application en clair | 29 décembre 2026 |
| 1 | Découpage du code et tests automatiques | 29 décembre 2026 |
| 4 | Chansons de la partie et palmarès | 29 décembre 2026 |
| 5 | Ambiances et titre personnalisé | 29 décembre 2026 |
| 6 | Quiz à choix multiples | 29 décembre 2026 |
| 7 | Nos chansons | 30 décembre 2026 |
| 8 | Coup de pouce après 30 secondes | 30 décembre 2026 |
| Correction | Prénoms toujours visibles sur le téléphone du maître du jeu | 30 décembre 2026 |
| 9 | Vraies équipes | 31 décembre 2026 |
| 10 | Année exacte | 31 décembre 2026 |
| 13 | Manche finale | 1er janvier 2027 |
| 14 | Catalogue : 40 titres | 2 janvier 2027 |

Les lots sont dans l'ordre de leur mise en ligne. Les conceptions sont dans `docs/superpowers/specs/`.

## Qualité et mise en ligne

- Les tests se lancent à chaque pull request, dans Chrome, avec des téléphones simulés.
- Depuis le 31 décembre 2026, GitHub refuse une fusion dans `main` si les tests ne sont pas verts.
- Chaque fusion dans `main` met le site à jour.

## Limites connues

- **Téléphones :** ils ont besoin d'Internet et du service Ably (offre gratuite).
- **Vrais appareils :** les tests automatiques ne remplacent pas une partie sur iPhone et sur Android.
- **Deezer :** un responsable de sa communauté aurait annoncé en décembre 2026 la fin de l'accès public en janvier 2027, puis que le calendrier était à l'étude. Le jeu s'en sert en secours pour tous les disques, et en comparaison pour les séries, les dessins animés et Disney.
- **Données :** scores, palmarès et « Nos chansons » restent dans le navigateur du PC du salon. « Nos chansons » s'enregistre dans un fichier ; le palmarès aussi.
- **Années :** 6 titres du catalogue n'ont pas d'année sûre, donc pas de question « Année exacte ».
- **Extraits :** les tests vérifient qu'un extrait existe, pas que c'est la bonne version. Seule l'écoute le confirme.
- **Catalogue :** peu de dessins animés après 1990. Plusieurs séries connues n'ont pas de bon extrait chez Apple ni chez Deezer.
- **Vérification des extraits :** environ 30 minutes pour tout le catalogue, à cause de la limite d'Apple.

## La suite

| Ordre | Lot | Pourquoi | Taille | État |
|---|---|---|---|---|
| 1 | **11. Versions Apple fixées** | Chansons trouvées sans attente, bonne version figée, dépendance à Deezer réduite | Moyenne | En ligne |
| 2 | **12. Sauvegarde du palmarès** | Ne pas perdre l'historique en changeant de PC ou de navigateur | Petite | En ligne |
| 3 | 13. Manche finale | Points doublés sur les dernières chansons | Petite à moyenne | En ligne |
| 4 | 14. Catalogue | Compléter les cases faibles, écarter les mauvaises versions | Moyenne, demande une écoute | 40 titres en ligne, 16 prêts |

L'ordre des lots 11 à 14 est une proposition. Les retours d'une vraie soirée passent avant.

## Méthode

Chaque lot suit les mêmes étapes : maquettes et questions, conception écrite, accord, développement, tests, pull request, essai, fusion.
