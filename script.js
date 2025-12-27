let humanScore = 0;
let computerScore = 0;
let currentRound = 0
const TOTAL_ROUNDS = 5

// Returns a random choice: "rock", "paper", or "scissors" without using an array
function getComputerChoice() {
    // Generate a random number between 0 and 2
    const index = Math.round(Math.random()*2);
    switch (index) {
        case 0:
            return "rock";

        case 1:
            return "paper";

        case 2:
            return "scissors";
    }
}

function getHumanChoice(params) {
    // Returns the user input in lowercase
    const humanChoice = prompt("Enter your choice - Rock | Paper | Scissors: ");
    return humanChoice.toLowerCase()
    
}

function playRound(humanChoice, computerChoice) {
    // DRAW
    if (humanChoice==computerChoice) {
        console.log("Draw!");
    }
    // HUMAN WINS
    else if(humanChoice=="rock" && computerChoice=="scissors" ||
            humanChoice=="paper" && computerChoice=="rock" ||
            humanChoice=="scissors" && computerChoice=="paper"){
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
            
    }
    // COMPUTER WINS
    else{
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
    console.log(`Your Score: ${humanScore} - Computer Score: ${computerScore}`);
    console.log("################################################");
    
}

function playGame(currentRound) {
    // Plays the game TOTAL_ROUND times without using a loop
    if (currentRound != TOTAL_ROUNDS  ) {
        console.log(`Round: ${currentRound+1}`);
        playRound(getHumanChoice(),getComputerChoice())
        playGame(currentRound+1)
    }else{
        // Calculates the final winner
        if (humanScore > computerScore) {
            console.log("Final Winner: You!");
        }else if (computerScore > humanScore) {
            console.log("Final Winner: Computer!");
        }else{
            console.log("Final Winner: Draw!");
            
        }
    }
}
playGame(currentRound)
