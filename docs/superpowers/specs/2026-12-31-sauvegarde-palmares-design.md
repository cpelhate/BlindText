# Conception : sauvegarder le palmarès (lot 12)

Date : 31 décembre 2026. Statut : validé. Suite du [palmarès](2026-12-29-recapitulatif-palmares-design.md).

## But

Ne pas perdre l'historique des parties en changeant d'ordinateur ou de navigateur, ou en effaçant les données du navigateur.

**À ne pas faire :**

- stocker le palmarès en ligne ou créer un compte ;
- mélanger le palmarès et « Nos chansons » dans un même fichier ;
- afficher un rappel au podium ;
- modifier le calcul des victoires.

## Décisions validées

| Sujet | Choix |
|---|---|
| Contenu du fichier | Le palmarès seul |
| Ouverture d'un fichier | Les parties s'ajoutent à celles de l'ordinateur |
| Rappel | Une ligne sur la page Palmarès |

## Approches étudiées

| Solution | Pour | Contre |
|---|---|---|
| **Fichier du palmarès seul (retenue)** | Simple, même geste que « Nos chansons » | Deux fichiers pour changer d'ordinateur |
| Fichier commun avec « Nos chansons » | Un seul fichier | Deux pages à revoir |
| Sauvegarde en ligne | Rien à faire à la main | Service de stockage, code d'accès, prénoms envoyés sur Internet |

## Ce que l'on voit

Sur la page Palmarès, sous le titre :

- **« Enregistrer le palmarès »** télécharge `palmares-2026-12-31.json`, avec la date du jour. Le bouton est absent s'il n'y a aucune partie.
- **« Ouvrir un palmarès »** est toujours présent, même sans partie.
- **La ligne de rappel** prend l'une de ces formes :

| Situation | Texte |
|---|---|
| Aucune partie | « Vous avez joué sur un autre ordinateur ? Ouvrez le fichier enregistré là-bas. » |
| Jamais enregistré ici, parties à enregistrer | « 3 parties à enregistrer. » |
| Déjà enregistré, parties à enregistrer | « Dernier enregistrement : 24 décembre 2026. 3 parties à enregistrer. » |
| Déjà enregistré, rien de nouveau | « Dernier enregistrement : 24 décembre 2026. Tout est enregistré. » |
| Jamais enregistré ici, tout vient d'un fichier | « Tout est enregistré. » |

Après une action, un message la confirme : « 12 parties ajoutées, 3 déjà présentes. »

## Règles

- **Même partie :** reconnue à son numéro. Si les deux versions diffèrent, parce que la partie a continué avec les mêmes scores, la plus récente est gardée. Le message ajoute alors « 1 mise à jour ».
- **Ordre :** par date de fin, quel que soit l'ordre d'ouverture des fichiers.
- **Limite :** 200 parties, les plus récentes. Si des parties sont écartées, le message le dit : « 5 trop anciennes laissées de côté : le palmarès garde 200 parties. »
- **Partie retirée :** elle revient si l'on ouvre un fichier qui la contient. Pour l'éviter, enregistrer de nouveau après l'avoir retirée.
- **Partie à enregistrer :** partie jamais enregistrée dans un fichier ni reçue d'un fichier, ou continuée depuis.
- **Enregistrement annulé :** le navigateur ne prévient pas le jeu si le téléchargement est annulé. Les parties sont alors comptées comme enregistrées à tort.
- **Vie privée :** le fichier contient les prénoms, les scores et les dates. Rien n'est envoyé en ligne.

## Fichier

```json
{"version":1,"palmares":[{"id":1798700000000,"fin":1798703600000,"n":20,"j":[{"nom":"Joueur 1","s":24}],"eq":true}]}
```

`eq` n'est présent que pour une partie en équipes.

Le fichier peut venir de n'importe où. Une seule partie incorrecte fait refuser tout le fichier : « Ce fichier n'est pas un palmarès du blind test, ou il est abîmé. Rien n'a changé. » Un fichier de « Nos chansons » est refusé de la même façon.

| Champ | Accepté |
|---|---|
| Taille | Moins de 1 Mo |
| `id`, `fin` | Entiers positifs ; `fin` est une date valide, au plus un jour dans le futur |
| `n` | Entier positif ou nul |
| `j` | De 1 à 10 joueurs, noms différents |
| `nom` | Texte de 1 à 14 caractères |
| `s` | Entier, négatif accepté à cause des corrections à la main |

Seuls ces champs sont repris. Les noms sont affichés comme du texte, jamais comme du code.

## Réalisation

- **`js/palmares.js` :** contrôle du fichier, fusion, enregistrement, ouverture et ligne de rappel.
- **`index.html` et `css/style.css` :** les deux boutons, la ligne et le message, avec les styles de « Nos chansons ».
- **Mémoire du navigateur :** chaque partie enregistrée ou ouverte depuis un fichier reçoit une marque, `enr`, qui n'est pas écrite dans le fichier. Une partie continuée perd sa marque. La date du dernier enregistrement est gardée dans `bt2-palmares-enr`.
- **Palmarès existants :** ils restent lisibles sans conversion. Leurs parties apparaissent « à enregistrer ».

## Tests

Dans le parcours `palmares` :

1. enregistrer, vider, rouvrir : même palmarès ;
2. rouvrir le même fichier : rien en double ;
3. réunir deux ordinateurs : toutes les parties, dans l'ordre des dates ;
4. partie continuée : la version la plus récente gagne, dans les deux sens ;
5. plus de 200 parties : les plus récentes restent, le message l'indique ;
6. fichiers abîmés, piégés ou de « Nos chansons » : refusés, rien ne change ;
7. les cinq textes de la ligne de rappel ;
8. page lisible sur téléphone et sur grand écran, contrastes compris.

La suite complète doit aussi passer.

## Documentation

Le README et la feuille de route sont mis à jour. La feuille de route indiquera aussi que le lot 11 est en ligne.
