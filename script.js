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

let getHumanChoice = function () { return prompt("Enter your choice");};

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    // humanChoice = lower case humanChoice
    humanChoice = humanChoice.toLowerCase();
    // if ((humanChoice == "rock" && computerChoice == "paper") ||
    //     (humanChoice == "paper" && computerChoice == "scissor") ||
    //     (humanChoice == "scissor" && computerChoice == "rock"))
    if ((humanChoice == "rock" && computerChoice == "paper") ||
         (humanChoice == "paper" && computerChoice == "scissor") ||
         (humanChoice == "scissor" && computerChoice == "rock")) {
        // display "You lose! computerChoice beats humanChoice!"
        // increment computerScore
        console.log(`You lose! ${computerChoice} beats ${humanChoice}!`);
        computerScore++;
    }
    // else if ((computerChoice == "rock" && humanChoice == "paper") ||
    //     (computerChoice == "paper" && humanChoice == "scissor") ||
    //     (computerChoice == "scissor" && humanChoice == "rock"))
    else if ((computerChoice == "rock" && humanChoice == "paper") ||
         (computerChoice == "paper" && humanChoice == "scissor") ||
         (computerChoice == "scissor" && humanChoice == "rock")) {
        // display "You win! humanChoice beats computerChoice!"
        console.log(`You win! ${humanChoice} beats ${computerChoice}!`);
        // increment humanScore
        humanScore++;
    }
    // else
    else {
        // display "Draw!"
        console.log("Draw!")
    }
}


function playGame(){
    for (let i = 0; i < 5; i++){
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    let text = "";

    if (computerScore > humanScore) {
        text = "You lose!\n";
    } else if (humanScore > computerScore) {
        text = "You win!\n";
    } else {
        text = "It's a draw. \n";
    }

    text += `Computer Score: ${computerScore}\n`;
    text += `Human Score: ${humanScore}`;

    alert(text);
}

playGame();