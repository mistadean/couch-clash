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
final:{name:"Flags",q:"The only country whose flag doesn't have four sides.",a:"Nepal",also:""}},
{cats:[{name:"Time Flies",qs:[
 {q:"The shortest month.",a:"February",also:"",x:["April", "June", "November"]},
 {q:"An extra day comes free with one of these.",a:"Leap year",also:"",x:["Light year", "Gap year", "Blue moon"]},
 {q:"Ten centuries in one word.",a:"Millennium",also:"",x:["Decade", "Era", "Eon"]},
 {q:"Put clocks forward and you lose sleep to this.",a:"Daylight saving",also:"",x:["Jet lag", "Insomnia", "The equinox"]}]},
{name:"Band Together",qs:[
 {q:"Freddie Mercury's royal day job.",a:"Queen",also:"",x:["Prince", "Kings of Leon", "The Royals"]},
 {q:"Mick, Keith and absolutely no moss.",a:"The Rolling Stones",also:"",x:["The Who", "The Kinks", "Fleetwood Mac"]},
 {q:"One of its guitarists never took off his school uniform.",a:"AC/DC",also:"ACDC",x:["INXS", "Cold Chisel", "Midnight Oil"]},
 {q:"Sweden's biggest export after flat-pack furniture.",a:"ABBA",also:"",x:["Roxette", "A-ha", "Ace of Base"]}]},
{name:"Hot Stuff",qs:[
 {q:"Mount Fuji is one. So is Vesuvius.",a:"Volcano",also:"",x:["Glacier", "Geyser", "Iceberg"]},
 {q:"It's about 150 million kilometres away and still burns you.",a:"The Sun",also:"",x:["The Moon", "Venus", "Mars"]},
 {q:"The hottest planet, and it's not the closest to the Sun.",a:"Venus",also:"",x:["Mercury", "Mars", "Jupiter"]},
 {q:"This scale rates how much a chilli hates you.",a:"Scoville",also:"",x:["Richter", "Kelvin", "Beaufort"]}]},
{name:"Job Titles",qs:[
 {q:"Delivers babies, not pizzas.",a:"Midwife",also:"obstetrician",x:["Nanny", "Florist", "Courier"]},
 {q:"Paid to look at feet all day.",a:"Podiatrist",also:"",x:["Orthodontist", "Dermatologist", "Optometrist"]},
 {q:"Says oaky with total confidence.",a:"Sommelier",also:"wine taster",x:["Barista", "Brewer", "Butler"]},
 {q:"Makes shoes, but only for horses.",a:"Farrier",also:"blacksmith",x:["Jockey", "Saddler", "Cobbler"]}]}],
final:{name:"Languages",q:"The language with the most native speakers.",a:"Mandarin",also:"Chinese"}},
{cats:[{name:"Cold Hard Facts",qs:[
 {q:"Santa's address.",a:"The North Pole",also:"",x:["The South Pole", "Iceland", "Alaska"]},
 {q:"An igloo's main ingredient.",a:"Snow",also:"ice",x:["Clay", "Salt", "Glass"]},
 {q:"Weirdly, it's greener than Greenland.",a:"Iceland",also:"",x:["Siberia", "Antarctica", "Svalbard"]},
 {q:"Water freezes at this many degrees Fahrenheit.",a:"32",also:"",x:["0", "50", "100"]}]},
{name:"On the Money",qs:[
 {q:"Japan pays with it.",a:"Yen",also:"",x:["Yuan", "Won", "Baht"]},
 {q:"India pays with it.",a:"Rupee",also:"",x:["Ringgit", "Rial", "Dinar"]},
 {q:"Greece swapped this for the euro.",a:"Drachma",also:"",x:["Lira", "Franc", "Peseta"]},
 {q:"In 1988, Australia made a banknote out of this.",a:"Plastic",also:"polymer",x:["Cotton", "Silk", "Linen"]}]},
{name:"Bard Behaviour",qs:[
 {q:"Star-crossed, and terrible at communicating.",a:"Romeo and Juliet",also:"",x:["Antony and Cleopatra", "Othello", "Twelfth Night"]},
 {q:"To be or not to be in this play.",a:"Hamlet",also:"",x:["Macbeth", "King Lear", "Henry the Fifth"]},
 {q:"Three witches and one guilty Scotsman.",a:"Macbeth",also:"the Scottish play",x:["The Tempest", "Hamlet", "Richard the Third"]},
 {q:"Et tu? His mate stabbed him.",a:"Julius Caesar",also:"Caesar",x:["Mark Antony", "Othello", "Augustus"]}]},
{name:"Cool for Cats",qs:[
 {q:"Orange, lazy and hates Mondays.",a:"Garfield",also:"",x:["Felix", "Simba", "Top Cat"]},
 {q:"He has never once caught Jerry for good.",a:"Tom",also:"",x:["Sylvester", "Spike", "Garfield"]},
 {q:"The only big cat that really lives in groups.",a:"Lion",also:"",x:["Tiger", "Leopard", "Jaguar"]},
 {q:"A bald cat that sounds like an Egyptian monument.",a:"Sphynx",also:"Sphinx",x:["Persian", "Siamese", "Burmese"]}]}],
final:{name:"Prizes",q:"He invented dynamite, then left money for a peace prize.",a:"Alfred Nobel",also:"Nobel"}},
{cats:[{name:"Ends in Land",qs:[
 {q:"Hobbits, kiwis and the All Blacks.",a:"New Zealand",also:"",x:["Ireland", "Scotland", "Finland"]},
 {q:"Alice fell down a hole to get here.",a:"Wonderland",also:"",x:["Neverland", "Disneyland", "Lapland"]},
 {q:"Watches, chocolate and staying out of it.",a:"Switzerland",also:"",x:["Holland", "Poland", "England"]},
 {q:"Warsaw and Krakow are here.",a:"Poland",also:"",x:["Finland", "Iceland", "Thailand"]}]},
{name:"Toy Story",qs:[
 {q:"Danish bricks. Barefoot parents fear them.",a:"Lego",also:"",x:["Jenga", "Meccano", "Dominoes"]},
 {q:"Barbie's plus-one.",a:"Ken",also:"",x:["Woody", "Action Man", "Buzz"]},
 {q:"Twist for hours, then peel off the stickers.",a:"Rubik's Cube",also:"",x:["Etch A Sketch", "Slinky", "Simon"]},
 {q:"The 1990s pet that lived on your keys.",a:"Tamagotchi",also:"",x:["Furby", "Polly Pocket", "Beanie Baby"]}]},
{name:"Bloody Good",qs:[
 {q:"It works non-stop and never asks for leave.",a:"The heart",also:"",x:["The stomach", "The liver", "The elbow"]},
 {q:"Bram Stoker's famous count.",a:"Dracula",also:"",x:["Frankenstein", "Nosferatu", "Dorian Gray"]},
 {q:"Blood is red thanks to this metal.",a:"Iron",also:"",x:["Copper", "Zinc", "Lead"]},
 {q:"The blood type that can be given to almost anyone.",a:"O negative",also:"O",x:["A positive", "AB positive", "B negative"]}]},
{name:"Home Truths",qs:[
 {q:"It sucks, and that's the whole point.",a:"Vacuum cleaner",also:"vacuum, Hoover, Dyson",x:["Dishwasher", "Toaster", "Kettle"]},
 {q:"It chills your food and holds your magnets.",a:"Fridge",also:"refrigerator",x:["Oven", "Pantry", "Dryer"]},
 {q:"The little bent tool in every flat-pack box.",a:"Allen key",also:"hex key",x:["Spanner", "Screwdriver", "Chisel"]},
 {q:"Thomas Crapper helped make this popular.",a:"Toilet",also:"flushing toilet, loo, dunny",x:["Shower", "Bathtub", "Bidet"]}]}],
final:{name:"Islands",q:"The world's biggest island that isn't a continent.",a:"Greenland",also:""}},
{cats:[{name:"Three of a Kind",qs:[
 {q:"Snap, Crackle and this.",a:"Pop",also:"",x:["Bang", "Fizz", "Crunch"]},
 {q:"The good, the bad and this.",a:"The ugly",also:"",x:["The evil", "The brave", "The beautiful"]},
 {q:"Huey, Dewey and this duck.",a:"Louie",also:"",x:["Donald", "Daffy", "Scrooge"]},
 {q:"Gold, frankincense and this.",a:"Myrrh",also:"",x:["Silver", "Pearl", "Amber"]}]},
{name:"Getting There",qs:[
 {q:"Two wheels, no engine, one sore backside.",a:"Bicycle",also:"bike",x:["Skateboard", "Motorbike", "Wheelbarrow"]},
 {q:"Orville and Wilbur got one off the ground in 1903.",a:"Aeroplane",also:"plane, aircraft",x:["Hot air balloon", "Helicopter", "Rocket"]},
 {q:"Japan's are famously fast and never late.",a:"Bullet train",also:"train, Shinkansen",x:["Monorail", "Ferry", "Taxi"]},
 {q:"It crossed the Atlantic faster than sound.",a:"Concorde",also:"",x:["The Hindenburg", "The Queen Mary", "Apollo 11"]}]},
{name:"Sweet Talk",qs:[
 {q:"Willy Wonka's line of work.",a:"Chocolate",also:"chocolate factory, sweets, lollies, candy",x:["Ice cream", "Donuts", "Jam"]},
 {q:"Named after a ballerina. Hands off, New Zealand.",a:"Pavlova",also:"",x:["Lamington", "Trifle", "Cheesecake"]},
 {q:"Coffee-soaked layers. Its name means pick me up.",a:"Tiramisu",also:"",x:["Panna cotta", "Cannoli", "Gelato"]},
 {q:"Filo, nuts, syrup and an argument over who invented it.",a:"Baklava",also:"",x:["Strudel", "Churros", "Halva"]}]},
{name:"Word Nerds",qs:[
 {q:"It ends a question. Doesn't it?",a:"Question mark",also:"",x:["Comma", "Full stop", "Colon"]},
 {q:"Big and small. Hot and cold.",a:"Opposites",also:"antonyms",x:["Synonyms", "Rhymes", "Plurals"]},
 {q:"Scuba and laser are both this.",a:"Acronym",also:"acronyms",x:["Anagram", "Antonym", "Pronoun"]},
 {q:"Racecar, level and kayak.",a:"Palindrome",also:"palindromes",x:["Metaphor", "Anagram", "Adverb"]}]}],
final:{name:"Chess",q:"The only chess piece that jumps over the others.",a:"Knight",also:"horse"}},
{cats:[{name:"Hair Today",qs:[
 {q:"She let hers down from a tower.",a:"Rapunzel",also:"",x:["Cinderella", "Goldilocks", "Snow White"]},
 {q:"Business at the front, party at the back.",a:"Mullet",also:"",x:["Mohawk", "Bob", "Perm"]},
 {q:"A beard named after a farm animal.",a:"Goatee",also:"",x:["Sideburns", "Ponytail", "Handlebar"]},
 {q:"Samson really should have hidden the scissors from her.",a:"Delilah",also:"",x:["Jezebel", "Salome", "Eve"]}]},
{name:"Bear With Me",qs:[
 {q:"Loves honey. Hates pants.",a:"Winnie the Pooh",also:"Pooh",x:["Yogi", "Baloo", "Fozzie"]},
 {q:"Came from Peru with marmalade.",a:"Paddington",also:"",x:["Rupert", "Pooh", "Yogi"]},
 {q:"It's not a bear, but tourists won't listen.",a:"Koala",also:"",x:["Wombat", "Possum", "Quokka"]},
 {q:"It's black and white and mostly eats one thing.",a:"Panda",also:"giant panda",x:["Polar bear", "Grizzly", "Sun bear"]}]},
{name:"Under Pressure",qs:[
 {q:"Squeeze carbon hard enough and you can propose with it.",a:"Diamond",also:"",x:["Ruby", "Emerald", "Pearl"]},
 {q:"Queen sang Under Pressure with him.",a:"David Bowie",also:"Bowie",x:["Elton John", "Mick Jagger", "George Michael"]},
 {q:"This instrument measures air pressure.",a:"Barometer",also:"",x:["Thermometer", "Odometer", "Speedometer"]},
 {q:"The deepest spot in the ocean is in this trench.",a:"Mariana Trench",also:"Mariana",x:["Java Trench", "Tonga Trench", "Puerto Rico Trench"]}]},
{name:"Who Am I?",qs:[
 {q:"I had a dream in Washington in 1963.",a:"Martin Luther King",also:"",x:["Malcolm X", "John F. Kennedy", "Rosa Parks"]},
 {q:"I kept a diary in a hidden Amsterdam annexe.",a:"Anne Frank",also:"",x:["Sophie Scholl", "Audrey Hepburn", "Anna Karenina"]},
 {q:"I was the nurse with the lamp.",a:"Florence Nightingale",also:"",x:["Clara Barton", "Mother Teresa", "Edith Cavell"]},
 {q:"Twenty-seven years in prison, then president.",a:"Nelson Mandela",also:"",x:["Mahatma Gandhi", "Fidel Castro", "Desmond Tutu"]}]}],
final:{name:"Olympics",q:"The Olympic rings are blue, yellow, black, green and this.",a:"Red",also:""}},
{cats:[{name:"Green Thumbs",qs:[
 {q:"It doesn't want a hug or much water.",a:"Cactus",also:"",x:["Fern", "Orchid", "Bonsai"]},
 {q:"It follows the sun, then becomes a snack.",a:"Sunflower",also:"",x:["Daisy", "Poppy", "Tulip"]},
 {q:"It's a grass, and pandas are obsessed.",a:"Bamboo",also:"",x:["Wheat", "Rye", "Lavender"]},
 {q:"It eats flies and looks proud of it.",a:"Venus flytrap",also:"",x:["Poison ivy", "Bird of paradise", "Snapdragon"]}]},
{name:"Screen Time",qs:[
 {q:"Six mates, one couch, impossible rent.",a:"Friends",also:"",x:["Seinfeld", "Cheers", "The Big Bang Theory"]},
 {q:"A chemistry teacher makes a terrible career move.",a:"Breaking Bad",also:"",x:["Ozark", "Dexter", "The Wire"]},
 {q:"Winter took years to arrive.",a:"Game of Thrones",also:"",x:["Vikings", "The Witcher", "Outlander"]},
 {q:"Everyone good lived on Ramsay Street.",a:"Neighbours",also:"",x:["Home and Away", "Blue Heelers", "A Country Practice"]}]},
{name:"Building Character",qs:[
 {q:"It has terrible posture.",a:"Leaning Tower of Pisa",also:"Tower of Pisa",x:["Big Ben", "The Colosseum", "The Shard"]},
 {q:"Parisians hated it. Now it's on every fridge magnet.",a:"Eiffel Tower",also:"",x:["The Louvre", "Arc de Triomphe", "Notre-Dame"]},
 {q:"An emperor built this for his late wife.",a:"Taj Mahal",also:"",x:["Angkor Wat", "The Parthenon", "Petra"]},
 {q:"Barcelona's been building this church since 1882.",a:"Sagrada Familia",also:"",x:["Notre-Dame", "St Peter's Basilica", "Westminster Abbey"]}]},
{name:"Bright Sparks",qs:[
 {q:"It always beats thunder.",a:"Lightning",also:"",x:["Hail", "Rain", "Wind"]},
 {q:"Ben Franklin supposedly flew one in a storm.",a:"Kite",also:"",x:["Plane", "Balloon", "Flag"]},
 {q:"An inventor, and also Elon's car.",a:"Tesla",also:"Nikola Tesla",x:["Edison", "Volta", "Ford"]},
 {q:"It can shock you, and it isn't even a true eel.",a:"Electric eel",also:"",x:["Stingray", "Jellyfish", "Stonefish"]}]}],
final:{name:"Borders",q:"This country is completely surrounded by South Africa.",a:"Lesotho",also:""}},
{cats:[{name:"Number Crunching",qs:[
 {q:"Snow White's housemates.",a:"Seven",also:"seven dwarfs",x:["Six", "Eight", "Ten"]},
 {q:"Degrees in a circle.",a:"360",also:"",x:["180", "90", "400"]},
 {q:"A baker's dozen.",a:"Thirteen",also:"",x:["Twelve", "Eleven", "Fourteen"]},
 {q:"Cards in a deck, jokers not invited.",a:"52",also:"",x:["48", "50", "56"]}]},
{name:"Fictional Addresses",qs:[
 {q:"A pineapple under the sea.",a:"SpongeBob",also:"SpongeBob SquarePants",x:["Nemo", "Ariel", "Popeye"]},
 {q:"A cave under a very rich man's mansion.",a:"Batman",also:"Bruce Wayne",x:["Superman", "Iron Man", "Zorro"]},
 {q:"221B Baker Street.",a:"Sherlock Holmes",also:"Watson",x:["Hercule Poirot", "Mary Poppins", "James Bond"]},
 {q:"A lamp with very little legroom.",a:"Genie",also:"Aladdin's genie",x:["Aladdin", "Jafar", "Tinker Bell"]}]},
{name:"Say Cheese",qs:[
 {q:"Pizza's stretchiest friend.",a:"Mozzarella",also:"",x:["Parmesan", "Gouda", "Edam"]},
 {q:"Greek salad falls apart without it.",a:"Feta",also:"",x:["Ricotta", "Brie", "Cheddar"]},
 {q:"Cartoon mice love this holey Swiss one.",a:"Emmental",also:"Swiss cheese",x:["Camembert", "Stilton", "Edam"]},
 {q:"It's French, blue and lives in caves.",a:"Roquefort",also:"blue cheese",x:["Camembert", "Boursin", "Comté"]}]},
{name:"Monkey Business",qs:[
 {q:"He took a date up the Empire State Building.",a:"King Kong",also:"",x:["Godzilla", "Tarzan", "Curious George"]},
 {q:"Jane Goodall's favourite company.",a:"Chimpanzees",also:"chimps",x:["Gorillas", "Lemurs", "Baboons"]},
 {q:"He's the king of the swingers in The Jungle Book.",a:"King Louie",also:"Louie",x:["Baloo", "Rafiki", "Mowgli"]},
 {q:"Its name means person of the forest.",a:"Orangutan",also:"",x:["Gorilla", "Gibbon", "Baboon"]}]}],
final:{name:"Dinosaurs",q:"This dinosaur's name means three-horned face.",a:"Triceratops",also:""}},
{cats:[{name:"Water Works",qs:[
 {q:"Egypt would be a desert without it. More of one.",a:"The Nile",also:"Nile River",x:["The Amazon", "The Congo", "The Tigris"]},
 {q:"A shy Scottish monster lives here.",a:"Loch Ness",also:"",x:["Loch Lomond", "Lake Como", "Lake Placid"]},
 {q:"So salty you can't sink.",a:"The Dead Sea",also:"",x:["The Red Sea", "The Black Sea", "The Coral Sea"]},
 {q:"Vienna, Budapest and Belgrade all share it.",a:"The Danube",also:"",x:["The Rhine", "The Seine", "The Volga"]}]},
{name:"Well Dressed",qs:[
 {q:"It's not a skirt. Ask any Scotsman.",a:"Kilt",also:"",x:["Sarong", "Poncho", "Tunic"]},
 {q:"Ancient Rome's fanciest bedsheet.",a:"Toga",also:"",x:["Cape", "Sari", "Cloak"]},
 {q:"Japan's elegant robe, tied with an obi.",a:"Kimono",also:"",x:["Kaftan", "Hanbok", "Cheongsam"]},
 {q:"Swimwear named after a nuclear test site.",a:"Bikini",also:"",x:["Speedos", "Wetsuit", "Trunks"]}]},
{name:"Card Sharks",qs:[
 {q:"Forget to shout its name and you pick up.",a:"Uno",also:"",x:["Snap", "Go Fish", "Bridge"]},
 {q:"For when nobody else turns up.",a:"Solitaire",also:"patience",x:["Gin rummy", "Euchre", "Canasta"]},
 {q:"Hit me, but don't go over 21.",a:"Blackjack",also:"pontoon, twenty-one",x:["Poker", "Baccarat", "Snap"]},
 {q:"The best hand in poker.",a:"Royal flush",also:"",x:["Full house", "Four of a kind", "A straight"]}]},
{name:"Sick Days",qs:[
 {q:"Hay fever is mostly the fault of this.",a:"Pollen",also:"",x:["Hay", "Feathers", "Milk"]},
 {q:"Sailors got it by skipping their fruit.",a:"Scurvy",also:"",x:["Gout", "Rabies", "Mumps"]},
 {q:"The mosquito's worst gift.",a:"Malaria",also:"dengue",x:["Measles", "Scurvy", "Cholera"]},
 {q:"The first human disease wiped out by vaccines.",a:"Smallpox",also:"",x:["Polio", "Measles", "Tuberculosis"]}]}],
final:{name:"Art",q:"The Norwegian who painted The Scream.",a:"Edvard Munch",also:"Munch"}},
{cats:[{name:"Pants on Fire",qs:[
 {q:"His nose gives him away.",a:"Pinocchio",also:"",x:["Rudolph", "Geppetto", "Squidward"]},
 {q:"The boy nobody believed kept crying this.",a:"Wolf",also:"",x:["Bear", "Fire", "Fox"]},
 {q:"It catches liars by measuring their pulse.",a:"Lie detector",also:"polygraph",x:["Breathalyser", "X-ray", "Metronome"]},
 {q:"The Greeks' sneaky gift to Troy.",a:"Wooden horse",also:"Trojan Horse, horse",x:["Golden fleece", "Silver chariot", "Marble statue"]}]},
{name:"Starts With Q",qs:[
 {q:"Said by ducks. Also a dodgy doctor.",a:"Quack",also:"",x:["Quip", "Quill", "Quibble"]},
 {q:"An egg pie with a French accent.",a:"Quiche",also:"",x:["Quinoa", "Quince", "Quesadilla"]},
 {q:"Movies convinced us this would be a bigger problem.",a:"Quicksand",also:"",x:["Quartz", "Quarry", "Quarantine"]},
 {q:"Ecuador's capital.",a:"Quito",also:"",x:["Quebec", "Qatar", "Queenstown"]}]},
{name:"Ball Games",qs:[
 {q:"Ten pins and borrowed shoes.",a:"Bowling",also:"ten-pin bowling",x:["Croquet", "Curling", "Darts"]},
 {q:"A nice walk, ruined.",a:"Golf",also:"",x:["Hockey", "Cricket", "Tennis"]},
 {q:"Fifteen reds and a very quiet crowd.",a:"Snooker",also:"",x:["Roulette", "Lawn bowls", "Bocce"]},
 {q:"Horses, mallets and old money.",a:"Polo",also:"",x:["Dressage", "Lacrosse", "Jousting"]}]},
{name:"Named After Me",qs:[
 {q:"This earl wanted lunch without leaving the card table.",a:"Sandwich",also:"Earl of Sandwich",x:["Wellington", "Earl Grey", "Hamburger"]},
 {q:"A duke who ended up as a rubber boot.",a:"Wellington",also:"Duke of Wellington",x:["Blundstone", "Goodyear", "Marlborough"]},
 {q:"A Frenchman who turned dots into reading.",a:"Braille",also:"Louis Braille",x:["Morse", "Pasteur", "Monet"]},
 {q:"Nellie the opera singer got a peach dessert.",a:"Melba",also:"Nellie Melba, Peach Melba",x:["Pavlova", "Suzette", "Charlotte"]}]}],
final:{name:"Music",q:"This composer kept writing after he went deaf.",a:"Beethoven",also:""}},
{cats:[{name:"Pirate Problems",qs:[
 {q:"It sits on your shoulder and repeats everything.",a:"Parrot",also:"",x:["Pelican", "Seagull", "Monkey"]},
 {q:"It ate Captain Hook's hand and wants the rest.",a:"Crocodile",also:"croc, alligator",x:["Shark", "Octopus", "Whale"]},
 {q:"The skull and crossbones has this cheerful name.",a:"Jolly Roger",also:"",x:["Union Jack", "Black Pearl", "Happy Harry"]},
 {q:"Treasure Island's one-legged cook.",a:"Long John Silver",also:"",x:["Jack Sparrow", "Captain Ahab", "Blackbeard"]}]},
{name:"Big in Japan",qs:[
 {q:"Raw fish, rice and too much wasabi.",a:"Sushi",also:"sashimi, nigiri",x:["Ramen", "Tempura", "Miso"]},
 {q:"The machine that ruins songs after midnight.",a:"Karaoke",also:"",x:["Pachinko", "Nintendo", "Walkman"]},
 {q:"Large men. Tiny outfits. One ring.",a:"Sumo",also:"sumo wrestling",x:["Judo", "Karate", "Kendo"]},
 {q:"Five syllables, then seven, then five.",a:"Haiku",also:"",x:["Sudoku", "Manga", "Origami"]}]},
{name:"Left Speechless",qs:[
 {q:"He's trapped in a box you can't see.",a:"Mime",also:"mime artist",x:["Clown", "Juggler", "Magician"]},
 {q:"Silent film's most famous moustache.",a:"Charlie Chaplin",also:"Chaplin",x:["Buster Keaton", "Salvador Dalí", "Groucho Marx"]},
 {q:"Mr Bean's best friend, who never says a word.",a:"Teddy",also:"teddy bear",x:["Gromit", "Snoopy", "Mr Potato Head"]},
 {q:"Wallace does the talking. This dog does the work.",a:"Gromit",also:"",x:["Snoopy", "Scooby-Doo", "Pluto"]}]},
{name:"Split Decisions",qs:[
 {q:"Ross and Rachel were on one.",a:"A break",also:"break",x:["A date", "A boat", "A diet"]},
 {q:"Split one of these and stand well back.",a:"Atom",also:"an atom",x:["Banana", "Log", "Hair"]},
 {q:"He parted the Red Sea.",a:"Moses",also:"",x:["Noah", "Abraham", "Jonah"]},
 {q:"In 1990, this European country got back together.",a:"Germany",also:"",x:["Poland", "Austria", "Ireland"]}]}],
final:{name:"Animals",q:"A group of these is called a parliament.",a:"Owls",also:"owl"}},
{cats:[{name:"Seeing Double",qs:[
 {q:"Sherlock's loyal mate.",a:"Watson",also:"Doctor Watson",x:["Moriarty", "Hudson", "Hastings"]},
 {q:"Batman's sidekick.",a:"Robin",also:"",x:["Alfred", "Joker", "Falcon"]},
 {q:"Shrek's chatty travelling companion.",a:"Donkey",also:"",x:["Puss in Boots", "Gingy", "Fiona"]},
 {q:"Don Quixote's long-suffering squire.",a:"Sancho Panza",also:"Sancho",x:["Rocinante", "Passepartout", "Friar Tuck"]}]},
{name:"Starts With K",qs:[
 {q:"It's Turkish, and best after midnight.",a:"Kebab",also:"",x:["Kofta", "Kale", "Kimchi"]},
 {q:"A martial art, and the panda in the movie knows it.",a:"Kung fu",also:"",x:["Karate", "Kendo", "Krav Maga"]},
 {q:"Africa's tallest mountain.",a:"Kilimanjaro",also:"",x:["Kosciuszko", "K2", "Kenya"]},
 {q:"Blown glass and mirrors that make endless patterns.",a:"Kaleidoscope",also:"",x:["Kiln", "Kazoo", "Keystone"]}]},
{name:"Space Cadets",qs:[
 {q:"One small step for him.",a:"Neil Armstrong",also:"",x:["Buzz Aldrin", "Yuri Gagarin", "Tim Peake"]},
 {q:"It lost its planet status in 2006.",a:"Pluto",also:"",x:["Ceres", "Neptune", "Mercury"]},
 {q:"It wears the best rings in the solar system.",a:"Saturn",also:"",x:["Mars", "Venus", "Jupiter"]},
 {q:"The first living creature to orbit Earth was this animal.",a:"Dog",also:"Laika",x:["Monkey", "Cat", "Mouse"]}]},
{name:"Breakfast Club",qs:[
 {q:"Flat, stacked and covered in maple syrup.",a:"Pancakes",also:"pancake",x:["Crepes", "Crumpets", "Hash browns"]},
 {q:"Aussie toast's salty black best friend.",a:"Vegemite",also:"Marmite, Promite",x:["Nutella", "Tahini", "Molasses"]},
 {q:"The crescent-shaped French way to cover yourself in crumbs.",a:"Croissant",also:"",x:["Baguette", "Brioche", "Eclair"]},
 {q:"Poached eggs, muffin, hollandaise. Named like a traitor.",a:"Eggs Benedict",also:"Benedict",x:["Eggs Florentine", "Shakshuka", "Omelette"]}]}],
final:{name:"Alphabet",q:"The only letter that isn't in any US state's name.",a:"Q",also:"cue, queue"}},
{cats:[{name:"Farm to Fable",qs:[
 {q:"He huffed and he puffed.",a:"The Big Bad Wolf",also:"wolf",x:["Goldilocks", "The troll", "The giant"]},
 {q:"Three of these built houses. One used bricks.",a:"Pigs",also:"three little pigs",x:["Bears", "Goats", "Rabbits"]},
 {q:"It lost a race to a tortoise.",a:"Hare",also:"rabbit",x:["Fox", "Cheetah", "Horse"]},
 {q:"Killing the one that lays golden eggs is a bad business plan.",a:"Goose",also:"hen",x:["Duck", "Swan", "Ostrich"]}]},
{name:"Capital Gains",qs:[
 {q:"Spain's capital, and Real's home.",a:"Madrid",also:"",x:["Barcelona", "Seville", "Valencia"]},
 {q:"It's the capital of Argentina, and it means good airs.",a:"Buenos Aires",also:"",x:["Montevideo", "Santiago", "Lima"]},
 {q:"Kenya's capital has a national park next door.",a:"Nairobi",also:"",x:["Kampala", "Mombasa", "Lagos"]},
 {q:"Switzerland's capital. Not Zurich, not Geneva.",a:"Bern",also:"",x:["Basel", "Lucerne", "Lausanne"]}]},
{name:"Keys to Success",qs:[
 {q:"Apple's answer to Android.",a:"iPhone",also:"iOS",x:["iPad", "iPod", "MacBook"]},
 {q:"Bill Gates co-founded it in 1975.",a:"Microsoft",also:"",x:["IBM", "Apple", "Intel"]},
 {q:"It started in 2004 in a Harvard dorm.",a:"Facebook",also:"Meta",x:["Twitter", "MySpace", "LinkedIn"]},
 {q:"The little @ sign arrived in this in 1971.",a:"Email",also:"",x:["Fax", "Texting", "Telex"]}]},
{name:"Bones to Pick",qs:[
 {q:"It protects your brain from your decisions.",a:"Skull",also:"cranium",x:["Spine", "Ribs", "Jaw"]},
 {q:"The longest bone in the body.",a:"Femur",also:"thigh bone",x:["Tibia", "Humerus", "Spine"]},
 {q:"It's the medical name for your collarbone.",a:"Clavicle",also:"",x:["Scapula", "Sternum", "Patella"]},
 {q:"It's the medical name for your kneecap.",a:"Patella",also:"",x:["Clavicle", "Fibula", "Coccyx"]}]}],
final:{name:"Rivers",q:"This is the longest river in Australia.",a:"Murray",also:"Murray River"}},
{cats:[{name:"Disney Plus One",qs:[
 {q:"Her sister is Elsa.",a:"Anna",also:"",x:["Ariel", "Belle", "Moana"]},
 {q:"He married Jasmine after one carpet ride.",a:"Aladdin",also:"",x:["Prince Eric", "Flynn Rider", "Hercules"]},
 {q:"She swapped her voice for legs.",a:"Ariel",also:"The Little Mermaid",x:["Moana", "Mulan", "Belle"]},
 {q:"He's the lion with very bad uncle problems.",a:"Simba",also:"",x:["Mufasa", "Aslan", "Scar"]}]},
{name:"Ends in X",qs:[
 {q:"Cunning, red and mostly found in bins.",a:"Fox",also:"",x:["Lynx", "Ox", "Ibex"]},
 {q:"The Egyptian one lost its nose.",a:"Sphinx",also:"",x:["Phoenix", "Onyx", "Pharaoh"]},
 {q:"It rises from its own ashes.",a:"Phoenix",also:"",x:["Griffin", "Sphinx", "Dragon"]},
 {q:"Your voice box, to a doctor.",a:"Larynx",also:"",x:["Pharynx", "Thorax", "Cortex"]}]},
{name:"Flour Power",qs:[
 {q:"Italy's greatest round export.",a:"Pizza",also:"",x:["Panini", "Calzone", "Gnocchi"]},
 {q:"It's boiled, then baked, and it has a hole in it.",a:"Bagel",also:"",x:["Donut", "Pretzel", "Crumpet"]},
 {q:"Pillowy Italian dumplings made from potato.",a:"Gnocchi",also:"",x:["Ravioli", "Arancini", "Risotto"]},
 {q:"Flat Indian bread, slapped inside a tandoor.",a:"Naan",also:"",x:["Dosa", "Pappadum", "Pita"]}]},
{name:"Aussie Icons",qs:[
 {q:"It looks like a few sails parked by the harbour.",a:"Sydney Opera House",also:"Opera House",x:["Harbour Bridge", "Luna Park", "Darling Harbour"]},
 {q:"He wore a metal suit to a shootout.",a:"Ned Kelly",also:"",x:["Ben Hall", "Captain Moonlite", "Banjo Paterson"]},
 {q:"Chocolate biscuit. Bite both ends, suck up your coffee.",a:"Tim Tam",also:"",x:["Mint Slice", "Iced VoVo", "Kingston"]},
 {q:"Banjo Paterson's swagman nicked one of these.",a:"Sheep",also:"jumbuck",x:["Horse", "Billy", "Chook"]}]}],
final:{name:"Gems",q:"This gem is Australia's national gemstone.",a:"Opal",also:""}},
{cats:[{name:"Rhyme Time",qs:[
 {q:"Jack fell down and broke this.",a:"His crown",also:"crown",x:["His leg", "The pail", "His wrist"]},
 {q:"Little Miss Muffet ran from this.",a:"Spider",also:"",x:["Mouse", "Wolf", "Wasp"]},
 {q:"Three of these were blind, and had their tails cut off.",a:"Mice",also:"mouse",x:["Kittens", "Bats", "Piglets"]},
 {q:"Georgie Porgie kissed them and made them cry.",a:"Girls",also:"the girls",x:["Boys", "Frogs", "Babies"]}]},
{name:"Fear Factor",qs:[
 {q:"Claustrophobia is a fear of these.",a:"Small spaces",also:"confined spaces, enclosed spaces",x:["Heights", "Crowds", "Clowns"]},
 {q:"Acrophobia is a fear of this.",a:"Heights",also:"",x:["Spiders", "Water", "Acrobats"]},
 {q:"The film where a clown hangs out in a drain.",a:"It",also:"",x:["Saw", "Scream", "The Ring"]},
 {q:"Stephen King's hotel with terrible reviews and REDRUM.",a:"The Shining",also:"Overlook, Overlook Hotel",x:["Misery", "Carrie", "Pet Sematary"]}]},
{name:"Shell Out",qs:[
 {q:"It carries its house and leaves a slimy trail.",a:"Snail",also:"",x:["Turtle", "Clam", "Slug"]},
 {q:"An oyster's shiny way of handling irritation.",a:"Pearl",also:"a pearl",x:["Coral", "Opal", "Amber"]},
 {q:"They love sewers, pizza and ninjutsu.",a:"Ninja Turtles",also:"Teenage Mutant Ninja Turtles, turtles",x:["Crocodiles", "Rats", "Power Rangers"]},
 {q:"This crab moves into second-hand shells.",a:"Hermit crab",also:"hermit",x:["King crab", "Mud crab", "Spider crab"]}]},
{name:"On the Map",qs:[
 {q:"The Andes run down this continent.",a:"South America",also:"",x:["Africa", "Asia", "Europe"]},
 {q:"Ankara runs it. Istanbul gets the tourists.",a:"Turkey",also:"Türkiye",x:["Egypt", "Russia", "Greece"]},
 {q:"Imaginary line, zero degrees, very warm.",a:"Equator",also:"",x:["Tropic of Cancer", "Arctic Circle", "Date Line"]},
 {q:"Myanmar's old name.",a:"Burma",also:"",x:["Siam", "Ceylon", "Persia"]}]}],
final:{name:"Inventions",q:"This Scottish-born inventor is credited with the telephone.",a:"Alexander Graham Bell",also:"Bell, Graham Bell"}},
{cats:[{name:"Ice Ice Baby",qs:[
 {q:"It sank the Titanic.",a:"Iceberg",also:"",x:["Lighthouse", "Torpedo", "Whale"]},
 {q:"Sweeping is a sport here.",a:"Curling",also:"",x:["Ice hockey", "Luge", "Bobsleigh"]},
 {q:"Jamaica sent a team for this in 1988. Hollywood noticed.",a:"Bobsled",also:"bobsleigh",x:["Skiing", "Curling", "Snowboarding"]},
 {q:"It's frozen carbon dioxide, and great at parties.",a:"Dry ice",also:"",x:["Black ice", "Slush", "Permafrost"]}]},
{name:"Greek Salad",qs:[
 {q:"They flavour a martini and annoy children on pizza.",a:"Olives",also:"olive",x:["Capers", "Anchovies", "Onions"]},
 {q:"Cucumber, garlic and yoghurt, all in one dip.",a:"Tzatziki",also:"",x:["Hummus", "Tahini", "Skordalia"]},
 {q:"Layers of eggplant, mince and creamy sauce.",a:"Moussaka",also:"",x:["Spanakopita", "Pastitsio", "Dolmades"]},
 {q:"Aniseed spirit. Goes cloudy with water, so do you.",a:"Ouzo",also:"",x:["Retsina", "Metaxa", "Limoncello"]}]},
{name:"Musical Chairs",qs:[
 {q:"Strings, and you play it under your chin.",a:"Violin",also:"fiddle, viola",x:["Cello", "Harp", "Lute"]},
 {q:"Eighty-eight keys and no doors.",a:"Piano",also:"",x:["Accordion", "Harmonica", "Organ"]},
 {q:"Scotland's loudest export.",a:"Bagpipes",also:"",x:["Didgeridoo", "Trombone", "Banjo"]},
 {q:"A hollow log, a good set of lungs and no pause for breath.",a:"Didgeridoo",also:"yidaki",x:["Clapsticks", "Bullroarer", "Oboe"]}]},
{name:"Money Talks",qs:[
 {q:"He hates Christmas and heating bills.",a:"Scrooge",also:"Ebenezer Scrooge",x:["The Grinch", "Fagin", "Mr Burns"]},
 {q:"He stole from the rich and had a merry HR department.",a:"Robin Hood",also:"",x:["Dick Turpin", "Zorro", "William Tell"]},
 {q:"Monopoly's mascot famously doesn't wear this.",a:"Monocle",also:"a monocle",x:["Top hat", "Moustache", "Bow tie"]},
 {q:"The street where America's money works.",a:"Wall Street",also:"",x:["Broadway", "Fifth Avenue", "Sunset Boulevard"]}]}],
final:{name:"Oceans",q:"The world's smallest ocean.",a:"Arctic",also:"Arctic Ocean"}},
{cats:[{name:"Hero Worship",qs:[
 {q:"Bitten by a spider. Coped surprisingly well.",a:"Spider-Man",also:"Peter Parker",x:["Ant-Man", "Batman", "Venom"]},
 {q:"Don't make him angry.",a:"The Hulk",also:"Bruce Banner, Hulk",x:["Thor", "The Thing", "Wolverine"]},
 {q:"He's allergic to green rocks.",a:"Superman",also:"Clark Kent",x:["Green Lantern", "Aquaman", "The Flash"]},
 {q:"Only the worthy can lift his hammer.",a:"Thor",also:"four, tore, Thaw",x:["Odin", "Loki", "Captain America"]}]},
{name:"Starts With Z",qs:[
 {q:"A horse in pyjamas.",a:"Zebra",also:"",x:["Zebu", "Zorilla", "Zonkey"]},
 {q:"A capital Z carved with a sword was his signature.",a:"Zorro",also:"",x:["Zeus", "Zoolander", "Zapata"]},
 {q:"The green vegetable that keeps pretending to be pasta.",a:"Zucchini",also:"courgette",x:["Zest", "Zatar", "Ziti"]},
 {q:"A German airship, or a band with Led in front.",a:"Zeppelin",also:"Led Zeppelin",x:["Zodiac", "Zebedee", "Zenith"]}]},
{name:"Science Fair",qs:[
 {q:"H2O, to its friends.",a:"Water",also:"",x:["Salt", "Helium", "Peroxide"]},
 {q:"It makes balloons float and voices squeaky.",a:"Helium",also:"",x:["Hydrogen", "Oxygen", "Neon"]},
 {q:"Opposites attract if you're one of these.",a:"Magnet",also:"magnets",x:["Battery", "Mirror", "Prism"]},
 {q:"Pure water scores a seven on this scale.",a:"pH",also:"pH scale",x:["Richter", "Kelvin", "Decibel"]}]},
{name:"Legal Eagles",qs:[
 {q:"You have the right to remain this.",a:"Silent",also:"silence",x:["Innocent", "Seated", "Calm"]},
 {q:"Twelve strangers who decide your fate.",a:"Jury",also:"a jury",x:["Witnesses", "Lawyers", "Judges"]},
 {q:"Judges in Britain and Australia may still wear this on their heads.",a:"Wig",also:"a wig",x:["Crown", "Top hat", "Turban"]},
 {q:"Lying, but in front of a judge.",a:"Perjury",also:"",x:["Libel", "Larceny", "Treason"]}]}],
final:{name:"Explorers",q:"The Italian who sailed for Spain in 1492.",a:"Christopher Columbus",also:"Columbus"}},
{cats:[{name:"Shaken, Not Stirred",qs:[
 {q:"Rum, mint, lime and one annoyed bartender.",a:"Mojito",also:"",x:["Margarita", "Daiquiri", "Caipirinha"]},
 {q:"Tequila with a salty rim.",a:"Margarita",also:"",x:["Mojito", "Cosmopolitan", "Martini"]},
 {q:"It's tomato juice, vodka and regret.",a:"Bloody Mary",also:"",x:["Screwdriver", "Tequila Sunrise", "Negroni"]},
 {q:"Gin, Campari, vermouth and a strong opinion.",a:"Negroni",also:"",x:["Manhattan", "Aperol Spritz", "Old Fashioned"]}]},
{name:"Game On",qs:[
 {q:"He's a plumber who mostly jumps on turtles.",a:"Mario",also:"Super Mario",x:["Luigi", "Sonic", "Wario"]},
 {q:"Get the long one or it's all over.",a:"Tetris",also:"",x:["Pac-Man", "Snake", "Pong"]},
 {q:"He eats dots and runs from ghosts.",a:"Pac-Man",also:"",x:["Kirby", "Mario", "Donkey Kong"]},
 {q:"Gotta catch 'em all.",a:"Pokémon",also:"Pokemon",x:["Digimon", "Zelda", "Minecraft"]}]},
{name:"Under the Sea",qs:[
 {q:"It has five arms and isn't a fish.",a:"Starfish",also:"sea star",x:["Octopus", "Squid", "Jellyfish"]},
 {q:"Dads do the pregnancy here.",a:"Seahorse",also:"sea dragon, pipefish",x:["Dolphin", "Stingray", "Eel"]},
 {q:"It looks like a unicorn joined the whales.",a:"Narwhal",also:"",x:["Beluga", "Orca", "Swordfish"]},
 {q:"The world's largest fish. It isn't a whale.",a:"Whale shark",also:"",x:["Great white", "Tuna", "Manta ray"]}]},
{name:"Old Flames",qs:[
 {q:"Antony's Egyptian other half.",a:"Cleopatra",also:"",x:["Nefertiti", "Isis", "Helen"]},
 {q:"Her face launched a thousand ships.",a:"Helen of Troy",also:"Helen",x:["Athena", "Aphrodite", "Penelope"]},
 {q:"Lennon's other half, blamed for everything.",a:"Yoko Ono",also:"Yoko",x:["Linda McCartney", "Cynthia", "Pattie Boyd"]},
 {q:"Napoleon wrote her some very steamy letters.",a:"Josephine",also:"",x:["Marie Antoinette", "Desiree", "Juliette"]}]}],
final:{name:"Planets",q:"The only planet that spins on its side.",a:"Uranus",also:""}},
{cats:[{name:"Nice Threads",qs:[
 {q:"Blue, tough and invented for miners.",a:"Jeans",also:"denim",x:["Overalls", "Flannel", "Corduroy"]},
 {q:"Worms make this. Yes, really.",a:"Silk",also:"",x:["Cotton", "Linen", "Velvet"]},
 {q:"Aussie boots for winter, or for the servo.",a:"Ugg boots",also:"uggs",x:["Blundstones", "Gumboots", "Thongs"]},
 {q:"Marilyn wore this perfume to bed, and it has a number.",a:"Chanel No. 5",also:"Chanel, number five",x:["Dior", "Opium", "Poison"]}]},
{name:"Ends in Ology",qs:[
 {q:"The study of life.",a:"Biology",also:"",x:["Geology", "Theology", "Ecology"]},
 {q:"The study of earthquakes.",a:"Seismology",also:"",x:["Geology", "Meteorology", "Volcanology"]},
 {q:"The study of insects.",a:"Entomology",also:"",x:["Etymology", "Ornithology", "Zoology"]},
 {q:"The study of where words come from.",a:"Etymology",also:"",x:["Entomology", "Anthropology", "Phonology"]}]},
{name:"Play School",qs:[
 {q:"Ready or not, here I come.",a:"Hide and seek",also:"",x:["Tag", "Bullrush", "Hopscotch"]},
 {q:"Paper beats this.",a:"Rock",also:"",x:["Scissors", "Lizard", "Glue"]},
 {q:"Duck, duck, this.",a:"Goose",also:"",x:["Swan", "Chicken", "Duck"]},
 {q:"It has squares, a rock and a lot of hopping.",a:"Hopscotch",also:"",x:["Elastics", "Marbles", "Handball"]}]},
{name:"Cold War Kids",qs:[
 {q:"It went up in 1961 and came down in 1989.",a:"Berlin Wall",also:"",x:["Iron Curtain", "Checkpoint Charlie", "The Kremlin"]},
 {q:"The first satellite. It beeped a lot.",a:"Sputnik",also:"",x:["Apollo", "Hubble", "Vostok"]},
 {q:"Kennedy and Khrushchev nearly went to war over this island.",a:"Cuba",also:"",x:["Taiwan", "Malta", "Hawaii"]},
 {q:"Russia's secret police, in three letters.",a:"KGB",also:"",x:["CIA", "FBI", "MI6"]}]}],
final:{name:"Trees",q:"The world's tallest trees.",a:"Redwoods",also:"redwood, coast redwood, sequoia"}},
{cats:[{name:"Bird Brains",qs:[
 {q:"It sees everything at night and judges you.",a:"Owl",also:"",x:["Bat", "Crow", "Hawk"]},
 {q:"The world's biggest bird, and it can't fly.",a:"Ostrich",also:"",x:["Emu", "Albatross", "Condor"]},
 {q:"It gets its pink from its dinner.",a:"Flamingo",also:"",x:["Galah", "Spoonbill", "Parrot"]},
 {q:"This extinct bird is a byword for dead.",a:"Dodo",also:"",x:["Moa", "Raven", "Archaeopteryx"]}]},
{name:"Oscar Worthy",qs:[
 {q:"Life is like a box of chocolates to him.",a:"Forrest Gump",also:"",x:["Willy Wonka", "Rocky", "Rain Man"]},
 {q:"An offer he can't refuse comes from this film.",a:"The Godfather",also:"Godfather",x:["Scarface", "Goodfellas", "Casino"]},
 {q:"Blue people, ten feet tall, billions at the box office.",a:"Avatar",also:"",x:["Smurfs", "Aquaman", "Dune"]},
 {q:"Robin Williams played this nanny.",a:"Mrs Doubtfire",also:"",x:["Mary Poppins", "Nanny McPhee", "Tootsie"]}]},
{name:"Spice Rack",qs:[
 {q:"The Spice Girl who wore a Union Jack dress.",a:"Ginger",also:"Ginger Spice, Geri",x:["Posh", "Sporty", "Scary"]},
 {q:"Yellow, Indian and will stain everything you love.",a:"Turmeric",also:"",x:["Cumin", "Ginger", "Mustard"]},
 {q:"Curly bark that belongs on donuts.",a:"Cinnamon",also:"",x:["Nutmeg", "Cloves", "Vanilla"]},
 {q:"It makes you sneeze in every cartoon.",a:"Pepper",also:"black pepper",x:["Chilli", "Paprika", "Salt"]}]},
{name:"Weather Permitting",qs:[
 {q:"It's raining these two animals.",a:"Cats and dogs",also:"",x:["Frogs and fish", "Ducks and geese", "Cows and pigs"]},
 {q:"Dorothy's ride to Oz.",a:"Tornado",also:"twister, cyclone",x:["Hurricane", "Balloon", "Rainbow"]},
 {q:"The calmest part of a cyclone.",a:"The eye",also:"eye",x:["The wall", "The tail", "The edge"]},
 {q:"Every one of these is meant to be unique.",a:"Snowflake",also:"snowflakes",x:["Raindrop", "Hailstone", "Cloud"]}]}],
final:{name:"Painters",q:"The Spanish co-founder of Cubism.",a:"Pablo Picasso",also:"Picasso"}},
{cats:[{name:"Size Matters",qs:[
 {q:"The world's smallest country.",a:"Vatican City",also:"the Vatican",x:["Monaco", "San Marino", "Malta"]},
 {q:"The tallest animal alive.",a:"Giraffe",also:"",x:["Elephant", "Ostrich", "Camel"]},
 {q:"The tallest building in the world is in this city.",a:"Dubai",also:"",x:["Shanghai", "New York", "Kuala Lumpur"]},
 {q:"The largest hot desert on Earth.",a:"Sahara",also:"",x:["Gobi", "Simpson", "Kalahari"]}]},
{name:"Starts With V",qs:[
 {q:"Garlic, daylight and stakes ruin his night.",a:"Vampire",also:"",x:["Vulture", "Villain", "Viking"]},
 {q:"It doesn't eat meat, eggs or cheese, and will mention it.",a:"Vegan",also:"",x:["Vegetarian", "Vet", "Viper"]},
 {q:"Their best mate is wooden, and they do both voices.",a:"Ventriloquist",also:"",x:["Violinist", "Vaudeville", "Valet"]},
 {q:"The Roman goddess of love.",a:"Venus",also:"",x:["Vesta", "Victoria", "Valkyrie"]}]},
{name:"True Colours",qs:[
 {q:"Mix red and white.",a:"Pink",also:"",x:["Orange", "Peach", "Maroon"]},
 {q:"Jealousy's colour.",a:"Green",also:"",x:["Red", "Yellow", "Blue"]},
 {q:"Actual colour of a plane's black box.",a:"Orange",also:"",x:["Black", "Yellow", "Red"]},
 {q:"A lobster's blood can be this colour.",a:"Blue",also:"",x:["Red", "Green", "Purple"]}]},
{name:"Rest in Pieces",qs:[
 {q:"The ancient Egyptians wrapped these up.",a:"Mummies",also:"mummy",x:["Zombies", "Statues", "Cats"]},
 {q:"Dr Frankenstein made one from spare parts.",a:"Monster",also:"the monster, Frankenstein's monster",x:["Robot", "Vampire", "Clone"]},
 {q:"All the king's horses couldn't fix him.",a:"Humpty Dumpty",also:"",x:["Jack Sprat", "Old King Cole", "Little Boy Blue"]},
 {q:"The Venus de Milo is missing these.",a:"Arms",also:"her arms",x:["Legs", "Head", "Eyes"]}]}],
final:{name:"Poets",q:"The bush poet on our ten dollar note.",a:"Banjo Paterson",also:"Paterson, Mary Gilmore"}}];
/* Round two. Harder boards, worth double. No finals here: the final comes from the round one board */
const HARD=[
[{name:"Extinct and Loving It",qs:[
 {q:"Its teeth were the size of bananas.",a:"Tyrannosaurus rex",also:"T. rex",x:["Velociraptor", "Stegosaurus", "Brontosaurus"]},
 {q:"Woolly, tusked and still around when the pyramids went up.",a:"Mammoth",also:"woolly mammoth",x:["Woolly rhino", "Bison", "Sabre-tooth"]},
 {q:"The last known one died in Hobart in 1936.",a:"Tasmanian tiger",also:"thylacine",x:["Tasmanian devil", "Tasmanian emu", "Giant wombat"]},
 {q:"New Zealand's giant flightless bird, eaten into history.",a:"Moa",also:"",x:["Kakapo", "Dodo", "Kea"]}]},
{name:"Element of Surprise",qs:[
 {q:"It's Na on the periodic table.",a:"Sodium",also:"",x:["Nitrogen", "Nickel", "Neon"]},
 {q:"Bananas are full of it, and its symbol is K.",a:"Potassium",also:"",x:["Krypton", "Calcium", "Phosphorus"]},
 {q:"It's Pb, and it used to be in paint and petrol.",a:"Lead",also:"",x:["Platinum", "Tin", "Zinc"]},
 {q:"Marie Curie named it after her homeland.",a:"Polonium",also:"",x:["Francium", "Germanium", "Radium"]}]},
{name:"Borrowed Words",qs:[
 {q:"German for a garden full of children.",a:"Kindergarten",also:"",x:["Biergarten", "Wunderkind", "Doppelganger"]},
 {q:"Finland's gift to sweaty people everywhere.",a:"Sauna",also:"",x:["Spa", "Fjord", "Hygge"]},
 {q:"Swahili for journey. Bring binoculars.",a:"Safari",also:"",x:["Bongo", "Jumbo", "Serengeti"]},
 {q:"Enjoying someone else's bad day, in German.",a:"Schadenfreude",also:"",x:["Zeitgeist", "Angst", "Wanderlust"]}]},
{name:"Paint Job",qs:[
 {q:"He painted melting clocks.",a:"Salvador Dalí",also:"Dali",x:["Pablo Picasso", "René Magritte", "Joan Miró"]},
 {q:"Soup cans made him famous.",a:"Andy Warhol",also:"Warhol",x:["Roy Lichtenstein", "Keith Haring", "Banksy"]},
 {q:"He painted his own water lilies for about 30 years.",a:"Claude Monet",also:"Monet",x:["Édouard Manet", "Renoir", "Degas"]},
 {q:"He dripped Blue Poles, and Canberra paid a fortune for it.",a:"Jackson Pollock",also:"Pollock",x:["Mark Rothko", "Sidney Nolan", "Brett Whiteley"]}]}],
[{name:"Lost Empires",qs:[
 {q:"Genghis Khan's family business.",a:"Mongol Empire",also:"Mongol, Mongols",x:["Ming Dynasty", "Persian Empire", "Russian Empire"]},
 {q:"They built Machu Picchu.",a:"The Incas",also:"Inca",x:["The Aztecs", "The Maya", "The Olmecs"]},
 {q:"Sultans ran it for six centuries, until 1922.",a:"Ottoman Empire",also:"Ottoman, Ottomans",x:["Persian Empire", "Byzantine Empire", "Mughal Empire"]},
 {q:"Its capital was Tenochtitlan.",a:"Aztec Empire",also:"Aztec, Aztecs",x:["Maya", "Inca Empire", "Toltec"]}]},
{name:"Body Language",qs:[
 {q:"Doctors call it the trachea.",a:"Windpipe",also:"",x:["Gullet", "Tonsils", "Voice box"]},
 {q:"It makes your insulin.",a:"Pancreas",also:"",x:["Liver", "Spleen", "Thyroid"]},
 {q:"The joint where the humerus meets the ulna.",a:"Elbow",also:"",x:["Shoulder", "Wrist", "Knee"]},
 {q:"This throat bone isn't joined to any other bone.",a:"Hyoid",also:"",x:["Larynx", "Atlas", "Mandible"]}]},
{name:"Second Fiddle",qs:[
 {q:"The second person on the Moon.",a:"Buzz Aldrin",also:"Aldrin",x:["Michael Collins", "John Glenn", "Pete Conrad"]},
 {q:"The second-largest country on Earth.",a:"Canada",also:"",x:["China", "United States", "Brazil"]},
 {q:"The second-highest mountain.",a:"K2",also:"",x:["Kangchenjunga", "Lhotse", "Makalu"]},
 {q:"The second book of the Bible.",a:"Exodus",also:"",x:["Leviticus", "Numbers", "Psalms"]}]},
{name:"Name That Novel",qs:[
 {q:"Jay throws huge parties and hopes Daisy turns up.",a:"The Great Gatsby",also:"Gatsby",x:["The Sun Also Rises", "On the Road", "Brideshead Revisited"]},
 {q:"Scout's dad defends an innocent man.",a:"To Kill a Mockingbird",also:"",x:["Of Mice and Men", "The Colour Purple", "Beloved"]},
 {q:"Holden Caulfield thinks you're a phony.",a:"The Catcher in the Rye",also:"Catcher in the Rye",x:["The Outsiders", "Rebecca", "Franny and Zooey"]},
 {q:"Books are banned, and firemen start the fires.",a:"Fahrenheit 451",also:"",x:["Brave New World", "The Handmaid's Tale", "Nineteen Eighty-Four"]}]}],
[{name:"Strait Talk",qs:[
 {q:"Choppy water between Victoria and Tasmania.",a:"Bass Strait",also:"",x:["Cook Strait", "Torres Strait", "Sunda Strait"]},
 {q:"It opened in 1869 and saved a trip around Africa.",a:"Suez Canal",also:"Suez",x:["Panama Canal", "Corinth Canal", "Kiel Canal"]},
 {q:"It separates Queensland from Papua New Guinea.",a:"Torres Strait",also:"",x:["Bass Strait", "Cook Strait", "Strait of Malacca"]},
 {q:"This strait runs right through Istanbul.",a:"Bosphorus",also:"Bosporus",x:["Dardanelles", "Hormuz", "Gibraltar"]}]},
{name:"Heads of State",qs:[
 {q:"He crowned himself Emperor of the French.",a:"Napoleon",also:"Napoleon Bonaparte",x:["Louis the Sixteenth", "Charlemagne", "Robespierre"]},
 {q:"Russia's last tsar.",a:"Nicholas the Second",also:"Tsar Nicholas",x:["Ivan the Terrible", "Peter the Great", "Alexander the Third"]},
 {q:"He supposedly wanted to make his horse a consul.",a:"Caligula",also:"",x:["Nero", "Claudius", "Commodus"]},
 {q:"England's nine-day queen.",a:"Lady Jane Grey",also:"Jane Grey",x:["Anne Boleyn", "Mary Tudor", "Jane Seymour"]}]},
{name:"Note to Self",qs:[
 {q:"Singing with no instruments to hide behind.",a:"A cappella",also:"",x:["Falsetto", "Legato", "Karaoke"]},
 {q:"The highest female singing voice.",a:"Soprano",also:"",x:["Alto", "Mezzo-soprano", "Contralto"]},
 {q:"In music, gradually getting louder.",a:"Crescendo",also:"",x:["Allegro", "Fortissimo", "Diminuendo"]},
 {q:"In music, short, sharp, separate notes.",a:"Staccato",also:"",x:["Legato", "Vibrato", "Largo"]}]},
{name:"Liquid Assets",qs:[
 {q:"Juniper berries give it its flavour.",a:"Gin",also:"",x:["Vodka", "Rum", "Tequila"]},
 {q:"Japan's rice wine.",a:"Sake",also:"",x:["Soju", "Umeshu", "Mirin"]},
 {q:"Honey, water, yeast and a Viking.",a:"Mead",also:"",x:["Cider", "Ale", "Aquavit"]},
 {q:"Tequila's smoky cousin.",a:"Mezcal",also:"",x:["Pisco", "Cachaça", "Grappa"]}]}],
[{name:"Myth Management",qs:[
 {q:"Thor's dad.",a:"Odin",also:"",x:["Loki", "Balder", "Freyr"]},
 {q:"She opened the one thing she was told not to.",a:"Pandora",also:"",x:["Persephone", "Hera", "Circe"]},
 {q:"His trip home from Troy took ten years.",a:"Odysseus",also:"Ulysses",x:["Jason", "Theseus", "Agamemnon"]},
 {q:"Three heads, one job: guard the underworld.",a:"Cerberus",also:"",x:["Hydra", "Chimera", "Minotaur"]}]},
{name:"Look Up",qs:[
 {q:"The galaxy you're sitting in.",a:"Milky Way",also:"",x:["Andromeda", "Whirlpool", "Sombrero"]},
 {q:"Halley's is due back in 2061.",a:"Comet",also:"Halley's Comet",x:["Asteroid", "Eclipse", "Satellite"]},
 {q:"Not even light can leave.",a:"Black hole",also:"",x:["Supernova", "Neutron star", "Red giant"]},
 {q:"The biggest moon in the solar system.",a:"Ganymede",also:"",x:["Europa", "Titan", "Io"]}]},
{name:"Partners in Crime",qs:[
 {q:"San Francisco's island prison.",a:"Alcatraz",also:"",x:["Rikers Island", "San Quentin", "Sing Sing"]},
 {q:"They finally got Al Capone for this.",a:"Tax evasion",also:"tax, taxes",x:["Bootlegging", "Murder", "Gambling"]},
 {q:"In 1911, a thief walked out of the Louvre with her.",a:"Mona Lisa",also:"",x:["Venus de Milo", "Whistler's Mother", "The Birth of Venus"]},
 {q:"Agatha Christie's fussy Belgian.",a:"Hercule Poirot",also:"Poirot",x:["Tintin", "Maigret", "Inspector Clouseau"]}]},
{name:"Small Talk",qs:[
 {q:"The smallest continent.",a:"Australia",also:"Oceania",x:["Europe", "Antarctica", "South America"]},
 {q:"The smallest US state.",a:"Rhode Island",also:"",x:["Delaware", "Connecticut", "Vermont"]},
 {q:"The smallest prime number.",a:"Two",also:"2",x:["One", "Three", "Zero"]},
 {q:"The smallest bird in the world is a kind of this.",a:"Hummingbird",also:"bee hummingbird",x:["Wren", "Finch", "Sparrow"]}]}],
[{name:"Grand Designs",qs:[
 {q:"Athena's temple, high above Athens.",a:"The Parthenon",also:"Parthenon",x:["The Pantheon", "Temple of Zeus", "The Colosseum"]},
 {q:"Barcelona's favourite architect.",a:"Gaudí",also:"Antoni Gaudi",x:["Picasso", "Miró", "Calatrava"]},
 {q:"An ancient Roman temple with a hole in its roof.",a:"The Pantheon",also:"Pantheon",x:["The Parthenon", "The Colosseum", "Circus Maximus"]},
 {q:"The Dane who designed the Sydney Opera House.",a:"Jørn Utzon",also:"Utzon, Jorn Utzon",x:["Harry Seidler", "Arne Jacobsen", "Walter Burley Griffin"]}]},
{name:"Animal Instincts",qs:[
 {q:"Equine means like one of these.",a:"Horse",also:"horses",x:["Eel", "Donkey", "Goat"]},
 {q:"Bovine means like one of these.",a:"Cow",also:"cows, cattle",x:["Sheep", "Pig", "Boar"]},
 {q:"Porcine means like one of these.",a:"Pig",also:"pigs",x:["Porcupine", "Goat", "Deer"]},
 {q:"Vulpine means like one of these.",a:"Fox",also:"foxes",x:["Wolf", "Vulture", "Weasel"]}]},
{name:"Year We Go Again",qs:[
 {q:"The year humans first walked on the Moon.",a:"1969",also:"",x:["1965", "1971", "1959"]},
 {q:"The year the Titanic sank.",a:"1912",also:"",x:["1905", "1914", "1920"]},
 {q:"The year of Australian Federation.",a:"1901",also:"",x:["1788", "1888", "1915"]},
 {q:"The year the French Revolution kicked off.",a:"1789",also:"",x:["1776", "1815", "1804"]}]},
{name:"Lights, Camera, Accent",qs:[
 {q:"The American behind Pulp Fiction and Kill Bill.",a:"Quentin Tarantino",also:"Tarantino",x:["Martin Scorsese", "Spike Lee", "David Lynch"]},
 {q:"The Kiwi behind The Lord of the Rings films.",a:"Peter Jackson",also:"",x:["Taika Waititi", "Jane Campion", "Sam Neill"]},
 {q:"The Aussie behind Moulin Rouge and Elvis.",a:"Baz Luhrmann",also:"",x:["Peter Weir", "Hugh Jackman", "Phillip Noyce"]},
 {q:"The Aussie behind Mad Max, and also Happy Feet.",a:"George Miller",also:"",x:["Peter Weir", "Mel Gibson", "Bruce Beresford"]}]}],
[{name:"Rock Stars",qs:[
 {q:"A volcanic rock so light it floats.",a:"Pumice",also:"",x:["Basalt", "Granite", "Slate"]},
 {q:"Stalactites hang down. These grow up.",a:"Stalagmites",also:"stalagmite",x:["Columns", "Geysers", "Fossils"]},
 {q:"Marble starts life as this rock.",a:"Limestone",also:"",x:["Sandstone", "Granite", "Shale"]},
 {q:"Black volcanic glass, sharp enough for surgery.",a:"Obsidian",also:"",x:["Onyx", "Jet", "Flint"]}]},
{name:"World on a Plate",qs:[
 {q:"Korea's fiery fermented cabbage.",a:"Kimchi",also:"",x:["Bulgogi", "Bibimbap", "Sauerkraut"]},
 {q:"Spain's saffron rice, from Valencia.",a:"Paella",also:"",x:["Risotto", "Pilaf", "Jambalaya"]},
 {q:"Scotland's reason to be vegetarian.",a:"Haggis",also:"",x:["Shortbread", "Porridge", "Pasty"]},
 {q:"Peru's raw fish, cooked by lime juice.",a:"Ceviche",also:"",x:["Sashimi", "Poke", "Gravlax"]}]},
{name:"Peace Offerings",qs:[
 {q:"He won the Nobel in his first year as US president.",a:"Barack Obama",also:"Obama",x:["Jimmy Carter", "Bill Clinton", "Joe Biden"]},
 {q:"She won the Nobel at just 17.",a:"Malala Yousafzai",also:"Malala",x:["Greta Thunberg", "Anne Frank", "Aung San Suu Kyi"]},
 {q:"He marched for salt and never won the Nobel.",a:"Mahatma Gandhi",also:"Gandhi",x:["Nelson Mandela", "Nehru", "Desmond Tutu"]},
 {q:"This Polish union leader won, then became president.",a:"Lech Wałęsa",also:"Lech Walesa, Walesa",x:["Václav Havel", "Gorbachev", "Karol Wojtyla"]}]},
{name:"Ends in Stan",qs:[
 {q:"Its capital is Kabul.",a:"Afghanistan",also:"",x:["Pakistan", "Tajikistan", "Uzbekistan"]},
 {q:"Borat says he's from here.",a:"Kazakhstan",also:"",x:["Uzbekistan", "Kyrgyzstan", "Turkmenistan"]},
 {q:"Islamabad is its capital.",a:"Pakistan",also:"",x:["Afghanistan", "Kazakhstan", "Turkmenistan"]},
 {q:"The old Silk Road city of Samarkand is here.",a:"Uzbekistan",also:"",x:["Tajikistan", "Kyrgyzstan", "Pakistan"]}]}],
[{name:"Fighting Words",qs:[
 {q:"Gallipoli is in this modern country.",a:"Turkey",also:"Türkiye",x:["Greece", "Egypt", "Cyprus"]},
 {q:"The D-Day beaches are in this part of France.",a:"Normandy",also:"",x:["Brittany", "Provence", "Burgundy"]},
 {q:"In 1066, William won this battle.",a:"Hastings",also:"Battle of Hastings",x:["Agincourt", "Bosworth", "Stamford Bridge"]},
 {q:"It lasted 116 years, then got rounded down.",a:"Hundred Years' War",also:"The Hundred Years War",x:["Thirty Years' War", "Crimean War", "War of the Roses"]}]},
{name:"Deep Thinkers",qs:[
 {q:"He thought, therefore he was.",a:"Descartes",also:"Rene Descartes",x:["Kant", "Hume", "Plato"]},
 {q:"Athens put him on trial for asking too many questions.",a:"Socrates",also:"",x:["Plato", "Diogenes", "Homer"]},
 {q:"He tutored Alexander the Great.",a:"Aristotle",also:"",x:["Plato", "Socrates", "Epicurus"]},
 {q:"God is dead, said this man with a huge moustache.",a:"Nietzsche",also:"Friedrich Nietzsche",x:["Karl Marx", "Freud", "Sartre"]}]},
{name:"Tree's Company",qs:[
 {q:"Acorns have big plans to become this.",a:"Oak",also:"oak tree",x:["Elm", "Ash", "Maple"]},
 {q:"Koalas eat almost nothing else.",a:"Eucalyptus",also:"gum leaves, gum tree",x:["Wattle", "Banksia", "Bamboo"]},
 {q:"Aspirin's story starts with this tree's bark.",a:"Willow",also:"",x:["Birch", "Pine", "Cedar"]},
 {q:"The golden one is Australia's national flower.",a:"Wattle",also:"golden wattle",x:["Waratah", "Bottlebrush", "Banksia"]}]},
{name:"Company Gossip",qs:[
 {q:"Three stripes, and a family feud with Puma.",a:"Adidas",also:"",x:["Nike", "Reebok", "Fila"]},
 {q:"Its first logo showed Newton under a tree.",a:"Apple",also:"",x:["Microsoft", "IBM", "Penguin"]},
 {q:"Its name is a misspelling of a one with 100 zeros.",a:"Google",also:"googol",x:["Yahoo", "Oracle", "Intel"]},
 {q:"It went from Finnish paper mill to unbreakable phones.",a:"Nokia",also:"",x:["Ericsson", "Motorola", "Siemens"]}]}],
[{name:"Just Deserts",qs:[
 {q:"The driest continent, despite all that ice.",a:"Antarctica",also:"",x:["Australia", "Africa", "Asia"]},
 {q:"China and Mongolia share this one.",a:"Gobi",also:"Gobi Desert",x:["Thar", "Kalahari", "Karakum"]},
 {q:"Las Vegas was built in this one.",a:"Mojave",also:"Mojave Desert",x:["Sonoran", "Painted Desert", "Sahara"]},
 {q:"Chile's desert, where some spots almost never see rain.",a:"Atacama",also:"Atacama Desert",x:["Patagonia", "Negev", "Namib"]}]},
{name:"Face the Music",qs:[
 {q:"Bob Marley's gift to the world.",a:"Reggae",also:"",x:["Ska", "Calypso", "Salsa"]},
 {q:"New Orleans gave us this kind of music.",a:"Jazz",also:"",x:["Country", "Disco", "Soul"]},
 {q:"Louis Armstrong's main instrument.",a:"Trumpet",also:"cornet",x:["Saxophone", "Trombone", "Clarinet"]},
 {q:"Tchaikovsky's Christmas ballet.",a:"The Nutcracker",also:"Nutcracker",x:["Swan Lake", "Giselle", "Coppélia"]}]},
{name:"Measure Twice",qs:[
 {q:"Ships and planes clock their speed in these.",a:"Knots",also:"knot",x:["Furlongs", "Leagues", "Anchors"]},
 {q:"Horses are measured in these.",a:"Hands",also:"hand",x:["Feet", "Hooves", "Paces"]},
 {q:"Diamonds are weighed in these.",a:"Carats",also:"carat",x:["Grams", "Ounces", "Grains"]},
 {q:"Sailors once measured water depth in these.",a:"Fathoms",also:"fathom",x:["Knots", "Furlongs", "Cubits"]}]},
{name:"Group Chat",qs:[
 {q:"It's a pride of these.",a:"Lions",also:"lion",x:["Tigers", "Bears", "Wolves"]},
 {q:"It's a pod of these.",a:"Whales",also:"dolphins, orcas",x:["Sharks", "Penguins", "Crabs"]},
 {q:"It's a tower of these.",a:"Giraffes",also:"giraffe",x:["Elephants", "Camels", "Flamingos"]},
 {q:"It's a crash of these.",a:"Rhinos",also:"rhinoceroses, rhino",x:["Hippos", "Buffalo", "Moose"]}]}],
[{name:"Star Signs",qs:[
 {q:"The zodiac's twins.",a:"Gemini",also:"",x:["Pisces", "Libra", "Taurus"]},
 {q:"The zodiac's scales.",a:"Libra",also:"",x:["Virgo", "Gemini", "Aries"]},
 {q:"The zodiac's water carrier.",a:"Aquarius",also:"",x:["Pisces", "Cancer", "Scorpio"]},
 {q:"The zodiac's goat with a fish tail.",a:"Capricorn",also:"",x:["Aries", "Taurus", "Sagittarius"]}]},
{name:"Laying Down the Law",qs:[
 {q:"Anything that can go wrong, will.",a:"Murphy's Law",also:"Murphy",x:["Moore's Law", "Newton's Law", "Parkinson's Law"]},
 {q:"E equals mc squared.",a:"Einstein",also:"Albert Einstein, relativity",x:["Newton", "Hawking", "Bohr"]},
 {q:"A squared plus B squared, and so on.",a:"Pythagoras",also:"Pythagoras' theorem, Pythagorean theorem",x:["Euclid", "Fermat", "Archimedes"]},
 {q:"He put a cat in a box, but only in theory.",a:"Schrödinger",also:"Schrodinger",x:["Pavlov", "Heisenberg", "Planck"]}]},
{name:"Stage Left",qs:[
 {q:"He haunts a Paris theatre in half a mask.",a:"The Phantom of the Opera",also:"Phantom",x:["Sweeney Todd", "The Beast", "Quasimodo"]},
 {q:"The Von Trapps sing their way out of Austria.",a:"The Sound of Music",also:"Sound of Music",x:["Mary Poppins", "Cabaret", "Oklahoma"]},
 {q:"A loaf of bread ruins Jean Valjean's life.",a:"Les Misérables",also:"Les Mis",x:["Oliver", "Evita", "Miss Saigon"]},
 {q:"T. S. Eliot's poems, now with leotards and whiskers.",a:"Cats",also:"",x:["Wicked", "Hairspray", "Starlight Express"]}]},
{name:"Fruit and Nut Case",qs:[
 {q:"Dry a plum and you get this.",a:"Prune",also:"prunes",x:["Raisin", "Date", "Sultana"]},
 {q:"Dry a grape and you get one of these.",a:"Raisin",also:"sultana, currant",x:["Prune", "Date", "Fig"]},
 {q:"It used to be called the Chinese gooseberry.",a:"Kiwifruit",also:"kiwi",x:["Lychee", "Starfruit", "Guava"]},
 {q:"This Aussie native nut took over Hawaii.",a:"Macadamia",also:"",x:["Cashew", "Pecan", "Pistachio"]}]}],
[{name:"Mind Your Language",qs:[
 {q:"Brazil's main language.",a:"Portuguese",also:"",x:["Spanish", "Brazilian", "Italian"]},
 {q:"Egypt's official language.",a:"Arabic",also:"",x:["Egyptian", "French", "Persian"]},
 {q:"It went from ancient texts to Israel's everyday language.",a:"Hebrew",also:"",x:["Yiddish", "Latin", "Greek"]},
 {q:"Jesus probably chatted in this.",a:"Aramaic",also:"",x:["Latin", "Persian", "Coptic"]}]},
{name:"Bad Company",qs:[
 {q:"He's Luke's father.",a:"Darth Vader",also:"Anakin Skywalker, Vader",x:["Obi-Wan Kenobi", "Palpatine", "Han Solo"]},
 {q:"She saw Dalmatians and thought coat.",a:"Cruella de Vil",also:"Cruella",x:["Ursula", "Maleficent", "The Evil Queen"]},
 {q:"Voldemort's real name.",a:"Tom Riddle",also:"Tom, Tom Marvolo Riddle",x:["Severus Snape", "Lucius Malfoy", "Sirius Black"]},
 {q:"He likes fava beans and a nice chianti.",a:"Hannibal Lecter",also:"Hannibal",x:["Norman Bates", "Tony Soprano", "Patrick Bateman"]}]},
{name:"Flag Day",qs:[
 {q:"It's the red circle on Japan's flag.",a:"The Sun",also:"sun",x:["The Moon", "A cherry", "Mars"]},
 {q:"There's a red dragon on this one.",a:"Wales",also:"",x:["Bhutan", "China", "Vietnam"]},
 {q:"There's a cedar tree on this one.",a:"Lebanon",also:"",x:["Israel", "Syria", "Jordan"]},
 {q:"There's a rifle on this African country's flag.",a:"Mozambique",also:"",x:["Angola", "Kenya", "Zimbabwe"]}]},
{name:"Doctor's Orders",qs:[
 {q:"Alexander Fleming found it in a mouldy dish.",a:"Penicillin",also:"",x:["Insulin", "Aspirin", "Morphine"]},
 {q:"Type 1 diabetics need to take this hormone.",a:"Insulin",also:"",x:["Adrenaline", "Cortisol", "Melatonin"]},
 {q:"Doctors still talk about this ancient Greek's oath.",a:"Hippocrates",also:"Hippocratic",x:["Galen", "Euclid", "Herodotus"]},
 {q:"Vitamin C's chemical name.",a:"Ascorbic acid",also:"",x:["Citric acid", "Folic acid", "Lactic acid"]}]}]];
/* Picture clues, drawn by pics.mjs. One of these takes the last column of round one, a new one each game, until they run out */
const PICS=[
{name:"Wish You Were Here",qs:[
 {img:"p_colosseum.jpg",q:"Home crowd, away lions.",a:"The Colosseum",also:"Colosseum, Coliseum, Colosseum in Rome",x:["The Pantheon", "The Acropolis", "Pompeii"]},
 {img:"p_stonehenge.jpg",q:"Flat pack, and they lost the instructions.",a:"Stonehenge",also:"",x:["Avebury", "Hadrian's Wall", "The Giant's Causeway"]},
 {img:"p_moai.jpg",q:"Small island, big heads.",a:"Easter Island",also:"Rapa Nui, the Moai, Easter Island heads",x:["Tahiti", "Fiji", "The Galapagos Islands"]},
 {img:"p_machu.jpg",q:"The Incas paid extra for the view.",a:"Machu Picchu",also:"",x:["Chichen Itza", "Cusco", "Tikal"]}]},
{name:"Zoo's Who",qs:[
 {img:"p_puffin.jpg",q:"A seabird dressed as a clown.",a:"Puffin",also:"Atlantic puffin",x:["Toucan", "Penguin", "Razorbill"]},
 {img:"p_redpanda.jpg",q:"Also called a firefox. It is not a fox.",a:"Red panda",also:"",x:["Raccoon", "Tanuki", "Red fox"]},
 {img:"p_capybara.jpg",q:"The biggest rodent alive, and the calmest.",a:"Capybara",also:"",x:["Beaver", "Wombat", "Giant guinea pig"]},
 {img:"p_axolotl.jpg",q:"Lose a leg? It just grows another.",a:"Axolotl",also:"Mexican walking fish",x:["Newt", "Mudskipper", "Gecko"]}]},
{name:"Built to Show Off",qs:[
 {img:"p_goldengate.jpg",q:"It is orange, whatever the name says.",a:"Golden Gate Bridge",also:"The Golden Gate",x:["Brooklyn Bridge", "Bay Bridge", "Forth Bridge"]},
 {img:"p_taj.jpg",q:"The world's grandest love letter.",a:"Taj Mahal",also:"",x:["Blue Mosque", "Red Fort", "Golden Temple"]},
 {img:"p_rushmore.jpg",q:"Four presidents with very stony faces.",a:"Mount Rushmore",also:"",x:["Stone Mountain", "Crazy Horse Memorial", "Half Dome"]},
 {img:"p_neusch.jpg",q:"The German castle Disney borrowed from.",a:"Neuschwanstein Castle",also:"Neuschwanstein",x:["Heidelberg Castle", "Hohenzollern Castle", "Eltz Castle"]}]},
{name:"Easel Does It",qs:[
 {img:"p_scream.jpg",q:"Monday morning, as a painting.",a:"The Scream",also:"Munch, Edvard Munch",x:["The Shout", "Despair", "Nightmare"]},
 {img:"p_starry.jpg",q:"The view from an asylum window.",a:"The Starry Night",also:"Starry Night, Van Gogh, Vincent van Gogh",x:["Cafe Terrace at Night", "Impression, Sunrise", "Wheatfield with Crows"]},
 {img:"p_pearl.jpg",q:"Turn around, love. Nice jewellery.",a:"Girl with a Pearl Earring",also:"Vermeer, Johannes Vermeer, The Girl with the Pearl Earring",x:["Mona Lisa", "The Milkmaid", "Lady with an Ermine"]},
 {img:"p_wave.jpg",q:"Surf's up in old Japan.",a:"The Great Wave",also:"The Great Wave off Kanagawa, Hokusai",x:["Red Fuji", "The Rising Tide", "Sea at Satta"]}]},
{name:"Been There, Snapped That",qs:[
 {img:"p_pisa.jpg",q:"Somebody rushed the foundations.",a:"Leaning Tower of Pisa",also:"Tower of Pisa, Pisa",x:["Big Ben", "Tower of Babel", "Giotto's Tower"]},
 {img:"p_santorini.jpg",q:"Greek island, one tin of paint.",a:"Santorini",also:"Oia, Thira",x:["Mykonos", "Crete", "Corfu"]},
 {img:"p_petra.jpg",q:"Indiana Jones found the Grail behind this door.",a:"Petra",also:"The Treasury, Al Khazneh, Petra in Jordan",x:["Luxor", "Palmyra", "Abu Simbel"]},
 {img:"p_angkor.jpg",q:"The temple on Cambodia's flag.",a:"Angkor Wat",also:"Angkor",x:["Borobudur", "Bagan", "Wat Arun"]}]},
{name:"Flag of Convenience",qs:[
 {img:"f_br.jpg",q:"Five World Cups and one enormous party.",a:"Brazil",also:"",x:["Portugal", "Bolivia", "Colombia"]},
 {img:"f_ar.jpg",q:"Messi wears these colours.",a:"Argentina",also:"",x:["Uruguay", "Honduras", "Nicaragua"]},
 {img:"f_za.jpg",q:"Springboks live here. Some play rugby.",a:"South Africa",also:"",x:["Zimbabwe", "Mozambique", "Ghana"]},
 {img:"f_lk.jpg",q:"A lion with a sword guards the tea.",a:"Sri Lanka",also:"",x:["Bhutan", "India", "Maldives"]}]},
{name:"Shape Up Again",qs:[
 {img:"uk.png",q:"Put the kettle on.",a:"United Kingdom",also:"UK, Britain, Great Britain, England",x:["Ireland", "Japan", "New Zealand"]},
 {img:"greece.png",q:"It broke into six thousand islands.",a:"Greece",also:"",x:["Croatia", "Turkey", "Indonesia"]},
 {img:"madagascar.png",q:"Lemurs run the place.",a:"Madagascar",also:"",x:["Sri Lanka", "Cuba", "Taiwan"]},
 {img:"vietnam.png",q:"It is S-shaped, and the soup is excellent.",a:"Vietnam",also:"",x:["Thailand", "Laos", "Malaysia"]}]},
{name:"Too Close to Call",qs:[
 {img:"z_ca.jpg",q:"We zoomed in on a flag. Sorry about that.",a:"Canada",also:"",x:["Denmark", "Peru", "Lebanon"]},
 {img:"z_mx.jpg",q:"Lunch time on this country's flag.",a:"Mexico",also:"",x:["Guatemala", "Egypt", "Ecuador"]},
 {img:"z_al.jpg",q:"Two heads are better than one.",a:"Albania",also:"",x:["Serbia", "Montenegro", "Austria"]},
 {img:"z_bt.jpg",q:"The Land of the Thunder Dragon.",a:"Bhutan",also:"",x:["Nepal", "Wales", "Tibet"]}]},
{name:"State of Play",qs:[
 {img:"texas.png",q:"Everything is bigger in this US state.",a:"Texas",also:"",x:["Oklahoma", "Alaska", "Nevada"]},
 {img:"florida.png",q:"Alligators, retirees and Mickey Mouse.",a:"Florida",also:"",x:["Georgia", "Alabama", "Michigan"]},
 {img:"california.png",q:"Movie stars and earthquakes.",a:"California",also:"",x:["Nevada", "Oregon", "Arizona"]},
 {img:"louisiana.png",q:"Jazz, gumbo and Mardi Gras.",a:"Louisiana",also:"",x:["Mississippi", "Arkansas", "Missouri"]}]},
{name:"Wave If You Know It",qs:[
 {img:"f_jm.jpg",q:"Fast sprinters, slow beaches.",a:"Jamaica",also:"",x:["Barbados", "Ghana", "Trinidad and Tobago"]},
 {img:"f_gr.jpg",q:"Home of feta, and arguments about feta.",a:"Greece",also:"",x:["Uruguay", "Cyprus", "Israel"]},
 {img:"f_kr.jpg",q:"K-pop waves this one.",a:"South Korea",also:"Korea",x:["Japan", "Taiwan", "North Korea"]},
 {img:"f_ke.jpg",q:"Marathon winners and safaris.",a:"Kenya",also:"",x:["Uganda", "Malawi", "Tanzania"]}]},
{name:"Shape Up",qs:[
 {img:"italy.png",q:"A country that never takes its boots off.",a:"Italy",also:"",x:["Croatia", "Portugal", "Cuba"]},
 {img:"india.png",q:"Over a billion people fit in here.",a:"India",also:"",x:["Pakistan", "Saudi Arabia", "Brazil"]},
 {img:"chile.png",q:"A country that skipped width entirely.",a:"Chile",also:"",x:["Argentina", "Peru", "Panama"]},
 {img:"norway.png",q:"More fjords than straight lines.",a:"Norway",also:"",x:["Sweden", "Finland", "Scotland"]}]},
{name:"Get in Shape",qs:[
 {img:"japan.png",q:"Four big islands, and very punctual trains.",a:"Japan",also:"",x:["The Philippines","Taiwan","Indonesia"]},
 {img:"thailand.png",q:"Locals say it looks like an elephant's head.",a:"Thailand",also:"",x:["Laos","Cambodia","Myanmar"]},
 {img:"cuba.png",q:"Locals say it looks like a crocodile.",a:"Cuba",also:"",x:["Jamaica","Puerto Rico","Haiti"]},
 {img:"iceland.png",q:"It's green. It's the other one that's icy.",a:"Iceland",also:"",x:["Greenland","Ireland","Svalbard"]}]},
{name:"Outline of Duty",qs:[
 {img:"nz.png",q:"World maps keep forgetting this one.",a:"New Zealand",also:"",x:["Tasmania","Fiji","Japan"]},
 {img:"portugal.png",q:"Spain's neighbour, with better tarts.",a:"Portugal",also:"",x:["Albania","Israel","Chile"]},
 {img:"france.png",q:"They call it the Hexagon.",a:"France",also:"",x:["Spain","Germany","Poland"]},
 {img:"croatia.png",q:"All coast, bent like a boomerang.",a:"Croatia",also:"",x:["Slovenia","Bosnia","Serbia"]}]},
{name:"Red Flags",qs:[
 {img:"f_ch.jpg",q:"Neutral, except about cheese.",a:"Switzerland",also:"",x:["Denmark","Austria","England"]},
 {img:"f_vn.jpg",q:"One gold star. Great soup, though.",a:"Vietnam",also:"",x:["China","Laos","North Korea"]},
 {img:"f_tr.jpg",q:"Its name is also Christmas lunch.",a:"Turkey",also:"turkiye",x:["Tunisia","Pakistan","Algeria"]},
 {img:"f_sg.jpg",q:"Leave your chewing gum at home.",a:"Singapore",also:"",x:["Indonesia","Malaysia","Bahrain"]}]},
{name:"Flagging Down",qs:[
 {img:"f_de.jpg",q:"Black, red, gold, and early for the meeting.",a:"Germany",also:"",x:["Belgium","Lithuania","Romania"]},
 {img:"f_fi.jpg",q:"White snow, and a sauna out the back.",a:"Finland",also:"",x:["Norway","Sweden","Iceland"]},
 {img:"f_ph.jpg",q:"Fly it upside down, and the country's at war.",a:"Philippines",also:"the philippines",x:["Czechia","Cuba","Puerto Rico"]},
 {img:"f_ie.jpg",q:"Flip it around, and you're in Ivory Coast.",a:"Ireland",also:"",x:["Italy","India","Hungary"]}]}];
/* More categories, added January 2027. MORE1 is for round one, MORE2 for round two, ENDS for the final. Add new ones to the end of each list */
const MORE1=[
{name:"Starts With G",qs:[
 {q:"Dracula's least favourite bulb.",a:"Garlic",also:"",x:["Ginger", "Grapes", "Gherkin"]},
 {q:"Venice's answer to the taxi.",a:"Gondola",also:"",x:["Galleon", "Gangplank", "Golf cart"]},
 {q:"What goes up must come down, thanks to this.",a:"Gravity",also:"",x:["Gas", "Guilt", "Geometry"]},
 {q:"Bearded, pointy-hatted, lives on your lawn.",a:"Garden gnome",also:"gnome",x:["Goblin", "Gargoyle", "Goat"]}]},
{name:"Having a Ball",qs:[
 {q:"Michael Jordan's day job.",a:"Basketball",also:"",x:["Baseball", "Netball", "Handball"]},
 {q:"Flippers, bumpers and a very sore tilt sensor.",a:"Pinball",also:"",x:["Paintball", "Dodgeball", "Foosball"]},
 {q:"Cinderella had to leave it by midnight.",a:"The ball",also:"ball, royal ball",x:["The feast", "The opera", "The wedding"]},
 {q:"Miley Cyrus came in like one.",a:"Wrecking ball",also:"",x:["Disco ball", "Crystal ball", "Cannonball"]}]},
{name:"Tub Thumping",qs:[
 {q:"It floats, it squeaks, it is yellow.",a:"Rubber duck",also:"duck, rubber ducky",x:["Toy boat", "Sponge", "Submarine"]},
 {q:"Shower scrubber that used to be a vegetable.",a:"Loofah",also:"luffa",x:["Pumice", "Natural sponge", "Coral"]},
 {q:"Ancient Greek for \"I have found it\", yelled from a tub.",a:"Eureka",also:"",x:["Hallelujah", "Bingo", "Voila"]},
 {q:"An English city named for its Roman tubs.",a:"Bath",also:"",x:["York", "Chester", "Dover"]}]},
{name:"Wheely Good",qs:[
 {q:"Tony Hawk's ride of choice.",a:"Skateboard",also:"",x:["Scooter", "Rollerblades", "BMX"]},
 {q:"Half a bicycle, twice the falling over.",a:"Unicycle",also:"",x:["Tricycle", "Segway", "Tandem"]},
 {q:"A giant one of these turns beside the Thames.",a:"Ferris wheel",also:"London Eye, the London Eye, big wheel",x:["Water wheel", "Carousel", "Roulette wheel"]},
 {q:"Bangkok's three-wheeled taxi.",a:"Tuk-tuk",also:"tuk tuk, auto rickshaw, rickshaw",x:["Jeepney", "Trishaw", "Moped"]}]},
{name:"Once Upon a Crime",qs:[
 {q:"Broke in, stole porridge, slept at the scene.",a:"Goldilocks",also:"",x:["Cinderella", "Gretel", "Red Riding Hood"]},
 {q:"He sold the cow for beans, then robbed a giant.",a:"Jack",also:"Jack and the Beanstalk",x:["Tom Thumb", "Puss in Boots", "Peter Pan"]},
 {q:"These two ate part of an old lady's house.",a:"Hansel and Gretel",also:"",x:["Jack and Jill", "Tweedledum and Tweedledee", "Peter and Wendy"]},
 {q:"He wanted a baby in return for spinning gold.",a:"Rumpelstiltskin",also:"",x:["Bluebeard", "The Pied Piper", "Captain Hook"]}]},
{name:"Sleep On It",qs:[
 {q:"Counted in the dark, and they only go baa.",a:"Sheep",also:"lambs",x:["Goats", "Stars", "Alpacas"]},
 {q:"Night-time trips to the fridge you never remember.",a:"Sleepwalking",also:"sleepwalk",x:["Insomnia", "Daydreaming", "Jet lag"]},
 {q:"The three letter name for dream sleep.",a:"REM",also:"rapid eye movement",x:["ECG", "ZZZ", "DNA"]},
 {q:"Coffee works by blocking sleepiness. Name the drug.",a:"Caffeine",also:"",x:["Nicotine", "Melatonin", "Taurine"]}]},
{name:"Kitchen Confidential",qs:[
 {q:"Small, white, sliced, and it makes you cry.",a:"Onion",also:"",x:["Radish", "Garlic", "Leek"]},
 {q:"It beats eggs and sounds like it is in a hurry.",a:"Whisk",also:"",x:["Ladle", "Spatula", "Grater"]},
 {q:"Gordon Ramsay called a contestant this sandwich.",a:"Idiot sandwich",also:"an idiot sandwich",x:["Club sandwich", "Donkey sandwich", "Muppet sandwich"]},
 {q:"Pasta cooked so it still bites back.",a:"Al dente",also:"",x:["Al fresco", "Al forno", "Alfredo"]}]},
{name:"Number Plates",qs:[
 {q:"A cat's supposed number of lives.",a:"Nine",also:"9",x:["Seven", "Six", "Twelve"]},
 {q:"Colours in a rainbow.",a:"Seven",also:"7",x:["Six", "Eight", "Five"]},
 {q:"Sides on a stop sign.",a:"Eight",also:"8",x:["Six", "Ten", "Five"]},
 {q:"Hearts in an octopus.",a:"Three",also:"3",x:["Two", "Eight", "One"]}]},
{name:"School's Out",qs:[
 {q:"Hogwarts sorted students with this.",a:"The Sorting Hat",also:"sorting hat, a hat, hat",x:["The Mirror of Erised", "A wand test", "The Goblet of Fire"]},
 {q:"It bends light into a rainbow in science class.",a:"Prism",also:"",x:["Magnet", "Beaker", "Mirror"]},
 {q:"Turns blue or red to tell acid from alkali.",a:"Litmus paper",also:"litmus",x:["Baking paper", "Filter paper", "Graph paper"]},
 {q:"The long side of a right-angled triangle.",a:"Hypotenuse",also:"",x:["Radius", "Diameter", "Perimeter"]}]},
{name:"Ends in Oo",qs:[
 {q:"It hops, it boxes, it has a built-in handbag.",a:"Kangaroo",also:"",x:["Cockatoo", "Emu", "Gnu"]},
 {q:"The bird that lives in clocks.",a:"Cuckoo",also:"",x:["Kookaburra", "Cockatoo", "Canary"]},
 {q:"Permanent ink, occasional regret.",a:"Tattoo",also:"",x:["Shampoo", "Igloo", "Voodoo"]},
 {q:"Napoleon's last battle, and ABBA's first big hit.",a:"Waterloo",also:"",x:["Timbuktu", "Peekaboo", "Bamboo"]}]},
{name:"Magic Words",qs:[
 {q:"It opens the cave for Ali Baba.",a:"Open sesame",also:"",x:["Abracadabra", "Hocus pocus", "Shazam"]},
 {q:"Mary Poppins adds a spoonful of this to medicine.",a:"Sugar",also:"a spoonful of sugar",x:["Honey","Salt","Jam"]},
 {q:"Simba's pals say it means no worries.",a:"Hakuna matata",also:"",x:["Carpe diem", "Que sera sera", "Namaste"]},
 {q:"Bart Simpson wants you to eat these.",a:"My shorts",also:"his shorts, shorts",x:["My hat", "My homework", "My dust"]}]},
{name:"Home Alone",qs:[
 {q:"Macaulay Culkin's family forgot him at this time of year.",a:"Christmas",also:"Xmas",x:["Easter", "Thanksgiving", "Halloween"]},
 {q:"Tom Hanks talked to this volleyball.",a:"Wilson",also:"",x:["Spalding", "Forrest", "Friday"]},
 {q:"Robinson Crusoe's companion, and a day.",a:"Friday",also:"man friday",x:["Monday", "Sunday", "Wednesday"]},
 {q:"Matt Damon grew potatoes alone on this planet.",a:"Mars",also:"",x:["Venus", "Jupiter", "The Moon"]}]},
{name:"Tall Stories",qs:[
 {q:"He fought windmills, thinking they were giants.",a:"Don Quixote",also:"Quixote",x:["Don Juan", "Zorro", "Gulliver"]},
 {q:"Tiny people tied this traveller to a beach.",a:"Gulliver",also:"Lemuel Gulliver",x:["Robinson Crusoe", "Sinbad", "Marco Polo"]},
 {q:"Scotland's hairy, big-footed cousin lives in the Himalayas.",a:"Yeti",also:"abominable snowman",x:["Yowie", "Bunyip", "Kraken"]},
 {q:"The sunken city nobody can find.",a:"Atlantis",also:"",x:["El Dorado", "Pompeii", "Camelot"]}]},
{name:"Dog's Breakfast",qs:[
 {q:"Tintin's little white dog.",a:"Snowy",also:"Milou",x:["Toto", "Snoopy", "Asta"]},
 {q:"Scooby-Doo does dangerous work for these.",a:"Scooby Snacks",also:"scooby snack",x:["Dog chews", "Pizza", "Sausages"]},
 {q:"Dorothy's co-traveller, on a yellow brick road.",a:"Toto",also:"",x:["Lassie", "Benji", "Rex"]},
 {q:"Pavlov rang this and his dogs drooled.",a:"A bell",also:"bell",x:["A gong", "A whistle", "A buzzer"]}]},
{name:"Chain Reaction",qs:[
 {q:"Golden arches, suspicious ice cream machines.",a:"McDonald's",also:"McDonalds, Maccas",x:["Burger King", "KFC", "Wendy's"]},
 {q:"Eleven herbs and spices, all secret.",a:"KFC",also:"Kentucky Fried Chicken",x:["Nando's", "Red Rooster", "Popeyes"]},
 {q:"The coffee chain named after a Moby Dick sailor.",a:"Starbucks",also:"",x:["Costa", "Gloria Jean's", "Nespresso"]},
 {q:"Swedish meatballs, and a bookshelf you will argue over.",a:"IKEA",also:"",x:["H and M", "Volvo", "Kmart"]}]},
{name:"Nose for Trouble",qs:[
 {q:"Rudolph's shiny feature.",a:"His nose",also:"nose, red nose",x:["His antlers", "His hooves", "His tail"]},
 {q:"A bloodhound follows this.",a:"Scent",also:"smell, a scent",x:["Blood", "Footprints", "Sound"]},
 {q:"A rhino wears this on its nose.",a:"A horn",also:"horn, horns",x:["A tusk", "An antler", "A ring"]},
 {q:"The Egyptian monument missing its nose.",a:"The Great Sphinx",also:"sphinx",x:["Abu Simbel", "King Tut's mask", "Ramses statue"]}]},
{name:"Seven Deadly Sins",qs:[
 {q:"Lying about on the couch, biblically.",a:"Sloth",also:"",x:["Gluttony", "Envy", "Greed"]},
 {q:"The green-eyed one.",a:"Envy",also:"jealousy",x:["Greed", "Pride", "Lust"]},
 {q:"Comes before a fall.",a:"Pride",also:"",x:["Wrath", "Vanity", "Greed"]},
 {q:"Anger, with better marketing.",a:"Wrath",also:"",x:["Envy", "Spite", "Sloth"]}]},
{name:"Short and Sweet",qs:[
 {q:"Fluffy toasted thing in a s'more.",a:"Marshmallow",also:"",x:["Meringue", "Nougat", "Toffee"]},
 {q:"Bees do all the work, and bears take the credit.",a:"Honey",also:"",x:["Syrup", "Jam", "Treacle"]},
 {q:"Canadians tap trees for it.",a:"Maple syrup",also:"",x:["Golden syrup", "Molasses", "Agave"]},
 {q:"Almonds and egg whites, pronounced wrong by everyone.",a:"Macaron",also:"",x:["Macaroon", "Madeleine", "Eclair"]}]},
{name:"Under the Hood",qs:[
 {q:"It folds itself up in the dash and punches you softly.",a:"Airbag",also:"air bag",x:["Glovebox", "Seatbelt", "Horn"]},
 {q:"It charges the battery while you drive.",a:"Alternator",also:"",x:["Carburettor", "Radiator", "Clutch"]},
 {q:"Two pedals in an automatic. This one is missing.",a:"The clutch",also:"clutch",x:["The brake", "The accelerator", "The choke"]},
 {q:"It keeps the engine cool and hates stones.",a:"Radiator",also:"",x:["Gearbox", "Muffler", "Alternator"]}]},
{name:"Clean Slate",qs:[
 {q:"Mr Miyagi's chore: wax on...",a:"Wax off",also:"wax on wax off",x:["Wash up", "Paint down", "Rinse off"]},
 {q:"Turns white shirts pink in one wash.",a:"A red sock",also:"red sock, sock, red clothes",x:["Bleach", "Fabric softener", "Salt"]},
 {q:"A wombat leaves droppings in this tidy shape.",a:"Cubes",also:"cube, square, squares",x:["Spheres", "Pyramids", "Stars"]},
 {q:"Roomba is a robot one of these.",a:"Vacuum",also:"vacuum cleaner, hoover",x:["Mop", "Dishwasher", "Lawnmower"]}]},
{name:"Fool's Gold",qs:[
 {q:"It is all that is not gold.",a:"Glitter",also:"glitters, glisters",x:["Silver", "Brass", "Sunshine"]},
 {q:"The pot is at the end of this.",a:"A rainbow",also:"rainbow",x:["A road", "A river", "A tunnel"]},
 {q:"Everything he touched became treasure, dinner included.",a:"King Midas",also:"Midas",x:["Croesus", "Scrooge", "Solomon"]},
 {q:"Sparkly mineral that tricked a lot of miners.",a:"Pyrite",also:"iron pyrite",x:["Mica", "Quartz", "Topaz"]}]},
{name:"Gone Fishing",qs:[
 {q:"Nemo is one of these.",a:"Clownfish",also:"clown fish",x:["Goldfish", "Angelfish", "Blue tang"]},
 {q:"Its bite strips flesh, and it lives in the Amazon.",a:"Piranha",also:"",x:["Barracuda", "Moray eel", "Pike"]},
 {q:"It puffs up when it panics.",a:"Pufferfish",also:"blowfish, puffer fish, fugu",x:["Swordfish", "Stonefish", "Lionfish"]},
 {q:"Swims upstream to have kids, then dies.",a:"Salmon",also:"",x:["Trout", "Tuna", "Carp"]}]},
{name:"Party Animals",qs:[
 {q:"The donkey is missing this. Here is a blindfold.",a:"Its tail",also:"tail, a tail",x:["Its ears", "Its head", "Its saddle"]},
 {q:"Whack it with a stick and it rains lollies.",a:"Pinata",also:"piñata",x:["Scarecrow", "Punching bag", "Snowman"]},
 {q:"How low can you go?",a:"Limbo",also:"",x:["Conga", "Macarena", "Twister"]},
 {q:"Left foot red. Right hand, hospital.",a:"Twister",also:"",x:["Operation", "Jenga", "Mouse Trap"]}]},
{name:"Paper Trail",qs:[
 {q:"Rock beats it? No, it beats rock.",a:"Paper",also:"",x:["Scissors", "Water", "Fire"]},
 {q:"Japanese art of folding it.",a:"Origami",also:"",x:["Ikebana", "Bonsai", "Manga"]},
 {q:"Ancient Egypt's version, made from reeds.",a:"Papyrus",also:"",x:["Parchment", "Vellum", "Hessian"]},
 {q:"Sticky note accident that made a fortune.",a:"Post-it notes",also:"post-it, post it",x:["Sellotape", "Blu Tack", "Velcro"]}]},
{name:"Big Mouths",qs:[
 {q:"It opens 150 degrees, and it is not a crocodile.",a:"Hippo",also:"hippopotamus",x:["Shark", "Walrus", "Elephant"]},
 {q:"Kermit's people go ribbit. Name them.",a:"Frogs",also:"frog",x:["Crickets", "Ducks", "Toads"]},
 {q:"This bird's beak holds more than its belly.",a:"Pelican",also:"",x:["Toucan", "Stork", "Heron"]},
 {q:"Largest animal ever, with a tongue as heavy as an elephant.",a:"Blue whale",also:"",x:["Megalodon", "Sperm whale", "Giant squid"]}]},
{name:"Neighbourhood Watch",qs:[
 {q:"Springfield's Okily Dokily man.",a:"Ned Flanders",also:"Flanders",x:["Moe", "Barney", "Mr Burns"]},
 {q:"SpongeBob's grumpy neighbour.",a:"Squidward",also:"",x:["Patrick", "Mr Krabs", "Plankton"]},
 {q:"Seinfeld's neighbour who never knocks.",a:"Kramer",also:"Cosmo Kramer",x:["Newman", "George", "Joey"]},
 {q:"Mister Rogers wore one of these on TV.",a:"Cardigan",also:"sweater, jumper",x:["Cape", "Bow tie", "Top hat"]}]},
{name:"Clock Off",qs:[
 {q:"Never feed a gremlin after this.",a:"Midnight",also:"12, twelve",x:["Dawn", "Noon", "Sunset"]},
 {q:"London's famous bell, not its tower.",a:"Big Ben",also:"",x:["Big Tom", "Little John", "Old Bailey"]},
 {q:"Afternoon nap, Spanish style.",a:"Siesta",also:"",x:["Fiesta", "Paella", "Flamenco"]},
 {q:"Rapper Flavor Flav wears a giant one on a chain.",a:"A clock",also:"clock",x:["A cross", "A dollar sign", "A key"]}]},
{name:"Mixed Doubles",qs:[
 {q:"Salt's other half.",a:"Pepper",also:"",x:["Vinegar", "Sugar", "Chilli"]},
 {q:"Bonnie's partner in crime.",a:"Clyde",also:"Clyde Barrow",x:["Dillinger", "Butch", "Sid"]},
 {q:"Bert's flatmate.",a:"Ernie",also:"",x:["Elmo", "Grover", "Oscar"]},
 {q:"Thelma drove off a cliff with her.",a:"Louise",also:"",x:["Velma", "Geena", "Lucy"]}]},
{name:"Cheap Shots",qs:[
 {q:"Cowboy bar doors, one glass of this.",a:"Whisky",also:"whiskey",x:["Gin", "Rum", "Vodka"]},
 {q:"Lick, sip, suck.",a:"Tequila",also:"",x:["Sambuca", "Vodka", "Ouzo"]},
 {q:"Small, strong, Italian, gone in two gulps.",a:"Espresso",also:"",x:["Latte", "Cappuccino", "Mocha"]},
 {q:"William Tell's target, on his son's head.",a:"Apple",also:"an apple",x:["Orange", "Melon", "Hat"]}]},
{name:"Leg Work",qs:[
 {q:"A spider has this many.",a:"Eight",also:"8",x:["Six", "Ten", "Twelve"]},
 {q:"Long John Silver was short one of these.",a:"A leg",also:"leg",x:["An eye", "A hand", "An ear"]},
 {q:"It says it has a hundred. It usually fibs.",a:"Centipede",also:"",x:["Millipede", "Caterpillar", "Octopus"]},
 {q:"How many legs a flamingo likes to stand on.",a:"One",also:"1, one leg",x:["Two", "None", "Three"]}]},
{name:"Hit the Road",qs:[
 {q:"Route 66 starts in this windy city.",a:"Chicago",also:"",x:["Detroit", "Dallas", "Denver"]},
 {q:"Willy Nelson cannot wait to get on it again.",a:"The road",also:"road, on the road",x:["The bus", "The train", "The horse"]},
 {q:"Why did the chicken cross it?",a:"To get to the other side",also:"other side, get to the other side",x:["To lay an egg", "To escape KFC", "To see the duck"]},
 {q:"The Beatles crossed this street in single file.",a:"Abbey Road",also:"",x:["Penny Lane", "Baker Street", "Carnaby Street"]}]},
{name:"Seeing Stars",qs:[
 {q:"Three stars in a neat belt.",a:"Orion",also:"Orion's belt",x:["Cassiopeia", "Draco", "Pegasus"]},
 {q:"The Aussie flag shows this constellation.",a:"Southern Cross",also:"the southern cross, crux",x:["Big Dipper", "Orion", "Scorpius"]},
 {q:"Michelin gives stars. It started by making these.",a:"Tyres",also:"tires, tyre",x:["Ovens", "Maps", "Knives"]},
 {q:"It is the closest star to your house.",a:"The Sun",also:"sun",x:["Sirius", "Polaris", "Alpha Centauri"]}]},
{name:"Cold Feet",qs:[
 {q:"Bigfoot's other name.",a:"Sasquatch",also:"",x:["Yeti", "Yowie", "Chupacabra"]},
 {q:"Happy Feet stars one of these.",a:"Penguin",also:"emperor penguin",x:["Seal", "Puffin", "Duck"]},
 {q:"Lace them up for a triple axel.",a:"Ice skates",also:"skates, skate",x:["Skis", "Snowshoes", "Moon boots"]},
 {q:"The first men to reach this spot were Norwegian.",a:"The South Pole",also:"south pole, Antarctica",x:["The Moon", "Everest", "Siberia"]}]},
{name:"Hats Off",qs:[
 {q:"Mexico's widest shade.",a:"Sombrero",also:"",x:["Poncho", "Fedora", "Beret"]},
 {q:"Indiana Jones never loses his.",a:"Fedora",also:"hat",x:["Panama", "Bowler", "Stetson"]},
 {q:"The Mad Hatter was always having this.",a:"Tea",also:"a tea party, tea party",x:["Cake", "A nap", "A tantrum"]},
 {q:"Chefs wear a tall white one. Name it.",a:"Toque",also:"chef's hat, chef hat",x:["Beret", "Fez", "Bonnet"]}]},
{name:"On the Line",qs:[
 {q:"Alexander Graham Bell's rival for the phone, or a colour.",a:"Gray",also:"Elisha Gray, grey",x:["Brown", "Green", "White"]},
 {q:"E.T. wanted to do this.",a:"Phone home",also:"call home, go home",x:["Eat chocolate", "Ride a bike", "Drive"]},
 {q:"Invisible line between the two Koreas: latitude...",a:"38",also:"38th parallel, thirty eight, 38 north",x:["45", "23", "60"]},
 {q:"Washing hangs on this Aussie backyard invention.",a:"Hills Hoist",also:"the hills hoist, clothesline",x:["Esky", "Ute", "Billy"]}]},
{name:"Seconds, Please",qs:[
 {q:"The soup in a bread bowl at Fisherman's Wharf.",a:"Clam chowder",also:"chowder",x:["Minestrone", "Pea soup", "Bouillabaisse"]},
 {q:"Scotland deep-fried this chocolate bar.",a:"Mars Bar",also:"mars",x:["Snickers", "Twix", "Bounty"]},
 {q:"Hawaii did not invent this pizza. Canada did.",a:"Hawaiian",also:"Hawaiian pizza, pineapple",x:["Meat lovers", "Pepperoni", "Margherita"]},
 {q:"Oliver Twist asked for more of this.",a:"Gruel",also:"porridge",x:["Stew", "Custard", "Bread"]}]},
{name:"Fruit Loops",qs:[
 {q:"Smashed on toast, and blamed for the housing crisis.",a:"Avocado",also:"avo, smashed avo",x:["Hummus","Banana","Pumpkin"]},
 {q:"Curved, yellow, and slippery in cartoons.",a:"Banana",also:"",x:["Lemon","Pineapple","Corn"]},
 {q:"It's a fruit. Keep it out of the fruit salad.",a:"Tomato",also:"tomatoes",x:["Carrot","Potato","Celery"]},
 {q:"This spiky fruit stinks so much that hotels ban it.",a:"Durian",also:"",x:["Jackfruit","Lychee","Pineapple"]}]},
{name:"The Pub Test",qs:[
 {q:"Pointy things, flying near drunk people.",a:"Darts",also:"dart",x:["Arrows","Javelins","Forks"]},
 {q:"Chicken schnitzel in a tomato and cheese blanket.",a:"Parmigiana",also:"parma, parmi, parmy, chicken parma, chicken parmigiana",x:["Kiev","Cordon bleu","Cacciatore"]},
 {q:"It's your turn to buy everyone a drink.",a:"Shout",also:"my shout, a shout, a round, round",x:["Tab","Toast","Tip"]},
 {q:"Legal on Anzac Day. Two coins, one crowd.",a:"Two-up",also:"2 up",x:["Heads or tails","Pokies","Keno"]}]},
{name:"Baby Talk",qs:[
 {q:"Pooh's nervous friend, or any baby pig.",a:"Piglet",also:"",x:["Calf","Puppy","Cub"]},
 {q:"A baby goat. Also yours, sadly.",a:"Kid",also:"a kid",x:["Lamb","Fawn","Foal"]},
 {q:"It rents a pouch from its mother.",a:"Joey",also:"a joey",x:["Cub","Pup","Chick"]},
 {q:"The ugly duckling was really one of these.",a:"Cygnet",also:"swan, a baby swan, signet",x:["Gosling","Chick","Eaglet"]}]},
{name:"Tools Down",qs:[
 {q:"It has a bubble, and strong opinions about your shelves.",a:"Spirit level",also:"level, a level",x:["Tape measure","Compass","Stud finder"]},
 {q:"Phillips is one. So is flathead.",a:"Screwdriver",also:"",x:["Hammer","Wrench","Chisel"]},
 {q:"Fixes everything, badly, in silver.",a:"Duct tape",also:"gaffer tape, gaffa tape, duck tape",x:["Super glue","Blu Tack","Staples"]},
 {q:"Thor's favourite, and every toddler's.",a:"Hammer",also:"a hammer",x:["Axe","Saw","Drill"]}]},
{name:"Goodnight, Sleep Tight",qs:[
 {q:"One of these ruined a princess's sleep, through twenty mattresses.",a:"Pea",also:"a pea, the pea",x:["Pebble","Bean","Spider"]},
 {q:"She pays cash for teeth. Nobody asks why.",a:"Tooth fairy",also:"the tooth fairy",x:["Mother Goose","Tinker Bell","The dentist"]},
 {q:"It sleeps upside down and hunts by shouting.",a:"Bat",also:"bats, a bat",x:["Owl","Sloth","Possum"]},
 {q:"He leaves the grit in the corners of your eyes.",a:"The Sandman",also:"sandman",x:["Jack Frost","The bogeyman","Wee Willie Winkie"]}]},
{name:"Christmas Crackers",qs:[
 {q:"Bullied for his nose, until they needed a headlight.",a:"Rudolph",also:"rudolf",x:["Blitzen","Dasher","Comet"]},
 {q:"He stole Christmas. He was green. He gave it back.",a:"The Grinch",also:"grinch",x:["Scrooge","The Joker","Krampus"]},
 {q:"It's a parasite, and you're meant to kiss under it.",a:"Mistletoe",also:"",x:["Holly","Ivy","Tinsel"]},
 {q:"Cricket, leftovers and regret: the 26th of December.",a:"Boxing Day",also:"",x:["New Year's Eve","Good Friday","Christmas Eve"]}]},
{name:"Beach Bums",qs:[
 {q:"Lifeguards want you to swim between these.",a:"The flags",also:"flags, red and yellow flags",x:["The rocks","The buoys","The boats"]},
 {q:"Slip, slop, and this.",a:"Slap",also:"",x:["Soak","Swim","Spray"]},
 {q:"Don't fight this current. Swim across it.",a:"Rip",also:"a rip, rip current, rip tide",x:["Tsunami","Whirlpool","King tide"]},
 {q:"It has a moat, towers, and about an hour to live.",a:"Sandcastle",also:"a sandcastle, sand castle",x:["Surfboard","Rock pool","Deckchair"]}]},
{name:"Mother Goose Chase",qs:[
 {q:"She lost her sheep and did nothing about it.",a:"Little Bo Peep",also:"bo peep",x:["Mary","Miss Muffet","Jill"]},
 {q:"They fetched water. One broke his crown.",a:"Jack and Jill",also:"",x:["Hansel and Gretel","Punch and Judy","Romeo and Juliet"]},
 {q:"The Muffin Man lives here.",a:"Drury Lane",also:"",x:["Penny Lane","Park Lane","Fleet Street"]},
 {q:"A plum on his thumb, and very pleased about it.",a:"Little Jack Horner",also:"jack horner",x:["Little Boy Blue","Tom Thumb","Georgie Porgie"]}]},
{name:"Bug Out",qs:[
 {q:"First to arrive at every picnic.",a:"Ants",also:"ant",x:["Bees","Moths","Ticks"]},
 {q:"It was a caterpillar. Then it had a glow-up.",a:"Butterfly",also:"moth, a butterfly",x:["Dragonfly","Ladybird","Wasp"]},
 {q:"Its bum lights up. That's how it dates.",a:"Firefly",also:"fireflies, glow worm, glow-worm",x:["Cricket","Beetle","Cicada"]},
 {q:"She might bite her boyfriend's head off. Really.",a:"Praying mantis",also:"mantis",x:["Ladybird","Grasshopper","Stick insect"]}]},
{name:"Board Stiff",qs:[
 {q:"It has ended more friendships than money.",a:"Monopoly",also:"",x:["Trouble","Risk","Operation"]},
 {q:"Colonel Mustard, in the library, with a candlestick.",a:"Cluedo",also:"clue",x:["Guess Who","Mastermind","Battleship"]},
 {q:"Ladders go up. These go down.",a:"Snakes",also:"snake, snakes and ladders",x:["Slides","Ropes","Chutes"]},
 {q:"Your uncle swears that's a real word.",a:"Scrabble",also:"",x:["Boggle","Pictionary","Articulate"]}]},
{name:"Back in the Nineties",qs:[
 {q:"Scary, Sporty, Baby, Ginger and Posh.",a:"Spice Girls",also:"the spice girls",x:["Destiny's Child","Bananarama","The Pussycat Dolls"]},
 {q:"Furry toy that talked at night from inside the cupboard.",a:"Furby",also:"a furby",x:["Beanie Baby","Troll doll","Polly Pocket"]},
 {q:"Be kind, and rewind this.",a:"Videotape",also:"video, vhs, a video, video tape, tape",x:["DVD","Floppy disk","Vinyl record"]},
 {q:"Every wedding did this dance. Hey.",a:"Macarena",also:"the macarena",x:["Nutbush","Chicken Dance","YMCA"]}]},
{name:"Wedding Crashers",qs:[
 {q:"The bride throws it, and the cousins fight.",a:"Bouquet",also:"the bouquet, flowers, a bouquet",x:["Garter","Veil","Cake"]},
 {q:"He holds the rings and tells the worst story.",a:"Best man",also:"the best man",x:["Usher","Priest","Father of the bride"]},
 {q:"A holiday to recover from the seating plan.",a:"Honeymoon",also:"",x:["Hens night","Engagement","Anniversary"]},
 {q:"Something old, something new, something borrowed, and this.",a:"Something blue",also:"blue",x:["Something gold","Something white","Something stolen"]}]},
{name:"Trick or Treat",qs:[
 {q:"You carve it, light it, then watch it rot.",a:"Pumpkin",also:"a pumpkin, jack o lantern",x:["Watermelon","Turnip","Candle"]},
 {q:"She has a broom, a cauldron and a wart.",a:"Witch",also:"a witch",x:["Ghost","Banshee","Fairy"]},
 {q:"Full moon, full beard.",a:"Werewolf",also:"a werewolf",x:["Zombie","Goblin","Vampire"]},
 {q:"You go to a party as this, using one bedsheet.",a:"Ghost",also:"a ghost",x:["Mummy","Skeleton","Pirate"]}]},
{name:"Car Pool",qs:[
 {q:"It's German, it's round, and it's named after a bug.",a:"Volkswagen Beetle",also:"beetle, vw beetle, volkswagen",x:["Mini Cooper","Fiat","Porsche"]},
 {q:"Henry's cars came in any colour, as long as it was black.",a:"Ford",also:"",x:["Toyota","Holden","Cadillac"]},
 {q:"Hit 88 miles an hour and this car leaves 1985.",a:"DeLorean",also:"a delorean",x:["Mustang","Corvette","Lamborghini"]},
 {q:"Sweden's safest box on wheels.",a:"Volvo",also:"a volvo",x:["Saab","Skoda","Audi"]}]},
{name:"Storm in a Teacup",qs:[
 {q:"This posh tea tastes of bergamot and an earl.",a:"Earl Grey",also:"",x:["Chamomile","Chai","English Breakfast"]},
 {q:"You dunk it once too often, and lose it.",a:"Biscuit",also:"a biscuit, bikkie, cookie",x:["Sugar cube","Spoon","Toast"]},
 {q:"Green powder that got into everyone's latte.",a:"Matcha",also:"macha",x:["Spinach","Pistachio","Mint"]},
 {q:"His tea party with Alice never ends.",a:"The Mad Hatter",also:"mad hatter, hatter",x:["The White Rabbit","The Cheshire Cat","Humpty Dumpty"]}]},
{name:"Feeling Crook",qs:[
 {q:"Spots, itching, and mittens so you can't scratch.",a:"Chickenpox",also:"chicken pox",x:["Sunburn","Mumps","Tonsillitis"]},
 {q:"A fright cures them. So they say. Boo.",a:"Hiccups",also:"hiccup, hiccoughs",x:["Warts","Sneezes","Nightmares"]},
 {q:"We've been to the Moon, and still can't cure this sniffle.",a:"The common cold",also:"cold, a cold, common cold",x:["Hay fever","Asthma","Snoring"]},
 {q:"A dog bite can give you this, with froth.",a:"Rabies",also:"",x:["Measles","Fleas","Gout"]}]},
{name:"Odd Jobs",qs:[
 {q:"It delivers babies, if you believe your parents.",a:"Stork",also:"a stork, the stork",x:["Swan","Eagle","Postman"]},
 {q:"Santa's tiny unpaid staff.",a:"Elves",also:"elf, the elves",x:["Dwarves","Reindeer","Gnomes"]},
 {q:"Bert did this on rooftops with Mary Poppins.",a:"Chimney sweep",also:"sweep, chimney sweeping",x:["Window cleaner","Roofer","Postman"]},
 {q:"Snow White's seven housemates did this all day.",a:"Mining",also:"miners, miner, dig, digging",x:["Farming","Baking","Fishing"]}]},
{name:"Starts With M",qs:[
 {q:"It shows you the problem every morning.",a:"Mirror",also:"a mirror",x:["Microscope","Map","Magnet"]},
 {q:"Yellow, and in the hot dog, and on your shirt.",a:"Mustard",also:"",x:["Mayonnaise","Margarine","Maple syrup"]},
 {q:"Half man, half bull, and stuck in a maze.",a:"Minotaur",also:"the minotaur",x:["Medusa","Mermaid","Merlin"]},
 {q:"Her museum is full of celebrities, all wax.",a:"Madame Tussaud",also:"madame tussauds, tussaud",x:["Mary Poppins","Mother Teresa","Madonna"]}]},
{name:"Starts With T",qs:[
 {q:"It turns up a few seconds after lightning.",a:"Thunder",also:"",x:["Tornado","Tsunami","Typhoon"]},
 {q:"Slow, bald, and famous for beating a hare.",a:"Tortoise",also:"the tortoise, turtle",x:["Toad","Tarantula","Termite"]},
 {q:"It bounces kids straight to the emergency room.",a:"Trampoline",also:"a trampoline",x:["Treehouse","Tricycle","Toboggan"]},
 {q:"Three legs, one camera.",a:"Tripod",also:"a tripod",x:["Telescope","Table","Tent"]}]},
{name:"Silent Treatment",qs:[
 {q:"It has a silent K, and it's very sharp.",a:"Knife",also:"a knife",x:["Knight","Knot","Knee"]},
 {q:"It has a silent B, and hitchhikers need it.",a:"Thumb",also:"a thumb",x:["Lamb","Comb","Limb"]},
 {q:"It has a silent H, and sixty minutes.",a:"Hour",also:"an hour",x:["Honour","Heir","Herb"]},
 {q:"It has a silent P, and it asks about your mother.",a:"Psychologist",also:"psychiatrist, psychotherapist, psychology",x:["Pneumonia","Psalm","Pterodactyl"]}]},
{name:"Who's Missing?",qs:[
 {q:"John, Paul, George and him.",a:"Ringo",also:"ringo starr",x:["Keith","Mick","Freddie"]},
 {q:"Hearts, clubs, spades and these.",a:"Diamonds",also:"diamond",x:["Stars","Crowns","Arrows"]},
 {q:"Tinky Winky, Dipsy, Laa-Laa, and the little red one.",a:"Po",also:"",x:["Noo-Noo","Elmo","Bo"]},
 {q:"Blossom, Bubbles and the grumpy green one.",a:"Buttercup",also:"",x:["Poppy","Petunia","Daisy"]}]},
{name:"Toon Army",qs:[
 {q:"He's smarter than the average bear.",a:"Yogi Bear",also:"yogi",x:["Baloo","Boo-Boo","Fozzie"]},
 {q:"Carrot in hand, asking the doctor what's up.",a:"Bugs Bunny",also:"bugs",x:["Roger Rabbit","Peter Rabbit","Daffy Duck"]},
 {q:"A blue heeler from Brisbane who makes dads cry.",a:"Bluey",also:"",x:["Bingo","Clifford","Dogmatix"]},
 {q:"He says ogres are like onions.",a:"Shrek",also:"",x:["Donkey","Fiona","The Hulk"]}]},
{name:"Use Your Noodle",qs:[
 {q:"Lady and the Tramp kissed over this.",a:"Spaghetti",also:"spaghetti and meatballs",x:["Ravioli","Macaroni","Penne"]},
 {q:"Flat sheets, many layers, and always too much.",a:"Lasagne",also:"lasagna",x:["Cannelloni","Tortellini","Risotto"]},
 {q:"Egg, cheese, pork, and never, ever cream.",a:"Carbonara",also:"",x:["Bolognese","Alfredo","Pesto"]},
 {q:"It's shaped like bow ties. Italians say butterflies.",a:"Farfalle",also:"bow tie pasta",x:["Fusilli","Orzo","Rigatoni"]}]},
{name:"Street Smarts",qs:[
 {q:"Big Bird lives here, next to a bin with a tenant.",a:"Sesame Street",also:"",x:["Ramsay Street","Coronation Street","Elm Street"]},
 {q:"New York's musicals all want to be on this street.",a:"Broadway",also:"",x:["Fifth Avenue","Madison Avenue","Park Avenue"]},
 {q:"Las Vegas built its casinos along this.",a:"The Strip",also:"strip, las vegas strip",x:["The Mall","The Loop","The Mile"]},
 {q:"The dearest blue square on the London Monopoly board.",a:"Mayfair",also:"",x:["Park Lane","Old Kent Road","Bond Street"]}]},
{name:"Speak Strayan",qs:[
 {q:"The bit of the day after lunch, in Australian.",a:"Arvo",also:"the arvo, this arvo",x:["Smoko","Brekkie","Avo"]},
 {q:"A toilet, in Australian. Check for spiders.",a:"Dunny",also:"the dunny, loo",x:["Esky","Ute","Donga"]},
 {q:"McDonald's, in Australian.",a:"Macca's",also:"maccas",x:["Hungry Jack's","Bottle-o","Servo"]},
 {q:"Where you buy petrol and a pie, in Australian.",a:"Servo",also:"the servo, service station",x:["Bottle-o","Arvo","Milk bar"]}]},
{name:"A Long Time Ago",qs:[
 {q:"Luke's surname, and his dad's old one.",a:"Skywalker",also:"",x:["Solo","Kenobi","Organa"]},
 {q:"Small, green and wise, and backwards he talks.",a:"Yoda",also:"",x:["Jabba","Grogu","Chewbacca"]},
 {q:"Spock comes from this planet.",a:"Vulcan",also:"",x:["Krypton","Tatooine","Romulus"]},
 {q:"It looks like a police box. It's bigger inside.",a:"The TARDIS",also:"tardis",x:["The Death Star","The Enterprise","The Millennium Falcon"]}]},
{name:"Gym Junkies",qs:[
 {q:"Boxers do it. So do eight-year-olds, with rhymes.",a:"Skipping",also:"skipping rope, skip, jump rope, jumping rope",x:["Hopscotch","Sit-ups","Cartwheels"]},
 {q:"Lie still on your elbows, and suffer.",a:"Plank",also:"a plank, planking",x:["Push-up","Squat","Crunch"]},
 {q:"Squat, plank, jump, swear, repeat.",a:"Burpee",also:"burpees",x:["Lunge","Star jump","Chin-up"]},
 {q:"Three weeks in France, and the winner gets yellow.",a:"Tour de France",also:"the tour de france",x:["Paris Marathon","Le Mans","French Open"]}]},
{name:"Desk Job",qs:[
 {q:"Clippy, the office helper nobody hired, was one.",a:"Paperclip",also:"a paperclip, paper clip",x:["Stapler","Pencil","Bulldog clip"]},
 {q:"Control and this letter undoes your mistake.",a:"Z",also:"control z, zed, zee",x:["X","C","V"]},
 {q:"The email button that ends careers.",a:"Reply all",also:"",x:["Forward","Archive","Send later"]},
 {q:"You're talking, but nobody can hear you. You're on this.",a:"Mute",also:"on mute",x:["Hold","Speaker","Standby"]}]},
{name:"Nanna's House",qs:[
 {q:"Two needles, and a scarf you didn't ask for.",a:"Knitting",also:"knit",x:["Crochet","Sewing","Embroidery"]},
 {q:"They smile at you from a glass by the bed.",a:"False teeth",also:"dentures, teeth",x:["Glasses","Goldfish","Marbles"]},
 {q:"They look like mints. They're for moths.",a:"Mothballs",also:"mothball",x:["Mentos","Golf balls","Bath salts"]},
 {q:"A little lace mat, under everything she owns.",a:"Doily",also:"doilies, a doily",x:["Coaster","Napkin","Cushion"]}]},
{name:"Hold Your Horses",qs:[
 {q:"Australia stops for this race, and the hats.",a:"Melbourne Cup",also:"the melbourne cup",x:["Golden Slipper","Cox Plate","Ashes"]},
 {q:"A horse with one horn and a lot of merchandise.",a:"Unicorn",also:"a unicorn",x:["Rhino","Zebra","Reindeer"]},
 {q:"Horse downstairs, man upstairs.",a:"Centaur",also:"a centaur",x:["Satyr","Griffin","Werewolf"]},
 {q:"The flying horse of Greek myth.",a:"Pegasus",also:"",x:["Phar Lap","Trigger","Black Beauty"]}]},
{name:"Counter Offer",qs:[
 {q:"Your friend bought one, and now won't shut up about it.",a:"Air fryer",also:"an air fryer",x:["Slow cooker","Rice cooker","Blender"]},
 {q:"It screams when the water's ready.",a:"Kettle",also:"the kettle, a kettle",x:["Teapot","Blender","Saucepan"]},
 {q:"It spins your leftovers and beeps until you come.",a:"Microwave",also:"the microwave",x:["Dishwasher","Oven","Freezer"]},
 {q:"Two slots, and never the right setting.",a:"Toaster",also:"a toaster",x:["Kettle","Grill","Waffle iron"]}]},
{name:"Breeds Contempt",qs:[
 {q:"Long dog, short legs, silly name.",a:"Dachshund",also:"sausage dog, dash hound",x:["Greyhound","Beagle","Poodle"]},
 {q:"Cruella wanted 101 of them as a coat.",a:"Dalmatian",also:"dalmatians",x:["Poodle","Husky","Boxer"]},
 {q:"It fits in a handbag, and hates everyone.",a:"Chihuahua",also:"",x:["Labrador","Great Dane","Bulldog"]},
 {q:"Queen Elizabeth's favourite, all ears and no legs.",a:"Corgi",also:"corgis",x:["Spaniel","Pug","Whippet"]}]},
{name:"The Kids' Table",qs:[
 {q:"White bread, butter, hundreds and thousands. That's lunch.",a:"Fairy bread",also:"",x:["French toast","Garlic bread","Lamington"]},
 {q:"It's pink sugar, spun into a cloud.",a:"Fairy floss",also:"cotton candy, candy floss",x:["Sherbet","Marshmallow","Musk stick"]},
 {q:"Chicken, in a shape no chicken has.",a:"Nuggets",also:"chicken nuggets, nugget, a nugget",x:["Drumstick","Schnitzel","Wings"]},
 {q:"Fish don't have these. The freezer aisle says they do.",a:"Fish fingers",also:"fingers, fish sticks",x:["Fish cakes","Calamari","Crab sticks"]}]},
{name:"Best in Show",qs:[
 {q:"The fastest thing on four legs.",a:"Cheetah",also:"a cheetah",x:["Greyhound","Racehorse","Gazelle"]},
 {q:"The fastest man ever, and his surname helped.",a:"Usain Bolt",also:"bolt",x:["Carl Lewis","Jesse Owens","Justin Gatlin"]},
 {q:"The world's highest mountain, now with queues.",a:"Mount Everest",also:"everest",x:["Mont Blanc","Denali","Matterhorn"]},
 {q:"The world's biggest rainforest. Not the one with parcels.",a:"The Amazon",also:"amazon, amazon rainforest",x:["The Daintree","The Congo","Borneo"]}]},
{name:"Top of the Pops",qs:[
 {q:"Date her, and she'll write an album about it.",a:"Taylor Swift",also:"",x:["Katy Perry","Ariana Grande","Dua Lipa"]},
 {q:"The King of Pop, who walked backwards.",a:"Michael Jackson",also:"",x:["Prince","Justin Timberlake","Usher"]},
 {q:"Jamaica's biggest star, with three little birds.",a:"Bob Marley",also:"",x:["Jimmy Cliff","Shaggy","Sean Paul"]},
 {q:"Destiny had children. She went solo.",a:"Beyonce",also:"beyoncé, beyonce knowles",x:["Rihanna","Alicia Keys","Shakira"]}]},
{name:"Camping It Up",qs:[
 {q:"It sleeps four, says the box. The box is lying.",a:"Tent",also:"a tent",x:["Hammock","Caravan","Sleeping bag"]},
 {q:"Bush bread, cooked in the coals.",a:"Damper",also:"",x:["Sourdough","Focaccia","Pumpernickel"]},
 {q:"The swagman waited while this boiled.",a:"Billy",also:"his billy, the billy",x:["Kettle","Jumbuck","Tucker bag"]},
 {q:"Aussies warn every tourist about this falling animal.",a:"Drop bear",also:"drop bears, a drop bear",x:["Bunyip","Hoop snake","Yowie"]}]},
{name:"Starts With A",qs:[
 {q:"It stops a ship, or reads the news.",a:"Anchor",also:"an anchor",x:["Admiral","Antenna","Anvil"]},
 {q:"Squeeze it, and the party's over.",a:"Accordion",also:"an accordion",x:["Alto sax","Amplifier","Autoharp"]},
 {q:"Snow, arriving all at once.",a:"Avalanche",also:"an avalanche",x:["Arctic","Alps","Antarctica"]},
 {q:"Its name is written backwards on the front.",a:"Ambulance",also:"an ambulance",x:["Aeroplane","Army tank","Audi"]}]},
{name:"Starts With D",qs:[
 {q:"Push one over, and they all go.",a:"Domino",also:"dominoes, a domino",x:["Dice","Dartboard","Drum"]},
 {q:"No rain, no grass, one sad farmer.",a:"Drought",also:"a drought",x:["Desert","Dust storm","Deluge"]},
 {q:"He asks about your holiday with both hands in your mouth.",a:"Dentist",also:"a dentist, the dentist",x:["Doctor","Detective","Driver"]},
 {q:"The best part is missing from the middle.",a:"Doughnut",also:"donut, a doughnut",x:["Dumpling","Danish","Digestive"]}]},
{name:"Starts With F",qs:[
 {q:"All that's left of a dinosaur. Museums love them.",a:"Fossil",also:"fossils, a fossil",x:["Footprint","Feather","Fang"]},
 {q:"Blow across it, not into it.",a:"Flute",also:"a flute",x:["French horn","Fiddle","Fife"]},
 {q:"It's a dessert with advice inside.",a:"Fortune cookie",also:"a fortune cookie",x:["Fairy bread","Fruitcake","Flan"]},
 {q:"The sun gives redheads these.",a:"Freckles",also:"freckle",x:["Flakes","Frowns","Fringes"]}]},
{name:"Starts With S",qs:[
 {q:"Every eighties ballad stopped for a solo on this.",a:"Saxophone",also:"sax, a saxophone",x:["Synthesizer","Sitar","Steel drum"]},
 {q:"A photo of you, by you, for everyone.",a:"Selfie",also:"a selfie",x:["Snapshot","Sketch","Slideshow"]},
 {q:"A straw for breathing under water.",a:"Snorkel",also:"a snorkel",x:["Scuba tank","Sponge","Submarine"]},
 {q:"All bones, no body.",a:"Skeleton",also:"a skeleton",x:["Skull","Spectre","Spine"]}]},
{name:"Ends in Et",qs:[
 {q:"Cyclists have to wear one. So did knights.",a:"Helmet",also:"a helmet",x:["Bonnet","Gauntlet","Corset"]},
 {q:"Tiptoes, tights and terrible pain.",a:"Ballet",also:"the ballet",x:["Minuet","Duet","Cabaret"]},
 {q:"It goes to space, or in a salad.",a:"Rocket",also:"a rocket",x:["Comet","Planet","Beet"]},
 {q:"Linus from Peanuts never lets go of his.",a:"Blanket",also:"a blanket, security blanket",x:["Jacket","Trumpet","Basket"]}]},
{name:"Double Agents",qs:[
 {q:"Trees have it. Dogs do it.",a:"Bark",also:"",x:["Leaves","Howl","Roots"]},
 {q:"It balances a ball, or closes an envelope.",a:"Seal",also:"a seal",x:["Stamp","Clown","Walrus"]},
 {q:"It lifts steel, or stands in a pond on one leg.",a:"Crane",also:"a crane",x:["Hoist","Flamingo","Forklift"]},
 {q:"It holds the beer, or throws the baseball.",a:"Pitcher",also:"a pitcher",x:["Jug","Catcher","Mug"]}]},
{name:"Drawer of Doom",qs:[
 {q:"No wine without it, unless it's a screw top.",a:"Corkscrew",also:"a corkscrew, bottle opener",x:["Can opener","Peeler","Skewer"]},
 {q:"You must click these twice before you barbecue.",a:"Tongs",also:"a pair of tongs",x:["Scissors","Pliers","Chopsticks"]},
 {q:"It drains the pasta, and makes a decent hat.",a:"Colander",also:"strainer, a colander",x:["Saucepan","Ladle","Mixing bowl"]},
 {q:"Cartoon wives wait behind the door with this.",a:"Rolling pin",also:"a rolling pin",x:["Frying pan","Spatula","Cleaver"]}]},
{name:"One Potato, Two Potato",qs:[
 {q:"In England, these come with fish and a seagull.",a:"Chips",also:"chip, fries, hot chips",x:["Crisps","Peas","Gems"]},
 {q:"Bangers need this.",a:"Mash",also:"mashed potato, mashed potatoes",x:["Gravy","Peas","Coleslaw"]},
 {q:"Macca's serves it at breakfast. It's shaped like soap.",a:"Hash brown",also:"hash browns, a hash brown",x:["Potato cake","Rosti","Croquette"]},
 {q:"At the pub, they come with sour cream and sweet chilli.",a:"Wedges",also:"potato wedges",x:["Skins","Gnocchi","Gems"]}]},
{name:"Cake Tin",qs:[
 {q:"Sponge, chocolate, coconut, and somehow patriotic.",a:"Lamington",also:"lamingtons, a lamington",x:["Neenish tart","Swiss roll","Fairy cake"]},
 {q:"It's cheese, on a biscuit, and it's dessert.",a:"Cheesecake",also:"a cheesecake",x:["Trifle","Custard tart","Mud cake"]},
 {q:"He ran from everyone, then trusted a fox.",a:"The Gingerbread Man",also:"gingerbread man, gingerbread",x:["The Pillsbury Doughboy","The Muffin Man","Mr Kipling"]},
 {q:"Cake for one. Nobody stops at one.",a:"Cupcake",also:"a cupcake, cupcakes",x:["Scone","Slice","Loaf"]}]},
{name:"Smoko Break",qs:[
 {q:"Mario's actual job.",a:"Plumber",also:"a plumber, plumbing",x:["Painter","Chef","Gardener"]},
 {q:"Don't do this job with wet hands.",a:"Electrician",also:"an electrician, sparky",x:["Tiler","Bricklayer","Glazier"]},
 {q:"Jesus had this trade before he went on tour.",a:"Carpenter",also:"a carpenter, carpentry, chippy",x:["Shepherd","Fisherman","Stonemason"]},
 {q:"The baker and the candlestick maker's mate.",a:"Butcher",also:"the butcher",x:["Cobbler","Tailor","Barber"]}]},
{name:"Cape Fear",qs:[
 {q:"Her lasso makes you tell the truth.",a:"Wonder Woman",also:"",x:["Catwoman","Supergirl","Black Widow"]},
 {q:"He went to war with a shield and no gun.",a:"Captain America",also:"",x:["Ant-Man","Hawkeye","The Flash"]},
 {q:"Billionaire, genius, and mostly a suit.",a:"Iron Man",also:"tony stark",x:["Lex Luthor","Green Lantern","Doctor Strange"]},
 {q:"Claws, sideburns, and played by an Aussie.",a:"Wolverine",also:"logan",x:["Sabretooth","Magneto","Black Panther"]}]},
{name:"Text Appeal",qs:[
 {q:"Three letters, typed by someone who isn't laughing.",a:"LOL",also:"laugh out loud",x:["BRB","OMG","FYI"]},
 {q:"Tiny yellow faces that have your feelings for you.",a:"Emojis",also:"emoji, emoticons",x:["Hashtags","Stickers","Avatars"]},
 {q:"It thinks you meant duck. You never mean duck.",a:"Autocorrect",also:"auto correct, predictive text",x:["Spam","Voicemail","Siri"]},
 {q:"They never text back. It's named after something at Halloween.",a:"Ghosting",also:"ghosted",x:["Trolling","Catfishing","Spamming"]}]},
{name:"Social Climbers",qs:[
 {q:"Your nephew dances here for strangers.",a:"TikTok",also:"tick tock, tik tok",x:["Spotify","Reddit","Snapchat"]},
 {q:"Where you learn plumbing at eleven at night.",a:"YouTube",also:"you tube",x:["Netflix","Twitch","Wikipedia"]},
 {q:"Your lunch, with a filter on it.",a:"Instagram",also:"insta",x:["Pinterest","Tinder","Twitter"]},
 {q:"Everyone here is thrilled to announce something.",a:"LinkedIn",also:"linked in",x:["Gmail","Zoom","Slack"]}]},
{name:"Sitcom Down",qs:[
 {q:"Michael Scott runs this place, badly.",a:"The Office",also:"office",x:["Parks and Recreation","Cheers","Scrubs"]},
 {q:"It's a show about nothing.",a:"Seinfeld",also:"",x:["Frasier","Everybody Loves Raymond","The Nanny"]},
 {q:"Basil runs the worst hotel in Torquay.",a:"Fawlty Towers",also:"",x:["Dad's Army","Blackadder","Yes Minister"]},
 {q:"Two foxy ladies from Fountain Lakes.",a:"Kath and Kim",also:"kath & kim",x:["Absolutely Fabulous","The Castle","Packed to the Rafters"]}]},
{name:"Kick Off",qs:[
 {q:"Twelve yards, one keeper, and a nation in tears.",a:"Penalty",also:"a penalty, penalty kick, penalty shootout",x:["Corner","Throw-in","Free kick"]},
 {q:"No one has ever explained this soccer rule to their partner.",a:"Offside",also:"the offside rule, offside rule",x:["Handball","Extra time","Advantage"]},
 {q:"See this, and it's an early shower.",a:"Red card",also:"a red card",x:["White flag","Yellow card","Whistle"]},
 {q:"The only one on the team allowed to use hands.",a:"Goalkeeper",also:"keeper, goalie, the goalkeeper",x:["Striker","Captain","Sweeper"]}]},
{name:"It's Just Not Cricket",qs:[
 {q:"Australia and England fight over this tiny urn.",a:"The Ashes",also:"ashes",x:["The Bledisloe Cup","The Claret Jug","The Ryder Cup"]},
 {q:"Three sticks, or the end of the day's play.",a:"Stumps",also:"the stumps, stump",x:["Bails","Slips","Pads"]},
 {q:"Three wickets in three balls.",a:"Hat-trick",also:"hat trick, a hat trick",x:["Maiden over","Full toss","Triple play"]},
 {q:"A hundred runs, and a wave of the bat.",a:"Century",also:"a century, a ton, ton",x:["Innings","Boundary","Duck"]}]},
{name:"Dad Jokes",qs:[
 {q:"What's brown and sticky?",a:"A stick",also:"stick",x:["Honey","Mud","Caramel"]},
 {q:"What's orange, and sounds like a parrot?",a:"A carrot",also:"carrot",x:["A pumpkin","A goldfish","A mango"]},
 {q:"What do you call a bear with no teeth?",a:"A gummy bear",also:"gummy bear, gummy",x:["A koala","A teddy bear","A polar bear"]},
 {q:"What do you call a bull that's asleep?",a:"A bulldozer",also:"bulldozer",x:["A couch cow","A bullfrog","A bed bull"]}]},
{name:"Riddle Me This",qs:[
 {q:"It gets wetter while it dries.",a:"A towel",also:"towel",x:["Soap","Rain","A hairdryer"]},
 {q:"It has a neck, but no head.",a:"A bottle",also:"bottle",x:["A giraffe","A coin","A snail"]},
 {q:"The more you take, the more you leave behind.",a:"Footsteps",also:"steps, footprints, a step",x:["Photos","Money","Breaths"]},
 {q:"It's full of holes, and still holds water.",a:"A sponge",also:"sponge",x:["A net","A bucket","Swiss cheese"]}]},
{name:"Nanna Always Said",qs:[
 {q:"Too many cooks spoil this.",a:"The broth",also:"broth, soup",x:["The cake","The stew","The party"]},
 {q:"A watched pot never does this.",a:"Boils",also:"boil, boiling",x:["Cools","Breaks","Sings"]},
 {q:"People in glass houses shouldn't throw these.",a:"Stones",also:"stone, rocks",x:["Parties","Plates","Tantrums"]},
 {q:"One bird in your hand beats two in here.",a:"The bush",also:"in the bush, bush, a bush",x:["The cage","The oven","The nest"]}]},
{name:"Zoo Do You Think You Are?",qs:[
 {q:"Everyone ignores it, and it takes up the whole room.",a:"The elephant",also:"elephant, elephant in the room",x:["The gorilla","The hippo","The bear"]},
 {q:"Tell the secret, and you've let this out of the bag.",a:"The cat",also:"cat",x:["The ferret","The snake","The rabbit"]},
 {q:"One stone, two of these.",a:"Birds",also:"two birds, bird",x:["Rabbits","Windows","Fish"]},
 {q:"Grab the bull by these.",a:"The horns",also:"horns, horn",x:["The tail","The ears","The nose"]}]},
{name:"Face Value",qs:[
 {q:"Longer lashes, and messier crying.",a:"Mascara",also:"",x:["Blush","Eyeliner","Foundation"]},
 {q:"You can put it on a pig. It's still a pig.",a:"Lipstick",also:"",x:["Perfume","Glitter","A wig"]},
 {q:"Pluck too many, and you look surprised forever.",a:"Eyebrows",also:"eyebrow, brows",x:["Eyelashes","Nose hairs","Freckles"]},
 {q:"Two dents that make a smile cuter.",a:"Dimples",also:"dimple",x:["Wrinkles","Cheekbones","Fangs"]}]},
{name:"Furniture Removal",qs:[
 {q:"It eats coins, remotes, and the good pen.",a:"The couch",also:"couch, sofa, lounge, a couch",x:["The desk","The bookcase","The piano"]},
 {q:"Every sibling fights for the top of this.",a:"Bunk bed",also:"bunk beds, a bunk bed, bunk",x:["Ladder","Hammock","Cot"]},
 {q:"It moves all day, and goes nowhere.",a:"Rocking chair",also:"a rocking chair",x:["Footstool","Recliner","Wheelbarrow"]},
 {q:"It's Narnia's front door.",a:"Wardrobe",also:"a wardrobe, the wardrobe",x:["Fireplace","Mirror","Bookcase"]}]},
{name:"Plane Speaking",qs:[
 {q:"Your worst photo, in a little book.",a:"Passport",also:"a passport, your passport",x:["Boarding pass","Visa","Yearbook"]},
 {q:"It's 3 am in Paris, and your body wants lunch.",a:"Jet lag",also:"jetlag",x:["Insomnia","Vertigo","Homesickness"]},
 {q:"Speed bumps in the sky.",a:"Turbulence",also:"",x:["Take-off","Wind shear","Autopilot"]},
 {q:"It goes round and round, without your bag.",a:"Baggage carousel",also:"luggage carousel, carousel, baggage claim",x:["Revolving door","Escalator","Propeller"]}]},
{name:"Fair Enough",qs:[
 {q:"Queue for an hour, then scream for a minute.",a:"Roller coaster",also:"a roller coaster, rollercoaster",x:["Water slide","Haunted house","Chairlift"]},
 {q:"You drive badly here on purpose.",a:"Dodgems",also:"dodgem cars, bumper cars",x:["Go-karts","Monorail","Mini golf"]},
 {q:"Horses on poles, and nobody ever wins.",a:"Merry-go-round",also:"carousel, merry go round",x:["Rodeo","Teacups","Pirate ship"]},
 {q:"Ten clowns, open mouths, one ping pong ball.",a:"Laughing clowns",also:"the laughing clowns, clowns, sideshow clowns",x:["Hoopla","Whack-a-mole","Coconut shy"]}]},
{name:"Shop Till You Drop",qs:[
 {q:"Hammers, pot plants and a snag on Saturdays.",a:"Bunnings",also:"bunnings warehouse",x:["Officeworks","Harvey Norman","Mitre 10"]},
 {q:"You went in for milk and came out with a kayak.",a:"Aldi",also:"",x:["Coles","Kmart","David Jones"]},
 {q:"You throw it out the day before you need it.",a:"Receipt",also:"the receipt, a receipt",x:["Coupon","Loyalty card","Price tag"]},
 {q:"One wheel always has its own plans.",a:"Trolley",also:"shopping trolley, a trolley, shopping cart",x:["Basket","Checkout","Escalator"]}]},
{name:"Postcard Perfect",qs:[
 {q:"Its lifeguards got their own TV show.",a:"Bondi Beach",also:"bondi",x:["Manly","Cottesloe","Noosa"]},
 {q:"It's big, it's red, and you can't climb it any more.",a:"Uluru",also:"ayers rock",x:["Kata Tjuta","The Bungle Bungles","Hanging Rock"]},
 {q:"It's alive, and you can see it from space.",a:"The Great Barrier Reef",also:"great barrier reef, barrier reef",x:["Kakadu","Fraser Island","Ningaloo"]},
 {q:"Sydney's harbourside rides. You walk in through a mouth.",a:"Luna Park",also:"",x:["Dreamworld","Movie World","Wonderland"]}]},
{name:"Garden Variety",qs:[
 {q:"It starts at 7 am on Sunday, next door.",a:"Lawn mower",also:"a lawn mower, lawnmower, mower",x:["Hedge trimmer","Chainsaw","Sprinkler"]},
 {q:"Rotting scraps, but smug about it.",a:"Compost",also:"",x:["Mulch","Fertiliser","Topsoil"]},
 {q:"Plants nobody invited.",a:"Weeds",also:"weed",x:["Ferns","Succulents","Herbs"]},
 {q:"Florists triple its price on the 14th of February.",a:"Rose",also:"roses, red rose, red roses, a rose",x:["Carnation","Lily","Orchid"]}]},
{name:"Jurassic Lark",qs:[
 {q:"Big plates on its back, tiny walnut of a brain.",a:"Stegosaurus",also:"",x:["Triceratops","Diplodocus","Ankylosaurus"]},
 {q:"It opened the kitchen door in Jurassic Park.",a:"Velociraptor",also:"raptor, a raptor",x:["T. rex","Iguanodon","Spinosaurus"]},
 {q:"It flew, and it wasn't really a dinosaur.",a:"Pterodactyl",also:"pterosaur, pteranodon",x:["Archaeopteryx","Plesiosaur","Brontosaurus"]},
 {q:"It ruined everything for the dinosaurs in one day.",a:"Asteroid",also:"an asteroid, meteor, a meteor, meteorite",x:["Flood","Ice age","Earthquake"]}]},
{name:"Hogwarts Express",qs:[
 {q:"Half giant, full softie, and terrible with dragons.",a:"Hagrid",also:"rubeus hagrid",x:["Dumbledore","Snape","Filch"]},
 {q:"She did the homework for all three of them.",a:"Hermione",also:"hermione granger",x:["Ginny","Luna","McGonagall"]},
 {q:"It's played on broomsticks, and the rules make no sense.",a:"Quidditch",also:"",x:["Hopscotch","Lacrosse","Exploding Snap"]},
 {q:"Harry sleeps in the cupboard under these.",a:"The stairs",also:"stairs, staircase",x:["The sink","The roof","The bed"]}]},
{name:"Somewhere Over the Rainbow",qs:[
 {q:"Dorothy told Toto they weren't here any more.",a:"Kansas",also:"",x:["Texas","Oklahoma","Nebraska"]},
 {q:"He wanted a heart, and some oil.",a:"The Tin Man",also:"tin man",x:["The Scarecrow","The Wizard","The Lion"]},
 {q:"He wanted courage.",a:"The Cowardly Lion",also:"lion, the lion, cowardly lion",x:["The Scarecrow","The Tin Man","Toto"]},
 {q:"The Wizard lives here. Green is compulsory.",a:"Emerald City",also:"the emerald city",x:["Munchkinland","Narnia","Gotham City"]}]},
{name:"Cocoa Loco",qs:[
 {q:"Triangles that attack the roof of your mouth.",a:"Toblerone",also:"",x:["Crunchie","Terry's Orange","Cadbury Roses"]},
 {q:"Four fingers and a break.",a:"Kit Kat",also:"kitkat",x:["Twix","Time Out","Cherry Ripe"]},
 {q:"It's a frog. It's chocolate. It used to cost ten cents.",a:"Freddo",also:"freddo frog, freddo frogs",x:["Caramello Koala","Milky Way","Chomp"]},
 {q:"A hazelnut in gold foil, for ambassadors.",a:"Ferrero Rocher",also:"ferrero",x:["Lindt","Baci","After Eight"]}]},
{name:"Soft Drinking Problem",qs:[
 {q:"Its secret recipe sits in a vault in Atlanta.",a:"Coca-Cola",also:"coke, coca cola",x:["Pepsi","Fanta","Dr Pepper"]},
 {q:"Kelis brought all the boys to the yard with hers.",a:"Milkshake",also:"a milkshake, my milkshake",x:["Smoothie","Slushie","Cordial"]},
 {q:"What life wants you to make.",a:"Lemonade",also:"",x:["Orange juice","Cider","Punch"]},
 {q:"It gives you wings, and a racing heart.",a:"Red Bull",also:"",x:["Gatorade","Monster","Powerade"]}]},
{name:"Happily Ever Laughter",qs:[
 {q:"She left one on the stairs. It only fits her.",a:"Glass slipper",also:"a glass slipper, slipper, shoe",x:["Tiara","Ball gown","Magic mirror"]},
 {q:"She pricked her finger, and slept for a hundred years.",a:"Sleeping Beauty",also:"aurora, briar rose",x:["Snow White","Thumbelina","Belle"]},
 {q:"Belle came for her father, and stayed for his library.",a:"The Beast",also:"beast",x:["Gaston","Prince Charming","Shrek"]},
 {q:"He won't grow up, and he can't keep his shadow.",a:"Peter Pan",also:"",x:["Captain Hook","Pinocchio","The Little Prince"]}]},
{name:"Body Talks Back",qs:[
 {q:"It's ticklish, and it needs deodorant.",a:"Armpit",also:"armpits, underarm",x:["Foot","Knee","Neck"]},
 {q:"You have an innie or an outie.",a:"Belly button",also:"navel, a belly button",x:["Nostril","Ear lobe","Elbow"]},
 {q:"It tastes, it talks, and it's rude to poke it out.",a:"Tongue",also:"the tongue, your tongue",x:["Lip","Tooth","Finger"]},
 {q:"Some people have two, if they look down.",a:"Chin",also:"a chin, chins",x:["Nose","Forehead","Shoulder"]}]},
{name:"Hocus Pocus",qs:[
 {q:"It lives in the magician's hat.",a:"Rabbit",also:"a rabbit, bunny, white rabbit",x:["Mouse","Dove","Snake"]},
 {q:"The magic word. Now check your wallet.",a:"Abracadabra",also:"",x:["Bibbidi-bobbidi-boo","Shazam","Alakazam"]},
 {q:"He could get out of anything, upside down, in chains.",a:"Harry Houdini",also:"houdini",x:["David Copperfield","Siegfried and Roy","Merlin"]},
 {q:"He keeps five balls in the air for a living.",a:"Juggler",also:"a juggler, juggling",x:["Acrobat","Lion tamer","Tightrope walker"]}]},
{name:"Noise Complaint",qs:[
 {q:"The real reason for separate bedrooms.",a:"Snoring",also:"snore, snores",x:["Talking","Coughing","Crickets"]},
 {q:"The present you buy for your enemy's child.",a:"Drums",also:"drum kit, a drum, drum, drum set",x:["Piano","Harp","Guitar"]},
 {q:"This bird laughs at you at five in the morning.",a:"Kookaburra",also:"a kookaburra",x:["Galah","Lorikeet","Rooster"]},
 {q:"It moves your neighbour's leaves to your place.",a:"Leaf blower",also:"a leaf blower, blower",x:["Rake","Pool cleaner","Whipper snipper"]}]}];
const MORE2=[
{name:"Under the Microscope",qs:[
 {q:"The powerhouse of the cell. You remembered one thing.",a:"Mitochondria",also:"mitochondrion",x:["Nucleus", "Ribosome", "Membrane"]},
 {q:"Leaves are green because of this.",a:"Chlorophyll",also:"",x:["Chlorine", "Carotene", "Melanin"]},
 {q:"The blood type that can receive from anyone.",a:"AB positive",also:"AB, AB plus",x:["O negative", "A positive", "B negative"]},
 {q:"Twisted ladder, and two scientists took the credit.",a:"DNA",also:"double helix",x:["RNA", "Protein", "Chromosome"]}]},
{name:"Crowning Glory",qs:[
 {q:"Her face is on more coins than anyone in history.",a:"Queen Elizabeth the Second",also:"Elizabeth II, queen elizabeth",x:["Queen Victoria", "Queen Anne", "Mary the First"]},
 {q:"France's queen who probably never mentioned cake.",a:"Marie Antoinette",also:"",x:["Catherine de Medici", "Eugenie", "Joan of Arc"]},
 {q:"Russia's Great empress, and she was German.",a:"Catherine the Great",also:"Catherine, Catherine II",x:["Anastasia", "Empress Elizabeth", "Alexandra"]},
 {q:"He gave up the British throne for an American divorcee.",a:"Edward the Eighth",also:"Edward VIII, King Edward",x:["George the Fifth", "George the Sixth", "Edward the Seventh"]}]},
{name:"Capital Offences",qs:[
 {q:"Not Istanbul, however much you insist.",a:"Ankara",also:"",x:["Izmir", "Antalya", "Bursa"]},
 {q:"Not Rio. The purpose-built one.",a:"Brasilia",also:"",x:["Sao Paulo", "Salvador", "Recife"]},
 {q:"Not Toronto, sorry.",a:"Ottawa",also:"",x:["Montreal", "Vancouver", "Quebec City"]},
 {q:"Not Casablanca, whatever Bogart says.",a:"Rabat",also:"",x:["Marrakesh", "Fez", "Tangier"]}]},
{name:"Poison Pen",qs:[
 {q:"Agatha Christie's old lady detective.",a:"Miss Marple",also:"Marple, Jane Marple",x:["Jessica Fletcher", "Mrs Hudson", "Nancy Drew"]},
 {q:"Socrates drank this and did not ask for seconds.",a:"Hemlock",also:"",x:["Arsenic", "Cyanide", "Belladonna"]},
 {q:"It smells of almonds, in every whodunnit.",a:"Cyanide",also:"",x:["Strychnine", "Arsenic", "Ricin"]},
 {q:"This deadly plant's name means beautiful lady.",a:"Belladonna",also:"deadly nightshade",x:["Foxglove", "Oleander", "Wolfsbane"]}]},
{name:"Roman Holiday",qs:[
 {q:"Three coins go in this, over your shoulder.",a:"Trevi Fountain",also:"the Trevi fountain",x:["The Tiber", "Spanish Steps", "The Pantheon"]},
 {q:"The river running through Rome.",a:"Tiber",also:"the Tiber",x:["Arno", "Po", "Rubicon"]},
 {q:"Twins raised by a wolf. Name either one.",a:"Romulus and Remus",also:"Romulus, Remus",x:["Castor and Pollux", "Cain and Abel", "Apollo and Mars"]},
 {q:"Crossing this river meant no going back for Caesar.",a:"Rubicon",also:"the Rubicon",x:["Rhine", "Tiber", "Danube"]}]},
{name:"Hard to Swallow",qs:[
 {q:"This Japanese fish can kill you if the chef slips.",a:"Fugu",also:"pufferfish, blowfish",x:["Toro", "Unagi", "Hamachi"]},
 {q:"French for fat liver.",a:"Foie gras",also:"",x:["Pate", "Confit", "Terrine"]},
 {q:"The world's priciest coffee passes through this animal.",a:"Civet",also:"civet cat, luwak",x:["Monkey", "Mongoose", "Fruit bat"]},
 {q:"Iceland ferments this, then apologises.",a:"Shark",also:"hakarl",x:["Herring", "Cod", "Seal"]}]},
{name:"Court in the Act",qs:[
 {q:"Wimbledon's snack of choice, with cream.",a:"Strawberries",also:"strawberry",x:["Raspberries", "Cherries", "Peaches"]},
 {q:"Forty all.",a:"Deuce",also:"",x:["Advantage", "Tie-break", "Let"]},
 {q:"He beat Federer in the epic 2008 Wimbledon final.",a:"Rafael Nadal",also:"Nadal, Rafa",x:["Novak Djokovic", "Andy Murray", "Andy Roddick"]},
 {q:"She won the 2022 Australian Open, then retired at 25.",a:"Ash Barty",also:"Barty, Ashleigh Barty",x:["Serena Williams", "Naomi Osaka", "Sam Stosur"]}]},
{name:"Curtain Call",qs:[
 {q:"He waits by a tree for someone who never turns up.",a:"Waiting for Godot",also:"Godot",x:["Death of a Salesman", "The Cherry Orchard", "Endgame"]},
 {q:"Willy Loman's line of work.",a:"Salesman",also:"sales",x:["Barber", "Tailor", "Banker"]},
 {q:"Nora slams the door on her marriage in this Ibsen play.",a:"A Doll's House",also:"Dolls house",x:["Hedda Gabler", "The Seagull", "Ghosts"]},
 {q:"Hip hop, ten dollar bills and a duel.",a:"Hamilton",also:"Alexander Hamilton",x:["Rent", "In the Heights", "Chicago"]}]},
{name:"Lost in Translation",qs:[
 {q:"German for lightning war.",a:"Blitzkrieg",also:"blitz",x:["Luftwaffe", "Panzer", "Anschluss"]},
 {q:"Latin for seize the day.",a:"Carpe diem",also:"",x:["Veni vidi vici", "Et cetera", "Ad hoc"]},
 {q:"Spanish for the boy, and it ruins our weather.",a:"El Nino",also:"El Niño",x:["La Nina", "El Dorado", "El Chapo"]},
 {q:"Italian for strong or loud, on sheet music.",a:"Forte",also:"fortissimo",x:["Presto", "Allegro", "Largo"]}]},
{name:"Big Bangs",qs:[
 {q:"Nobel felt rather guilty after inventing this.",a:"Dynamite",also:"",x:["Gunpowder", "Napalm", "The grenade"]},
 {q:"China invented these to scare off evil spirits.",a:"Fireworks",also:"firecrackers",x:["Cannons", "Gongs", "Sirens"]},
 {q:"Guy Fawkes tried to blow this up.",a:"Parliament",also:"houses of parliament, house of lords",x:["The Tower of London", "Buckingham Palace", "London Bridge"]},
 {q:"This island exploded in 1883, and Perth heard it.",a:"Krakatoa",also:"Krakatau",x:["Tambora", "Bali", "Pinatubo"]}]},
{name:"Flight Risk",qs:[
 {q:"The Wright brothers' day job was selling these.",a:"Bicycles",also:"bikes, bicycle, bike",x:["Kites", "Cars", "Shoes"]},
 {q:"It burst into flames over New Jersey in 1937.",a:"The Hindenburg",also:"Hindenburg",x:["The Spruce Goose", "The Spirit of St Louis", "The R101"]},
 {q:"She vanished over the Pacific in 1937.",a:"Amelia Earhart",also:"Earhart",x:["Amy Johnson", "Nancy Bird Walton", "Bessie Coleman"]},
 {q:"It is bright orange. Pilots call it something else.",a:"Black box",also:"flight recorder, the black box",x:["Ejector seat", "Life jacket", "Wind sock"]}]},
{name:"Written in Stone",qs:[
 {q:"It cracked the code of the hieroglyphs.",a:"Rosetta Stone",also:"the Rosetta stone",x:["The Philosopher's Stone", "The Stone of Scone", "The Moabite Stone"]},
 {q:"Kiss this in Ireland and never shut up again.",a:"Blarney Stone",also:"the Blarney stone",x:["The Giant's Causeway", "The Rock of Cashel", "The Hill of Tara"]},
 {q:"Michelangelo carved David from this.",a:"Marble",also:"",x:["Granite", "Sandstone", "Alabaster"]},
 {q:"Pull this from a stone and you are king of England.",a:"Excalibur",also:"a sword, sword, the sword in the stone",x:["The Holy Grail", "The Round Table", "The crown"]}]},
{name:"The Name's Familiar",qs:[
 {q:"Samuel Clemens wrote Huckleberry Finn under this name.",a:"Mark Twain",also:"Twain",x:["Jack London", "Walt Whitman", "O. Henry"]},
 {q:"Norma Jeane found fame under this one.",a:"Marilyn Monroe",also:"Marilyn",x:["Audrey Hepburn", "Rita Hayworth", "Judy Garland"]},
 {q:"Reginald Dwight, in very large glasses.",a:"Elton John",also:"Elton",x:["Cat Stevens", "George Michael", "Billy Joel"]},
 {q:"Eric Blair wrote about Big Brother as this man.",a:"George Orwell",also:"Orwell",x:["Aldous Huxley", "H. G. Wells", "Graham Greene"]}]},
{name:"Cold Cases",qs:[
 {q:"Whitechapel, 1888, and never caught.",a:"Jack the Ripper",also:"",x:["Sweeney Todd", "Doctor Crippen", "Burke and Hare"]},
 {q:"He hijacked a plane, parachuted out and vanished.",a:"D. B. Cooper",also:"DB Cooper, Cooper, D B Cooper",x:["John Dillinger", "Frank Abagnale", "Ronnie Biggs"]},
 {q:"The ship found sailing in 1872 with nobody aboard.",a:"Mary Celeste",also:"the Mary Celeste, Marie Celeste",x:["The Lusitania", "The Flying Dutchman", "The Batavia"]},
 {q:"Union boss, last seen in 1975. Check the concrete.",a:"Jimmy Hoffa",also:"Hoffa",x:["Al Capone", "John Gotti", "Bugsy Siegel"]}]},
{name:"Money for Nothing",qs:[
 {q:"The Dutch went mad over this flower in 1637.",a:"Tulip",also:"tulips",x:["Rose", "Orchid", "Daffodil"]},
 {q:"His pyramid scheme got named after him.",a:"Charles Ponzi",also:"Ponzi",x:["Bernie Madoff", "John Law", "Jordan Belfort"]},
 {q:"When the market falls, blame this animal.",a:"Bear",also:"bears, a bear",x:["Bull", "Hyena", "Snake"]},
 {q:"The mystery inventor of Bitcoin.",a:"Satoshi Nakamoto",also:"Satoshi, Nakamoto",x:["Elon Musk", "Vitalik Buterin", "Tim Berners-Lee"]}]},
{name:"Cloud Nine",qs:[
 {q:"The flat, grey, boring cloud.",a:"Stratus",also:"",x:["Cirrus", "Cumulus", "Nimbus"]},
 {q:"Thin and wispy, like a comb-over.",a:"Cirrus",also:"",x:["Cumulus", "Stratus", "Cumulonimbus"]},
 {q:"Harry Potter's first proper broomstick.",a:"Nimbus 2000",also:"nimbus, nimbus two thousand",x:["Firebolt", "Cleansweep Seven", "Comet 260"]},
 {q:"Wordsworth, lonely as a cloud, spotted these.",a:"Daffodils",also:"daffodil",x:["Tulips", "Lambs", "Bluebells"]}]},
{name:"Family Feud",qs:[
 {q:"Oedipus killed his dad, then married her.",a:"His mother",also:"his mum, mother, mum, Jocasta",x:["His sister", "His aunt", "His stepmother"]},
 {q:"The Montagues' sworn enemies.",a:"The Capulets",also:"Capulet, Capulets",x:["The Medicis", "The Borgias", "The Lannisters"]},
 {q:"Hamlet's uncle, stepdad and main problem.",a:"Claudius",also:"",x:["Polonius", "Laertes", "Horatio"]},
 {q:"Cain killed him. There were not many suspects.",a:"Abel",also:"",x:["Seth", "Noah", "Adam"]}]},
{name:"Gut Feelings",qs:[
 {q:"It is about six metres long, and called small.",a:"Small intestine",also:"the small intestine, small bowel",x:["Stomach", "Oesophagus", "Colon"]},
 {q:"It makes bile, and it can grow back.",a:"Liver",also:"the liver",x:["Kidney", "Spleen", "Gallbladder"]},
 {q:"You have two. You can give one away.",a:"Kidneys",also:"kidney",x:["Livers", "Hearts", "Stomachs"]},
 {q:"This muscle gives you hiccups.",a:"Diaphragm",also:"the diaphragm",x:["Bicep", "Glute", "Quadriceps"]}]},
{name:"Cutting Edge",qs:[
 {q:"Occam used this to shave off silly theories.",a:"A razor",also:"razor, Occam's razor",x:["Scissors", "An axe", "A scalpel"]},
 {q:"Damocles had this hanging over his head.",a:"A sword",also:"sword",x:["A guillotine", "A rock", "A chandelier"]},
 {q:"Alexander the Great cut this instead of untying it.",a:"The Gordian knot",also:"gordian knot, a knot, knot",x:["The Golden Fleece", "The Trojan rope", "Medusa's hair"]},
 {q:"Delilah's target, on another Bible hero's head.",a:"Hair",also:"his hair, Samson's hair",x:["His beard", "His ear", "His crown"]}]},
{name:"Pole Position",qs:[
 {q:"He matched Schumacher's seven F1 titles.",a:"Lewis Hamilton",also:"Hamilton",x:["Max Verstappen", "Ayrton Senna", "Alain Prost"]},
 {q:"Italy's prancing horse.",a:"Ferrari",also:"",x:["Lamborghini", "Maserati", "Alfa Romeo"]},
 {q:"Bathurst's mountain.",a:"Mount Panorama",also:"panorama",x:["Mount Kosciuszko", "Mount Buller", "Mount Tamborine"]},
 {q:"Le Mans drivers race for this many hours.",a:"24",also:"twenty four, 24 hours",x:["12", "48", "36"]}]},
{name:"Empire State",qs:[
 {q:"Constantinople was its capital after Rome fell.",a:"Byzantine Empire",also:"Byzantine, the Byzantine empire, eastern roman empire",x:["Persian Empire", "Holy Roman Empire", "Carthaginian Empire"]},
 {q:"Xerxes and Darius ran this one.",a:"Persian Empire",also:"Persian, Persia, Achaemenid",x:["Egyptian Empire", "Babylonian Empire", "Macedonian Empire"]},
 {q:"It had tea, cricket and a quarter of the planet.",a:"British Empire",also:"British, Britain, the British empire",x:["French Empire", "Spanish Empire", "Dutch Empire"]},
 {q:"The bad guys in Star Wars.",a:"Galactic Empire",also:"the empire, empire, the galactic empire",x:["The Federation", "The Klingons", "The Cylons"]}]},
{name:"Poetic Licence",qs:[
 {q:"It said nevermore, and Poe wrote it down.",a:"A raven",also:"raven, the raven",x:["A crow", "An owl", "A black cat"]},
 {q:"The Anzac Day promise. Lest we...",a:"Forget",also:"",x:["Regret", "Weep", "Fall"]},
 {q:"Two roads diverged, and this poet took one.",a:"Robert Frost",also:"Frost",x:["Walt Whitman", "W. H. Auden", "Ted Hughes"]},
 {q:"Sam-I-Am's breakfast, in an alarming colour.",a:"Green eggs and ham",also:"green eggs",x:["Purple porridge", "Blue bacon", "Red fish"]}]},
{name:"Dead Languages",qs:[
 {q:"I came, I saw, I did this. Caesar said it in Latin.",a:"Conquered",also:"vici, I conquered, veni vidi vici",x:["Left", "Ate", "Wept"]},
 {q:"What e.g. means.",a:"For example",also:"exempli gratia, example",x:["That is", "And so on", "Take note"]},
 {q:"Babylon's wedge-shaped writing.",a:"Cuneiform",also:"",x:["Hieroglyphs", "Linear B", "Sanskrit"]},
 {q:"Vikings carved these letters into stones.",a:"Runes",also:"rune",x:["Hieroglyphs", "Ogham", "Kanji"]}]},
{name:"Breaking Ground",qs:[
 {q:"The supercontinent, before the break-up.",a:"Pangaea",also:"Pangea",x:["Gondwana", "Zealandia", "Laurasia"]},
 {q:"California's most famous fault.",a:"San Andreas",also:"San Andreas fault, the San Andreas",x:["Hayward", "San Fernando", "Garlock"]},
 {q:"The scale that used to rate earthquakes.",a:"Richter scale",also:"Richter, the Richter scale",x:["Beaufort scale", "Kelvin scale", "Mohs scale"]},
 {q:"Hot rock is magma underground. Above it, this.",a:"Lava",also:"",x:["Ash", "Basalt", "Steam"]}]},
{name:"Secret Agents",qs:[
 {q:"MI5 stays home. This one sends its spies overseas.",a:"MI6",also:"M I 6, MI six, SIS",x:["The CIA", "MI9", "Interpol"]},
 {q:"James Bond wants this shaken.",a:"Martini",also:"vodka martini, a martini",x:["Manhattan", "Gimlet", "Cosmopolitan"]},
 {q:"Dutch dancer, shot as a spy in 1917.",a:"Mata Hari",also:"",x:["Josephine Baker", "Nancy Wake", "Virginia Hall"]},
 {q:"Maxwell Smart took calls on this.",a:"His shoe",also:"shoe, a shoe, shoe phone",x:["His watch", "His tie", "His hat"]}]},
{name:"Founding Fathers",qs:[
 {q:"Father of psychoanalysis, and awkward dinners.",a:"Sigmund Freud",also:"Freud",x:["Carl Jung", "Ivan Pavlov", "B. F. Skinner"]},
 {q:"Father of history, or of lies, depending who you ask.",a:"Herodotus",also:"",x:["Homer", "Plutarch", "Thucydides"]},
 {q:"Father of the computer. His plans had cogs.",a:"Charles Babbage",also:"Babbage",x:["Alan Turing", "Bill Gates", "Blaise Pascal"]},
 {q:"Father of geometry, and of your worst Tuesday.",a:"Euclid",also:"",x:["Pythagoras", "Ptolemy", "Plato"]}]},
{name:"Sting Operation",qs:[
 {q:"It kills more people than any other animal.",a:"Mosquito",also:"mosquitoes, mozzie",x:["Shark", "Snake", "Hippo"]},
 {q:"Sting sang in this band.",a:"The Police",also:"police",x:["The Cure", "Genesis", "Duran Duran"]},
 {q:"It closes Queensland beaches every summer.",a:"Box jellyfish",also:"irukandji, stinger, stingers, jellyfish",x:["Blue-ringed octopus", "Stonefish", "Sea snake"]},
 {q:"Cleopatra's snake of choice.",a:"Asp",also:"an asp, cobra",x:["Viper", "Python", "Boa constrictor"]}]},
{name:"Out of Office",qs:[
 {q:"Nixon resigned over this.",a:"Watergate",also:"the Watergate scandal",x:["The Bay of Pigs", "The Pentagon Papers", "Iran-Contra"]},
 {q:"He sacked Gough Whitlam.",a:"John Kerr",also:"Kerr, Sir John Kerr, the governor general",x:["Malcolm Fraser", "Bob Hawke", "Robert Menzies"]},
 {q:"Britain's Iron Lady.",a:"Margaret Thatcher",also:"Thatcher, Maggie Thatcher",x:["Theresa May", "Liz Truss", "Barbara Castle"]},
 {q:"Australia's first female prime minister.",a:"Julia Gillard",also:"Gillard",x:["Julie Bishop", "Quentin Bryce", "Penny Wong"]}]},
{name:"Ship Happens",qs:[
 {q:"Captain Cook's ride to Australia.",a:"Endeavour",also:"HMS Endeavour, the Endeavour",x:["The Discovery", "The Resolution", "The Sirius"]},
 {q:"Darwin was seasick on this one for years.",a:"The Beagle",also:"beagle, HMS Beagle",x:["The Victory", "The Fram", "The Terra Nova"]},
 {q:"Fletcher Christian's famous mutiny.",a:"The Bounty",also:"bounty, HMS Bounty, mutiny on the bounty",x:["The Potemkin", "The Caine", "The Amistad"]},
 {q:"The Pilgrims' ride to America.",a:"The Mayflower",also:"mayflower",x:["The Santa Maria", "The Speedwell", "The Golden Hind"]}]},
{name:"Fever Pitch",qs:[
 {q:"The Hand of God was attached to him.",a:"Diego Maradona",also:"Maradona",x:["Lionel Messi", "Pele", "Gabriel Batistuta"]},
 {q:"He headbutted a man in his last match.",a:"Zinedine Zidane",also:"Zidane",x:["Thierry Henry", "Marco Materazzi", "Eric Cantona"]},
 {q:"He bit an opponent at the 2014 World Cup.",a:"Luis Suarez",also:"Suarez",x:["Neymar", "Diego Costa", "Pepe"]},
 {q:"The Matildas' all-time top scorer.",a:"Sam Kerr",also:"Kerr",x:["Caitlin Foord", "Lisa De Vanna", "Ellie Carpenter"]}]},
{name:"Alphabet Soup",qs:[
 {q:"The last letter of the Greek alphabet.",a:"Omega",also:"",x:["Zeta", "Psi", "Theta"]},
 {q:"NATO's word for the letter T.",a:"Tango",also:"",x:["Tommy", "Tiger", "Trojan"]},
 {q:"In texting, what the R means in ROFL.",a:"Rolling",also:"",x:["Really", "Roaring", "Running"]},
 {q:"The CIA. What the I stands for.",a:"Intelligence",also:"",x:["International", "Investigation", "Internal"]}]},
{name:"Fashion Police",qs:[
 {q:"The French city that gave denim its name.",a:"Nimes",also:"Nîmes, de Nimes",x:["Lyon", "Nice", "Nantes"]},
 {q:"Mary Quant made this very short in the sixties.",a:"Miniskirt",also:"mini skirt, skirt, skirts, miniskirts",x:["Trousers", "The tie", "The raincoat"]},
 {q:"Scotland's clan pattern.",a:"Tartan",also:"plaid",x:["Paisley", "Houndstooth", "Gingham"]},
 {q:"It has 501s and a little red tab.",a:"Levi's",also:"Levis, Levi Strauss",x:["Wrangler", "Lee", "Diesel"]}]},
{name:"Hot Property",qs:[
 {q:"Frank Lloyd Wright put this house on a waterfall.",a:"Fallingwater",also:"falling water",x:["Monticello", "Xanadu", "The Glass House"]},
 {q:"Elvis's house.",a:"Graceland",also:"",x:["Paisley Park", "Tara", "Mar-a-Lago"]},
 {q:"Michael Jackson's ranch.",a:"Neverland",also:"neverland ranch",x:["Wonderland", "Southfork", "Skywalker Ranch"]},
 {q:"Sherlock Holmes's street.",a:"Baker Street",also:"221B Baker Street",x:["Fleet Street", "Downing Street", "Savile Row"]}]},
{name:"The Plot Thickens",qs:[
 {q:"Gregor wakes up as a giant insect. Thanks, Kafka.",a:"The Metamorphosis",also:"metamorphosis",x:["The Trial", "The Castle", "The Stranger"]},
 {q:"Scout's dad, the lawyer.",a:"Atticus Finch",also:"Atticus",x:["Perry Mason", "Boo Radley", "Jay Gatsby"]},
 {q:"Boys crash on an island. It goes very badly.",a:"Lord of the Flies",also:"",x:["Treasure Island", "The Coral Island", "Swiss Family Robinson"]},
 {q:"Frodo's job is to destroy this.",a:"The ring",also:"ring, the one ring, one ring",x:["The sword", "The Arkenstone", "The crown"]}]},
{name:"Chew the Fat",qs:[
 {q:"Canada puts gravy and cheese curds on chips.",a:"Poutine",also:"",x:["Nachos", "Raclette", "Disco fries"]},
 {q:"South Africa's dried meat.",a:"Biltong",also:"",x:["Jerky", "Salami", "Boerewors"]},
 {q:"Ethiopia's spongy sour flatbread.",a:"Injera",also:"",x:["Roti", "Lavash", "Tortilla"]},
 {q:"Korean for fire meat, off the barbecue.",a:"Bulgogi",also:"",x:["Bibimbap", "Japchae", "Tteokbokki"]}]},
{name:"Under Construction",qs:[
 {q:"Sydney calls this one the coathanger.",a:"Harbour Bridge",also:"Sydney Harbour Bridge, the bridge",x:["Centrepoint", "Luna Park", "Anzac Bridge"]},
 {q:"Arches carry water. The Romans built these.",a:"Aqueducts",also:"aqueduct",x:["Viaducts", "Catacombs", "Sewers"]},
 {q:"Hadrian built one. So did Berlin and Pink Floyd.",a:"A wall",also:"wall, the wall",x:["A tunnel", "A tower", "A bridge"]},
 {q:"China's came in handy until the Mongols went round it.",a:"The Great Wall",also:"great wall of China, great wall",x:["The Forbidden City", "The Terracotta Army", "The Grand Canal"]}]},
{name:"Head Cases",qs:[
 {q:"Arachnophobes fear spiders. Coulrophobes fear these.",a:"Clowns",also:"clown",x:["Dolls", "Mirrors", "Birds"]},
 {q:"Agoraphobes would rather not go here.",a:"Outside",also:"open spaces, public places, crowds, outdoors",x:["Upstairs", "Underwater", "The dentist"]},
 {q:"Ivan, the tsar with the anger problem.",a:"Ivan the Terrible",also:"the terrible, terrible",x:["Ivan the Great", "Ivan the Cruel", "Ivan the Mad"]},
 {q:"This king talked to trees and lost America.",a:"George the Third",also:"George III, king George",x:["George the Fourth", "Henry the Sixth", "Charles the First"]}]},
{name:"Treat Yourself to a Treaty",qs:[
 {q:"This palace hosted the treaty that ended World War One.",a:"Versailles",also:"treaty of versailles",x:["Fontainebleau","Buckingham Palace","Schonbrunn"]},
 {q:"King John signed this in 1215, under protest.",a:"Magna Carta",also:"the magna carta",x:["Domesday Book","Bill of Rights","Mayflower Compact"]},
 {q:"New Zealand's founding treaty was signed here.",a:"Waitangi",also:"treaty of waitangi",x:["Rotorua","Queenstown","Wellington"]},
 {q:"This Swiss city named the rules of war.",a:"Geneva",also:"geneva convention, geneva conventions",x:["Zurich","Basel","Lausanne"]}]},
{name:"Going Viral",qs:[
 {q:"A cook called Mary spread this, and wouldn't stop cooking.",a:"Typhoid",also:"typhoid fever",x:["Cholera","Leprosy","Scarlet fever"]},
 {q:"Lockjaw, from a rusty nail.",a:"Tetanus",also:"",x:["Rabies","Gangrene","Anthrax"]},
 {q:"Jonas Salk beat this, and gave the vaccine away.",a:"Polio",also:"",x:["Smallpox","Measles","Mumps"]},
 {q:"Poets and opera heroines kept coughing to death with this.",a:"Tuberculosis",also:"tb, consumption",x:["Pneumonia","Whooping cough","Asthma"]}]},
{name:"Opera-tunity Knocks",qs:[
 {q:"Figaro cut hair in this Spanish city.",a:"Seville",also:"the barber of seville",x:["Barcelona","Madrid","Granada"]},
 {q:"Bizet's heartbreaker, who worked in a cigarette factory.",a:"Carmen",also:"",x:["Aida","Tosca","Salome"]},
 {q:"Wagner's warrior women, who ride in on horses.",a:"Valkyries",also:"valkyrie, the valkyries",x:["Amazons","Sirens","Furies"]},
 {q:"Nobody sleeps in this Puccini opera. It's in the song.",a:"Turandot",also:"",x:["La Traviata","The Magic Flute","Rigoletto"]}]},
{name:"Ship Shape",qs:[
 {q:"Left, if you're on a boat.",a:"Port",also:"port side",x:["Starboard","Stern","Bow"]},
 {q:"Where the cooking happens on a ship.",a:"Galley",also:"the galley",x:["Bridge","Cabin","Hold"]},
 {q:"The toilet on a ship.",a:"The head",also:"head, heads, the heads",x:["The keel","The stern","The bilge"]},
 {q:"The back end of a ship.",a:"Stern",also:"the stern, aft",x:["Bow","Hull","Mast"]}]},
{name:"Ism Not Fair",qs:[
 {q:"Blurry on purpose: Monet, Renoir and friends.",a:"Impressionism",also:"impressionist, impressionists",x:["Surrealism","Realism","Minimalism"]},
 {q:"Picasso's phase, when faces had corners.",a:"Cubism",also:"cubist",x:["Futurism","Dadaism","Fauvism"]},
 {q:"Marx's idea. The sharing didn't go to plan.",a:"Communism",also:"marxism, socialism",x:["Capitalism","Feudalism","Fascism"]},
 {q:"Nothing matters. That's the whole belief.",a:"Nihilism",also:"nihilist",x:["Stoicism","Optimism","Hedonism"]}]},
{name:"Go Jump in a Lake",qs:[
 {q:"The world's deepest lake, in Siberia.",a:"Baikal",also:"lake baikal",x:["Ladoga","Superior","Tahoe"]},
 {q:"Africa's largest lake, named after a queen.",a:"Lake Victoria",also:"victoria",x:["Lake Tanganyika","Lake Malawi","Lake Chad"]},
 {q:"Peru and Bolivia share this one, and every kid giggles.",a:"Titicaca",also:"lake titicaca",x:["Maracaibo","Nicaragua","Poopo"]},
 {q:"Tchaikovsky put a flock of ballerinas on this.",a:"Swan Lake",also:"",x:["Lake Como","Lake Placid","Golden Pond"]}]},
{name:"Bridge Club",qs:[
 {q:"London's bridge that puts its arms up for boats.",a:"Tower Bridge",also:"",x:["London Bridge","Westminster Bridge","Millennium Bridge"]},
 {q:"Prisoners in Venice crossed this on the way to jail.",a:"Bridge of Sighs",also:"the bridge of sighs",x:["Rialto Bridge","Ponte Vecchio","Charles Bridge"]},
 {q:"Prisoners built a bridge over this river, and whistled.",a:"River Kwai",also:"kwai, the river kwai",x:["Mekong","Irrawaddy","Ganges"]},
 {q:"New York's oldest suspension bridge. Someone will sell it to you.",a:"Brooklyn Bridge",also:"brooklyn",x:["Manhattan Bridge","George Washington Bridge","Queensboro Bridge"]}]},
{name:"Periodic Drama",qs:[
 {q:"Its symbol is Ag, and it comes second.",a:"Silver",also:"",x:["Gold","Argon","Aluminium"]},
 {q:"It's most of the air. Oxygen just gets the press.",a:"Nitrogen",also:"",x:["Carbon dioxide","Hydrogen","Argon"]},
 {q:"Las Vegas glows with this gas.",a:"Neon",also:"",x:["Krypton","Helium","Xenon"]},
 {q:"It cleans the pool and stings your eyes.",a:"Chlorine",also:"",x:["Iodine","Ammonia","Fluorine"]}]},
{name:"Wine Not?",qs:[
 {q:"Bubbles from anywhere else can't use this name.",a:"Champagne",also:"",x:["Prosecco","Cava","Lambrusco"]},
 {q:"Argentina's big red.",a:"Malbec",also:"",x:["Merlot","Shiraz","Pinot noir"]},
 {q:"South Australian valley, famous for shiraz and Germans.",a:"Barossa",also:"barossa valley, the barossa",x:["Hunter Valley","Yarra Valley","Margaret River"]},
 {q:"Japan makes its wine from this grain.",a:"Rice",also:"",x:["Barley","Wheat","Millet"]}]},
{name:"Political Animals",qs:[
 {q:"The only American president to resign.",a:"Richard Nixon",also:"nixon",x:["Bill Clinton","Lyndon Johnson","Gerald Ford"]},
 {q:"He offered Britain blood, toil, tears and sweat.",a:"Winston Churchill",also:"churchill",x:["Neville Chamberlain","Clement Attlee","Tony Blair"]},
 {q:"Australia's longest-serving prime minister.",a:"Robert Menzies",also:"menzies",x:["John Howard","Bob Hawke","Malcolm Fraser"]},
 {q:"South Africa's brutal system of racial separation.",a:"Apartheid",also:"",x:["Partition","Prohibition","Segregation"]}]},
{name:"Norse Code",qs:[
 {q:"Thor's brother, and nobody's favourite wedding guest.",a:"Loki",also:"",x:["Balder","Freyr","Tyr"]},
 {q:"Die well, and you drink here forever.",a:"Valhalla",also:"",x:["Asgard","Olympus","Avalon"]},
 {q:"The end of the world, Viking style.",a:"Ragnarok",also:"",x:["Armageddon","Yggdrasil","Doomsday"]},
 {q:"Viking longships had this carved on the front.",a:"Dragon",also:"a dragon, dragon head, serpent",x:["Mermaid","Lion","Raven"]}]},
{name:"In De Nile",qs:[
 {q:"This god had a jackal's head, and weighed your heart.",a:"Anubis",also:"",x:["Horus","Osiris","Set"]},
 {q:"Egypt's sun god, in two letters.",a:"Ra",also:"",x:["Io","Ma","Pa"]},
 {q:"Egyptians wore this dung beetle for luck.",a:"Scarab",also:"a scarab, scarab beetle",x:["Cobra","Ankh","Lotus"]},
 {q:"Giza's Great Pyramid was built for him.",a:"Khufu",also:"cheops, kufu, pharaoh khufu",x:["Ramses","Akhenaten","Tutankhamun"]}]},
{name:"Greek Tragedy",qs:[
 {q:"He married his mother. By accident, he says.",a:"Oedipus",also:"",x:["Theseus","Perseus","Jason"]},
 {q:"He stole fire for us, and lost a liver daily.",a:"Prometheus",also:"",x:["Atlas","Hermes","Hephaestus"]},
 {q:"He fell for the best-looking man in the pond.",a:"Narcissus",also:"",x:["Adonis","Apollo","Hyacinth"]},
 {q:"He had one rule: don't look back. He looked back.",a:"Orpheus",also:"",x:["Theseus","Heracles","Midas"]}]},
{name:"Need Some Space",qs:[
 {q:"First human in space, and he was Russian.",a:"Yuri Gagarin",also:"gagarin",x:["Alexei Leonov","Alan Shepard","John Glenn"]},
 {q:"This telescope needed glasses after launch.",a:"Hubble",also:"the hubble, hubble telescope, hubble space telescope",x:["James Webb","Kepler","Galileo"]},
 {q:"Saturn's biggest moon.",a:"Titan",also:"",x:["Europa","Triton","Callisto"]},
 {q:"The biggest volcano in the solar system is on this planet.",a:"Mars",also:"",x:["Venus","Jupiter","Mercury"]}]},
{name:"Have You Tried Restarting It?",qs:[
 {q:"Computers only speak in ones and zeros. This is that.",a:"Binary",also:"binary code",x:["Morse code","Hexadecimal","Java"]},
 {q:"The other Steve at Apple.",a:"Steve Wozniak",also:"wozniak, woz",x:["Steve Ballmer","Steve Case","Steve Martin"]},
 {q:"This computer beat Garry Kasparov at chess.",a:"Deep Blue",also:"",x:["Watson","Hal","AlphaGo"]},
 {q:"His test asks if you're talking to a machine.",a:"Alan Turing",also:"turing",x:["John von Neumann","Isaac Asimov","Ada Lovelace"]}]},
{name:"Sheet Music",qs:[
 {q:"Vivaldi wrote a concerto for each of these.",a:"The four seasons",also:"four seasons, seasons, the seasons",x:["The planets","The seven seas","The elements"]},
 {q:"Hallelujah! His Messiah gets everyone standing.",a:"Handel",also:"george handel, george frideric handel",x:["Haydn","Bach","Verdi"]},
 {q:"Poland's piano poet. His heart went home in a jar.",a:"Chopin",also:"frederic chopin",x:["Liszt","Schumann","Paderewski"]},
 {q:"His 1812 Overture has real cannons.",a:"Tchaikovsky",also:"",x:["Rachmaninoff","Stravinsky","Wagner"]}]},
{name:"For the Record",qs:[
 {q:"Pink Floyd's prism album.",a:"The Dark Side of the Moon",also:"dark side of the moon",x:["The Wall","Animals","Wish You Were Here"]},
 {q:"Nirvana put a swimming baby on this cover.",a:"Nevermind",also:"",x:["In Utero","Bleach","Ten"]},
 {q:"Fleetwood Mac all broke up, and made this.",a:"Rumours",also:"rumors",x:["Tusk","Mirage","Hotel California"]},
 {q:"He made Purple Rain, then became a symbol.",a:"Prince",also:"",x:["Michael Jackson","George Michael","Stevie Wonder"]}]},
{name:"Director's Cut",qs:[
 {q:"He cameos in his own thrillers, in profile.",a:"Alfred Hitchcock",also:"hitchcock",x:["Orson Welles","Woody Allen","Billy Wilder"]},
 {q:"Totoro, Ponyo and Spirited Away are his.",a:"Hayao Miyazaki",also:"miyazaki",x:["Akira Kurosawa","Takashi Miike","Satoshi Kon"]},
 {q:"He made The Shining, 2001 and A Clockwork Orange.",a:"Stanley Kubrick",also:"kubrick",x:["Ridley Scott","Roman Polanski","David Lynch"]},
 {q:"He scared us off the beach, then made dinosaurs.",a:"Steven Spielberg",also:"spielberg",x:["George Lucas","James Cameron","Ron Howard"]}]},
{name:"Classic Behaviour",qs:[
 {q:"Big Brother is watching in this novel.",a:"1984",also:"nineteen eighty-four, nineteen eighty four",x:["Brave New World","The Handmaid's Tale","A Clockwork Orange"]},
 {q:"Heathcliff, Cathy, bad weather and worse choices.",a:"Wuthering Heights",also:"",x:["Jane Eyre","Rebecca","Middlemarch"]},
 {q:"Scarlett O'Hara will think about that tomorrow.",a:"Gone with the Wind",also:"",x:["Little Women","The Scarlet Letter","Vanity Fair"]},
 {q:"He sent us 20,000 leagues under the sea.",a:"Jules Verne",also:"verne",x:["H. G. Wells","Robert Louis Stevenson","Herman Melville"]}]},
{name:"Bard Company",qs:[
 {q:"He wanted a pound of flesh.",a:"Shylock",also:"",x:["Iago","Falstaff","Antonio"]},
 {q:"One lost handkerchief, and this man ruined everything.",a:"Othello",also:"",x:["Hamlet","Macbeth","Coriolanus"]},
 {q:"He had three daughters, and trusted the wrong two.",a:"King Lear",also:"lear",x:["Prospero","Richard the Third","Polonius"]},
 {q:"The fairy queen who fell for a donkey.",a:"Titania",also:"",x:["Ophelia","Miranda","Beatrice"]}]},
{name:"Battle Lines",qs:[
 {q:"Three hundred Spartans, one narrow pass.",a:"Thermopylae",also:"",x:["Marathon","Troy","Salamis"]},
 {q:"Anzacs landed here on the 25th of April, 1915.",a:"Gallipoli",also:"anzac cove",x:["The Somme","Tobruk","Kokoda"]},
 {q:"Nelson won this one, and didn't live to gloat.",a:"Trafalgar",also:"battle of trafalgar",x:["Waterloo","The Armada","Jutland"]},
 {q:"Custer's last stand, beside this river.",a:"Little Bighorn",also:"the little bighorn, battle of the little bighorn",x:["Rio Grande","Potomac","Missouri"]}]},
{name:"Endemic Problems",qs:[
 {q:"Spiky, lays eggs, eats ants, and looks worried.",a:"Echidna",also:"an echidna",x:["Wombat","Hedgehog","Bilby"]},
 {q:"The world's happiest marsupial, on Rottnest Island.",a:"Quokka",also:"a quokka",x:["Wallaby","Possum","Numbat"]},
 {q:"Indonesia's three-metre lizard.",a:"Komodo dragon",also:"komodo",x:["Goanna","Iguana","Gila monster"]},
 {q:"It growls, it bites, and it's from Hobart's side.",a:"Tasmanian devil",also:"tassie devil, devil",x:["Tiger quoll","Dingo","Feral cat"]}]},
{name:"Collective Noun-sense",qs:[
 {q:"A murder of these.",a:"Crows",also:"crow",x:["Vultures","Hawks","Spiders"]},
 {q:"A smack of these. It stings.",a:"Jellyfish",also:"",x:["Wasps","Eels","Stingrays"]},
 {q:"A flamboyance of these. Obviously.",a:"Flamingos",also:"flamingo, flamingoes",x:["Peacocks","Parrots","Toucans"]},
 {q:"A mischief of these, behind your fridge.",a:"Mice",also:"rats, mouse, rat",x:["Cockroaches","Ferrets","Monkeys"]}]},
{name:"Exchange Students",qs:[
 {q:"You haggle in this at a Bangkok market.",a:"Baht",also:"bart, thai baht",x:["Ringgit","Rupiah","Kyat"]},
 {q:"Poland pays in these.",a:"Zloty",also:"zlotys",x:["Koruna","Forint","Lev"]},
 {q:"Israel's money, and it's in the Bible too.",a:"Shekel",also:"shekels",x:["Dinar","Lira","Denarius"]},
 {q:"Spain's money, before the euro.",a:"Peseta",also:"pesetas",x:["Peso","Escudo","Franc"]}]},
{name:"Capital Letters",qs:[
 {q:"Old cars, good cigars, and this Cuban capital.",a:"Havana",also:"",x:["Santiago","Kingston","San Juan"]},
 {q:"Peru's capital, and nearly a bean.",a:"Lima",also:"",x:["Cusco","Quito","La Paz"]},
 {q:"Saunas and sadness: Finland's capital.",a:"Helsinki",also:"",x:["Tampere","Tallinn","Reykjavik"]},
 {q:"Vietnam's capital. Not the one that starts with Ho.",a:"Hanoi",also:"",x:["Da Nang","Vientiane","Hue"]}]},
{name:"Formerly Known As",qs:[
 {q:"Sri Lanka, back when it was mostly tea.",a:"Ceylon",also:"",x:["Siam","Formosa","Rhodesia"]},
 {q:"Iran, back when it was mostly rugs.",a:"Persia",also:"",x:["Babylon","Mesopotamia","Phoenicia"]},
 {q:"Thailand, back when it gave us cats and twins.",a:"Siam",also:"",x:["Burma","Indochina","Malaya"]},
 {q:"Ho Chi Minh City, before the name change.",a:"Saigon",also:"",x:["Phnom Penh","Hanoi","Hue"]}]},
{name:"Set in Stone",qs:[
 {q:"It's tree sap, and it might have a mosquito in it.",a:"Amber",also:"",x:["Resin","Topaz","Jet"]},
 {q:"Dorothy's slippers were made of this red gem.",a:"Ruby",also:"rubies",x:["Garnet","Coral","Spinel"]},
 {q:"China has carved this green stone for thousands of years.",a:"Jade",also:"",x:["Emerald","Malachite","Peridot"]},
 {q:"The blue gem in Princess Diana's ring.",a:"Sapphire",also:"a sapphire",x:["Topaz","Aquamarine","Turquoise"]}]},
{name:"You'll Never Use This",qs:[
 {q:"Add up a triangle's angles and get this.",a:"180",also:"180 degrees, one hundred and eighty",x:["360","90","270"]},
 {q:"The bottom half of a fraction.",a:"Denominator",also:"the denominator",x:["Numerator","Quotient","Remainder"]},
 {q:"His number sequence began with breeding rabbits.",a:"Fibonacci",also:"",x:["Galileo","Pascal","Leonardo da Vinci"]},
 {q:"The square root of 144.",a:"12",also:"twelve",x:["14","16","11"]}]},
{name:"Doctor in the House",qs:[
 {q:"Your body's biggest artery.",a:"Aorta",also:"the aorta",x:["Jugular","Carotid","Ventricle"]},
 {q:"Sunshine gives you this vitamin.",a:"Vitamin D",also:"d",x:["Vitamin C","Vitamin K","Vitamin B12"]},
 {q:"Doctors keep this in the freezer, then put it on your chest.",a:"Stethoscope",also:"a stethoscope",x:["Thermometer","Otoscope","Scalpel"]},
 {q:"Short sight, in fancy Greek.",a:"Myopia",also:"myopic",x:["Astigmatism","Glaucoma","Cataracts"]}]},
{name:"Chef's Kiss",qs:[
 {q:"The fifth taste, and it's Japanese.",a:"Umami",also:"",x:["Wasabi","Dashi","Miso"]},
 {q:"Raw beef, raw egg, full confidence.",a:"Steak tartare",also:"tartare, beef tartare, tartar",x:["Carpaccio","Beef Wellington","Bresaola"]},
 {q:"Butter, flour and milk. It's in your lasagne.",a:"Bechamel",also:"béchamel, bechamel sauce, white sauce",x:["Hollandaise","Veloute","Bearnaise"]},
 {q:"Cooked in a plastic bag, in a bath, in French.",a:"Sous vide",also:"",x:["Flambe","Confit","Saute"]}]},
{name:"Lost and Found",qs:[
 {q:"His ships went around the world. He didn't.",a:"Ferdinand Magellan",also:"magellan",x:["Vasco da Gama","James Cook","Hernan Cortes"]},
 {q:"He left Venice, met Kublai Khan, and became a pool game.",a:"Marco Polo",also:"",x:["Amerigo Vespucci","Sinbad","Giacomo Casanova"]},
 {q:"The doctor Stanley presumed he'd found.",a:"Livingstone",also:"dr livingstone, david livingstone",x:["Scott","Burton","Jekyll"]},
 {q:"This Norwegian beat Scott to the South Pole.",a:"Roald Amundsen",also:"amundsen",x:["Ernest Shackleton","Fridtjof Nansen","Thor Heyerdahl"]}]},
{name:"Peak Performance",qs:[
 {q:"A Kiwi beekeeper, and first up Everest with Tenzing.",a:"Edmund Hillary",also:"hillary, sir edmund hillary",x:["George Mallory","Reinhold Messner","Russell Crowe"]},
 {q:"Australia's tallest. Nobody can spell it.",a:"Mount Kosciuszko",also:"kosciuszko, kosciusko",x:["Uluru","Mount Bogong","Cradle Mountain"]},
 {q:"South America's spine.",a:"The Andes",also:"andes",x:["The Rockies","The Alps","The Urals"]},
 {q:"Japan's highest, and on every postcard.",a:"Mount Fuji",also:"fuji",x:["Mount Aso","Mount Etna","Mount Hood"]}]},
{name:"Holy Moly",qs:[
 {q:"The month Muslims fast, sunrise to sunset.",a:"Ramadan",also:"",x:["Lent","Eid","Hajj"]},
 {q:"The Hindu festival of lights.",a:"Diwali",also:"deepavali, divali",x:["Holi","Navaratri","Vesak"]},
 {q:"The end of suffering for Buddhists, and a band for Kurt.",a:"Nirvana",also:"",x:["Karma","Zen","Dharma"]},
 {q:"At thirteen, a Jewish boy has one of these.",a:"Bar mitzvah",also:"a bar mitzvah",x:["Hanukkah","Passover","Confirmation"]}]},
{name:"Good Sport",qs:[
 {q:"He floated like a butterfly.",a:"Muhammad Ali",also:"ali, cassius clay",x:["Mike Tyson","Joe Frazier","George Foreman"]},
 {q:"He needed four runs to average a hundred. He got none.",a:"Don Bradman",also:"bradman, donald bradman",x:["Dennis Lillee","Steve Waugh","Ricky Ponting"]},
 {q:"Montreal, 1976: she scored the first perfect ten.",a:"Nadia Comaneci",also:"comaneci, nadia",x:["Simone Biles","Olga Korbut","Mary Lou Retton"]},
 {q:"He quit basketball for baseball. Then he came to his senses.",a:"Michael Jordan",also:"jordan",x:["LeBron James","Kobe Bryant","Magic Johnson"]}]},
{name:"Fake It Till You Make It",qs:[
 {q:"Elizabeth Holmes's blood-testing company. It didn't.",a:"Theranos",also:"",x:["Enron","WeWork","Moderna"]},
 {q:"The island festival with the sad cheese sandwich.",a:"Fyre Festival",also:"fire festival, fyre",x:["Burning Man","Coachella","Woodstock"]},
 {q:"This duo won a Grammy for someone else's singing.",a:"Milli Vanilli",also:"",x:["Wham","Roxette","Hall and Oates"]},
 {q:"In 1983, a magazine paid millions for his forged diaries.",a:"Adolf Hitler",also:"hitler",x:["Joseph Stalin","Elvis Presley","Howard Hughes"]}]},
{name:"Word Up",qs:[
 {q:"Buzz, bang and splat are all this.",a:"Onomatopoeia",also:"",x:["Alliteration","Metaphor","Hyperbole"]},
 {q:"Deafening silence is one. So is jumbo shrimp.",a:"Oxymoron",also:"an oxymoron",x:["Simile","Pun","Cliche"]},
 {q:"Listen turns into silent. That's one.",a:"Anagram",also:"an anagram",x:["Synonym","Pseudonym","Pangram"]},
 {q:"Their, there and they're.",a:"Homophones",also:"homophone, homonyms, homonym",x:["Antonyms","Prepositions","Plurals"]}]},
{name:"Oval Office Politics",qs:[
 {q:"Dallas, November 1963.",a:"John F. Kennedy",also:"jfk, kennedy, john kennedy",x:["Lyndon Johnson","Dwight Eisenhower","Harry Truman"]},
 {q:"First to get the job, with the worst false teeth.",a:"George Washington",also:"washington",x:["Thomas Jefferson","John Adams","James Madison"]},
 {q:"He acted with a chimp, then ran America.",a:"Ronald Reagan",also:"reagan",x:["Jimmy Carter","Gerald Ford","George Bush"]},
 {q:"The teddy bear is named after him.",a:"Theodore Roosevelt",also:"teddy roosevelt, roosevelt",x:["Franklin Pierce","William Taft","Woodrow Wilson"]}]},
{name:"Heads Will Roll",qs:[
 {q:"France's quickest haircut, named after a doctor.",a:"Guillotine",also:"the guillotine",x:["Gallows","Rack","Axe"]},
 {q:"Henry's second wife. She gave him a daughter, and lost her head.",a:"Anne Boleyn",also:"boleyn",x:["Jane Seymour","Catherine Parr","Anne of Cleves"]},
 {q:"He ran the Reign of Terror, until it came for him.",a:"Robespierre",also:"maximilien robespierre",x:["Danton","Marat","Voltaire"]},
 {q:"Salome danced, and asked for his head on a plate.",a:"John the Baptist",also:"",x:["Saint Peter","Samson","Herod"]}]},
{name:"Sit Down Protest",qs:[
 {q:"She kept her seat on a bus in Montgomery.",a:"Rosa Parks",also:"",x:["Harriet Tubman","Maya Angelou","Coretta King"]},
 {q:"They wanted the vote, and chained themselves to railings.",a:"Suffragettes",also:"suffragette, suffragists",x:["Chartists","Luddites","Levellers"]},
 {q:"Beijing, 1989: one man, two shopping bags, a row of tanks.",a:"Tiananmen Square",also:"tiananmen",x:["The Forbidden City","Red Square","The Great Wall"]},
 {q:"The New York bar where Pride began.",a:"Stonewall",also:"stonewall inn, the stonewall inn",x:["Studio 54","The Cotton Club","The Cavern"]}]},
{name:"Terra Cognita",qs:[
 {q:"They crossed Australia, and forgot about getting back.",a:"Burke and Wills",also:"burke & wills",x:["Bass and Flinders","Blaxland and Lawson","Hume and Hovell"]},
 {q:"He ran the First Fleet, then the whole colony.",a:"Arthur Phillip",also:"phillip, governor phillip, captain phillip",x:["William Bligh","James Cook","Lachlan Macquarie"]},
 {q:"Cook landed here. The convicts were promised meadows.",a:"Botany Bay",also:"",x:["Port Jackson","Moreton Bay","Hobart"]},
 {q:"Ballarat's gold miners made their stand here.",a:"Eureka Stockade",also:"the eureka stockade, eureka",x:["Sovereign Hill","Lambing Flat","Glenrowan"]}]},
{name:"Lab Partners",qs:[
 {q:"A Brief History of Time. You stopped at page thirty.",a:"Stephen Hawking",also:"hawking",x:["Carl Sagan","Richard Feynman","Brian Cox"]},
 {q:"She moved in with the chimps.",a:"Jane Goodall",also:"goodall",x:["Dian Fossey","Rachel Carson","Rosalind Franklin"]},
 {q:"He said Earth moves. The Church took 350 years to agree.",a:"Galileo",also:"galileo galilei",x:["Copernicus","Kepler","Ptolemy"]},
 {q:"Milk is safe, thanks to this Frenchman.",a:"Louis Pasteur",also:"pasteur",x:["Joseph Lister","Edward Jenner","Robert Koch"]}]},
{name:"Mission Control",qs:[
 {q:"Houston, this mission had a problem.",a:"Apollo 13",also:"apollo thirteen",x:["Apollo 11","Challenger","Gemini 8"]},
 {q:"A stray from Moscow, and first dog in orbit.",a:"Laika",also:"",x:["Belka","Lassie","Balto"]},
 {q:"It killed the cat, and it's driving around Mars.",a:"Curiosity",also:"the curiosity rover",x:["Opportunity","Perseverance","Spirit"]},
 {q:"It left in 1977 with a golden record for the aliens.",a:"Voyager",also:"voyager one, voyager 1, voyager two",x:["Sputnik","Pioneer","Cassini"]}]},
{name:"Sea Here",qs:[
 {q:"Planes and ships vanish here. So do facts.",a:"Bermuda Triangle",also:"the bermuda triangle",x:["The Sargasso Sea","The Coral Triangle","Loch Ness"]},
 {q:"It's called a sea. It's the world's biggest lake.",a:"Caspian Sea",also:"the caspian sea, caspian",x:["The Black Sea","The Baltic Sea","The Aral Sea"]},
 {q:"The biggest ocean. Magellan thought it looked calm.",a:"Pacific",also:"the pacific, pacific ocean",x:["Atlantic","Indian","Southern"]},
 {q:"Sailors' worst corner, at the bottom of South America.",a:"Cape Horn",also:"",x:["Cape of Good Hope","Cape Town","Cape Verde"]}]},
{name:"No Man Is an Island",qs:[
 {q:"Italy's boot is kicking this.",a:"Sicily",also:"",x:["Sardinia","Capri","Elba"]},
 {q:"Napoleon was born on this island.",a:"Corsica",also:"",x:["Sardinia","Saint Helena","Malta"]},
 {q:"Every Aussie's first tattoo happened here.",a:"Bali",also:"",x:["Phuket","Lombok","Fiji"]},
 {q:"Greece's biggest island, where the Minotaur lived.",a:"Crete",also:"",x:["Rhodes","Corfu","Mykonos"]}]},
{name:"City Slickers",qs:[
 {q:"Streets flooded. Please send boats.",a:"Venice",also:"",x:["Amsterdam","Bruges","Naples"]},
 {q:"A huge Jesus watches over this city's beaches.",a:"Rio de Janeiro",also:"rio",x:["Sao Paulo","Lisbon","Salvador"]},
 {q:"Canals, bicycles, and very relaxing brownies.",a:"Amsterdam",also:"",x:["Copenhagen","Brussels","Rotterdam"]},
 {q:"A castle, a comedy festival, and a lot of bagpipes.",a:"Edinburgh",also:"",x:["Glasgow","Dublin","Inverness"]}]},
{name:"Rolling on the River",qs:[
 {q:"India's holiest river.",a:"Ganges",also:"the ganges, ganga",x:["Indus","Brahmaputra","Mekong"]},
 {q:"Huckleberry Finn floated down it. Spelling it is harder.",a:"Mississippi",also:"the mississippi, mississippi river",x:["Missouri","Colorado","Hudson"]},
 {q:"London's river, past Parliament and under the bridges.",a:"Thames",also:"the thames, river thames",x:["Severn","Mersey","Avon"]},
 {q:"The Paris Olympics swam in this. Bravely.",a:"Seine",also:"the seine, river seine",x:["Loire","Rhone","Marne"]}]},
{name:"Border Farce",qs:[
 {q:"A casino, a Grand Prix, and no income tax.",a:"Monaco",also:"",x:["San Marino","Andorra","Luxembourg"]},
 {q:"Chocolate, beer, chips, and the European Union's paperwork.",a:"Belgium",also:"",x:["Austria","Denmark","The Netherlands"]},
 {q:"Coffee began here, thanks to some lively goats.",a:"Ethiopia",also:"",x:["Colombia","Yemen","Brazil"]},
 {q:"Tiny, sunny, and its whole island won the George Cross.",a:"Malta",also:"",x:["Cyprus","Gibraltar","Jersey"]}]},
{name:"Starts With J",qs:[
 {q:"The biggest planet, with a storm for a birthmark.",a:"Jupiter",also:"",x:["Janus","Juno","Juliet"]},
 {q:"Holy to three religions, and they all want the keys.",a:"Jerusalem",also:"",x:["Jericho","Jakarta","Jordan"]},
 {q:"The vein vampires prefer.",a:"Jugular",also:"the jugular, jugular vein",x:["Jejunum","Jawbone","Joint"]},
 {q:"It's an Olympic event, and it's a spear.",a:"Javelin",also:"the javelin",x:["Judo","Joust","Jump"]}]},
{name:"Starts With E",qs:[
 {q:"The Moon gets in the way, and everyone buys silly glasses.",a:"Eclipse",also:"an eclipse, solar eclipse",x:["Equinox","Epiphany","Echo"]},
 {q:"It's spying, with a nicer accent.",a:"Espionage",also:"",x:["Embezzlement","Extortion","Exile"]},
 {q:"Salesmen sold all 26 volumes. Then the internet came.",a:"Encyclopedia",also:"encyclopaedia, an encyclopedia",x:["Etiquette guide","Epic poem","Essay"]},
 {q:"Napoleon's first exile island. It didn't hold him.",a:"Elba",also:"",x:["Easter Island","Ellis Island","England"]}]},
{name:"Starts With H",qs:[
 {q:"Bears do it all winter. Teenagers do it till noon.",a:"Hibernation",also:"hibernate, hibernating",x:["Hygiene","Hunting","Hypnosis"]},
 {q:"Egypt's alphabet, with birds and eyeballs.",a:"Hieroglyphics",also:"hieroglyphs, hieroglyph",x:["Haiku","Hebrew","Handwriting"]},
 {q:"Tupac played Coachella as one. He'd been dead for years.",a:"Hologram",also:"a hologram",x:["Hallucination","Harpist","Hostage"]},
 {q:"Cut off one head, and it grows two more.",a:"Hydra",also:"the hydra",x:["Harpy","Hades","Hyena"]}]},
{name:"For Good Measure",qs:[
 {q:"It sounds like time, but it's distance.",a:"Light year",also:"a light year, light-year, light years",x:["Nautical mile","Century","Lunar month"]},
 {q:"How we measure loud.",a:"Decibels",also:"decibel",x:["Hertz","Octaves","Watts"]},
 {q:"Order this, and get thirteen.",a:"Baker's dozen",also:"a baker's dozen, bakers dozen",x:["A gross","A score","A bushel"]},
 {q:"Car engines are still measured in these. Hay not included.",a:"Horsepower",also:"",x:["Torque","Miles","Litres"]}]},
{name:"Head Shrinkers",qs:[
 {q:"There's nothing in this pill, and it works anyway.",a:"Placebo",also:"a placebo",x:["Vitamin","Antibiotic","Steroid"]},
 {q:"Falling for your kidnapper, named after a bank robbery.",a:"Stockholm syndrome",also:"",x:["Oedipus complex","Helsinki syndrome","Paris syndrome"]},
 {q:"You see a bat. The doctor writes something down.",a:"Inkblot test",also:"ink blot, inkblots, rorschach, rorschach test, ink blots",x:["Eye test","Lie detector","X-ray"]},
 {q:"He rang a bell, and the dogs dribbled.",a:"Ivan Pavlov",also:"pavlov",x:["Carl Jung","B. F. Skinner","Jean Piaget"]}]},
{name:"A Bit of a Patient",qs:[
 {q:"He read the internet, and now he's dying.",a:"Hypochondriac",also:"a hypochondriac",x:["Insomniac","Diabetic","Amnesiac"]},
 {q:"It's birth, through the sunroof.",a:"Caesarean",also:"c section, c-section, caesar, cesarean",x:["Epidural","Water birth","Forceps"]},
 {q:"It stops you noticing the surgeon.",a:"Anaesthetic",also:"anesthetic, general anaesthetic, anaesthesia",x:["Antiseptic","Antibiotic","Antacid"]},
 {q:"In emergency, this decides who waits all night.",a:"Triage",also:"",x:["Dialysis","Quarantine","Prognosis"]}]},
{name:"Budding Genius",qs:[
 {q:"Vanilla comes from this fussy flower.",a:"Orchid",also:"an orchid, orchids",x:["Lily","Jasmine","Magnolia"]},
 {q:"We wear this red flower in November.",a:"Poppy",also:"a poppy, poppies",x:["Carnation","Tulip","Hibiscus"]},
 {q:"It's purple, it's calming, and it's in nanna's drawers.",a:"Lavender",also:"",x:["Violet","Lilac","Sage"]},
 {q:"It's a tree, kept small on purpose.",a:"Bonsai",also:"a bonsai, bonsai tree",x:["Topiary","Shrub","Sapling"]}]},
{name:"Expensive Taste",qs:[
 {q:"Pigs sniff it out, and chefs shave it on pasta.",a:"Truffle",also:"truffles, a truffle",x:["Saffron","Porcini","Parmesan"]},
 {q:"Beef from a cow with a better life than you.",a:"Wagyu",also:"wagyu beef, kobe",x:["Angus","Brisket","Veal"]},
 {q:"Fish eggs for millionaires.",a:"Caviar",also:"",x:["Oysters","Anchovies","Sashimi"]},
 {q:"Prisoners once complained about eating it. Now it's market price.",a:"Lobster",also:"a lobster",x:["Tuna","Scallops","Octopus"]}]},
{name:"Order In",qs:[
 {q:"Tokyo's favourite soup, or a student's for a dollar.",a:"Ramen",also:"",x:["Miso soup","Udon","Laksa"]},
 {q:"Deep-fried chickpeas in a wrap.",a:"Falafel",also:"felafel, falafels",x:["Kofta","Pakora","Arancini"]},
 {q:"Indian chicken, out of a clay oven.",a:"Tandoori",also:"tandoori chicken",x:["Butter chicken","Vindaloo","Korma"]},
 {q:"Point at trolleys until you can't stand up.",a:"Yum cha",also:"dim sum, yum char",x:["Teppanyaki","Tapas","Smorgasbord"]}]},
{name:"Distilled Wisdom",qs:[
 {q:"Green, and blamed for Van Gogh's bad decisions.",a:"Absinthe",also:"absinth",x:["Chartreuse","Creme de menthe","Midori"]},
 {q:"Russia calls it little water.",a:"Vodka",also:"",x:["Schnapps","Grappa","Brandy"]},
 {q:"The navy gave its sailors this every day.",a:"Rum",also:"",x:["Gin","Port","Bourbon"]},
 {q:"Dublin's black stuff. It takes two minutes to pour.",a:"Guinness",also:"a guinness",x:["Jameson","Baileys","Kilkenny"]}]},
{name:"Now Showing",qs:[
 {q:"Nobody says Play it again, Sam in this. Look it up.",a:"Casablanca",also:"",x:["The Maltese Falcon","Roman Holiday","Sunset Boulevard"]},
 {q:"Rosebud was a sledge. Sorry.",a:"Citizen Kane",also:"",x:["Vertigo","Rear Window","Ben-Hur"]},
 {q:"Russell Crowe asks if you're not entertained.",a:"Gladiator",also:"",x:["Troy","Braveheart","Robin Hood"]},
 {q:"They call it a Royale with cheese in this.",a:"Pulp Fiction",also:"",x:["Reservoir Dogs","Kill Bill","Fargo"]}]},
{name:"Top Billing",qs:[
 {q:"The most Oscar nominations ever, and one dingo.",a:"Meryl Streep",also:"streep",x:["Glenn Close","Katharine Hepburn","Judi Dench"]},
 {q:"Perth's own Joker.",a:"Heath Ledger",also:"ledger",x:["Hugh Jackman","Sam Worthington","Eric Bana"]},
 {q:"He said he'd be back, then ran California.",a:"Arnold Schwarzenegger",also:"schwarzenegger, arnie, arnold",x:["Sylvester Stallone","Bruce Willis","Clint Eastwood"]},
 {q:"Pearls, black dress, and breakfast at a jeweller's.",a:"Audrey Hepburn",also:"hepburn",x:["Grace Kelly","Ingrid Bergman","Elizabeth Taylor"]}]},
{name:"Box Seats",qs:[
 {q:"A mob boss sees a therapist.",a:"The Sopranos",also:"sopranos",x:["The Wire","Ozark","Peaky Blinders"]},
 {q:"Netflix swaps the whole royal family every two seasons.",a:"The Crown",also:"crown",x:["The Tudors","Bridgerton","Victoria"]},
 {q:"Korean playground fun, with a terrible prize.",a:"Squid Game",also:"squid games",x:["The Hunger Games","Takeshi's Castle","Battle Royale"]},
 {q:"Posh people upstairs, gossip downstairs.",a:"Downton Abbey",also:"",x:["Poldark","Call the Midwife","Brideshead Revisited"]}]},
{name:"Band Aid",qs:[
 {q:"Their album turned up on your iPhone, uninvited.",a:"U2",also:"you two, you too",x:["Coldplay","Radiohead","Snow Patrol"]},
 {q:"Michael Hutchence sang for them.",a:"INXS",also:"in excess",x:["Midnight Oil","Cold Chisel","Crowded House"]},
 {q:"Three brothers, high voices, Saturday Night Fever.",a:"Bee Gees",also:"the bee gees",x:["The Jacksons","The Beach Boys","Hanson"]},
 {q:"Two brothers, one Wonderwall, no speaking.",a:"Oasis",also:"",x:["Blur","Pulp","The Verve"]}]},
{name:"Solo Flights",qs:[
 {q:"He set his guitar on fire, on purpose.",a:"Jimi Hendrix",also:"hendrix",x:["Eric Clapton","Jimmy Page","Carlos Santana"]},
 {q:"She works nine to five, and owns a theme park.",a:"Dolly Parton",also:"dolly",x:["Shania Twain","Reba McEntire","Tammy Wynette"]},
 {q:"The man in black, who walked the line.",a:"Johnny Cash",also:"",x:["Willie Nelson","Roy Orbison","Kenny Rogers"]},
 {q:"From Ramsay Street to gold hotpants.",a:"Kylie Minogue",also:"kylie",x:["Natalie Imbruglia","Delta Goodrem","Dannii Minogue"]}]},
{name:"Canvassing Opinions",qs:[
 {q:"Mexico's queen of self-portraits and eyebrows.",a:"Frida Kahlo",also:"frida, kahlo",x:["Diego Rivera","Georgia O'Keeffe","Salma Hayek"]},
 {q:"He painted The Night Watch, and himself, a lot.",a:"Rembrandt",also:"",x:["Vermeer","Rubens","Hals"]},
 {q:"His painting shredded itself just after it sold.",a:"Banksy",also:"",x:["Damien Hirst","Jeff Koons","Keith Haring"]},
 {q:"He painted the smile, and drew a helicopter.",a:"Leonardo da Vinci",also:"da vinci, leonardo",x:["Raphael","Botticelli","Titian"]}]},
{name:"Character Assassination",qs:[
 {q:"He's the doctor. He's not the monster.",a:"Frankenstein",also:"victor frankenstein, doctor frankenstein",x:["Igor","Van Helsing","Moreau"]},
 {q:"Good doctor by day, and bad company by night.",a:"Doctor Jekyll",also:"jekyll, dr jekyll, jekyll and hyde",x:["Doctor Moreau","Dorian Gray","Doctor Watson"]},
 {q:"Dickens's jilted bride, decades later, still in the dress.",a:"Miss Havisham",also:"havisham",x:["Estella","Little Dorrit","Mrs Danvers"]},
 {q:"He lost a leg to a whale, and took it personally.",a:"Captain Ahab",also:"ahab",x:["Captain Nemo","Ishmael","Captain Hook"]}]},
{name:"The Write Stuff",qs:[
 {q:"Wonka, Matilda and the BFG are his.",a:"Roald Dahl",also:"dahl",x:["Enid Blyton","Spike Milligan","Lewis Carroll"]},
 {q:"Maine's one-man nightmare factory.",a:"Stephen King",also:"",x:["Edgar Allan Poe","Dean Koontz","R. L. Stine"]},
 {q:"He put a cat in a hat, and it rhymed.",a:"Dr. Seuss",also:"doctor seuss, seuss",x:["Eric Carle","Maurice Sendak","A. A. Milne"]},
 {q:"He sold novels by the chapter, and you can tell.",a:"Charles Dickens",also:"dickens",x:["Thomas Hardy","Oscar Wilde","Leo Tolstoy"]}]},
{name:"Good Book Club",qs:[
 {q:"Big man, small stone.",a:"Goliath",also:"david and goliath",x:["Samson","Pharaoh","Saul"]},
 {q:"Two of everything, and a very long boat trip.",a:"Noah",also:"",x:["Jonah","Abraham","Lot"]},
 {q:"She ate it first, and got all the blame.",a:"Eve",also:"",x:["Mary","Ruth","Jezebel"]},
 {q:"Thirty pieces of silver, and one kiss.",a:"Judas",also:"judas iscariot",x:["Thomas","Pontius Pilate","Barabbas"]}]},
{name:"Gods Almighty",qs:[
 {q:"King of the gods, and a dreadful husband.",a:"Zeus",also:"jupiter",x:["Cronus","Ares","Apollo"]},
 {q:"Goddess of love. She arrived by seashell.",a:"Aphrodite",also:"venus",x:["Athena","Artemis","Hera"]},
 {q:"Winged sandals then. Very dear scarves now.",a:"Hermes",also:"mercury",x:["Nike","Ares","Helios"]},
 {q:"Greek god of wine and bad ideas.",a:"Dionysus",also:"bacchus",x:["Hephaestus","Pan","Eros"]}]},
{name:"Borrowing Privileges",qs:[
 {q:"Czech for forced labour. Now it vacuums.",a:"Robot",also:"robots, a robot",x:["Android","Cyborg","Drone"]},
 {q:"Japanese for harbour wave.",a:"Tsunami",also:"",x:["Typhoon","Origami","Karate"]},
 {q:"It began as Asian fish sauce. Now it's tomato.",a:"Ketchup",also:"tomato sauce",x:["Mustard","Relish","Chutney"]},
 {q:"Arabic gave us this, and Year Nine never forgave it.",a:"Algebra",also:"",x:["Geometry","Calculus","Chemistry"]}]},
{name:"When in Rome",qs:[
 {q:"And the rest, in Latin.",a:"Et cetera",also:"etcetera, etc",x:["Ad nauseam","Ergo","Ad hoc"]},
 {q:"Latin for somewhere else. You'll want one in court.",a:"Alibi",also:"an alibi",x:["Affidavit","Subpoena","Bail"]},
 {q:"I forbid it, in Latin.",a:"Veto",also:"a veto",x:["Ego","Nota bene","Quorum"]},
 {q:"The other way round, in Latin.",a:"Vice versa",also:"vise versa",x:["Status quo","Et tu","In vitro"]}]},
{name:"Hall of Famers",qs:[
 {q:"She won 23 Grand Slams, one of them pregnant.",a:"Serena Williams",also:"serena",x:["Steffi Graf","Venus Williams","Martina Navratilova"]},
 {q:"He won the Masters by twelve shots, at twenty-one.",a:"Tiger Woods",also:"tiger",x:["Jack Nicklaus","Greg Norman","Phil Mickelson"]},
 {q:"Argentina's little genius finally got his World Cup in 2022.",a:"Lionel Messi",also:"messi",x:["Cristiano Ronaldo","Neymar","Sergio Aguero"]},
 {q:"Sydney 2000, the hooded suit, and a whole country yelling.",a:"Cathy Freeman",also:"freeman, kathy freeman",x:["Ian Thorpe","Jana Pittman","Sally Pearson"]}]},
{name:"Business as Unusual",qs:[
 {q:"Its swoosh cost thirty-five dollars.",a:"Nike",also:"nikey",x:["Reebok","Puma","Asics"]},
 {q:"It's why your coffee is seven dollars now.",a:"Inflation",also:"",x:["Recession","Deflation","Interest"]},
 {q:"It said no to buying Netflix. Oops.",a:"Blockbuster",also:"",x:["Kodak","Foxtel","Sony"]},
 {q:"Plastic boxes, sold at parties to people's friends.",a:"Tupperware",also:"",x:["Thermomix","Avon","Pyrex"]}]},
{name:"Creature Discomforts",qs:[
 {q:"It changes colour, and each eye does its own thing.",a:"Chameleon",also:"a chameleon",x:["Iguana","Frog","Cuttlefish"]},
 {q:"Black, white, and you'll need tomato juice.",a:"Skunk",also:"a skunk",x:["Badger","Raccoon","Magpie"]},
 {q:"It won't touch its dinner until it's dead.",a:"Vulture",also:"a vulture, vultures",x:["Shark","Falcon","Wolf"]},
 {q:"It laughs, and it's not joking.",a:"Hyena",also:"a hyena, hyenas",x:["Jackal","Monkey","Dingo"]}]}];
const ENDS=[
{name:"Mountains",q:"Africa's tallest mountain sits in this country.",a:"Tanzania",also:"",x:["Kenya", "Ethiopia", "Uganda"]},
{name:"Bones",q:"The number of bones in an adult human body.",a:"206",also:"two hundred and six",x:["188", "212", "300"]},
{name:"Chess",q:"The only piece that can never leave its own colour.",a:"Bishop",also:"the bishop",x:["Rook", "Knight", "Queen"]},
{name:"Elements",q:"The chemical symbol for gold.",a:"Au",also:"A U, aurum",x:["Go", "Ag", "Gd"]},
{name:"Landmarks",q:"The country that gave America the Statue of Liberty.",a:"France",also:"",x:["Britain", "Spain", "Italy"]},
{name:"Australia",q:"The only Australian state without a mainland border.",a:"Tasmania",also:"Tassie",x:["Victoria", "Queensland", "South Australia"]},
{name:"Fairy Tales",q:"Two brothers collected Cinderella and Snow White.",a:"The Brothers Grimm",also:"Grimm, brothers grimm, the grimms",x:["The Wright Brothers", "The Montgolfiers", "The Warners"]},
{name:"The Moon",q:"The second man to walk on it has this first name.",a:"Buzz",also:"Buzz Aldrin, Edwin",x:["Neil", "Michael", "Alan"]},
{name:"Olympics",q:"The city that hosted the first modern Games, in 1896.",a:"Athens",also:"",x:["Paris", "London", "Rome"]},
{name:"Shakespeare",q:"The play with the line: et tu, Brute?",a:"Julius Caesar",also:"",x:["Coriolanus", "Titus Andronicus", "Macbeth"]},
{name:"Currency",q:"What you spend in South Korea.",a:"Won",also:"the won, Korean won",x:["Yen", "Yuan", "Ringgit"]},
{name:"Inventors",q:"Nobody invented the internet alone, but he made the web.",a:"Tim Berners-Lee",also:"Berners-Lee, Tim Berners Lee",x:["Bill Gates", "Steve Jobs", "Vint Cerf"]},
{name:"Volcanoes",q:"The volcano that buried Pompeii.",a:"Vesuvius",also:"mount vesuvius",x:["Etna","Stromboli","Santorini"]},
{name:"Presidents",q:"He was shot at Ford's Theatre in 1865.",a:"Abraham Lincoln",also:"lincoln",x:["Andrew Jackson","Ulysses Grant","James Garfield"]},
{name:"Teeth",q:"The number of teeth in a full adult set.",a:"32",also:"thirty two, thirty-two",x:["28","36","24"]},
{name:"Instruments",q:"The number of strings on a violin.",a:"4",also:"four",x:["5","6","3"]},
{name:"Crime Writers",q:"She wrote Murder on the Orient Express.",a:"Agatha Christie",also:"christie",x:["Ruth Rendell","P. D. James","Patricia Highsmith"]},
{name:"American States",q:"The last state to join, in 1959.",a:"Hawaii",also:"",x:["Alaska","Arizona","New Mexico"]},
{name:"Greek Gods",q:"The Greek god of the sea.",a:"Poseidon",also:"",x:["Neptune","Zeus","Hades"]},
{name:"Physics",q:"Electrical resistance is measured in these.",a:"Ohms",also:"ohm",x:["Volts","Amps","Watts"]},
{name:"Disney",q:"Disney's first full-length cartoon, from 1937.",a:"Snow White",also:"snow white and the seven dwarfs",x:["Pinocchio","Bambi","Cinderella"]},
{name:"Ingredients",q:"Tofu is made from these.",a:"Soybeans",also:"soy beans, soya beans, soy, soya",x:["Chickpeas","Lentils","Rice"]},
{name:"European Rivers",q:"The longest river in Europe.",a:"Volga",also:"the volga",x:["Danube","Rhine","Dnieper"]},
{name:"Team Sheets",q:"The number of players a soccer team starts with.",a:"11",also:"eleven",x:["12","10","15"]},
{name:"Continents",q:"The biggest continent of all.",a:"Asia",also:"",x:["Africa","Europe","North America"]},
{name:"Host Cities",q:"This city held the Olympics in the year 2000.",a:"Sydney",also:"",x:["Atlanta","Athens","Beijing"]},
{name:"Genetics",q:"The number of chromosomes in a human cell.",a:"46",also:"forty six, forty-six",x:["23","48","64"]},
{name:"World War Two",q:"The year it ended.",a:"1945",also:"nineteen forty five",x:["1944","1946","1939"]},
{name:"Coastlines",q:"The country with the longest coastline.",a:"Canada",also:"",x:["Australia","Russia","Indonesia"]},
{name:"Fantasy Novels",q:"He wrote The Lord of the Rings.",a:"J. R. R. Tolkien",also:"tolkien",x:["C. S. Lewis","George R. R. Martin","Terry Pratchett"]},
{name:"Galaxies",q:"The nearest big galaxy to our own.",a:"Andromeda",also:"the andromeda galaxy",x:["Orion","Sombrero","Pegasus"]},
{name:"Dances",q:"Flamenco comes from this country.",a:"Spain",also:"",x:["Portugal","Argentina","Mexico"]},
{name:"Australian States",q:"The biggest state of them all.",a:"Western Australia",also:"wa",x:["Queensland","South Australia","New South Wales"]},
{name:"Ancient Wonders",q:"The only one of the seven still standing.",a:"The Great Pyramid",also:"great pyramid of giza, pyramids, the pyramids, pyramid of giza",x:["The Colossus of Rhodes","The Hanging Gardens","The Temple of Artemis"]},
{name:"Population",q:"The country with the most people.",a:"India",also:"",x:["China","The United States","Indonesia"]},
{name:"Pianos",q:"The number of keys on a standard piano.",a:"88",also:"eighty eight, eighty-eight",x:["76","92","100"]}];
