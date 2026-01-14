const board = document.getElementById("chess-board");

const title = document.createElement("h1");
title.textContent = "Chess Board";
document.body.appendChild(title);

const description  = document.createElement("p")
description.textContent = "Created using DOM Javascript, still learning";
document.body.appendChild(description);

function createChessBoard() {
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement("div");
            square.className = "square"; 

            if ((row + col) % 2 === 0) {
                square.classList.add("white"); 
            } else {
                square.classList.add("black");
            }

            board.appendChild(square); 
        }
    }
}

createChessBoard();