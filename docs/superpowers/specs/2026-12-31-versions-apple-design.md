# Conception : versions Apple fixées (lot 11)

Date : 31 décembre 2026. Statut : validé. Suite du [lot 10](2026-12-31-annee-exacte-design.md).

## But

Choisir une fois pour toutes la bonne version Apple de chaque titre, au lieu de la chercher pendant la partie. Le jeu dépend moins de Deezer, ne joue plus une mauvaise version, et n'attend plus entre deux chansons.

**À ne pas faire :**

- enregistrer les extraits eux-mêmes : ils restent chez Apple ;
- utiliser un service payant ou un compte ;
- retirer Deezer du jeu tant qu'il répond ;
- déclarer bonne une version que personne n'a écoutée, quand il y a un doute.

## Ce que montrent les mesures

Essai du 31 décembre 2026 sur 70 titres tirés au hasard, 10 par disque, avec le tri actuel du jeu.

| Mesure | Résultat |
|---|---|
| Trouvés chez Apple | 63 sur 70 |
| Seulement chez Deezer | 7 sur 70 : 1 série française, 3 séries du monde, 3 dessins animés |
| Joués avec Deezer aujourd'hui | 13 sur 70, tous dans ces trois disques |
| 200 titres demandés à Apple en une fois | 200 extraits reçus en moins de 2 secondes |
| Une recherche aujourd'hui | Une seule toutes les 3 secondes, à cause de la limite d'Apple |

**Risque Deezer :** en étendant ces proportions, une quarantaine de titres n'auraient plus d'extrait si Deezer fermait. C'est un ordre de grandeur, l'échantillon est petit.

**Mauvaises versions :** trouver un extrait ne suffit pas. Exemples de ce que le tri actuel retient chez Apple :

- « Torn » : une version en studio pour Apple Music, pas le tube de 1997 ;
- « Prince Ali », « Ce rêve bleu », « Gaston », « Embrasse-la » : les films récents avec acteurs, pas les dessins animés ;
- « L'Homme qui valait trois milliards », « Les Tortues Ninja » : des artistes de reprise.

## Déroulement pendant une partie

1. **À « Lancer la partie »,** le jeu demande à Apple, en une fois, tous les titres fixés des disques choisis. Il en faut 4 demandes au plus pour tout le catalogue.
2. **Les chansons s'enchaînent** sans nouvelle recherche.
3. **Si une version a disparu,** le jeu cherche comme aujourd'hui : Apple, puis Deezer.
4. **Si la demande groupée échoue,** la partie démarre quand même, avec la recherche actuelle.

L'écran « Vérifier les extraits avant la soirée » ne change pas d'aspect. Il passe d'environ 30 minutes à quelques secondes pour les titres fixés ; seuls les autres gardent l'attente.

Rien d'autre ne change pour les joueurs ni pour le maître du jeu.

## Choisir les 570 versions

1. **Recherche :** un script cherche chaque titre chez Apple et propose jusqu'à 3 versions. Environ 30 minutes, une seule fois.
2. **Tri :** une version est retenue sans écoute si l'artiste et le titre correspondent, si l'album est l'original ou une compilation de l'artiste, et si rien n'indique un concert, un remix, une reprise ou un nouveau film.
3. **Écoute :** tous les autres vont dans une page d'écoute. **C'est toi qui choisis.** Je ne peux pas écouter les extraits.
4. **Enregistrement :** tes choix vont dans le jeu. Un titre sans choix garde la recherche actuelle.

La page d'écoute est un fichier ouvert sur ton PC, jamais mis en ligne :

```
Titre 12 sur 140                          Dessins animés
Les Tortues Ninja

 ( ▶ )  Tortues Ninja, Meancat Tv              [ Choisir ]
        PEGI 38, génériques 80-90
 ( ▶ )  Les Tortues Ninja, autre artiste       [ Choisir ]
        autre album

 [ Aucune n'est bonne ]                  [ Plus tard ]
```

Les choix se gardent si tu fermes la page. À la fin, un bouton les copie et tu me les colles ici.

**Nombre de titres à écouter :** probablement entre 100 et 200, surtout des séries, des dessins animés et des Disney. Le vrai nombre sera connu après le tri, avant de te demander quoi que ce soit.

## Choix validés

**1. Un titre absent de chez Apple, que faire ?**

- **a. Garder Deezer tant qu'il répond.** Retenu. S'il ferme, le jeu passe à un autre titre tout seul, comme il le fait déjà pour un titre introuvable.
- b. Accepter une reprise proche de l'original, choisie à l'écoute.
- c. Remplacer le titre par un autre dans le catalogue.

**2. Disney : quelle version ?**

- **a. Celle du dessin animé d'origine.** Retenu. C'est elle qui va avec la décennie et l'année du catalogue.
- b. La plus facile à trouver, même si c'est le film récent.

**3. Que veux-tu écouter ?**

- **a. Seulement les titres douteux.** Retenu.
- b. Les 570 titres.

**Changement du 31 décembre 2026 :** les 148 titres douteux ne sont finalement pas écoutés. Règle demandée : prendre la version la plus ancienne. Sont écartés les morceaux différents qui portent le même nom, les dates impossibles, et les concerts ou remix quand l'enregistrement d'origine existe. Deezer ne sert que si Apple n'a pas la bonne chanson : 8 titres. Ces choix reposent sur les titres, artistes, albums et années, pas sur une écoute.

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Fixer le numéro Apple de chaque titre (retenue)** | Le jeu sait déjà le faire pour « Nos chansons » ; demande groupée ; lien toujours à jour | Un titre ajouté demande un numéro de plus |
| Fixer directement le lien de l'extrait | Aucune demande à Apple | Si un lien change, le titre est perdu sans qu'on sache quelle version chercher |
| Copier les extraits sur le site | Ne dépend plus de personne | Problème de droits : exclu |
| Améliorer seulement le tri | Pas d'écoute | L'attente et la dépendance à Deezer restent |

## Code

- `js/versions.js` (nouveau) : un numéro Apple par titre, sur le modèle de `js/annees.js`. Les identifiants des titres ne changent pas : parties en pause, titres déjà joués et titres écartés sont conservés.
- `js/extraits.js` : demande groupée, par paquets de 150, et reprise de l'enregistrement fixé, déjà en place pour « Nos chansons ». Les chansons d'Apple de ce disque profitent aussi de la demande groupée.
- `js/partie.js`, `js/verification.js` : appel de la demande groupée au lancement.
- Extraits déjà en mémoire dans le navigateur : remplacés par la version fixée.
- Page d'écoute et script de recherche : outils de travail, hors du site.

## Vérifications

1. Chaque numéro sert à un titre du catalogue ; aucun numéro en double par erreur ; liste des titres sans numéro affichée.
2. Script de contrôle : chaque numéro existe encore chez Apple, avec un extrait, et le titre reçu correspond.
3. Partie complète avec Deezer coupé.
4. Demande groupée refusée, lente ou incomplète : la partie démarre.
5. Version disparue ou extrait illisible : repli sur la recherche actuelle, sans boucle.
6. « Nos chansons » inchangé, chez Apple comme chez Deezer.
7. Parties de référence identiques, et toute la suite de tests.
8. Après la mise en ligne : partie réelle avec les sept disques, et temps d'attente mesuré.

## Limites

- **Dépendance à Apple :** elle augmente. Si Apple coupe sa recherche publique, le jeu n'a plus de musique hors Deezer.
- **Versions retirées :** Apple peut retirer un enregistrement. Le script de contrôle permet de le voir.
- **« Nos chansons » venues de Deezer :** si Deezer ferme, le jeu les cherche chez Apple par titre et artiste.
- **Extrait mal choisi par Apple :** la bonne version peut avoir un extrait sans le refrain. Seule l'écoute le montre.
- **Fermeture de Deezer :** annoncée pour janvier 2027 par un responsable de sa communauté, puis dite « à l'étude ». Aucune date sûre.
