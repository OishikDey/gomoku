const express = require("express");
const WebSocket = require("ws");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "public")));

const server = app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

const wss = new WebSocket.Server({ server });

let players = [];
let currentPlayer = "black";
let isGameActive = false;
let grid = Array(225).fill(null);

function broadcast(message) {
    players.forEach(player => {
        if (player.readyState === WebSocket.OPEN) {
            player.send(JSON.stringify(message));
        }
    });
}

function resetGame() {
    grid = Array(225).fill(null);
    currentPlayer = "black";
    isGameActive = false;
}

wss.on("connection", (ws) => {
    console.log("New client connected");

    if (players.length >= 2) {
        ws.send(JSON.stringify({ type: "error", message: "Game is full. Please try again later." }));
        ws.close();
        return;
    }

    const role = players.length === 0 ? "black" : "white";
    ws.role = role;
    players.push(ws);

    ws.send(JSON.stringify({ type: "assignRole", role }));

    if (players.length === 2) {
        isGameActive = true;
        broadcast({ type: "gameStart" });
        broadcast({ type: "resetTimer" });  
        broadcast({ type: "turn", player: currentPlayer });
    }

    ws.on("message", (message) => {
        try {
            const data = JSON.parse(message);

            if (data.type === "move") {
                handleMove(ws, data);
            } else if (data.type === "timeout") {
                handleTimeout();
            }
        } catch (error) {
            console.error("Failed to parse message:", error);
            ws.send(JSON.stringify({ type: "error", message: "Invalid message format." }));
        }
    });

    ws.on("close", () => {
        console.log("Client disconnected");
        players = players.filter(player => player !== ws);

        if (players.length < 2) {
            isGameActive = false;
            broadcast({ type: "error", message: "A player has disconnected. Game over." });
        }
    });
});

function handleMove(ws, data) {
    if (!isGameActive) {
        ws.send(JSON.stringify({ type: "error", message: "Game is not active." }));
        return;
    }

    if (data.player !== currentPlayer || data.player !== ws.role) {
        ws.send(JSON.stringify({ type: "error", message: "Not your turn or invalid role." }));
        return;
    }

    if (grid[data.buttonIndex] !== null) {
        ws.send(JSON.stringify({ type: "error", message: "Invalid move. Cell is already occupied." }));
        return;
    }

    grid[data.buttonIndex] = data.player;

    broadcast({ type: "move", buttonIndex: data.buttonIndex, player: data.player });

    const winner = checkWinner(data.buttonIndex, data.player);
    if (winner) {
        setTimeout(() => {
            broadcast({ type: "gameOver", winner: data.player });
            isGameActive = false;
            resetGame();
        }, 100);
    } else {
        currentPlayer = currentPlayer === "black" ? "white" : "black";
        broadcast({ type: "turn", player: currentPlayer });
        broadcast({ type: "resetTimer" });
    }
}

function handleTimeout() {
    currentPlayer = currentPlayer === "black" ? "white" : "black";
    broadcast({ type: "turn", player: currentPlayer });
    broadcast({ type: "resetTimer" });
}

function checkWinner(buttonIndex, player) {
    const directions = [
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: 1, y: 1 },
        { x: 1, y: -1 },
    ];

    for (let direction of directions) {
        let count = 1;

        for (let step = 1; step < 5; step++) {
            const newX = Math.floor(buttonIndex % 15) + direction.x * step;
            const newY = Math.floor(buttonIndex / 15) + direction.y * step;
            if (newX >= 0 && newX < 15 && newY >= 0 && newY < 15 &&
                grid[newY * 15 + newX] === player) {
                count++;
            } else {
                break;
            }
        }

        for (let step = 1; step < 5; step++) {
            const newX = Math.floor(buttonIndex % 15) - direction.x * step;
            const newY = Math.floor(buttonIndex / 15) - direction.y * step;
            if (newX >= 0 && newX < 15 && newY >= 0 && newY < 15 &&
                grid[newY * 15 + newX] === player) {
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