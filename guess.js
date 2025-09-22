const max=prompt("Slect the range of random value" );
const random=Math.floor(Math.random()*max)+1;
let guess= prompt("guess the number");

while(true){
    if(guess=="quit"){
        console.log("you quit the game");
        break;
    }
    if(guess==random) {
        console.log("You guess correct number! congrates...",random);
        break;
    }
    else if(guess>random){
        
        guess=prompt("Hint:your guess is to large");
    }
    else{
        guess=prompt("Hint:your guess is to small");
    }
}