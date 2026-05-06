// Game state
const board = Array(9).fill(null);
let currentPlayer = 'X';
let gameActive = true;

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

// Winning combinations (indices)
const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diagonals
];

function initBoard() {
  boardEl.innerHTML = '';
  board.forEach((_, i) => {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.idx = i;
    cell.addEventListener('click', onCellClick);
    boardEl.appendChild(cell);
  });
  updateStatus();
}

function onCellClick(e) {
  const idx = e.target.dataset.idx;
  if (!gameActive || board[idx]) return;
  board[idx] = currentPlayer;
  e.target.textContent = currentPlayer;
  if (checkWin()) {
    statusEl.textContent = `Player ${currentPlayer} wins! 🎉`;
    gameActive = false;
    return;
  }
  if (board.every(Boolean)) {
    statusEl.textContent = "It's a draw!";
    gameActive = false;
    return;
  }
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
}

function checkWin() {
  return winPatterns.some(pattern => {
    const [a,b,c] = pattern;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function updateStatus() {
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

resetBtn.addEventListener('click', () => {
  board.fill(null);
  currentPlayer = 'X';
  gameActive = true;
  initBoard();
});

// Initialize on load
initBoard();
