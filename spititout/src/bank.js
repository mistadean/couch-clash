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
 {img:"norway.png",q:"More fjords than straight lines.",a:"Norway",also:"",x:["Sweden", "Finland", "Scotland"]}]}];
const LINES={contest:"Hold everything! We have a contest.",grant:"Contest granted!",deny:"Contest denied!",vote:"Single, or double? Vote now.",loud:"Loudmouth! Nobody can steal this one. So, how sure are you?",round:"Round two! Harder clues, and double the points.",hello:'Welcome to Spit It Out. Hold the button, and say it out loud.',pick:'Pick one.',yes0:'Correct!',yes1:'You little ripper!',yes2:"Too right!",no0:'Nah, mate.',no1:'Yeah... nah.',no2:'Not even close.',else0:'Anyone else?',what:"Didn't catch that. Say it again.",help:'Nobody? Alright, have some help.',bet:'Final question. Place your bets.',win:"And that's the game!"};
