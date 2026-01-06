const playerScoreText = document.querySelector(".player-score");
const computerScoreText = document.querySelector(".computer-score");
const feedback = document.querySelector(".feedback");
const rpsButtons = document.querySelectorAll(".rps-buttons button");
const restartButtons = document.querySelector(".restart-btn");

for (let btn of rpsButtons) {
  btn.addEventListener("click", (e) => {
    const userChoice = e.currentTarget.value;
    playGame(userChoice);
  });
}

restartButtons.addEventListener("click", () => {
  restartGame();
});

const MAX_SCORE = 5;
let playerScore = 0;
let computerScore = 0;
let currentRound = 0;

function getComputerChoice() {
  const rpsArray = ["rock", "paper", "scissors"];
  const index = Math.floor(Math.random() * rpsArray.length);
  return rpsArray[index];
}

function playRound(playerChoice, computerChoice) {
  currentRound++;
  // DRAW
  if (playerChoice == computerChoice) {
    feedback.textContent = `Round ${currentRound}: Draw 😲`;
  }
  // PLAYER WINS
  else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore++;
    feedback.textContent = `Round ${currentRound}: You win 😎`;
  }
  // COMPUTER WINS
  else {
    computerScore++;
    feedback.textContent = `Round ${currentRound}: Computer wins 🤖`;
  }
  playerScoreText.textContent = `Player: ${playerScore}`;
  computerScoreText.textContent = `Computer: ${computerScore}`;
}

function playGame(userChoice) {
  playRound(userChoice, getComputerChoice());
  if (playerScore === MAX_SCORE || computerScore === MAX_SCORE) {
    for (let btn of rpsButtons) {
      btn.disabled = true;
    }

    // Calculate the final winner
    if (playerScore > computerScore) {
      feedback.textContent = "Final Winner: You! 👏";
    } else if (computerScore > playerScore) {
      feedback.textContent = "Final Winner: Computer! 🤷‍♀️";
    }
  }
}

function restartGame() {
  currentRound = 0;
  playerScore = 0;
  computerScore = 0;
  playerScoreText.textContent = "Player: 0";
  computerScoreText.textContent = "Computer: 0";
  feedback.textContent = "Make your choice. 👀";
  for (let btn of rpsButtons) {
    btn.disabled = false;
  }
}
