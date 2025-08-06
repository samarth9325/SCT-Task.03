const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let gameBoard = Array(9).fill(null);
let currentPlayer = "X";
let gameOver = false;
let mode = "pvp"; // default: player vs player

function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
}

function renderBoard() {
  board.innerHTML = "";
  gameBoard.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.dataset.index = index;
    cellDiv.textContent = cell;
    cellDiv.addEventListener("click", handleClick);
    board.appendChild(cellDiv);
  });
}

function handleClick(e) {
  const index = e.target.dataset.index;

  if (gameBoard[index] || gameOver) return;

  gameBoard[index] = currentPlayer;
  renderBoard();

  if (checkWinner(currentPlayer)) {
    statusText.textContent = `${currentPlayer} wins!`;
    gameOver = true;
    return;
  }

  if (gameBoard.every(cell => cell)) {
    statusText.textContent = "It's a draw!";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;

  if (mode === "ai" && currentPlayer === "O") {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  const emptyIndices = gameBoard
    .map((val, idx) => (val === null ? idx : null))
    .filter(v => v !== null);

  const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  gameBoard[randomIndex] = "O";

  renderBoard();

  if (checkWinner("O")) {
    statusText.textContent = "Computer wins!";
    gameOver = true;
    return;
  }

  if (gameBoard.every(cell => cell)) {
    statusText.textContent = "It's a draw!";
    gameOver = true;
    return;
  }

  currentPlayer = "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner(player) {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  return winPatterns.some(pattern => {
    return pattern.every(index => gameBoard[index] === player);
  });
}

function resetGame() {
  gameBoard = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  renderBoard();
}

resetBtn.addEventListener("click", resetGame);
renderBoard();
statusText.textContent = `Player ${currentPlayer}'s turn`;


