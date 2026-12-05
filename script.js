let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let previousGuesses = [];

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const messageEl = document.getElementById('message');
const attemptsEl = document.getElementById('attempts');
const historyEl = document.getElementById('history');
const resetBtn = document.getElementById('resetBtn');

function checkGuess() {
     const userGuess = Number(guessInput.value);

     if (!userGuess || userGuess < 1 || userGuess > 100) {
          messageEl.textContent = 'Please enter a valid number (1–100).';
          return;
     }

     attempts++;
     previousGuesses.push(userGuess);
     attemptsEl.textContent = attempts;
     historyEl.textContent = previousGuesses.join(', ');

     if (userGuess === secretNumber) {
          messageEl.textContent = `🎉 Correct! The number was ${secretNumber}!`;
          endGame();
     } else if (userGuess < secretNumber) {
          messageEl.textContent = '📉 Too low! Try a higher number.';
     } else {
          messageEl.textContent = '📈 Too high! Try a lower number.';
     }

     guessInput.value = '';
     guessInput.focus();
}

function endGame() {
     guessInput.disabled = true;
     guessBtn.disabled = true;
     resetBtn.style.display = 'inline-block';
}

function resetGame() {
     secretNumber = Math.floor(Math.random() * 100) + 1;
     attempts = 0;
     previousGuesses = [];
     attemptsEl.textContent = '0';
     historyEl.textContent = 'None';
     messageEl.textContent = 'Start guessing!';
     guessInput.disabled = false;
     guessBtn.disabled = false;
     guessInput.value = '';
     resetBtn.style.display = 'none';
     guessInput.focus();
}

guessBtn.addEventListener('click', checkGuess);

guessInput.addEventListener('keydown', (e) => {
     if (e.key === 'Enter') {
          checkGuess();
     }
});

resetBtn.addEventListener('click', resetGame);
