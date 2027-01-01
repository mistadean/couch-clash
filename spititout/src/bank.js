/* The questions. Each board is one game: 4 categories of 4 questions, easy to hard, and a final. The TV works through them in order and remembers where it is up to.
   q = question, a = answer, also = other answers that count, x = three wrong choices.
   If you add or reword a question, run voice.py again so the host reads the new one. */
const BOARDS=[
{cats:[{name:"World",qs:[
 {q:"What is the capital of France?",a:"Paris",also:"",x:["Lyon", "Marseille", "Nice"]},
 {q:"Which country has the most people?",a:"India",also:"",x:["China", "United States", "Indonesia"]},
 {q:"What is the longest river in South America?",a:"Amazon",also:"",x:["Orinoco", "Paraná", "Madeira"]},
 {q:"What is the capital of Canada?",a:"Ottawa",also:"",x:["Toronto", "Vancouver", "Montreal"]}]},
{name:"Science and Nature",qs:[
 {q:"Which planet is known as the Red Planet?",a:"Mars",also:"",x:["Venus", "Jupiter", "Mercury"]},
 {q:"Which gas do plants take in from the air to make their food?",a:"Carbon dioxide",also:"CO2",x:["Oxygen", "Nitrogen", "Hydrogen"]},
 {q:"What is the closest star to Earth?",a:"The Sun",also:"",x:["Proxima Centauri", "Sirius", "The North Star"]},
 {q:"What is the largest organ of the human body?",a:"Skin",also:"",x:["Liver", "Lungs", "Brain"]}]},
{name:"History",qs:[
 {q:"Who was the first person to walk on the Moon?",a:"Neil Armstrong",also:"",x:["Buzz Aldrin", "Yuri Gagarin", "John Glenn"]},
 {q:"In which year did World War Two end?",a:"1945",also:"forty-five",x:["1943", "1944", "1946"]},
 {q:"Which Roman city was buried when Mount Vesuvius erupted in the year 79?",a:"Pompeii",also:"Herculaneum",x:["Carthage", "Ostia", "Sparta"]},
 {q:"Who was Britain's prime minister for most of World War Two?",a:"Winston Churchill",also:"",x:["Neville Chamberlain", "Clement Attlee", "Margaret Thatcher"]}]},
{name:"Mixed Bag",qs:[
 {q:"How many days are in a leap year?",a:"366",also:"",x:["364", "365", "367"]},
 {q:"How many sides does a hexagon have?",a:"Six",also:"6",x:["Five", "Seven", "Eight"]},
 {q:"Who painted the Mona Lisa?",a:"Leonardo da Vinci",also:"Leonardo, da Vinci",x:["Michelangelo", "Raphael", "Van Gogh"]},
 {q:"What do you call a group of crows?",a:"A murder",also:"",x:["A parliament", "A gaggle", "A pride"]}]}],
final:{name:"Countries",q:"What is the smallest country in the world?",a:"Vatican City",also:"the Vatican, Holy See"}},
{cats:[{name:"World",qs:[
 {q:"In which country would you find the Great Pyramid of Giza?",a:"Egypt",also:"",x:["Mexico", "Morocco", "Jordan"]},
 {q:"In which Italian city do people get around by gondola?",a:"Venice",also:"",x:["Florence", "Rome", "Naples"]},
 {q:"What is the largest ocean in the world?",a:"Pacific",also:"",x:["Atlantic", "Indian", "Arctic"]},
 {q:"What is the capital of New Zealand?",a:"Wellington",also:"",x:["Auckland", "Christchurch", "Dunedin"]}]},
{name:"Science and Nature",qs:[
 {q:"How many legs does a spider have?",a:"Eight",also:"8",x:["Six", "Ten", "Twelve"]},
 {q:"At sea level, water boils at how many degrees Celsius?",a:"100",also:"",x:["80", "90", "120"]},
 {q:"What is the largest planet in our solar system?",a:"Jupiter",also:"",x:["Saturn", "Neptune", "Earth"]},
 {q:"What do you call an animal that eats both plants and meat?",a:"Omnivore",also:"",x:["Carnivore", "Herbivore", "Insectivore"]}]},
{name:"History",qs:[
 {q:"Which famous ship sank in 1912 after hitting an iceberg?",a:"Titanic",also:"",x:["Lusitania", "Bismarck", "Endeavour"]},
 {q:"Which city was split by a wall until 1989?",a:"Berlin",also:"",x:["Vienna", "Prague", "Warsaw"]},
 {q:"Who was the first president of the United States?",a:"George Washington",also:"",x:["Abraham Lincoln", "Thomas Jefferson", "John Adams"]},
 {q:"In which year did Captain Cook first reach the east coast of Australia?",a:"1770",also:"",x:["1688", "1788", "1801"]}]},
{name:"Mixed Bag",qs:[
 {q:"What colour do you get when you mix blue and yellow paint?",a:"Green",also:"",x:["Purple", "Orange", "Brown"]},
 {q:"How many strings does a standard guitar have?",a:"Six",also:"6",x:["Four", "Five", "Eight"]},
 {q:"In which sport would you see a slam dunk?",a:"Basketball",also:"",x:["Volleyball", "Netball", "Water polo"]},
 {q:"What is the first letter of the Greek alphabet?",a:"Alpha",also:"",x:["Beta", "Omega", "Delta"]}]}],
final:{name:"Space",q:"Which planet in our solar system spins on its side?",a:"Uranus",also:""}},
{cats:[{name:"World",qs:[
 {q:"Which European country is shaped like a boot?",a:"Italy",also:"",x:["Spain", "Greece", "Portugal"]},
 {q:"What is the highest mountain in the world above sea level?",a:"Mount Everest",also:"Everest",x:["K2", "Kilimanjaro", "Mont Blanc"]},
 {q:"Which huge desert covers much of northern Africa?",a:"Sahara",also:"",x:["Kalahari", "Gobi", "Namib"]},
 {q:"What is the capital of Turkey?",a:"Ankara",also:"",x:["Istanbul", "Izmir", "Antalya"]}]},
{name:"Science and Nature",qs:[
 {q:"What is a baby kangaroo called?",a:"Joey",also:"",x:["Cub", "Kit", "Pup"]},
 {q:"What is the everyday name for the chemical H2O?",a:"Water",also:"",x:["Salt", "Bleach", "Vinegar"]},
 {q:"Which is the fastest land animal?",a:"Cheetah",also:"",x:["Lion", "Ostrich", "Greyhound"]},
 {q:"How many bones does an adult human usually have?",a:"206",also:"",x:["186", "256", "306"]}]},
{name:"History",qs:[
 {q:"Which country gave the Statue of Liberty to the United States?",a:"France",also:"",x:["Britain", "Spain", "Italy"]},
 {q:"What were the kings of ancient Egypt called?",a:"Pharaohs",also:"",x:["Emperors", "Sultans", "Tsars"]},
 {q:"In which year did Sydney host the Summer Olympics?",a:"2000",also:"",x:["1996", "1998", "2004"]},
 {q:"Which queen of Egypt had famous romances with Julius Caesar and Mark Antony?",a:"Cleopatra",also:"",x:["Nefertiti", "Hatshepsut", "Boudica"]}]},
{name:"Mixed Bag",qs:[
 {q:"How many minutes are in two hours?",a:"120",also:"",x:["90", "100", "200"]},
 {q:"What is the main ingredient in hummus?",a:"Chickpeas",also:"garbanzo beans",x:["Lentils", "Eggplant", "Broad beans"]},
 {q:"Which musical instrument usually has 88 keys?",a:"Piano",also:"",x:["Accordion", "Saxophone", "Xylophone"]},
 {q:"In chess, which piece only ever moves diagonally?",a:"Bishop",also:"",x:["Rook", "Knight", "King"]}]}],
final:{name:"Animals",q:"How many hearts does an octopus have?",a:"Three",also:"3"}},
{cats:[{name:"World",qs:[
 {q:"Which country has a maple leaf on its flag?",a:"Canada",also:"",x:["Austria", "Switzerland", "Finland"]},
 {q:"Which country is famous for tulips, windmills and clogs?",a:"Netherlands",also:"Holland",x:["Belgium", "Denmark", "Sweden"]},
 {q:"What is the largest country in the world by area?",a:"Russia",also:"",x:["Canada", "China", "United States"]},
 {q:"What is the largest island in the Mediterranean Sea?",a:"Sicily",also:"",x:["Cyprus", "Crete", "Sardinia"]}]},
{name:"Science and Nature",qs:[
 {q:"What sweet food do bees make?",a:"Honey",also:"",x:["Syrup", "Jam", "Caramel"]},
 {q:"What is the biggest animal on Earth?",a:"Blue whale",also:"",x:["African elephant", "Giant squid", "Whale shark"]},
 {q:"Which gas makes up most of the air we breathe?",a:"Nitrogen",also:"",x:["Oxygen", "Carbon dioxide", "Hydrogen"]},
 {q:"Which vitamin does your skin make in sunlight?",a:"Vitamin D",also:"D",x:["Vitamin A", "Vitamin B12", "Vitamin C"]}]},
{name:"History",qs:[
 {q:"Which ancient people built the Colosseum?",a:"The Romans",also:"",x:["The Greeks", "The Egyptians", "The Vikings"]},
 {q:"Which war was fought from 1914 to 1918?",a:"World War One",also:"First World War, the Great War",x:["World War Two", "The Boer War", "The Cold War"]},
 {q:"Who was the first woman to fly solo across the Atlantic?",a:"Amelia Earhart",also:"",x:["Amy Johnson", "Bessie Coleman", "Nancy-Bird Walton"]},
 {q:"Which French leader was defeated at the Battle of Waterloo?",a:"Napoleon",also:"Napoleon Bonaparte",x:["Louis the Fourteenth", "Charles de Gaulle", "Robespierre"]}]},
{name:"Mixed Bag",qs:[
 {q:"How many zeros are in one million?",a:"Six",also:"6",x:["Five", "Seven", "Nine"]},
 {q:"In Greek mythology, who is the king of the gods?",a:"Zeus",also:"",x:["Poseidon", "Apollo", "Hades"]},
 {q:"What do you call a word that reads the same backwards?",a:"Palindrome",also:"",x:["Anagram", "Synonym", "Acronym"]},
 {q:"What is the fear of spiders called?",a:"Arachnophobia",also:"",x:["Claustrophobia", "Agoraphobia", "Acrophobia"]}]}],
final:{name:"Words",q:"Which is the only number that has its letters in alphabetical order?",a:"Forty",also:"40"}},
{cats:[
{name:'Aussie Stuff',qs:[
 {q:'What do Aussies call a sausage, especially one in bread outside the hardware shop?',a:'Snag',also:'snagger',x:['Dag','Chook','Bogan']},
 {q:'Which Australian bird has a call that sounds like loud laughing?',a:'Kookaburra',also:'laughing kookaburra',x:['Galah','Magpie','Lyrebird']},
 {q:'Which two animals are on the Australian coat of arms?',a:'Kangaroo and emu',also:'both are needed, in any order. Roo is fine',x:['Kangaroo and koala','Emu and wombat','Koala and platypus']},
 {q:'What did Europeans call Tasmania before it was named Tasmania?',a:"Van Diemen's Land",also:'',x:['New Holland','Port Arthur','New Albion']}]},
{name:'Food',qs:[
 {q:'Which fruit is the main ingredient in guacamole?',a:'Avocado',also:'avo',x:['Lime','Tomato','Green capsicum']},
 {q:'Halloumi cheese comes from which island country?',a:'Cyprus',also:'',x:['Malta','Crete','Sicily']},
 {q:'Which spice is the most expensive in the world by weight?',a:'Saffron',also:'',x:['Vanilla','Cardamom','Cinnamon']},
 {q:'Miso paste is traditionally made by fermenting which bean?',a:'Soybean',also:'soy, soya bean',x:['Black bean','Chickpea','Mung bean']}]},
{name:'Movies and TV',qs:[
 {q:'In Finding Nemo, what kind of fish is Nemo?',a:'Clownfish',also:'clown anemonefish',x:['Blue tang','Goldfish','Angelfish']},
 {q:'Which actor played Jack in the 1997 movie Titanic?',a:'Leonardo DiCaprio',also:'Leo',x:['Brad Pitt','Matt Damon','Johnny Depp']},
 {q:'Which 1986 Aussie movie stars Paul Hogan as a bushman who visits New York?',a:'Crocodile Dundee',also:'',x:['The Castle','Mad Max','Muriel\'s Wedding']},
 {q:'What is the name of the coffee shop in the TV show Friends?',a:'Central Perk',also:'',x:['The Peach Pit','Café Nervosa','The Daily Grind']}]},
{name:'Sport',qs:[
 {q:'How many players does a cricket team have on the field when it is bowling?',a:'Eleven',also:'11',x:['Nine','Ten','Thirteen']},
 {q:'In tennis, what word is used for a score of zero?',a:'Love',also:'',x:['Duck','Nil','Deuce']},
 {q:'Which Australian city hosted the 1956 Summer Olympics?',a:'Melbourne',also:'',x:['Sydney','Brisbane','Adelaide']},
 {q:'In rugby union, how many points is a try worth before the conversion?',a:'Five',also:'5',x:['Three','Four','Six']}]}],
final:{name:'Geography',q:'Which is the only continent that lies in all four hemispheres?',a:'Africa',also:''}}];
const LINES={hello:'Welcome to Spit It Out. Hold the button, and say it out loud.',pick:'Pick one.',yes0:'Correct!',yes1:'You little ripper!',yes2:"Too right!",no0:'Nah, mate.',no1:'Yeah... nah.',no2:'Not even close.',else0:'Anyone else?',what:"Didn't catch that. Say it again.",help:'Nobody? Alright, have some help.',allow:"Fine. We'll allow it.",bet:'Final question. Place your bets.',win:"And that's the game!"};
