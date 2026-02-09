const puzzle = document.getElementById("puzzle");
const size = 3; // 3x3 puzzle
let tiles = [];
let emptyIndex = size * size - 1;

function createTiles() {
  puzzle.innerHTML = "";
  tiles = [];

  for (let i = 0; i < size * size; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");

    if (i === emptyIndex) {
      tile.classList.add("empty"); // last tile empty
    } else {
      // Calculate background position
      const row = Math.floor(i / size);
      const col = i % size;
      const percent = 100; // use percentage for responsive scaling
      tile.style.backgroundPosition = `${(col * 100 / (size - 1))}% ${(row * 100 / (size - 1))}%`;
      tile.style.backgroundSize = `${size * 100}% ${size * 100}%`;
    }

    tiles.push(tile);
    puzzle.appendChild(tile);
  }
}

// Move tiles using arrow keys
function move(direction) {
  const row = Math.floor(emptyIndex / size);
  const col = emptyIndex % size;
  let targetIndex = null;

  if (direction === "up" && row < size - 1) targetIndex = emptyIndex + size;
  if (direction === "down" && row > 0) targetIndex = emptyIndex - size;
  if (direction === "left" && col < size - 1) targetIndex = emptyIndex + 1;
  if (direction === "right" && col > 0) targetIndex = emptyIndex - 1;

  if (targetIndex !== null) {
    [tiles[emptyIndex], tiles[targetIndex]] = [tiles[targetIndex], tiles[emptyIndex]];
    emptyIndex = targetIndex;

    puzzle.innerHTML = "";
    tiles.forEach(tile => puzzle.appendChild(tile));
  }
}

// Shuffle tiles
function shuffle() {
  for (let i = 0; i < 1000; i++) {
    const row = Math.floor(emptyIndex / size);
    const col = emptyIndex % size;
    const moves = [];

    if (row < size - 1) moves.push(emptyIndex + size);
    if (row > 0) moves.push(emptyIndex - size);
    if (col < size - 1) moves.push(emptyIndex + 1);
    if (col > 0) moves.push(emptyIndex - 1);

    const targetIndex = moves[Math.floor(Math.random() * moves.length)];
    [tiles[emptyIndex], tiles[targetIndex]] = [tiles[targetIndex], tiles[emptyIndex]];
    emptyIndex = targetIndex;
  }

  puzzle.innerHTML = "";
  tiles.forEach(tile => puzzle.appendChild(tile));
}

// Mobile swipe support
let startX, startY;
puzzle.addEventListener("touchstart", e => {
  const touch = e.touches[0];
  startX = touch.clientX;
  startY = touch.clientY;
});
puzzle.addEventListener("touchend", e => {
  const touch = e.changedTouches[0];
  const dx = touch.clientX - startX;
  const dy = touch.clientY - startY;

  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 30) move("right");
    else if (dx < -30) move("left");
  } else {
    if (dy > 30) move("down");
    else if (dy < -30) move("up");
  }
});

// Keyboard support
document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp") move("up");
  if (e.key === "ArrowDown") move("down");
  if (e.key === "ArrowLeft") move("left");
  if (e.key === "ArrowRight") move("right");
});

document.getElementById("shuffle").addEventListener("click", shuffle);

createTiles();
