# Conception : catalogue (lot 14)

Date : 2 janvier 2027. Statut : validé.

## But

Compléter les disques les moins fournis, pour varier les parties et pouvoir jouer 30 chansons avec les seules séries françaises.

**À ne pas faire :**

- changer les règles ou les écrans ;
- renommer ou déplacer un titre existant ;
- ajouter un titre sans bon extrait.

## Décisions validées

| Sujet | Choix |
|---|---|
| Titres dont la version semble bonne | Les 40 sont ajoutés |
| Titres incertains | 18, triés avec une page d'écoute ; « Aucune » écarte le titre |
| 148 versions douteuses du lot 11 | Notées pendant les parties, hors de ce lot |

## Titres ajoutés

| Disque | Avant | Ajoutés | Après | Avec les 18, au plus |
|---|---|---|---|---|
| Séries françaises | 23 | 9 | 32 | 36 |
| Dessins animés | 39 | 6 | 45 | 59 |
| Chansons de Noël | 42 | 14 | 56 | 56 |
| Disney | 49 | 11 | 60 | 60 |
| **Tout le catalogue** | **570** | **40** | **610** | **628** |

**Séries françaises :** Les Chevaliers du ciel (1967), Michel Strogoff (1975), Sam et Sally (1978), Marc et Sophie (1987), Les Cœurs brûlés (1992), Le Miracle de l'amour (1995), Fais pas ci, fais pas ça (2007), Candice Renoir (2013), Lupin (2021).

**Dessins animés :** Les Shadoks (1968), Chapi Chapo (1974), Dragon Ball Z (1990), T'choupi (1999), Code Lyoko (2003), Simon (2016).

**Noël :**

- années 70 et 80 : Merry Xmas Everybody (Slade), Fairytale of New York (The Pogues) ;
- années 90 : Merry Christmas, Happy Holidays (*NSYNC), O Holy Night (Céline Dion), Stay Another Day (East 17), Please Come Home for Christmas (Bon Jovi) ;
- années 2000 : My Only Wish (Britney Spears), Where Are You Christmas? (Faith Hill), Believe (Josh Groban), Wonderful Dream (Melanie Thornton), Christmas Time (The Darkness), Petit Papa Noël (Pinocchio), Mon plus beau Noël (Johnny Hallyday) ;
- depuis 2010 : Christmas Lights (Coldplay).

**Disney :**

- années 70 : Les Aristochats, Quel beau jour vraiment (Robin des Bois), Quelqu'un viendra (Bernard et Bianca), Un petit point de lumière (Peter et Elliott le dragon) ;
- années 80 : Deux bons copains (Rox et Rouky), Mais pourquoi m'en faire ? (Oliver et Compagnie) ;
- années 2000 : Hawaiian Roller Coaster Ride (Lilo et Stitch), En chemin et Regarde dans mes yeux (Frère des ours), Breaking Free (High School Musical), Ma belle Evangéline (La Princesse et la Grenouille).

**À l'écoute :** Belle et Sébastien, Janique Aimée, Les Gens de Mogador, Les Filles d'à côté, Le Manège enchanté, Kiri le clown, Les Pierrafeu, Les Fous du volant, Colargol, Babar, Tintin, Oggy et les Cafards, Totally Spies, Martin Mystère, Foot 2 rue, L'Âne Trotro, Phinéas et Ferb, Peppa Pig.

## Résultat de l'écoute

16 titres gardés sur 18. Le Manège enchanté et Kiri le clown sont écartés, faute de bonne version. Le catalogue passe de 610 à **626** titres : 35 séries françaises et 58 dessins animés.

- **Séries françaises :** Janique Aimée (1963), Les Gens de Mogador (1972), Les Filles d'à côté (1993).
- **Dessins animés :** Les Pierrafeu (1963), Les Fous du volant (1969), Colargol (1970), Belle et Sébastien (1983), Babar (1989), Les Aventures de Tintin (1992), Oggy et les Cafards (1999), Totally Spies (2002), Martin Mystère (2003), L'Âne Trotro (2004), Peppa Pig (2004), Foot 2 rue (2005), Phinéas et Ferb (2008).

La version choisie pour Belle et Sébastien est celle du dessin animé : le titre est donc rangé là, et non dans les séries.

## Règles

- **Version :** la plus ancienne, comme au lot 11. Le numéro Apple d'abord, Deezer seulement si Apple n'a pas la bonne. Pour un titre écouté, c'est la version choisie, ou le même enregistrement chez Apple.
- **Année :** première diffusion française pour une série ou un dessin animé, première sortie pour une chanson ou un film. Chaque année est vérifiée. Sans année sûre, pas de question « Année exacte ».
- **Décennie :** celle de l'année vérifiée. Un titre change de ligne si la vérification le montre.
- **Années retrouvées :** Les Minipouss (1984), Cobra (1985), Les Bisounours (1985). Six titres restent sans année.
- **Petit Papa Noël** existera en deux versions, Tino Rossi et Pinocchio. Le quiz ne doit jamais proposer deux bonnes réponses.

## Où le code change

- `js/catalogue.js` : les nouveaux titres.
- `js/versions.js` : leur version.
- `js/annees.js` : leur année, et les trois années retrouvées.
- `tests/` : les contrôles qui attendent 570 titres, et le test du quiz pour les deux « Petit Papa Noël ».
- `docs/feuille-de-route.md` : manche finale en ligne, nouveau nombre de titres.
- `regle-du-jeu.pdf` : « 570 titres » devient « Plus de 600 titres ».

La page d'écoute, `ecoute-lot14/`, reste sur le PC. Elle n'est ni enregistrée dans le dépôt ni mise en ligne.

## Vérifications

1. Aucun titre en double ; les 570 titres actuels gardent le même identifiant, donc les parties et les listes gardées restent valables.
2. Chaque nouveau titre a un extrait qui se lance, avec l'artiste et le titre attendus.
3. Le quiz et le coup de pouce donnent quatre réponses différentes, une seule bonne.
4. Les nouveaux noms tiennent sur le salon et sur les téléphones, même les plus longs.
5. Une partie de 30 chansons avec les seules séries françaises va jusqu'au bout.
6. Toute la suite de tests passe.

## Limites

- Je ne peux pas écouter : pour les 40 titres, la version est jugée sur le titre, l'artiste et l'album. Un mauvais extrait reste possible.
- Un titre présent seulement chez Deezer dépend de Deezer pendant la partie.
- Apple et Deezer peuvent retirer un extrait à tout moment.
