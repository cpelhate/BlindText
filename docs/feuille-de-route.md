# Feuille de route

État au 31 décembre 2026. Version en ligne : https://blindtext-eight.vercel.app (`main`, commit `469d3ea`).

## En bref

- Les 8 lots prévus sont en ligne.
- Lot 9, « Vraies équipes » : développé et testé avec des téléphones simulés, pas encore en ligne.
- Ensuite : le lot 10, « Année exacte ». Choix faits, conception à écrire.
- Aucun défaut connu, mais un risque extérieur : Deezer pourrait fermer son accès public en janvier 2027.

## Ce que le jeu sait faire

| Domaine | En ligne aujourd'hui |
|---|---|
| Chansons | 570 titres, 7 disques, 6 périodes ; extraits de 30 secondes d'Apple et de Deezer |
| Nos chansons | Jusqu'à 200 titres ajoutés par la famille, avec sauvegarde dans un fichier |
| Joueurs | De 1 à 10 noms. Une « équipe » est un nom comme un autre : un seul téléphone |
| Parties | 10, 15, 20 ou 30 chansons ; pause, reprise et changement de disques sans perdre les scores |
| Points | Titre, artiste ou œuvre selon le disque ; correction à la main |
| Règles en option | Bonus décennie, extrait court, buzzers, quiz, coup de pouce |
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

Le maître du jeu est compatible avec toutes les règles.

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

Les lots sont dans l'ordre de leur mise en ligne. Les conceptions sont dans `docs/superpowers/specs/`.

## Qualité et mise en ligne

- Les tests se lancent à chaque pull request, dans Chrome, avec des téléphones simulés.
- Depuis le 31 décembre 2026, GitHub refuse une fusion dans `main` si les tests ne sont pas verts.
- Chaque fusion dans `main` met le site à jour.

## Limites connues

- **Téléphones :** ils ont besoin d'Internet et du service Ably (offre gratuite).
- **Vrais appareils :** les tests automatiques ne remplacent pas une partie sur iPhone et sur Android.
- **Deezer :** un responsable de sa communauté aurait annoncé en décembre 2026 la fin de l'accès public en janvier 2027, puis que le calendrier était à l'étude. Le jeu s'en sert en secours pour tous les disques, et en comparaison pour les séries, les dessins animés et Disney.
- **Données :** scores, palmarès et « Nos chansons » restent dans le navigateur du PC du salon. Le palmarès n'a pas de sauvegarde.
- **Extraits :** les tests vérifient qu'un extrait existe, pas que c'est la bonne version. Seule l'écoute le confirme.
- **Catalogue :** peu de choix pour les séries françaises (23 titres), les dessins animés après 1990 et les chansons de Noël de 1990 à 2009.
- **Vérification des extraits :** environ 30 minutes pour tout le catalogue, à cause de la limite d'Apple.

## La suite

| Ordre | Lot | Pourquoi | Taille | État |
|---|---|---|---|---|
| 1 | **9. Vraies équipes** | Jouer à plus de 10, un téléphone par personne et un score commun | Grande | Développé, à mettre en ligne |
| 2 | **10. Année exacte** | 1 point pour l'année de sortie, tapée en 10 secondes après la réponse | Moyenne, plus 570 années à établir et à vérifier | Choix faits, conception à écrire |
| 3 | 11. Identifiants Apple | Chansons trouvées sans attente, bonne version figée, dépendance à Deezer réduite | Moyenne, demande une écoute | Idée, à avancer si Deezer ferme |
| 4 | 12. Sauvegarde du palmarès | Ne pas perdre l'historique en changeant de PC ou de navigateur | Petite | Idée |
| 5 | 13. Manche finale | Points doublés sur les dernières chansons | Petite à moyenne | Idée |
| 6 | 14. Catalogue | Compléter les cases faibles, écarter les mauvaises versions | Moyenne, demande une écoute | Idée |

L'ordre des lots 11 à 14 est une proposition. Les retours d'une vraie soirée passent avant.

### Choix faits pour le lot 10

- Films, séries, dessins animés et Disney : l'année du film ou de la série, comme pour le bonus décennie.
- Chansons : l'année de la toute première sortie, en single ou en album.
- La musique continue pendant les 10 secondes. La maquette, qui la montre arrêtée, est à corriger.

## Méthode

Chaque lot suit les mêmes étapes : maquettes et questions, conception écrite, accord, développement, tests, pull request, essai, fusion.
