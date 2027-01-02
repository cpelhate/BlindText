/* ===== Années exactes =====
   Une ligne = une année, puis le titre comme dans js/catalogue.js : « Titre | Artiste » pour une chanson,
   le nom du film, de la série ou du dessin animé pour le reste. Une œuvre n'y figure qu'une fois.
   Chanson : première sortie, en single ou en album, par l'artiste affiché. Sans année sûre, pas de ligne : la question n'est pas posée. */
const ANNEES={
/* Chansons */
ch:`
2013 Papaoutai | Stromae
2013 Formidable | Stromae
2010 Rolling in the Deep | Adele
2013 Get Lucky | Daft Punk
2014 Uptown Funk | Mark Ronson
2017 Shape of You | Ed Sheeran
2017 Despacito | Luis Fonsi
2012 Gangnam Style | PSY
2018 Balance ton quoi | Angèle
2013 Dernière danse | Indila
2015 Sapés comme jamais | GIMS
2014 Andalouse | Kendji Girac
2010 Je veux | Zaz
2013 Wake Me Up | Avicii
2019 Blinding Lights | The Weeknd
2014 Shake It Off | Taylor Swift
2013 Roar | Katy Perry
2018 Djadja | Aya Nakamura
2014 Sur ma route | Black M
2014 Christine | Christine and the Queens
2017 Basique | Orelsan
2019 Avant toi | Vitaa
2020 Levitating | Dua Lipa
2019 Bad Guy | Billie Eilish
2023 Flowers | Miley Cyrus
2021 La quête | Orelsan
2020 Voilà | Barbara Pravi
2018 Ramenez la coupe à la maison | Vegedream
1969 Que je t'aime | Johnny Hallyday
1965 Poupée de cire, poupée de son | France Gall
1962 Tous les garçons et les filles | Françoise Hardy
1967 Comme d'habitude | Claude François
1966 Et moi, et moi, et moi | Jacques Dutronc
1968 Hey Jude | The Beatles
1965 (I Can't Get No) Satisfaction | The Rolling Stones
1966 Les cornichons | Nino Ferrer
1967 Respect | Aretha Franklin
1960 Non, je ne regrette rien | Édith Piaf
1963 L'école est finie | Sheila
1969 Les Champs-Élysées | Joe Dassin
1961 Can't Help Falling in Love | Elvis Presley
1967 A Whiter Shade of Pale | Procol Harum
1965 La Bohème | Charles Aznavour
1961 Stand by Me | Ben E. King
1966 Good Vibrations | The Beach Boys
1965 These Boots Are Made for Walkin' | Nancy Sinatra
1966 La poupée qui fait non | Michel Polnareff
1963 Tombe la neige | Adamo
1961 Santiano | Hugues Aufray
1965 Yesterday | The Beatles
1963 She Loves You | The Beatles
1966 Paint It, Black | The Rolling Stones
1964 My Girl | The Temptations
1966 I'm a Believer | The Monkees
1965 California Dreamin' | The Mamas & The Papas
1967 What a Wonderful World | Louis Armstrong
1964 The Sound of Silence | Simon & Garfunkel
1964 Oh, Pretty Woman | Roy Orbison
1962 Belles ! Belles ! Belles ! | Claude François
1961 Retiens la nuit | Johnny Hallyday
1964 La plus belle pour aller danser | Sylvie Vartan
1966 Les play-boys | Jacques Dutronc
1967 Emmenez-moi | Charles Aznavour
1963 For me formidable | Charles Aznavour
1964 Nathalie | Gilbert Bécaud
1969 Le métèque | Georges Moustaki
1965 Capri c'est fini | Hervé Vilard
1965 Aline | Christophe
1965 Mirza | Nino Ferrer
1964 Laisse tomber les filles | France Gall
1969 Sugar, Sugar | The Archies
1976 Dancing Queen | ABBA
1977 Stayin' Alive | Bee Gees
1977 Alexandrie Alexandra | Claude François
1973 La maladie d'amour | Michel Sardou
1975 L'été indien | Joe Dassin
1975 Bohemian Rhapsody | Queen
1978 I Will Survive | Gloria Gaynor
1978 Y.M.C.A. | Village People
1974 Gigi l'amoroso | Dalida
1972 Une belle histoire | Michel Fugain
1978 Born to Be Alive | Patrick Hernandez
1976 Hotel California | Eagles
1978 Rasputin | Boney M.
1978 September | Earth, Wind & Fire
1971 Imagine | John Lennon
1979 The Logical Song | Supertramp
1972 San Francisco | Maxime Le Forestier
1977 Allô maman bobo | Alain Souchon
1972 Tri Martolod | Alan Stivell
1977 Magnolias for Ever | Claude François
1974 Waterloo | ABBA
1975 Mamma Mia | ABBA
1977 We Are the Champions | Queen
1976 Sunny | Boney M.
1978 Le Freak | Chic
1979 Hot Stuff | Donna Summer
1970 Let It Be | The Beatles
1979 Highway to Hell | AC/DC
1979 Message in a Bottle | The Police
1978 Heart of Glass | Blondie
1970 Laisse-moi t'aimer | Mike Brant
1979 Je l'aime à mourir | Francis Cabrel
1975 Le Sud | Nino Ferrer
1974 Les mots bleus | Christophe
1975 J'ai encore rêvé d'elle | Il était une fois
1977 Laisse béton | Renaud
1975 Les vacances au bord de la mer | Michel Jonasz
1973 Paroles, paroles | Dalida
1974 Le téléphone pleure | Claude François
1977 La java de Broadway | Michel Sardou
1972 Salut les amoureux | Joe Dassin
1982 Quand la musique est bonne | Jean-Jacques Goldman
1982 L'aventurier | Indochine
1982 Billie Jean | Michael Jackson
1986 La isla bonita | Madonna
1984 Take On Me | a-ha
1986 Les démons de minuit | Images
1986 Voyage voyage | Desireless
1988 Nuit de folie | Début de soirée
1985 Capitaine abandonné | Gold
1983 Girls Just Want to Have Fun | Cyndi Lauper
1983 Sweet Dreams (Are Made of This) | Eurythmics
1986 The Final Countdown | Europe
1981 Les lacs du Connemara | Michel Sardou
1987 Ella, elle l'a | France Gall
1985 Mistral gagnant | Renaud
1986 L'amour à la plage | Niagara
1985 Partenaire particulier | Partenaire Particulier
1982 Eye of the Tiger | Survivor
1982 Africa | Toto
1989 Lambada | Kaoma
1984 Marcia Baïla | Les Rita Mitsouko
1982 Ça (c'est vraiment toi) | Téléphone
1982 Thriller | Michael Jackson
1984 Like a Virgin | Madonna
1987 I Wanna Dance with Somebody | Whitney Houston
1984 Wake Me Up Before You Go-Go | Wham!
1987 Never Gonna Give You Up | Rick Astley
1986 Livin' on a Prayer | Bon Jovi
1984 Footloose | Kenny Loggins
1983 Flashdance What a Feeling | Irene Cara
1985 Don't You (Forget About Me) | Simple Minds
1981 I Love Rock 'n' Roll | Joan Jett
1984 Envole-moi | Jean-Jacques Goldman
1985 3e sexe | Indochine
1984 Un autre monde | Téléphone
1982 Les corons | Pierre Bachelet
1987 Étienne | Guesch Patti
1987 Joe le taxi | Vanessa Paradis
1986 Libertine | Mylène Farmer
1984 Femme libérée | Cookie Dingler
1980 Il jouait du piano debout | France Gall
1981 Résiste | France Gall
1985 Macumba | Jean-Pierre Mader
1984 Les sunlights des tropiques | Gilbert Montagné
1984 Week-end à Rome | Étienne Daho
1996 Wannabe | Spice Girls
1995 Pour que tu m'aimes encore | Céline Dion
1991 Smells Like Teen Spirit | Nirvana
1998 La tribu de Dana | Manau
1993 Je danse le Mia | IAM
1999 Livin' la Vida Loca | Ricky Martin
1998 ...Baby One More Time | Britney Spears
1999 I Want It That Way | Backstreet Boys
1998 Tu m'oublieras | Larusso
1996 Aïcha | Khaled
1998 Tomber la chemise | Zebda
1993 Macarena | Los del Río
1997 Barbie Girl | Aqua
1998 Blue (Da Ba Dee) | Eiffel 65
1997 Savoir aimer | Florent Pagny
1994 Zombie | The Cranberries
1992 I Will Always Love You | Whitney Houston
1997 J't'emmène au vent | Louise Attaque
1996 Partir un jour | 2Be3
1998 Believe | Cher
1996 Lucie | Pascal Obispo
1997 Everybody (Backstreet's Back) | Backstreet Boys
1996 Freed from Desire | Gala
1992 What Is Love | Haddaway
1992 Rhythm Is a Dancer | SNAP!
1993 Mr. Vain | Culture Beat
1997 My Heart Will Go On | Céline Dion
1995 Wonderwall | Oasis
1991 Losing My Religion | R.E.M.
1995 Gangsta's Paradise | Coolio
1999 No Scrubs | TLC
1999 Mambo No. 5 | Lou Bega
1997 Torn | Natalie Imbruglia
1996 Alane | Wes
1993 Foule sentimentale | Alain Souchon
1991 Désenchantée | Mylène Farmer
1997 L'empire du côté obscur | IAM
1998 Laisse pas traîner ton fils | Suprême NTM
1994 Je t'aimais, je t'aime, je t'aimerai | Francis Cabrel
1996 Mon papa à moi est un gangster | Stomy Bugsy
1996 L'homme pressé | Noir Désir
2009 I Gotta Feeling | The Black Eyed Peas
2003 Crazy in Love | Beyoncé
2001 Whenever, Wherever | Shakira
2000 One More Time | Daft Punk
2006 La boulette | Diam's
2001 Près de moi | Lorie
2003 Dernière danse | Kyo
2006 Butterfly | Superbus
2006 Aux arbres citoyens | Yannick Noah
2008 Viva la Vida | Coldplay
2008 Poker Face | Lady Gaga
2007 Umbrella | Rihanna
2002 Lose Yourself | Eminem
2003 Seven Nation Army | The White Stripes
2006 Rehab | Amy Winehouse
2007 On s'attache | Christophe Maé
2005 Caravane | Raphael
2002 The Ketchup Song (Aserejé) | Las Ketchup
2003 Dragostea din tei | O-Zone
2003 Hey Ya! | OutKast
2009 Ça m'énerve | Helmut Fritz
2005 Le dîner | Bénabar
2001 Can't Get You Out of My Head | Kylie Minogue
2006 Hips Don't Lie | Shakira
2008 Single Ladies | Beyoncé
2003 Toxic | Britney Spears
2000 It Wasn't Me | Shaggy
2002 Clocks | Coldplay
2003 Mr. Brightside | The Killers
2004 Boulevard of Broken Dreams | Green Day
2009 Bad Romance | Lady Gaga
2008 I'm Yours | Jason Mraz
2006 Relax, Take It Easy | MIKA
2004 Tout le bonheur du monde | Sinsemilia
2001 Le vent nous portera | Noir Désir
2000 Moi... Lolita | Alizée
2006 Jeune demoiselle | Diam's
2008 Toi + moi | Grégoire
2002 J'ai demandé à la lune | Indochine
2007 Double je | Christophe Willem
2004 Femme Like U | K.Maro
2001 Sous le vent | Céline Dion
2003 Respire | Mickey 3D
2009 Alors on danse | Stromae`,
/* Films */
fi:`
2012 Skyfall
2010 Inception
2014 Interstellar
2016 La La Land
2018 A Star Is Born
2011 Intouchables
2011 Drive
2015 Fast & Furious 7
2012 Hunger Games
2013 Gatsby le Magnifique
2017 The Greatest Showman
2012 Avengers
2013 Moi, moche et méchant 2
2014 La Famille Bélier
2023 Barbie
2015 Cinquante nuances de Grey
2016 Les Trolls
1966 Le Bon, la Brute et le Truand
1968 Il était une fois dans l'Ouest
1963 La Panthère rose
1962 James Bond
1964 Goldfinger
1966 Un homme et une femme
1965 Docteur Jivago
1965 La Mélodie du bonheur
1967 Le Lauréat
1961 Diamants sur canapé
1967 Les Demoiselles de Rochefort
1964 Les Parapluies de Cherbourg
1952 Chantons sous la pluie
1972 Le Parrain
1975 Les Dents de la mer
1977 Star Wars
1976 Rocky
1977 La Fièvre du samedi soir
1978 Grease
1978 Superman
1973 L'Exorciste
1972 Le Grand Blond avec une chaussure noire
1973 Les Aventures de Rabbi Jacob
1970 Love Story
1971 Shaft
1978 Les Bronzés
1973 Mon nom est Personne
1970 Borsalino
1977 New York, New York
1983 Flashdance
1984 S.O.S. Fantômes
1986 Top Gun
1987 Dirty Dancing
1985 Retour vers le futur
1981 Indiana Jones
1982 E.T.
1988 Le Grand Bleu
1980 La Boum
1985 L'Effrontée
1984 Le Flic de Beverly Hills
1981 Les Chariots de feu
1986 Mission
1980 Fame
1984 L'Histoire sans fin
1988 Cocktail
1987 La Bamba
1981 Le Professionnel
1986 9 semaines ½
1994 Pulp Fiction
1990 Ghost
1990 Pretty Woman
1991 Robin des Bois, prince des voleurs
1998 Armageddon
1997 Men in Black
1993 Jurassic Park
1996 Trainspotting
1993 Philadelphia
1994 Forrest Gump
1994 Quatre mariages et un enterrement
1992 1492 : Christophe Colomb
1999 Wild Wild West
1995 Batman Forever
1993 Arizona Dream
2001 Le Fabuleux Destin d'Amélie Poulain
2000 Gladiator
2003 Pirates des Caraïbes
2001 Harry Potter
2001 Le Seigneur des anneaux
2003 Kill Bill
2004 Les Choristes
2008 Slumdog Millionaire
2008 Twilight
2001 Moulin Rouge
2007 Into the Wild
2000 Charlie et ses drôles de dames
2001 Shrek
2000 Requiem for a Dream`,
/* Séries françaises */
sf:`
2017 Demain nous appartient
2021 HPI
2011 Les Mystères de l'amour
2012 Les Revenants
2015 Versailles
1963 Thierry la Fronde
1965 Belphégor
1962 Bonne nuit les petits
1965 Les Saintes Chéries
1967 Vidocq
1958 Les Cinq Dernières Minutes
1974 Les Brigades du Tigre
1976 Commissaire Moulin
1971 Arsène Lupin
1972 Les Rois maudits
1985 Châteauvallon
1981 Pause-café
1989 Salut les Musclés
1992 Hélène et les garçons
1991 Premiers baisers
1991 Nestor Burma
2001 Caméra Café
2009 Un village français
1967 Les Chevaliers du ciel
1975 Michel Strogoff
1978 Sam et Sally
1987 Marc et Sophie
1992 Les Cœurs brûlés
1995 Le Miracle de l'amour
2007 Fais pas ci, fais pas ça
2013 Candice Renoir
2021 Lupin
1963 Janique Aimée
1972 Les Gens de Mogador
1993 Les Filles d'à côté`,
/* Séries internationales */
si:`
2011 Game of Thrones
2016 Stranger Things
2013 Peaky Blinders
2017 La Casa de papel
2010 The Walking Dead
2010 Downton Abbey
2010 Sherlock
2013 Vikings
2014 True Detective
2015 Narcos
2019 The Mandalorian
2018 Succession
2013 House of Cards
2021 Squid Game
2022 Mercredi
2016 Westworld
1966 Mission: Impossible
1961 Chapeau melon et bottes de cuir
1967 Le Prisonnier
1966 Star Trek
1957 Zorro
1964 Ma sorcière bien-aimée
1964 La Famille Addams
1966 Batman
1965 Les Mystères de l'Ouest
1959 Bonanza
1968 Hawaï police d'État
1971 Amicalement vôtre
1975 Starsky et Hutch
1976 Drôles de dames
1974 La Petite Maison dans la prairie
1974 Happy Days
1975 Wonder Woman
1974 L'Homme qui valait trois milliards
1978 Dallas
1971 Columbo
1973 Kojak
1977 La croisière s'amuse
1980 Magnum
1982 K 2000
1983 L'Agence tous risques
1985 MacGyver
1984 Deux flics à Miami
1981 Dynastie
1985 Clair de lune
1989 Alerte à Malibu
1984 Supercopter
1984 Madame est servie
1984 Cosby Show
1984 Punky Brewster
1994 Friends
1993 X-Files
1990 Beverly Hills
1994 Urgences
1997 Buffy contre les vampires
1990 Le Prince de Bel-Air
1990 Twin Peaks
1997 Ally McBeal
1998 Dawson
1998 Sex and the City
1992 Melrose Place
1989 Code Quantum
1993 Walker, Texas Ranger
1999 Les Soprano
1993 Une nounou d'enfer
2000 Malcolm
2000 Les Experts
2005 Prison Break
2004 Desperate Housewives
2004 Dr House
2003 Newport Beach
2003 Les Frères Scott
2007 Mad Men
2006 Dexter
2007 The Big Bang Theory
2001 Smallville
2005 Grey's Anatomy
2003 NCIS
2005 Doctor Who
2008 Breaking Bad`,
/* Dessins animés : première diffusion en France */
da:`
2015 Miraculous
1974 La Panthère rose
1975 Scooby-Doo
1978 Goldorak
1978 Candy
1978 Maya l'abeille
1974 Barbapapa
1974 L'Île aux enfants
1978 Heidi
1980 Albator
1981 Capitaine Flam
1983 Les Mystérieuses Cités d'or
1981 Ulysse 31
1983 Inspecteur Gadget
1986 Cat's Eyes
1982 Tom Sawyer
1988 Olive et Tom
1983 Les Schtroumpfs
1989 Denver, le dernier dinosaure
1987 Il était une fois... la vie
1987 Jeanne et Serge
1987 Princesse Sarah
1988 Ken le survivant
1988 Juliette je t'aime
1988 Dragon Ball
1988 Les Chevaliers du Zodiaque
1988 Creamy
1988 Embrasse-moi Lucile
1981 Bouba
1986 Lady Oscar
1990 Nicky Larson
1993 Sailor Moon
1989 Les Tortues Ninja
1990 Les Simpson
1999 Pokémon
1968 Les Shadoks
1974 Chapi Chapo
1990 Dragon Ball Z
1999 T'choupi
2003 Code Lyoko
2016 Simon
1984 Les Minipouss
1985 Cobra
1985 Les Bisounours
1983 Belle et Sébastien
1963 Les Pierrafeu
1969 Les Fous du volant
1970 Colargol
1989 Babar
1992 Les Aventures de Tintin
1999 Oggy et les Cafards
2002 Totally Spies
2003 Martin Mystère
2005 Foot 2 rue
2004 L'Âne Trotro
2008 Phinéas et Ferb
2004 Peppa Pig`,
/* Disney */
di:`
2013 La Reine des neiges
2019 La Reine des neiges 2
2016 Vaiana
2021 Encanto
2017 Coco
2010 Raiponce
1967 Le Livre de la jungle
1937 Blanche-Neige
1950 Cendrillon
1964 Mary Poppins
1940 Pinocchio
1970 Les Aristochats
1989 La Petite Sirène
1992 Aladdin
1994 Le Roi lion
1991 La Belle et la Bête
1995 Toy Story
1998 Mulan
1995 Pocahontas
1997 Hercule
1999 Tarzan
2007 Ratatouille
2009 La Princesse et la Grenouille
1973 Robin des Bois
1977 Bernard et Bianca
1977 Peter et Elliott le dragon
1981 Rox et Rouky
1988 Oliver et Compagnie
2002 Lilo et Stitch
2003 Frère des ours
2006 High School Musical`,
/* Noël */
no:`
2011 It's Beginning to Look a Lot Like Christmas | Michael Bublé
2013 Underneath the Tree | Kelly Clarkson
2014 Santa Tell Me | Ariana Grande
2013 One More Sleep | Leona Lewis
2011 Mistletoe | Justin Bieber
2017 Snowman | Sia
2018 Cozy Little Christmas | Katy Perry
1946 Petit Papa Noël | Tino Rossi
1957 Jingle Bell Rock | Bobby Helms
1958 Rockin' Around the Christmas Tree | Brenda Lee
1959 Let It Snow! Let It Snow! Let It Snow! | Dean Martin
1942 White Christmas | Bing Crosby
1953 Santa Baby | Eartha Kitt
1946 The Christmas Song | Nat King Cole
1966 La fille du Père Noël | Jacques Dutronc
1948 Have Yourself a Merry Little Christmas | Frank Sinatra
1960 Frosty the Snowman | Ella Fitzgerald
1959 Winter Wonderland | Dean Martin
1964 A Holly Jolly Christmas | Burl Ives
1963 Sleigh Ride | The Ronettes
1958 Run Rudolph Run | Chuck Berry
1957 Blue Christmas | Elvis Presley
1963 Christmas (Baby Please Come Home) | Darlene Love
1960 Vive le vent | Dalida
1970 Feliz Navidad | José Feliciano
1971 Happy Xmas (War Is Over) | John Lennon
1970 Santa Claus Is Coming to Town | The Jackson 5
1979 Wonderful Christmastime | Paul McCartney
1973 Step Into Christmas | Elton John
1978 Mary's Boy Child | Boney M.
1984 Last Christmas | Wham!
1984 Do They Know It's Christmas? | Band Aid
1986 Driving Home for Christmas | Chris Rea
1985 Merry Christmas Everyone | Shakin' Stevens
1981 Le Père Noël noir | Renaud
1984 Thank God It's Christmas | Queen
1981 Little Drummer Boy | Boney M.
1994 All I Want for Christmas Is You | Mariah Carey
1973 Merry Xmas Everybody | Slade
1987 Fairytale of New York | The Pogues
1998 Merry Christmas, Happy Holidays | *NSYNC
1998 O Holy Night | Céline Dion
1994 Stay Another Day | East 17
1992 Please Come Home for Christmas | Bon Jovi
2000 My Only Wish (This Year) | Britney Spears
2000 Where Are You Christmas? | Faith Hill
2004 Believe | Josh Groban
2001 Wonderful Dream (Holidays Are Coming) | Melanie Thornton
2003 Christmas Time (Don't Let the Bells End) | The Darkness
2005 Petit Papa Noël | Pinocchio
2005 Mon plus beau Noël | Johnny Hallyday
2010 Christmas Lights | Coldplay`,
};
for(const t in ANNEES)ANNEES[t]=Object.fromEntries(ANNEES[t].trim().split("\n").map(x=>[x.slice(5).trim(),+x.slice(0,4)]));
