const choices = ['rock', 'paper', 'scissors'];

function playGame(userChoice) {
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computerChoice = choices[randomIndex];

    // Update the UI with choices
    document.getElementById('user-choice').innerText = userChoice.toUpperCase();
    document.getElementById('comp-choice').innerText = computerChoice.toUpperCase();

    const resultElement = document.getElementById('result');

    // Determine the winner
    if (userChoice === computerChoice) {
        resultElement.innerText = "It's a tie! 🤝";
        resultElement.style.color = "white";
    } 
    else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        resultElement.innerText = "You win! 🎉";
        resultElement.style.color = "#4CAF50"; // Green
    } 
    else {
        resultElement.innerText = "You lose! 💀";
        resultElement.style.color = "#f44336"; // Red
    }
}