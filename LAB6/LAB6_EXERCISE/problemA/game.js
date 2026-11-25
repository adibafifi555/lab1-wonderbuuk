
/* Variables to store game information */
let wins = 0;
let losses = 0;
let draws = 0;
let round = 0;
let results = [];
let gameStarted = false;

/* Function to start the game */
function startGame() {

    let name = document.getElementById("playerName").value;

    // Check whether the name is empty
    if (name.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    // Start the game
    gameStarted = true;

    document.getElementById("welcome").innerHTML =
        "Welcome, " + name + "!";

    // Display start date and time
    let currentDate = new Date();

    document.getElementById("startTime").innerHTML =
        "Game started at: " + currentDate;

}

/* Function to generate computer choice */
function getComputerChoice() {

    let choices = ["rock", "paper", "scissors"];

    let randomNumber = Math.floor(Math.random() * 3);

    return choices[randomNumber];
}

/* Function to play one round */
function playRound(playerChoice) {

    // Check whether the game has started
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    // Get computer choice
    let computerChoice = getComputerChoice();

    let result = "";

    // Decide the winner
    if (playerChoice === computerChoice) {
        result = "Draw";
        draws++;
    }

    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        result = "Win";
        wins++;
    }

    else {
        result = "Lose";
        losses++;
    }

    // Change player image
    document.getElementById("playerImg").src =
        playerChoice + ".png";

    // Change computer image
    document.getElementById("computerImg").src =
        computerChoice + ".png";

    // Display result and change colour
    let resultText = document.getElementById("result");

    resultText.innerHTML = "You " + result + "!";

    if (result === "Win") {
        resultText.style.color = "green";
    }

    else if (result === "Lose") {
        resultText.style.color = "red";
    }

    else {
        resultText.style.color = "grey";
    }

    // Update scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Increase round number
    round++;

    // Store result in array
    results.push(result);

    // Add new row to history table
    document.getElementById("history").innerHTML +=
        "<tr>" +
        "<td>" + round + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td>" + result + "</td>" +
        "</tr>";
}

/* Function to show game summary */
function showSummary() {

    let totalWins = 0;

    // Count wins using a for loop
    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {
            totalWins++;
        }
    }

    // Calculate win percentage
    let percentage = 0;

    if (results.length > 0) {
        percentage = Math.round(
            (totalWins / results.length) * 100
        );
    }

    // Display summary
    document.getElementById("summary").innerHTML =
        "You played " + results.length +
        " rounds and won " + percentage + "%";
}

/* Function to reset the game */
function resetGame() {

    // Reset all scores
    wins = 0;
    losses = 0;
    draws = 0;
    round = 0;

    // Empty results array
    results = [];

    // Stop the game
    gameStarted = false;

    // Update scoreboard
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Clear history table but keep header
    document.getElementById("history").innerHTML =
        "<tr>" +
        "<th>Round</th>" +
        "<th>You</th>" +
        "<th>Computer</th>" +
        "<th>Result</th>" +
        "</tr>";

    // Clear messages
    document.getElementById("result").innerHTML =
        "Waiting for your choice...";

    document.getElementById("summary").innerHTML = "";

    document.getElementById("welcome").innerHTML = "";

    document.getElementById("startTime").innerHTML = "";

    // Reset images
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";

    // Clear player name
    document.getElementById("playerName").value = "";
}
