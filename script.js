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
        computerChoice++;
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

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
