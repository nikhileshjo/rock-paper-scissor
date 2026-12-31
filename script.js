// make function getComputerChoice
function getComputerChoice() {
    // set randNum as Math.random() it is in range [0, 1)
    randNum = Math.random();
    if (randNum <= 1/3) {
        return "rock";
    } else if (randNum > 2/3) {
        return "paper";
    } else {
        return "scissor";
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    let resultText;
    if ((humanChoice == "rock" && computerChoice == "paper") ||
         (humanChoice == "paper" && computerChoice == "scissor") ||
         (humanChoice == "scissor" && computerChoice == "rock")) {
        resultText = `You lose! ${computerChoice} beats ${humanChoice}!`;
        computerScore++;
    }
    else if ((computerChoice == "rock" && humanChoice == "paper") ||
         (computerChoice == "paper" && humanChoice == "scissor") ||
         (computerChoice == "scissor" && humanChoice == "rock")) {
        resultText = `You win! ${humanChoice} beats ${computerChoice}!`;
        humanScore++;
    }
    else {
        resultText = "Draw!";
    }

    const html = document.querySelector("html");
    const result = document.createElement("p");
    result.innerText = resultText;
    html.appendChild(result);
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

const buttons = document.querySelector("div");
buttons.addEventListener("click", (button) => {
    let targetId = button.target.id;
    console.log(targetId);
    playRound(targetId, getComputerChoice());
});