/* The questions. To change one: q = question, a = answer, also = other answers that count, x = three wrong choices.
   If you change a question's words, run voice.py again so the host reads the new one. */
const BOARD=[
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
 {q:'In rugby union, how many points is a try worth before the conversion?',a:'Five',also:'5',x:['Three','Four','Six']}]}];
const FINAL={name:'Geography',q:'Which is the only continent that lies in all four hemispheres?',a:'Africa',also:''};
const LINES={hello:'Welcome to Spit It Out. Hold the button, and say it out loud.',pick:'Pick one.',yes0:'Correct!',yes1:'You little ripper!',yes2:"Too right!",no0:'Nah, mate.',no1:'Yeah... nah.',no2:'Not even close.',else0:'Anyone else?',what:"Didn't catch that. Say it again.",help:'Nobody? Alright, have some help.',allow:"Fine. We'll allow it.",bet:'Final question. Place your bets.',win:"And that's the game!"};
