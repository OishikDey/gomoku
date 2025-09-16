class Player {
    constructor(color) {
        this.color = color;
        this.score = 0;
    }
}

/*
  All components of the board elements are controlled by the Gameboard class using a Singleton pattern.
  This ensures easy maintainability of code and ensures proper use of the single responsibility principle and open closed principle. 
*/
class GameBoard {
    constructor(board, player1) {
        this.board = board;
        this.player1 = player1;
        this.grid = Array(225).fill(null);
        this.currentPlayer = null;
        this.time = 30;
    }

    setBoard() {
        this.currentPlayer = this.player1;
        this.timerInterval = setInterval(this.myTimer.bind(this), 1000);
        for (let i = 0; i < 225; i++) {
            const buttonContainer = document.createElement("div");
            buttonContainer.classList.add("buttonContainer");

            const button = document.createElement("button");
            button.setAttribute("value", i);
            button.classList.add("boardButton");
            this.addButtonEvents(button);

            buttonContainer.appendChild(button);
            this.board.appendChild(buttonContainer);
        }
    }

    handleMove(data) {
        const button = document.querySelector(`.boardButton[value="${data.buttonIndex}"]`);
        if (data.player === "black") {
            button.classList.add("shinyButtonBlack");
            this.grid[data.buttonIndex] = "black";
        } else {
            button.classList.add("shinyButtonWhite");
            this.grid[data.buttonIndex] = "white";
        }

        button.disabled = true;

        if (data.winner) {
            this.handleGameOver(data.winner);
        }
    }

    handleGameOver(winner) {
        this.disableAllButtons();
        clearInterval(this.timerInterval);
        alert(`${winner === "black" ? "Black" : "White"} wins!`);
    }

    resetTimer() {
        this.time = 30;
        document.querySelector(".timerValue").textContent = this.time;
    }

    myTimer() {
        const timerValue = document.querySelector(".timerValue");
        this.time -= 1;
        timerValue.textContent = this.time;

        if (this.time === 0) {
            this.currentPlayer = 'AI';
            this.AIturn();
            this.time = 30;
        }
    }

    disableAllButtons() {
        const buttons = document.querySelectorAll(".boardButton");
        buttons.forEach((button) => {
            button.disabled = true;
        });
    }

    AIturn() {
        if (this.currentPlayer == 'AI') {
            document.querySelector(".currentPlayer").textContent = "Current Player : Black";
            document.querySelector(".currentPlayer").style.color = "black";
            
            // 1) Check for AI winning move (4 in a row)
            const aiWinMove = this.findWinningMove('white');
            if (aiWinMove !== null) {
                this.makeAIMove(aiWinMove);
                return;
            }
            
            // 2) Check for player winning move to block (4 in a row)
            const playerWinMove = this.findWinningMove('black');
            if (playerWinMove !== null) {
                this.makeAIMove(playerWinMove);
                return;
            }
            
            // 3) Check if AI can create 4 in a row
            const aiFourMove = this.findPotentialFour('white');
            if (aiFourMove !== null) {
                this.makeAIMove(aiFourMove);
                return;
            }
            
            // 4) Check if player can create 4 in a row next turn
            const blockFourMove = this.findPotentialFour('black');
            if (blockFourMove !== null) {
                this.makeAIMove(blockFourMove);
                return;
            }
            
            // 5) Check if AI can create 3 in a row
            const aiThreeMove = this.findPotentialThree('white');
            if (aiThreeMove !== null) {
                this.makeAIMove(aiThreeMove);
                return;
            }
            
            // 6) Check if player can create 3 in a row next turn
            const blockThreeMove = this.findPotentialThree('black');
            if (blockThreeMove !== null) {
                this.makeAIMove(blockThreeMove);
                return;
            }
            
            // 7) Check if AI can create 2 in a row
            const aiTwoMove = this.findPotentialTwo('white');
            if (aiTwoMove !== null) {
                this.makeAIMove(aiTwoMove);
                return;
            }
            
            // 8) Check if player can create 2 in a row next turn
            const blockTwoMove = this.findPotentialTwo('black');
            if (blockTwoMove !== null) {
                this.makeAIMove(blockTwoMove);
                return;
            }
            
            // 9) Make random move
            this.makeRandomMove();
        }
    }

    findPotentialFour(color) {
        for (let i = 0; i < 225; i++) {
            if (this.grid[i] === null) {
                this.grid[i] = color;
                
                const directions = [
                    {x: 1, y: 0},
                    {x: 0, y: 1},
                    {x: 1, y: 1},
                    {x: 1, y: -1}
                ];
                
                for (const dir of directions) {
                    const x = i % 15;
                    const y = Math.floor(i / 15);
                    
                    if (this.countInDirection(x, y, dir.x, dir.y, color) >= 4) {
                        this.grid[i] = null;
                        return i;
                    }
                }
                
                this.grid[i] = null;
            }
        }
        return null;
    }

    findPotentialThree(color) {
        for (let i = 0; i < 225; i++) {
            if (this.grid[i] === null) {
                this.grid[i] = color;
                
                const directions = [
                    {x: 1, y: 0},
                    {x: 0, y: 1},
                    {x: 1, y: 1},
                    {x: 1, y: -1}
                ];
                
                for (const dir of directions) {
                    const x = i % 15;
                    const y = Math.floor(i / 15);
                    
                    if (this.countInDirection(x, y, dir.x, dir.y, color) >= 3) {
                        this.grid[i] = null;
                        return i;
                    }
                }
                
                this.grid[i] = null;
            }
        }
        return null;
    }

    findPotentialTwo(color) {
        for (let i = 0; i < 225; i++) {
            if (this.grid[i] === null) {
                this.grid[i] = color;
                
                const directions = [
                    {x: 1, y: 0},
                    {x: 0, y: 1},
                    {x: 1, y: 1},
                    {x: 1, y: -1}
                ];
                
                for (const dir of directions) {
                    const x = i % 15;
                    const y = Math.floor(i / 15);
                    
                    if (this.countInDirection(x, y, dir.x, dir.y, color) >= 2) {
                        this.grid[i] = null;
                        return i;
                    }
                }
                
                this.grid[i] = null;
            }
        }
        return null;
    }

    findWinningMove(color) {
        for (let i = 0; i < 225; i++) {
            if (this.grid[i] === null) {
                this.grid[i] = color;
                
                const directions = [
                    {x: 1, y: 0},
                    {x: 0, y: 1},
                    {x: 1, y: 1},
                    {x: 1, y: -1}
                ];
                
                for (const dir of directions) {
                    const x = i % 15;
                    const y = Math.floor(i / 15);
                    
                    if (this.countInDirection(x, y, dir.x, dir.y, color) >= 4) {
                        this.grid[i] = null;
                        return i;
                    }
                    
                    if (this.isFourWithOpenEnds(x, y, dir.x, dir.y, color)) {
                        this.grid[i] = null;
                        return i;
                    }
                }
                
                this.grid[i] = null;
            }
        }
        return null;
    }

    countInDirection(x, y, dx, dy, color) {
        let count = 1;
        
        for (let step = 1; step < 5; step++) {
            const newX = x + dx * step;
            const newY = y + dy * step;
            
            if (newX < 0 || newX >= 15 || newY < 0 || newY >= 15) break;
            
            const pos = newY * 15 + newX;
            if (this.grid[pos] === color) {
                count++;
            } else {
                break;
            }
        }
        
        for (let step = 1; step < 5; step++) {
            const newX = x - dx * step;
            const newY = y - dy * step;
            
            if (newX < 0 || newX >= 15 || newY < 0 || newY >= 15) break;
            
            const pos = newY * 15 + newX;
            if (this.grid[pos] === color) {
                count++;
            } else {
                break;
            }
        }
        
        return count;
    }

    isFourWithOpenEnds(x, y, dx, dy, color) {
        let count = 1;
        let openBefore = false;
        let openAfter = false;
        
        for (let step = 1; step <= 5; step++) {
            const newX = x + dx * step;
            const newY = y + dy * step;
            
            if (newX < 0 || newX >= 15 || newY < 0 || newY >= 15) break;
            
            const pos = newY * 15 + newX;
            if (step === 5 && this.grid[pos] === null) {
                openAfter = true;
                break;
            }
            if (this.grid[pos] === color) {
                count++;
            } else {
                break;
            }
        }
        
        for (let step = 1; step <= 5; step++) {
            const newX = x - dx * step;
            const newY = y - dy * step;
            
            if (newX < 0 || newX >= 15 || newY < 0 || newY >= 15) break;
            
            const pos = newY * 15 + newX;
            if (step === 5 && this.grid[pos] === null) {
                openBefore = true;
                break;
            }
            if (this.grid[pos] === color) {
                count++;
            } else {
                break;
            }
        }
        
        return count >= 4 && (openBefore || openAfter);
    }

    findStrategicMove() {
        const center = 7 * 15 + 7;
        if (this.grid[center] === null) {
            return center;
        }
        
        for (let i = 0; i < 225; i++) {
            if (this.grid[i] !== null) {
                const neighbors = this.getNeighbors(i);
                for (const neighbor of neighbors) {
                    if (this.grid[neighbor] === null) {
                        return neighbor;
                    }
                }
            }
        }
        
        return null;
    }

    makeAIMove(index) {
        const button = document.querySelector(`.boardButton[value="${index}"]`);
        button.classList.add("shinyButtonWhite");
        button.disabled = true;
        this.grid[index] = 'white';
        
        if (this.checkWinFromMove(index, 'white')) {
            this.handleGameOver('white');
        } else {
            this.currentPlayer = this.player1;
            this.resetTimer();
        }
    }

    makeRandomMove() {
        const playerPieces = [];
    
        for (let i = 0; i < 225; i++) {
            if (this.grid[i] === 'black') {
                playerPieces.push(i);
            }
        }
    
        if (playerPieces.length === 0) {
            const emptyPositions = [];
            for (let i = 0; i < 225; i++) {
                if (this.grid[i] === null) {
                    emptyPositions.push(i);
                }
            }
    
            if (emptyPositions.length > 0) {
                const randomIndex = Math.floor(Math.random() * emptyPositions.length);
                this.makeAIMove(emptyPositions[randomIndex]);
            }
        } else {
            const emptyNearPlayer = [];
    
            playerPieces.forEach(pieceIndex => {
                const neighbors = this.getNeighbors(pieceIndex);
                neighbors.forEach(neighbor => {
                    if (this.grid[neighbor] === null && !emptyNearPlayer.includes(neighbor)) {
                        emptyNearPlayer.push(neighbor);
                    }
                });
            });
    
            if (emptyNearPlayer.length > 0) {
                const randomIndex = Math.floor(Math.random() * emptyNearPlayer.length);
                this.makeAIMove(emptyNearPlayer[randomIndex]);
            } else {
                const emptyPositions = [];
                for (let i = 0; i < 225; i++) {
                    if (this.grid[i] === null) {
                        emptyPositions.push(i);
                    }
                }
    
                if (emptyPositions.length > 0) {
                    const randomIndex = Math.floor(Math.random() * emptyPositions.length);
                    this.makeAIMove(emptyPositions[randomIndex]);
                }
            }
        }
    }
    
    getNeighbors(index) {
        const x = index % 15;
        const y = Math.floor(index / 15);
        const neighbors = [];
        
        for (let dx = -2; dx <= 2; dx++) {
            for (let dy = -2; dy <= 2; dy++) {
                if (dx === 0 && dy === 0) continue;
                
                const newX = x + dx;
                const newY = y + dy;
                
                if (newX >= 0 && newX < 15 && newY >= 0 && newY < 15) {
                    neighbors.push(newY * 15 + newX);
                }
            }
        }
        
        return neighbors;
    }

    checkWinFromMove(index, color) {
        const directions = [
            {x: 1, y: 0},
            {x: 0, y: 1},
            {x: 1, y: 1},
            {x: 1, y: -1}
        ];
        
        const x = index % 15;
        const y = Math.floor(index / 15);
        
        for (const dir of directions) {
            let count = 1;
            
            for (let step = 1; step < 5; step++) {
                const newX = x + dir.x * step;
                const newY = y + dir.y * step;
                
                if (newX < 0 || newX >= 15 || newY < 0 || newY >= 15) break;
                
                const pos = newY * 15 + newX;
                if (this.grid[pos] === color) {
                    count++;
                } else {
                    break;
                }
            }
            
            for (let step = 1; step < 5; step++) {
                const newX = x - dir.x * step;
                const newY = y - dir.y * step;
                
                if (newX < 0 || newX >= 15 || newY < 0 || newY >= 15) break;
                
                const pos = newY * 15 + newX;
                if (this.grid[pos] === color) {
                    count++;
                } else {
                    break;
                }
            }
            
            if (count >= 5) {
                return true;
            }
        }
        
        return false;
    }

    addButtonEvents(btn) {
        btn.addEventListener("click", () => {
            if(this.currentPlayer == this.player1) {
                this.time = 30;
                document.querySelector(".timerValue").textContent = this.time;
                document.querySelector(".currentPlayer").textContent = "Current Player : White";
                document.querySelector(".currentPlayer").style.color = "white";
                
                btn.classList.add("shinyButtonBlack");
                btn.disabled = true;
                const moveIndex = Number(btn.value);
                this.grid[moveIndex] = 'black';
                
                if (this.checkWinFromMove(moveIndex, 'black')) {
                    this.handleGameOver('black');
                    return;
                }
                
                this.currentPlayer = 'AI';
                setTimeout(() => {
                    this.AIturn();
                }, 3000);
            }
        });
    }
}

const container = document.querySelector(".container");
const player1 = new Player("black");
const currentBoard = new GameBoard(container, player1);
document.querySelector(".startButton").addEventListener("click", () => {
    currentBoard.setBoard();
    document.querySelector(".currentPlayer").textContent = "Current Player : Black";
    document.querySelector(".currentPlayer").style.color = "black";
    document.querySelector(".startButton").disabled = true;
});