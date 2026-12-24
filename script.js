// make function getComputerChoice
function getComputerChoice() {
    // set randNum as Math.random() it is in range [0, 1)
    randNum = Math.random();
    // if randNum <= 1/3
    if (randNum <= 1/3) {
        // return "rock"
        return "rock";
    } else if (randNum > 2/3) {
    // else if randNum > 2/3
        // return "paper"
        return "paper";
    } else {
    // else
        // return "scissor"
        return "scissor";
    }
}

let getHumanChoice = () => prompt("Enter your choice");

for (let i = 0; i < 10; i++){
    console.log(getHumanChoice());
}