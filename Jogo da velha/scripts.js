const cellElement = document.querySelectorAll("[data-cell]");
const board = document.querySelector("[data-board]");
const restartButton = document.querySelector("[data-restart-button]");
const winningText = document.querySelector("[data-winning-text]");
const winningMessage = document.querySelector("[data-winning-message]");

let isCircleTurn = false;

// Determinação de parâmetros para vitoria
const winningCombination = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Function para inicio de partida (começa com o X)
const startGame = () => {
  isCircleTurn = false;

  for (const cell of cellElement) {
    cell.classList.remove("circle");
    cell.classList.remove("x");
    cell.removeEventListener("click", handleClick);
    cell.addEventListener("click", handleClick, { once: true });
  }

  setBoardHoverClass();
  winningMessage.classList.remove("show-winning-message");
};

const endGame = (isDraw) => {
  if (isDraw) {
    winningText.innerText = "Empate!";
  } else {
    winningText.innerText = isCircleTurn ? "O venceu!" : "X venceu!";
  }

  winningMessage.classList.add("show-winning-message");
};

const checkForWin = (currentPlayer) => {
  return winningCombination.some((combination) => {
    return combination.every((index) => {
      return cellElement[index].classList.contains(currentPlayer);
    });
  });
};

const checkForDraw = () => {
  return [...cellElement].every((cell) => {
    return cell.classList.contains("x") || cell.classList.contains("circle");
  });
};

const placeToMark = (cell, classToAdd) => {
  cell.classList.add(classToAdd);
};

const setBoardHoverClass = () => {
  //   Evitar acumulo de classes:
  board.classList.remove("circle");
  board.classList.remove("x");

  if (isCircleTurn) {
    board.classList.add("circle");
  } else {
    board.classList.add("x");
  }
};

const swapTurns = () => {
  isCircleTurn = !isCircleTurn;

  setBoardHoverClass();
};

const handleClick = (e) => {
  const cell = e.target;
  const classToAdd = isCircleTurn ? "circle" : "x";

  placeToMark(cell, classToAdd);

  const isWin = checkForWin(classToAdd);
  const isDraw = checkForDraw();

  if (isWin) {
    endGame(false);
  } else if (isDraw) {
    endGame(true);
  } else {
    // Mudar símbolo
    swapTurns();
  }
};

startGame();

restartButton.addEventListener("click", startGame);
