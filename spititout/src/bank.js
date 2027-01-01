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
final:{name:"Animals",q:"A group of these is called a parliament.",a:"Owls",also:"owl"}}];
const LINES={hello:'Welcome to Spit It Out. Hold the button, and say it out loud.',pick:'Pick one.',yes0:'Correct!',yes1:'You little ripper!',yes2:"Too right!",no0:'Nah, mate.',no1:'Yeah... nah.',no2:'Not even close.',else0:'Anyone else?',what:"Didn't catch that. Say it again.",help:'Nobody? Alright, have some help.',allow:"Fine. We'll allow it.",bet:'Final question. Place your bets.',win:"And that's the game!"};
