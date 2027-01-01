/* The questions. Each board is one game: 4 themed categories of 4 clues, easy to hard, and a final. The TV works through them in order and remembers where it is up to.
   q = clue, a = answer, also = other answers that count, x = three wrong choices. The AI sees the category too.
   House style: under 65 characters, a wink in the wording, and one thing that ties the category together.
   If you add or reword a clue, run voice.py again so the host reads the new one. */
const BOARDS=[
{cats:[{name:"Things That Crack",qs:[
 {q:"Humpty Dumpty, scientifically speaking.",a:"An egg",also:"",x:["A nut", "A wall", "A plate"]},
 {q:"Indiana Jones never leaves home without it.",a:"A whip",also:"bullwhip",x:["A torch", "A map", "A safe"]},
 {q:"Philadelphia's famous one hasn't rung properly since the 1800s.",a:"The Liberty Bell",also:"a bell",x:["Big Ben", "The Golden Gate", "The Town Clock"]},
 {q:"Alan Turing helped crack this German code machine.",a:"Enigma",also:"",x:["Sputnik", "Colossus", "Morse"]}]},
{name:"Colour Me In",qs:[
 {q:"The Beatles all lived in one of these.",a:"Yellow submarine",also:"",x:["Red Dwarf", "Black Pearl", "Blue Lagoon"]},
 {q:"America's most famous address.",a:"The White House",also:"",x:["Red Square", "The Green Zone", "The Blue Room"]},
 {q:"Fourteenth-century Europe's worst house guest.",a:"The Black Death",also:"the plague, bubonic plague",x:["Yellow fever", "Scarlet fever", "The Red Baron"]},
 {q:"Leif Erikson's dad, a Viking named for his hair.",a:"Erik the Red",also:"the Red",x:["Harald Bluetooth", "Blackbeard", "The White Knight"]}]},
{name:"Nice One, Einstein",qs:[
 {q:"An apple fell. He took it seriously.",a:"Isaac Newton",also:"",x:["Galileo", "Stephen Hawking", "Thomas Edison"]},
 {q:"He sailed on the Beagle and came back with a theory.",a:"Charles Darwin",also:"",x:["Joseph Banks", "Gregor Mendel", "Louis Pasteur"]},
 {q:"Her notebooks are still radioactive.",a:"Marie Curie",also:"",x:["Rosalind Franklin", "Ada Lovelace", "Jane Goodall"]},
 {q:"He shouted Eureka and forgot his towel.",a:"Archimedes",also:"",x:["Pythagoras", "Aristotle", "Socrates"]}]},
{name:"It's All Greek",qs:[
 {q:"One look from her and you're a garden statue.",a:"Medusa",also:"",x:["Athena", "Pandora", "Aphrodite"]},
 {q:"Unbeatable, right down to the heel.",a:"Achilles",also:"",x:["Hercules", "Odysseus", "Ajax"]},
 {q:"His wings melted when he flew too close to the sun.",a:"Icarus",also:"",x:["Daedalus", "Apollo", "Perseus"]},
 {q:"He's been pushing the same boulder uphill forever.",a:"Sisyphus",also:"",x:["Atlas", "Prometheus", "Tantalus"]}]}],
final:{name:"Cities",q:"It sits on two continents and used to be Constantinople.",a:"Istanbul",also:""}},
{cats:[{name:"Starts With B",qs:[
 {q:"Napoleon's surname.",a:"Bonaparte",also:"",x:["Beethoven", "Bismarck", "Brahms"]},
 {q:"Four strings, and nobody notices until it stops.",a:"Bass",also:"bass guitar",x:["Bagpipes", "Bongos", "Bugle"]},
 {q:"Romania's capital. Careful, not Hungary's.",a:"Bucharest",also:"",x:["Budapest", "Belgrade", "Bratislava"]},
 {q:"Parisians stormed this prison in 1789.",a:"The Bastille",also:"",x:["Bordeaux", "Balmoral", "Burgundy"]}]},
{name:"Fur, Fins and Feathers",qs:[
 {q:"Can't fly, but always dressed for a wedding.",a:"Penguin",also:"",x:["Emu", "Magpie", "Peacock"]},
 {q:"A mammal that lays eggs. Evolution was having a laugh.",a:"Platypus",also:"echidna",x:["Bilby", "Quokka", "Numbat"]},
 {q:"Three hearts, eight arms, no bones.",a:"Octopus",also:"",x:["Starfish", "Jellyfish", "Stingray"]},
 {q:"The fastest animal alive, but only on the way down.",a:"Peregrine falcon",also:"falcon",x:["Cheetah", "Sailfish", "Wedge-tailed eagle"]}]},
{name:"Famous Last Names",qs:[
 {q:"Homer, Marge, Bart, Lisa and Maggie.",a:"Simpson",also:"",x:["Griffin", "Flintstone", "Belcher"]},
 {q:"James, licensed to kill.",a:"Bond",also:"",x:["Bourne", "Hunt", "Powers"]},
 {q:"Vincent, who painted sunflowers.",a:"Van Gogh",also:"",x:["Gauguin", "Monet", "Matisse"]},
 {q:"Mary, who started writing Frankenstein at 18.",a:"Shelley",also:"",x:["Austen", "Brontë", "Stoker"]}]},
{name:"True Blue",qs:[
 {q:"The only state capital off the mainland.",a:"Hobart",also:"",x:["Darwin", "Launceston", "Perth"]},
 {q:"In 1932, the army took on these birds. The birds won.",a:"Emus",also:"",x:["Magpies", "Cockatoos", "Ibises"]},
 {q:"Sydney and Melbourne both wanted it, so we built this.",a:"Canberra",also:"",x:["Albury", "Wagga Wagga", "Newcastle"]},
 {q:"The prime minister who vanished while swimming in 1967.",a:"Harold Holt",also:"",x:["Robert Menzies", "Gough Whitlam", "John Gorton"]}]}],
final:{name:"Numbers",q:"The only number with its letters in alphabetical order.",a:"Forty",also:"40"}},
{cats:[{name:"Food for Thought",qs:[
 {q:"Easy as this. Also, roughly 3.14.",a:"Pie",also:"pi",x:["Toast", "Jam", "Cheese"]},
 {q:"Spill these and the secret's out.",a:"Beans",also:"the tea",x:["Peas", "Nuts", "Crumbs"]},
 {q:"Marie Antoinette probably never told anyone to eat it.",a:"Cake",also:"",x:["Cheese", "Snails", "Soup"]},
 {q:"A golden one of these started the Trojan War.",a:"Apple",also:"",x:["Fig", "Olive", "Pomegranate"]}]},
{name:"One-Word Movies",qs:[
 {q:"Big boat. Bigger iceberg.",a:"Titanic",also:"",x:["Poseidon", "Waterworld", "Battleship"]},
 {q:"In 1975 it ruined the beach for everyone.",a:"Jaws",also:"",x:["Piranha", "Grease", "Cast Away"]},
 {q:"Then Hitchcock ruined showers.",a:"Psycho",also:"",x:["Vertigo", "Rebecca", "Frenzy"]},
 {q:"A dream inside a dream inside a dream.",a:"Inception",also:"",x:["Interstellar", "Tenet", "Memento"]}]},
{name:"Mind the Gap",qs:[
 {q:"Arizona's biggest hole.",a:"Grand Canyon",also:"",x:["Death Valley", "Monument Valley", "Niagara Falls"]},
 {q:"Ships use this shortcut to skip South America.",a:"Panama Canal",also:"",x:["Suez Canal", "Erie Canal", "Amazon River"]},
 {q:"Swim from Dover and you'd better bring a passport.",a:"English Channel",also:"",x:["Irish Sea", "North Sea", "Bay of Biscay"]},
 {q:"Europe on one side, Africa on the other.",a:"Strait of Gibraltar",also:"Gibraltar",x:["Bosphorus", "Bering Strait", "Bass Strait"]}]},
{name:"Royal Pains",qs:[
 {q:"Six wives. Two lost their heads.",a:"Henry the Eighth",also:"King Henry",x:["Charles the First", "Richard the Third", "George the Third"]},
 {q:"The boy king whose tomb turned up in 1922.",a:"Tutankhamun",also:"King Tut",x:["Ramses", "Khufu", "Nebuchadnezzar"]},
 {q:"Queen for 63 years, and apparently not amused.",a:"Queen Victoria",also:"Victoria",x:["Elizabeth the First", "Queen Anne", "Mary, Queen of Scots"]},
 {q:"France's Sun King had a modest little place at Versailles.",a:"Louis the Fourteenth",also:"Louis 14. Just Louis is not enough",x:["Louis the Sixteenth", "Napoleon", "Charlemagne"]}]}],
final:{name:"Space",q:"The only planet not named after a god.",a:"Earth",also:""}},
{cats:[{name:"Ends in O",qs:[
 {q:"Basically a tank with a horn.",a:"Rhino",also:"",x:["Hippo", "Dingo", "Buffalo"]},
 {q:"It takes two.",a:"Tango",also:"",x:["Mambo", "Flamenco", "Limbo"]},
 {q:"He sculpted David, then painted a ceiling.",a:"Michelangelo",also:"",x:["Leonardo", "Donatello", "Caravaggio"]},
 {q:"The Nobel Peace Prize is handed out in this capital.",a:"Oslo",also:"",x:["Cairo", "Tokyo", "Quito"]}]},
{name:"Body of Work",qs:[
 {q:"Your biggest organ, and you're wearing it.",a:"Skin",also:"",x:["Liver", "Lungs", "Brain"]},
 {q:"Hit this spot and nobody laughs.",a:"Funny bone",also:"elbow",x:["Kneecap", "Collarbone", "Shin"]},
 {q:"It does very little until it bursts.",a:"Appendix",also:"",x:["Spleen", "Tonsil", "Kidney"]},
 {q:"Your smallest bone, named after riding gear.",a:"Stirrup",also:"stapes",x:["Anvil", "Hammer", "Saddle"]}]},
{name:"Between the Covers",qs:[
 {q:"The boy who lived. In a cupboard.",a:"Harry Potter",also:"",x:["Oliver Twist", "Peter Pan", "Charlie Bucket"]},
 {q:"Captain Ahab really should have let it go.",a:"Moby Dick",also:"the white whale",x:["Captain Hook", "Nemo", "The Kraken"]},
 {q:"Orwell's pigs take over the place.",a:"Animal Farm",also:"",x:["Charlotte's Web", "Babe", "Lord of the Flies"]},
 {q:"Mr Darcy makes a terrible first impression.",a:"Pride and Prejudice",also:"",x:["Emma", "Jane Eyre", "Wuthering Heights"]}]},
{name:"Double Trouble",qs:[
 {q:"It goes up and down and never gets anywhere.",a:"Yo-yo",also:"",x:["Pompom", "Tutu", "Cancan"]},
 {q:"What a ballerina wears around her middle.",a:"Tutu",also:"",x:["Yo-yo", "Muumuu", "Pompom"]},
 {q:"Tiny pasta that everyone thinks is a grain.",a:"Couscous",also:"",x:["Quinoa", "Bulgur", "Polenta"]},
 {q:"A Polynesian island so nice they named it twice.",a:"Bora Bora",also:"",x:["Wagga Wagga", "Walla Walla", "Baden-Baden"]}]}],
final:{name:"Phone Manners",q:"Alexander Graham Bell wanted us to answer the phone with this word.",a:"Ahoy",also:"ahoy hoy"}},
{cats:[{name:"Snack Attack",qs:[
 {q:"Squeaky cheese from Cyprus.",a:"Halloumi",also:"",x:["Feta", "Mozzarella", "Paneer"]},
 {q:"Chickpeas' finest hour.",a:"Hummus",also:"falafel",x:["Tzatziki", "Guacamole", "Taramasalata"]},
 {q:"The priciest spice there is, picked from a flower.",a:"Saffron",also:"",x:["Cardamom", "Cinnamon", "Nutmeg"]},
 {q:"Almonds and sugar, dressed up as tiny fruit.",a:"Marzipan",also:"",x:["Nougat", "Fondant", "Praline"]}]},
{name:"Good Sports",qs:[
 {q:"In tennis, it means nothing.",a:"Love",also:"",x:["Let", "Deuce", "Ace"]},
 {q:"A cricket score that quacks.",a:"Duck",also:"",x:["Googly", "Yorker", "Bouncer"]},
 {q:"Forty-two kilometres, thanks to a Greek messenger.",a:"Marathon",also:"",x:["Triathlon", "Decathlon", "Pentathlon"]},
 {q:"Uruguay won the very first one in 1930.",a:"The World Cup",also:"FIFA World Cup, football, soccer",x:["The Davis Cup", "The Winter Olympics", "The Ashes"]}]},
{name:"Heavy Metal",qs:[
 {q:"Third place looks like this.",a:"Bronze",also:"",x:["Silver", "Brass", "Tin"]},
 {q:"Everything King Midas touched.",a:"Gold",also:"",x:["Platinum", "Diamond", "Silver"]},
 {q:"Tony Stark's superhero suit, going by the name.",a:"Iron",also:"Iron Man",x:["Steel", "Titanium", "Chrome"]},
 {q:"A planet, a god and a runny metal.",a:"Mercury",also:"",x:["Neptune", "Saturn", "Mars"]}]},
{name:"Pardon My French",qs:[
 {q:"That feeling you've read this clue before.",a:"Déjà vu",also:"",x:["Coup d'état", "Cul-de-sac", "C'est la vie"]},
 {q:"Say this, then start eating.",a:"Bon appétit",also:"",x:["Bon voyage", "Bonjour", "Au revoir"]},
 {q:"Garden pests in garlic butter.",a:"Escargot",also:"snails",x:["Foie gras", "Ratatouille", "Crème brûlée"]},
 {q:"Literally, a false step.",a:"Faux pas",also:"",x:["Tour de force", "Femme fatale", "Carte blanche"]}]}],
final:{name:"Flags",q:"The only country whose flag doesn't have four sides.",a:"Nepal",also:""}}];
const LINES={hello:'Welcome to Spit It Out. Hold the button, and say it out loud.',pick:'Pick one.',yes0:'Correct!',yes1:'You little ripper!',yes2:"Too right!",no0:'Nah, mate.',no1:'Yeah... nah.',no2:'Not even close.',else0:'Anyone else?',what:"Didn't catch that. Say it again.",help:'Nobody? Alright, have some help.',allow:"Fine. We'll allow it.",bet:'Final question. Place your bets.',win:"And that's the game!"};
