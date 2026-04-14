document.body.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "r") {
    playGame("Rock");
  } else if (key === "p") {
    playGame("Paper");
  } else if (key === "s") {
    playGame("Scissors");
  }
});

let isautoPlay = false;
let autoPlayIntervalId;

function autoPlayGame() {
  if (!isautoPlay) {
    autoPlayIntervalId = setInterval(function () {
      const playerMove = pickComputerSelection();
      playGame(playerMove);
    }, 1000);
    isautoPlay = true;
    document.querySelector(".autoPlay-button").innerHTML = "Stop Play";
  } else {
    clearInterval(autoPlayIntervalId);
    isautoPlay = false;
    document.querySelector(".autoPlay-button").innerHTML = "Auto Play";
  }
}

let score = JSON.parse(localStorage.getItem("score")) || { // Retrieving score from localStorage or initializing it
  wins: 0,
  lose: 0,
  ties: 0,
};

updateScoreDisplay();

document.querySelector(".js-rock-button").addEventListener("click", () => {
  playGame("Rock");
});
document.querySelector(".js-paper-button").addEventListener("click", () => {
  playGame("Paper");
});
document.querySelector(".js-scissors-button").addEventListener("click", () => {
  playGame("Scissors");
});

function playGame(userChoice) {
  const computerSelection = pickComputerSelection();
  let result = "";

  if (userChoice === computerSelection) {
    result = "It is a tie!";
  } else if (
    (userChoice === "Rock" && computerSelection === "Scissors") ||
    (userChoice === "Paper" && computerSelection === "Rock") ||
    (userChoice === "Scissors" && computerSelection === "Paper")
  ) {
    result = "You wins!";
  } else {
    result = "Computer wins!";
  }

  if (result === "You wins!") {
    score.wins += 1;
  } else if (result === "Computer wins!") {
    score.lose += 1;
  } else {
    score.ties += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));

  updateScoreDisplay();

  document.querySelector(".js-result").innerHTML = result;
  document.querySelector(".js-moves").innerHTML =
    `You picked ${userChoice}, computer picked ${computerSelection}`;
}

function updateScoreDisplay() {
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins}, Losses: ${score.lose}, Ties: ${score.ties}`;
}

function pickComputerSelection() {
  const computerChoice = Math.random();
  let computerSelection = "";
  if (computerChoice < 0.34) {
    computerSelection = "Rock";
  } else if (computerChoice <= 0.67) {
    computerSelection = "Paper";
  } else {
    computerSelection = "Scissors";
  }
  return computerSelection;
}



