console.log("Hello World");
function getComputerChoice(){
    const randomNumber = Math.random();
    if(randomNumber<1/3)
        return ("rock")
    else if(randomNumber<2/3)
        return("paper")
    else
    return("scissors")

}
let humanScore = 0;
 let computerScore = 0;
function playRound(humanChoice, computerChoice){
   humanChoice = humanChoice.toLowerCase();
   if (humanChoice === computerChoice) {
    console.log("It's a tie! Both chose " + humanChoice);
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log("You win! " + humanChoice + " beats " + computerChoice);
  } else {
    computerScore++;
    console.log("You lose! " + computerChoice + " beats " + humanChoice);
  }
}
 for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  if (humanScore > computerScore) {
    console.log("Game over! You win (" + humanScore + " to " + computerScore + ").");
  } else if (computerScore > humanScore) {
    console.log("Game over! Computer wins (" + computerScore + " to " + humanScore + ").");
  } else {
    console.log("Game over! It's a tie (" + humanScore + " to " + computerScore + ").");
  }

function getHumanChoice(){
       return prompt("Enter rock, paper, or scissors:" )

    }