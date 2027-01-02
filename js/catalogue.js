/* ===== LES CHANSONS =====
   Chaque thème est rangé par décennie ("60" = années 60 et avant, "10" = 2010 et après).
   Une ligne = un titre. Le format des lignes est rappelé au-dessus de chaque thème. */
const THEMES=[
/* Titre | Artiste */
{id:"ch",nom:"Chansons",c:"#ffb02e",t:"#0a2a22",l:{
"60":`Que je t'aime | Johnny Hallyday
Poupée de cire, poupée de son | France Gall
Tous les garçons et les filles | Françoise Hardy
Comme d'habitude | Claude François
Et moi, et moi, et moi | Jacques Dutronc
Hey Jude | The Beatles
(I Can't Get No) Satisfaction | The Rolling Stones
Les cornichons | Nino Ferrer
Respect | Aretha Franklin
Non, je ne regrette rien | Édith Piaf
L'école est finie | Sheila
Les Champs-Élysées | Joe Dassin
Can't Help Falling in Love | Elvis Presley
A Whiter Shade of Pale | Procol Harum
La Bohème | Charles Aznavour
Stand by Me | Ben E. King
Good Vibrations | The Beach Boys
These Boots Are Made for Walkin' | Nancy Sinatra
La poupée qui fait non | Michel Polnareff
Tombe la neige | Adamo
Santiano | Hugues Aufray
Yesterday | The Beatles
She Loves You | The Beatles
Paint It, Black | The Rolling Stones
My Girl | The Temptations
I'm a Believer | The Monkees
California Dreamin' | The Mamas & The Papas
What a Wonderful World | Louis Armstrong
The Sound of Silence | Simon & Garfunkel
Oh, Pretty Woman | Roy Orbison
Belles ! Belles ! Belles ! | Claude François
Retiens la nuit | Johnny Hallyday
La plus belle pour aller danser | Sylvie Vartan
Les play-boys | Jacques Dutronc
Emmenez-moi | Charles Aznavour
For me formidable | Charles Aznavour
Nathalie | Gilbert Bécaud
Le métèque | Georges Moustaki
Capri c'est fini | Hervé Vilard
Aline | Christophe
Mirza | Nino Ferrer
Laisse tomber les filles | France Gall
Sugar, Sugar | The Archies`,
"70":`Dancing Queen | ABBA
Stayin' Alive | Bee Gees
Alexandrie Alexandra | Claude François
La maladie d'amour | Michel Sardou
L'été indien | Joe Dassin
Bohemian Rhapsody | Queen
I Will Survive | Gloria Gaynor
Y.M.C.A. | Village People
Gigi l'amoroso | Dalida
Une belle histoire | Michel Fugain
Born to Be Alive | Patrick Hernandez
Hotel California | Eagles
Rasputin | Boney M.
September | Earth, Wind & Fire
Imagine | John Lennon
The Logical Song | Supertramp
San Francisco | Maxime Le Forestier
Allô maman bobo | Alain Souchon
Tri Martolod | Alan Stivell
Magnolias for Ever | Claude François
Waterloo | ABBA
Mamma Mia | ABBA
We Are the Champions | Queen
Sunny | Boney M.
Le Freak | Chic
Hot Stuff | Donna Summer
Let It Be | The Beatles
Highway to Hell | AC/DC
Message in a Bottle | The Police
Heart of Glass | Blondie
Laisse-moi t'aimer | Mike Brant
Je l'aime à mourir | Francis Cabrel
Le Sud | Nino Ferrer
Les mots bleus | Christophe
J'ai encore rêvé d'elle | Il était une fois
Laisse béton | Renaud
Les vacances au bord de la mer | Michel Jonasz
Paroles, paroles | Dalida
Le téléphone pleure | Claude François
La java de Broadway | Michel Sardou
Salut les amoureux | Joe Dassin`,
"80":`Quand la musique est bonne | Jean-Jacques Goldman
L'aventurier | Indochine
Billie Jean | Michael Jackson
La isla bonita | Madonna
Take On Me | a-ha
Les démons de minuit | Images
Voyage voyage | Desireless
Nuit de folie | Début de soirée
Capitaine abandonné | Gold
Girls Just Want to Have Fun | Cyndi Lauper
Sweet Dreams (Are Made of This) | Eurythmics
The Final Countdown | Europe
Les lacs du Connemara | Michel Sardou
Ella, elle l'a | France Gall
Mistral gagnant | Renaud
L'amour à la plage | Niagara
Partenaire particulier | Partenaire Particulier
Eye of the Tiger | Survivor
Africa | Toto
Lambada | Kaoma
Marcia Baïla | Les Rita Mitsouko
Ça (c'est vraiment toi) | Téléphone
Thriller | Michael Jackson
Like a Virgin | Madonna
I Wanna Dance with Somebody | Whitney Houston
Wake Me Up Before You Go-Go | Wham!
Never Gonna Give You Up | Rick Astley
Livin' on a Prayer | Bon Jovi
Footloose | Kenny Loggins
Flashdance What a Feeling | Irene Cara
Don't You (Forget About Me) | Simple Minds
I Love Rock 'n' Roll | Joan Jett
Envole-moi | Jean-Jacques Goldman
3e sexe | Indochine
Un autre monde | Téléphone
Les corons | Pierre Bachelet
Étienne | Guesch Patti
Joe le taxi | Vanessa Paradis
Libertine | Mylène Farmer
Femme libérée | Cookie Dingler
Il jouait du piano debout | France Gall
Résiste | France Gall
Macumba | Jean-Pierre Mader
Les sunlights des tropiques | Gilbert Montagné
Week-end à Rome | Étienne Daho`,
"90":`Wannabe | Spice Girls
Pour que tu m'aimes encore | Céline Dion
Smells Like Teen Spirit | Nirvana
La tribu de Dana | Manau
Je danse le Mia | IAM
Livin' la Vida Loca | Ricky Martin
...Baby One More Time | Britney Spears
I Want It That Way | Backstreet Boys
Tu m'oublieras | Larusso
Aïcha | Khaled
Tomber la chemise | Zebda
Macarena | Los del Río
Barbie Girl | Aqua
Blue (Da Ba Dee) | Eiffel 65
Savoir aimer | Florent Pagny
Zombie | The Cranberries
I Will Always Love You | Whitney Houston
J't'emmène au vent | Louise Attaque
Partir un jour | 2Be3
Believe | Cher
Lucie | Pascal Obispo
Everybody (Backstreet's Back) | Backstreet Boys
Freed from Desire | Gala
What Is Love | Haddaway
Rhythm Is a Dancer | SNAP!
Mr. Vain | Culture Beat
My Heart Will Go On | Céline Dion
Wonderwall | Oasis
Losing My Religion | R.E.M.
Gangsta's Paradise | Coolio
No Scrubs | TLC
Mambo No. 5 | Lou Bega
Torn | Natalie Imbruglia
Alane | Wes
Foule sentimentale | Alain Souchon
Désenchantée | Mylène Farmer
L'empire du côté obscur | IAM
Laisse pas traîner ton fils | Suprême NTM
Je t'aimais, je t'aime, je t'aimerai | Francis Cabrel
Mon papa à moi est un gangster | Stomy Bugsy
L'homme pressé | Noir Désir`,
"00":`I Gotta Feeling | The Black Eyed Peas
Crazy in Love | Beyoncé
Whenever, Wherever | Shakira
One More Time | Daft Punk
La boulette | Diam's
Près de moi | Lorie
Dernière danse | Kyo
Butterfly | Superbus
Aux arbres citoyens | Yannick Noah
Viva la Vida | Coldplay
Poker Face | Lady Gaga
Umbrella | Rihanna
Lose Yourself | Eminem
Seven Nation Army | The White Stripes
Rehab | Amy Winehouse
On s'attache | Christophe Maé
Caravane | Raphael
1er Gaou | Magic System
The Ketchup Song (Aserejé) | Las Ketchup
Dragostea din tei | O-Zone
Hey Ya! | OutKast
Ça m'énerve | Helmut Fritz
Le dîner | Bénabar
Can't Get You Out of My Head | Kylie Minogue
Hips Don't Lie | Shakira
Single Ladies | Beyoncé
Toxic | Britney Spears
It Wasn't Me | Shaggy
Clocks | Coldplay
Mr. Brightside | The Killers
Boulevard of Broken Dreams | Green Day
Bad Romance | Lady Gaga
I'm Yours | Jason Mraz
Relax, Take It Easy | MIKA
Tout le bonheur du monde | Sinsemilia
Le vent nous portera | Noir Désir
Moi... Lolita | Alizée
Jeune demoiselle | Diam's
Toi + moi | Grégoire
J'ai demandé à la lune | Indochine
Double je | Christophe Willem
Femme Like U | K.Maro
Sous le vent | Céline Dion
Respire | Mickey 3D
Alors on danse | Stromae`,
"10":`Papaoutai | Stromae
Formidable | Stromae
Rolling in the Deep | Adele
Get Lucky | Daft Punk
Uptown Funk | Mark Ronson
Shape of You | Ed Sheeran
Despacito | Luis Fonsi
Gangnam Style | PSY
Balance ton quoi | Angèle
Dernière danse | Indila
Sapés comme jamais | GIMS
Andalouse | Kendji Girac
Je veux | Zaz
Wake Me Up | Avicii
Blinding Lights | The Weeknd
Shake It Off | Taylor Swift
Roar | Katy Perry
Djadja | Aya Nakamura
Sur ma route | Black M
Christine | Christine and the Queens
Basique | Orelsan
Avant toi | Vitaa
Levitating | Dua Lipa
Bad Guy | Billie Eilish
Flowers | Miley Cyrus
La quête | Orelsan
Voilà | Barbara Pravi
Ramenez la coupe à la maison | Vegedream`}},
/* Film | Titre du morceau | Artiste ou compositeur */
{id:"fi",nom:"BO de films",c:"#ff8fb1",t:"#0a2a22",mode:"fi",pts:["Film","Titre ou artiste"],q:"Quel film ?",l:{
"60":`Le Bon, la Brute et le Truand | The Good, the Bad and the Ugly | Ennio Morricone
Il était une fois dans l'Ouest | Once Upon a Time in the West | Ennio Morricone
La Panthère rose | The Pink Panther Theme | Henry Mancini
James Bond | James Bond Theme | John Barry
Goldfinger | Goldfinger | Shirley Bassey
Un homme et une femme | Un homme et une femme | Francis Lai
Docteur Jivago | Lara's Theme | Maurice Jarre
La Mélodie du bonheur | Do-Re-Mi | Julie Andrews
Le Lauréat | Mrs. Robinson | Simon & Garfunkel
Diamants sur canapé | Moon River | Audrey Hepburn
Les Demoiselles de Rochefort | Chanson des jumelles | Anne Germain
Les Parapluies de Cherbourg | Les parapluies de Cherbourg | Michel Legrand
Chantons sous la pluie | Singin' in the Rain | Gene Kelly`,
"70":`Le Parrain | The Godfather | Nino Rota
Les Dents de la mer | Main Title Jaws | John Williams
Star Wars | Star Wars Main Title | John Williams
Rocky | Gonna Fly Now | Bill Conti
La Fièvre du samedi soir | Night Fever | Bee Gees
Grease | You're the One That I Want | Olivia Newton-John
Superman | Superman | John Williams
L'Exorciste | Tubular Bells | Mike Oldfield
Le Grand Blond avec une chaussure noire | Le grand blond | Vladimir Cosma
Les Aventures de Rabbi Jacob | Rabbi Jacob | Vladimir Cosma
Love Story | Love Story | Francis Lai
Shaft | Theme from Shaft | Isaac Hayes
Les Bronzés | Sea, Sex and Sun | Serge Gainsbourg
Mon nom est Personne | My Name Is Nobody | Ennio Morricone
Borsalino | Borsalino | Claude Bolling
New York, New York | New York, New York | Frank Sinatra`,
"80":`Flashdance | Maniac | Michael Sembello
S.O.S. Fantômes | Ghostbusters | Ray Parker Jr.
Top Gun | Take My Breath Away | Berlin
Dirty Dancing | The Time of My Life | Bill Medley
Retour vers le futur | The Power of Love | Huey Lewis
Indiana Jones | Raiders March | John Williams
E.T. | Flying Theme | John Williams
Le Grand Bleu | The Big Blue Overture | Éric Serra
La Boum | Reality | Richard Sanderson
L'Effrontée | Sarà perché ti amo | Ricchi e Poveri
Le Flic de Beverly Hills | Axel F | Harold Faltermeyer
Les Chariots de feu | Chariots of Fire | Vangelis
Mission | Gabriel's Oboe | Ennio Morricone
Fame | Fame | Irene Cara
L'Histoire sans fin | NeverEnding Story | Limahl
Cocktail | Kokomo | The Beach Boys
La Bamba | La Bamba | Los Lobos
Le Professionnel | Chi Mai | Ennio Morricone
9 semaines ½ | You Can Leave Your Hat On | Joe Cocker`,
"90":`Pulp Fiction | Misirlou | Dick Dale
Ghost | Unchained Melody | The Righteous Brothers
Pretty Woman | It Must Have Been Love | Roxette
Robin des Bois, prince des voleurs | (Everything I Do) I Do It for You | Bryan Adams
Armageddon | I Don't Want to Miss a Thing | Aerosmith
Men in Black | Men in Black | Will Smith
Jurassic Park | Theme from Jurassic Park | John Williams
Trainspotting | Born Slippy | Underworld
Philadelphia | Streets of Philadelphia | Bruce Springsteen
Forrest Gump | Forrest Gump | Alan Silvestri
Quatre mariages et un enterrement | Love Is All Around | Wet Wet Wet
1492 : Christophe Colomb | Conquest of Paradise | Vangelis
Wild Wild West | Wild Wild West | Will Smith
Batman Forever | Kiss from a Rose | Seal
Arizona Dream | In the Death Car | Goran Bregović`,
"00":`Le Fabuleux Destin d'Amélie Poulain | Comptine d'un autre été | Yann Tiersen
Gladiator | Now We Are Free | Hans Zimmer
Pirates des Caraïbes | He's a Pirate | Klaus Badelt
Harry Potter | Hedwig's Theme | John Williams
Le Seigneur des anneaux | May It Be | Enya
Kill Bill | Bang Bang (My Baby Shot Me Down) | Nancy Sinatra
Les Choristes | Vois sur ton chemin | Bruno Coulais
Slumdog Millionaire | Jai Ho | A. R. Rahman
Twilight | Decode | Paramore
Moulin Rouge | Lady Marmalade | Christina Aguilera
Into the Wild | Society | Eddie Vedder
Charlie et ses drôles de dames | Independent Women | Destiny's Child
Shrek | All Star | Smash Mouth
Requiem for a Dream | Lux Aeterna | Clint Mansell`,
"10":`Skyfall | Skyfall | Adele
Inception | Time | Hans Zimmer
Interstellar | Cornfield Chase | Hans Zimmer
La La Land | City of Stars | Ryan Gosling
A Star Is Born | Shallow | Lady Gaga
Intouchables | Una mattina | Ludovico Einaudi
Drive | Nightcall | Kavinsky
Fast & Furious 7 | See You Again | Wiz Khalifa
Hunger Games | The Hanging Tree | James Newton Howard
Gatsby le Magnifique | Young and Beautiful | Lana Del Rey
The Greatest Showman | This Is Me | Keala Settle
Avengers | The Avengers | Alan Silvestri
Moi, moche et méchant 2 | Happy | Pharrell Williams
La Famille Bélier | Je vole | Louane
Barbie | Dance the Night | Dua Lipa
Cinquante nuances de Grey | Love Me Like You Do | Ellie Goulding
Les Trolls | Can't Stop the Feeling | Justin Timberlake`}},
/* Série | Titre du morceau ou mots du titre | Artiste (facultatif) */
{id:"sf",nom:"Séries françaises",c:"#7fd6ef",t:"#0a2a22",mode:"se",pts:["Série","Un personnage"],q:"Quelle série française ?",l:{
"60":`Thierry la Fronde | Thierry la Fronde
Belphégor | Belphégor
Bonne nuit les petits | Bonne nuit les petits
Les Saintes Chéries | Saintes chéries
Vidocq | Vidocq
Les Cinq Dernières Minutes | Cinq dernières minutes
Les Chevaliers du ciel | Les chevaliers du ciel | Johnny Hallyday
Janique Aimée | Janique Aimée | Armand Mignani`,
"70":`Les Brigades du Tigre | Brigades du Tigre
Commissaire Moulin | Commissaire Moulin
Arsène Lupin | Gentleman cambrioleur | Jacques Dutronc
Les Rois maudits | Rois maudits
Michel Strogoff | Michel Strogoff | Vladimir Cosma
Sam et Sally | Sam et Sally | Vladimir Cosma
Les Gens de Mogador | Les gens de Mogador | Jean Wiener`,
"80":`Châteauvallon | Puissance et gloire | Herbert Léonard
Pause-café | Pause café
Salut les Musclés | La fête au village | Les Musclés
Marc et Sophie | Marc & Sophie | Gérard Rinaldi`,
"90":`Hélène et les garçons | Pour l'amour d'un garçon | Hélène
Premiers baisers | Premier baiser | Emmanuelle
Nestor Burma | Nestor Burma
Les Cœurs brûlés | Les cœurs brûlés | Nicole Croisille
Le Miracle de l'amour | Le miracle de l'amour | Hélène
Les Filles d'à côté | Les filles d'à côté | Dorothée`,
"00":`Caméra Café | Caméra café
Un village français | Village français
Fais pas ci, fais pas ça | Fais pas ci, fais pas ça | Jacques Dutronc`,
"10":`Demain nous appartient | Demain nous appartient
HPI | HPI
Les Mystères de l'amour | Les mystères de l'amour | Hélène
Les Revenants | Hungry Face | Mogwai
Versailles | Outro | M83
Candice Renoir | Candice | Vincent Stora
Lupin | Arsène | Mathieu Lamboley`}},
{id:"si",nom:"Séries du monde",c:"#ff8a5c",t:"#0a2a22",mode:"se",pts:["Série","Un personnage"],q:"Quelle série ?",l:{
"60":`Mission: Impossible | Mission Impossible | Lalo Schifrin
Chapeau melon et bottes de cuir | Chapeau melon
Le Prisonnier | Prisonnier
Star Trek | Star Trek
Zorro | Zorro
Ma sorcière bien-aimée | Ma sorcière bien aimée
La Famille Addams | Famille Addams
Batman | Batman
Les Mystères de l'Ouest | Mystères de l'Ouest
Bonanza | Bonanza
Hawaï police d'État | Hawaii Five-O | The Ventures`,
"70":`Amicalement vôtre | The Persuaders | John Barry
Starsky et Hutch | Starsky Hutch
Drôles de dames | Drôles de dames
La Petite Maison dans la prairie | Petite maison prairie
Happy Days | Happy Days
Wonder Woman | Wonder Woman
L'Homme qui valait trois milliards | Homme milliards
Dallas | Dallas
Columbo | Columbo
Kojak | Kojak
La croisière s'amuse | croisière s'amuse`,
"80":`Magnum | Magnum
K 2000 | K 2000
L'Agence tous risques | Agence tous risques
MacGyver | MacGyver
Deux flics à Miami | Miami Vice Theme | Jan Hammer
Dynastie | Dynastie
Clair de lune | Moonlighting | Al Jarreau
Alerte à Malibu | I'm Always Here | Jimi Jamison
Supercopter | Supercopter
Madame est servie | Madame est servie
Cosby Show | Cosby
Punky Brewster | Punky Brewster
Code Quantum | Code Quantum`,
"90":`Friends | I'll Be There for You | The Rembrandts
X-Files | X Files
Beverly Hills | Beverly Hills
Urgences | Urgences
Buffy contre les vampires | Buffy
Le Prince de Bel-Air | Fresh Prince of Bel-Air
Twin Peaks | Falling | Julee Cruise
Ally McBeal | Searchin' My Soul | Vonda Shepard
Dawson | I Don't Want to Wait | Paula Cole
Sex and the City | Sex and the City
Melrose Place | Melrose Place
Walker, Texas Ranger | Walker Texas Ranger
Les Soprano | Woke Up This Morning | Alabama 3
Une nounou d'enfer | Nounou d'enfer`,
"00":`Malcolm | Boss of Me | They Might Be Giants
Les Experts | Who Are You | The Who
Prison Break | Prison Break
Desperate Housewives | Desperate Housewives
Dr House | Teardrop | Massive Attack
Newport Beach | California | Phantom Planet
Les Frères Scott | I Don't Want to Be | Gavin DeGraw
Mad Men | A Beautiful Mine | RJD2
Dexter | Dexter Main Title | Rolfe Kent
The Big Bang Theory | Big Bang Theory | Barenaked Ladies
Smallville | Save Me | Remy Zero
Grey's Anatomy | Cosy in the Rocket | Psapp
NCIS | NCIS
Doctor Who | Doctor Who
Breaking Bad | Breaking Bad`,
"10":`Game of Thrones | Game of Thrones | Ramin Djawadi
Stranger Things | Stranger Things | Kyle Dixon
Peaky Blinders | Red Right Hand | Nick Cave
La Casa de papel | My Life Is Going On | Cecilia Krull
The Walking Dead | The Walking Dead | Bear McCreary
Downton Abbey | Downton Abbey | John Lunn
Sherlock | Sherlock | David Arnold
Vikings | If I Had a Heart | Fever Ray
True Detective | Far from Any Road | The Handsome Family
Narcos | Tuyo | Rodrigo Amarante
The Mandalorian | The Mandalorian | Ludwig Göransson
Succession | Succession | Nicholas Britell
House of Cards | House of Cards | Jeff Beal
Squid Game | Way Back Then | Jung Jae Il
Mercredi | Goo Goo Muck | The Cramps
Westworld | Westworld | Ramin Djawadi`}},
/* Dessin animé | Mots du titre | Artiste (facultatif) ; décennie de diffusion en France */
{id:"da",nom:"Dessins animés",c:"#a6e05a",t:"#0a2a22",mode:"da",pts:["Dessin animé","Chanter la suite"],q:"Quel dessin animé ?",l:{
"60":`Les Shadoks | Shadoks
Les Pierrafeu | The Flintstones Theme Song | TV Theme Band
Les Fous du volant | Les fous du volant`,
"70":`La Panthère rose | Panthère rose
Scooby-Doo | Scooby
Goldorak | Goldorak
Candy | Candy
Maya l'abeille | Maya
Barbapapa | Barbapapa
L'Île aux enfants | île enfants
Heidi | Heidi
Chapi Chapo | Chapi Chapo | François de Roubaix
Colargol | C'est moi qui suis Colargol`,
"80":`Albator | Albator
Capitaine Flam | Capitaine Flam
Les Mystérieuses Cités d'or | Cités d'or
Ulysse 31 | Ulysse
Inspecteur Gadget | Inspecteur Gadget
Cat's Eyes | Cat's Eyes
Tom Sawyer | Tom Sawyer
Olive et Tom | Olive Tom
Les Schtroumpfs | Schtroumpfs
Denver, le dernier dinosaure | Denver
Il était une fois... la vie | Hymne à la vie | Sandra Kim
Jeanne et Serge | Jeanne Serge
Les Bisounours | Bisounours
Princesse Sarah | Princesse Sarah
Ken le survivant | Ken survivant
Juliette je t'aime | Juliette je t'aime
Dragon Ball | Dragon Ball
Les Chevaliers du Zodiaque | Chevaliers du Zodiaque
Cobra | Cobra
Les Minipouss | Minipouss
Creamy | Creamy
Embrasse-moi Lucile | Embrasse moi Lucile
Bouba | Bouba
Lady Oscar | Lady Oscar
Les Tortues Ninja | Tortues Ninja
Belle et Sébastien | La chanson de Belle et Sébastien | Jean-Claude Dequéant
Babar | La chanson de Babar`,
"90":`Nicky Larson | Nicky Larson
Sailor Moon | Sailor Moon
Les Simpson | Simpson
Pokémon | Pokémon
Dragon Ball Z | Dragon Ball Z
T'choupi | T'choupi
Les Aventures de Tintin | Les aventures de Tintin | Ciné-Trio
Oggy et les Cafards | Oggy and the Cockroaches | Hugues Le Bars`,
"00":`Code Lyoko | Un monde sans danger | Justine Sainte
Totally Spies | Générique Totally Spies
Martin Mystère | Générique Martin Mystère
Foot 2 rue | Foot 2 rue | Kool Shen
L'Âne Trotro | L'âne Trotro | Zut
Phinéas et Ferb | Phinéas et Ferb | Marty
Peppa Pig | C'est Peppa Pig | Peppa Pig`,
"10":`Miraculous | Miraculous
La Pat' Patrouille | Pat Patrouille
Simon | Générique de Simon | Simon Superlapin`}},
/* Chanson | Film ; décennie de sortie du film */
{id:"di",nom:"Disney",c:"#2f62e0",t:"#ffffff",mode:"di",pts:["Chanson","Film"],q:"Quelle chanson, quel film ?",l:{
"60":`Il en faut peu pour être heureux | Le Livre de la jungle
Être un homme comme vous | Le Livre de la jungle
Aie confiance | Le Livre de la jungle
Un jour mon prince viendra | Blanche-Neige
Siffler en travaillant | Blanche-Neige
Heigh-Ho | Blanche-Neige
Bibbidi-Bobbidi-Boo | Cendrillon
Chem cheminée | Mary Poppins
Un morceau de sucre | Mary Poppins
Quand on prie la bonne étoile | Pinocchio`,
"70":`Tout le monde veut devenir un cat | Les Aristochats
Les Aristochats | Les Aristochats
Quel beau jour vraiment | Robin des Bois
Quelqu'un viendra | Bernard et Bianca
Un petit point de lumière | Peter et Elliott le dragon`,
"80":`Sous l'océan | La Petite Sirène
Partir là-bas | La Petite Sirène
Embrasse-la | La Petite Sirène
Deux bons copains | Rox et Rouky
Mais pourquoi m'en faire ? | Oliver et Compagnie`,
"90":`Ce rêve bleu | Aladdin
Prince Ali | Aladdin
Je suis ton meilleur ami | Aladdin
Hakuna Matata | Le Roi lion
L'histoire de la vie | Le Roi lion
Je voudrais déjà être roi | Le Roi lion
L'amour brille sous les étoiles | Le Roi lion
Soyez prêtes | Le Roi lion
C'est la fête | La Belle et la Bête
Histoire éternelle | La Belle et la Bête
Gaston | La Belle et la Bête
Je suis ton ami | Toy Story
Comme un homme | Mulan
Réflexion | Mulan
L'air du vent | Pocahontas
De zéro en héros | Hercule
Jamais je n'avouerai | Hercule
Toujours dans mon cœur | Tarzan
Enfant de l'homme | Tarzan
Entre deux mondes | Tarzan`,
"00":`Le festin | Ratatouille
Au bout du rêve | La Princesse et la Grenouille
Hawaiian Roller Coaster Ride | Lilo et Stitch
En chemin | Frère des ours
Regarde dans mes yeux | Frère des ours
Breaking Free | High School Musical
Ma belle Evangéline | La Princesse et la Grenouille`,
"10":`Libérée, délivrée | La Reine des neiges
Je voudrais un bonhomme de neige | La Reine des neiges
Le renouveau | La Reine des neiges
Dans un autre monde | La Reine des neiges 2
Le bleu lumière | Vaiana
Pour les hommes | Vaiana
Bling bling | Vaiana
Ne parlons pas de Bruno | Encanto
Ne m'oublie pas | Coco
Un poco loco | Coco
Je veux y croire | Raiponce
Où est la vraie vie | Raiponce
J'ai un rêve | Raiponce`}},
/* Titre | Artiste */
{id:"no",nom:"Chansons de Noël",c:"#e02b45",t:"#ffffff",l:{
"60":`Petit Papa Noël | Tino Rossi
Jingle Bell Rock | Bobby Helms
Rockin' Around the Christmas Tree | Brenda Lee
Let It Snow! Let It Snow! Let It Snow! | Dean Martin
White Christmas | Bing Crosby
Santa Baby | Eartha Kitt
The Christmas Song | Nat King Cole
La fille du Père Noël | Jacques Dutronc
Have Yourself a Merry Little Christmas | Frank Sinatra
Frosty the Snowman | Ella Fitzgerald
Winter Wonderland | Dean Martin
A Holly Jolly Christmas | Burl Ives
Sleigh Ride | The Ronettes
Run Rudolph Run | Chuck Berry
Blue Christmas | Elvis Presley
Christmas (Baby Please Come Home) | Darlene Love
Noël blanc | Tino Rossi
Vive le vent | Dalida`,
"70":`Feliz Navidad | José Feliciano
Happy Xmas (War Is Over) | John Lennon
Santa Claus Is Coming to Town | The Jackson 5
Wonderful Christmastime | Paul McCartney
Petit garçon | Graeme Allwright
Step Into Christmas | Elton John
Mary's Boy Child | Boney M.
Douce nuit | Mireille Mathieu
Mon beau sapin | Nana Mouskouri
Merry Xmas Everybody | Slade`,
"80":`Last Christmas | Wham!
Do They Know It's Christmas? | Band Aid
Driving Home for Christmas | Chris Rea
Merry Christmas Everyone | Shakin' Stevens
Le Père Noël noir | Renaud
Thank God It's Christmas | Queen
Little Drummer Boy | Boney M.
Fairytale of New York | The Pogues`,
"90":`All I Want for Christmas Is You | Mariah Carey
Merry Christmas, Happy Holidays | *NSYNC
O Holy Night | Céline Dion
Stay Another Day | East 17
Please Come Home for Christmas | Bon Jovi`,
"00":`My Only Wish (This Year) | Britney Spears
Where Are You Christmas? | Faith Hill
Believe | Josh Groban
Wonderful Dream (Holidays Are Coming) | Melanie Thornton
Christmas Time (Don't Let the Bells End) | The Darkness
Petit Papa Noël | Pinocchio
Mon plus beau Noël | Johnny Hallyday`,
"10":`It's Beginning to Look a Lot Like Christmas | Michael Bublé
Underneath the Tree | Kelly Clarkson
Santa Tell Me | Ariana Grande
One More Sleep | Leona Lewis
Mistletoe | Justin Bieber
Snowman | Sia
Cozy Little Christmas | Katy Perry
Christmas Lights | Coldplay`}},
/* rempli par js/perso.js */
{id:"nc",nom:"Nos chansons",c:"#5fe0b7",t:"#0a2a22",l:{}}
];
const DECS=[["60","60 et avant"],["70","70"],["80","80"],["90","90"],["00","2000"],["10","2010 et +"]];
const COUL=["#ffb02e","#7fd6ef","#ff8fb1","#a6e05a","#c9b6ff","#ff8a5c","#f4faf6","#5fe0b7","#ffe45c","#f29bf0"];
const CH={};
/* a = réponse affichée, b = seconde ligne, st/sa = titre et artiste à chercher */
THEMES.forEach(t=>{t.pts=t.pts||["Titre","Artiste"];t.ch=Object.entries(t.l).flatMap(([d,l])=>l.trim().split("\n").map(x=>{
 const p=x.split("|").map(s=>s.trim()),m=t.mode,c={id:t.id+":"+x.trim(),th:t,d,a:p[0],b:p[1],st:p[0],sa:p[1]};
 if(m==="fi")Object.assign(c,{b:p[1]===p[0]?p[2]:p[1]+", "+p[2],st:p[1],sa:p[2]});
 if(m==="se"||m==="da")Object.assign(c,{b:"",st:p[1],sa:p[2]||""});
 CH[c.id]=c;return c}))});

