
const christmasJokes = [
  "Why does Santa go down the chimney? Because it soots him!",
  "What do you call an elf who sings? A wrapper!",
  "Why was the snowman looking through the carrots? He was picking his nose!",
  "What do you get if you cross Santa with a detective? Santa Clues!",
  "Why are Christmas trees so bad at knitting? They always drop their needles!",
  "What do snowmen eat for breakfast? Frosted Flakes!",
  "Why did Santa's helper see the doctor? He had low elf-esteem!",
  "What do you call a broke Santa? Saint Nickel-less!",
  "What do you get when you eat Christmas decorations? Tinselitis!",
  "Why did the Christmas tree go to the barber? It needed a trim!",
  "What is Santa's favourite type of music? Wrap music!",
  "How does a snowman get around? By riding an icicle!",
  "What do elves learn in school? The elf-abet!",
  "Why did the turkey join the band? Because it had the drumsticks!",
  "What do you call a snowman in summer? A puddle!",
  "Why is Christmas just like a day at the office? You do all the work and the fat guy in the suit gets all the credit!",
  "What do you call an elf wearing earmuffs? Anything you like, he can't hear you!",
  "Why did Rudolph get a bad report card? He went down in history!",
  "What do you get if Santa forgets to wear his trousers? A Claus for concern!",
  "What do you call a cat on the beach at Christmas? Sandy Claws!",
  "Why did the gingerbread man go to the doctor? He was feeling crumby!",
  "What is a Christmas tree's favourite candy? Orna-mints!",
  "How does Santa keep track of all the fireplaces? He keeps a log!",
  "What do you call a snowman with a six-pack? An abdominal snowman!",
  "Why did the elf put his bed in the fireplace? He wanted to sleep like a log!",
  "What do you call Santa when he takes a break? Santa Pause!",
  "Why are Christmas trees so confident? They have great self-es-tree-m!",
  "What do you get if you cross a bell with a skunk? Jingle smells!",
  "Why did Santa's sleigh get a parking ticket? It was parked in a snow-parking zone!",
  "What is every elf's favourite kind of photography? Elfies!",
  "Why was the Christmas pudding so bad at telling jokes? It always cracked under pressure!",
  "What do you call a snowman party? A snowball!",
  "Why did the reindeer wear sunglasses? Because it was a bright Christmas!",
  "What do you call an elf who tells jokes? A comedi-elf!",
  "Why did the Christmas lights get promoted? They really brightened up the place!",
  "What is Santa's favourite pizza? One that's deep-pan, crisp and even!",
  "How do Christmas trees get online? They log in!",
  "What do you call a greedy elf? Elfish!",
  "Why did the snowman call his dog Frost? Because Frost bites!",
  "What is a reindeer's favourite game? Stable tennis!",
  "Why did Santa go to music school? To improve his wrapping skills!",
  "What do you get if you cross a snowman and a vampire? Frostbite!",
  "What do you call a reindeer with bad manners? Rude-olph!",
  "Why was the elf so good at maths? He knew his elf-times tables!",
  "What do you call a Christmas cracker that tells jokes? A pun-derful present!",
  "Why did the Christmas wreath go to school? It wanted to get a little more rounded!",
  "What do you call a snowman who tells tall tales? A snow-fake!",
  "Why did Santa bring a ladder to the Christmas party? He heard the drinks were on the house!",
  "What is Santa's favourite snack? Crisp Kringles!",
  "Why did the reindeer cross the road? To get to the other sleigh!",
  "What do you call an elf who runs away? A rebel without a Claus!",
  "Why are Christmas cookies so good at making friends? They're very sweet!",
  "What do you call a frozen dog? A pupsicle!",
  "Why did the Christmas present go to therapy? It had too many issues to unwrap!",
  "What do you call Santa's little helpers on a diet? The elf-control team!",
  "What is a snowman's favourite drink? Ice tea!",
  "Why was the Christmas tree terrible at stand-up comedy? Its jokes were too wooden!",
  "What do you call a reindeer who tells secrets? A blab-oloph!",
  "Why did Santa get a smartphone? To keep up with the Claus-tomers!",
  "What do elves use to take notes? Their elf-phones!",
  "Why was the ornament always invited to parties? It knew how to hang!",
  "What do you call a Christmas tree that knows karate? Spruce Lee!",
  "Why did the snowman bring a bucket to the party? He wanted to make a splash!",
  "What is Santa's favourite type of sandwich? A jingle-bell-y!",
  "Why did the elf sit on the clock? He wanted to be on time!",
  "What do you call a reindeer who loves disco? Dancer!",
  "Why don't Christmas trees ever get lonely? They're always surrounded by their branches!",
  "What did the Christmas stocking say to the other stocking? Hang in there!",
  "Why did Santa go to the gym? To work on his present body!",
  "What do you call a snowman detective? Sherlock Snowmes!",
  "Why was the Christmas cake so relaxed? It knew how to chill!",
  "What is an elf's favourite sport? North Pole vaulting!",
  "Why did the Christmas lights break up? They weren't on the same wavelength!",
  "What do you call a reindeer who can play the piano? A musi-deer!",
  "Why did the turkey sit on the computer? It wanted to Google gravy!",
  "What do you call a snowman with a carrot for a nose and a big attitude? A real cool guy!",
  "Why does Santa always carry a pencil? In case he has to draw his presents!",
  "What is Santa's favourite kind of sandwich? Peanut butter and jolly!",
  "Why did the elf bring a suitcase to work? He was packing his elf-esteem!",
  "What do you call a Christmas tree that tells the truth? Frank Spruce!",
  "Why was the snowman so popular? He was really cool!",
  "What do you call Santa's dog? Santa Paws!",
  "Why did the gingerbread man get promoted? He was on a roll!",
  "What do reindeer hang on their Christmas trees? Horn-aments!",
  "Why did Santa's sleigh get a flat tyre? It had a bad case of the winter blues!",
  "What do you call a snowman who works out? A muscle melt!",
  "Why did the elf get kicked out of the choir? He couldn't control his elf!",
  "What is a Christmas tree's favourite subject? Geome-tree!",
  "Why was the Christmas present so good at hide and seek? It was always wrapped up!",
  "What do you call an elf who loves gardening? A plant-elf!",
  "Why did the snowman refuse dessert? He was already stuffed with snow!",
  "What do you call a reindeer who loves comedy? A stand-up stag!",
  "Why did Santa take a map to the North Pole? He didn't want to lose his bearings!",
  "What is the best Christmas present in the world? A broken drum. You just can't beat it!",
  "Why did the Christmas tree get in trouble? It was being a little shady!",
  "What do you call a snowman who tells dad jokes? A chill comedian!",
  "Why does Santa love gardening? He likes to ho-ho-hoe!",
  "What did one snowflake say to the other? You're one of a kind!",
  "Why did the elf bring a ladder to the bar? He heard the drinks were on the house!",
  "What do you call a Christmas tree that works in IT? A tech-spruce!",
  "Why did Santa's reindeer start a band? They wanted to make some deer music!",
  "What is the most competitive season? Win-ter!",
  "Why did the Christmas cracker go to school? It wanted to be a little brighter!",
  "What do you call a snowman who loves gardening? A lawn ornament!",
  "Why is Santa so good at karate? He has a black belt!",
  "What happens when you cross Christmas with a detective story? You get a festive mystery!"
];

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function generateJoke() {
    let joke = document.getElementById("joke");
    const randomJoke = christmasJokes[
        getRandomInt(christmasJokes.length)
    ];
    joke.innerText = randomJoke;
}

function createFlyingImage() {
    const img = document.createElement("img");
    img.src = "santa.jpg";
    img.classList.add("flying-image");

    img.style.top = Math.random() * (window.innerHeight - 100) + "px";

    document.body.appendChild(img);

    img.addEventListener("animationend", function() {
        img.remove();
    });
}

setInterval(createFlyingImage, 6000); // 6 seconds