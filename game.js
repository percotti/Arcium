document.addEventListener("DOMContentLoaded", () => {
  const puzzle = document.getElementById("puzzle");
  const shuffleBtn = document.getElementById("shuffle");
  const winModal = document.getElementById("winModal");

  const size = 3;
  let tiles = [];
  let emptyIndex = size*size-1;

  function createTiles() {
    puzzle.innerHTML = "";
    tiles = [];
    for(let i=0;i<size*size;i++){
      const tile = document.createElement("div");
      tile.classList.add("tile");

      if(i===emptyIndex){
        tile.classList.add("empty"); // empty space
      } else {
        const row=Math.floor(i/size);
        const col=i%size;
        tile.style.backgroundPosition = `${(col*100/(size-1))}% ${(row*100/(size-1))}%`;
        tile.style.backgroundSize = `${size*100}% ${size*100}%`;
      }

      tiles.push(tile);
      puzzle.appendChild(tile);
    }
  }

  function move(direction){
    const row=Math.floor(emptyIndex/size);
    const col=emptyIndex%size;
    let target=null;

    if(direction==="up" && row<size-1) target=emptyIndex+size;
    if(direction==="down" && row>0) target=emptyIndex-size;
    if(direction==="left" && col<size-1) target=emptyIndex+1;
    if(direction==="right" && col>0) target=emptyIndex-1;

    if(target!==null){
      [tiles[emptyIndex], tiles[target]]=[tiles[target], tiles[emptyIndex]];
      emptyIndex=target;
      render();
      checkWin();
    }
  }

  function render(){
    puzzle.innerHTML="";
    tiles.forEach(tile=>puzzle.appendChild(tile));
  }

  function shuffle(){
    for(let i=0;i<1000;i++){
      const row=Math.floor(emptyIndex/size);
      const col=emptyIndex%size;
      const moves=[];
      if(row<size-1) moves.push(emptyIndex+size);
      if(row>0) moves.push(emptyIndex-size);
      if(col<size-1) moves.push(emptyIndex+1);
      if(col>0) moves.push(emptyIndex-1);
      const target=moves[Math.floor(Math.random()*moves.length)];
      [tiles[emptyIndex], tiles[target]]=[tiles[target], tiles[emptyIndex]];
      emptyIndex=target;
    }
    render();
  }

  // Arrow keys
  document.addEventListener("keydown", e=>{
    if(e.key==="ArrowUp") move("up");
    if(e.key==="ArrowDown") move("down");
    if(e.key==="ArrowLeft") move("left");
    if(e.key==="ArrowRight") move("right");
  });

  // Mobile swipe
  let startX, startY;
  puzzle.addEventListener("touchstart", e=>{
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
  });
  puzzle.addEventListener("touchend", e=>{
    const touch = e.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if(Math.abs(dx)>Math.abs(dy)){
      if(dx>30) move("right");
      else if(dx<-30) move("left");
    } else {
      if(dy>30) move("down");
      else if(dy<-30) move("up");
    }
  });

  // Shuffle button
  if(shuffleBtn) shuffleBtn.addEventListener("click", shuffle);

  // Check win
  function checkWin(){
    for(let i=0;i<tiles.length-1;i++){
      if(tiles[i].classList.contains("empty")) return;
      const row=Math.floor(i/size);
      const col=i%size;
      const bgPos = tiles[i].style.backgroundPosition.split(" ");
      const x = parseFloat(bgPos[0]);
      const y = parseFloat(bgPos[1]);
      if(x !== (col*100/(size-1)) || y !== (row*100/(size-1))) return;
    }
    winModal.style.display="flex";
  }

  createTiles();
});
