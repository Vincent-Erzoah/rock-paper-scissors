function getComputerChoice() {
    let randomNumber = Math.random();
    if (randomNumber < 0.33) {
        return "rock";
    } else if (randomNumber < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Please enter rock, paper, or scissors:");
    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();

        if (humanChoice === computerChoice) {
            console.log(`It's a tie! Both chose ${humanChoice}`);
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        } else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        }

        console.log(`Score -> Human: ${humanScore} | Computer: ${computerScore}`);
    }

    // Play 5 rounds using a loop
    for (let i = 1; i <= 5; i++) {
        console.log(`--- Round ${i} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    // Declare final winner
    console.log("=== GAME OVER ===");
    if (humanScore > computerScore) {
        console.log(`🎉 You won the game! Final Score: ${humanScore} to ${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`🤖 Computer won the game! Final Score: ${computerScore} to ${humanScore}`);
    } else {
        console.log(`🤝 It's a overall tie! Final Score: ${humanScore} to ${computerScore}`);
    }
}

// Start the game!
playGame();