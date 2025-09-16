class Player {
    constructor(color) {
        this.color = color;
        this.score = 0;
    }
}

/*
  The NetworkService class controls all components related to online communication and is kept separated from the Gameboard class.
  This is done to make sure that the Gameboard class does not need to handle both the game logic and the network 
  components, thereby maintaining the single responsibility principle.
*/
class NetworkService {
    constructor(url) {
        this.ws = new WebSocket(url);
        this.listeners = [];
        this.errorListeners = [];
    }

    connect() {
        this.ws.addEventListener("open", () => {
            console.log("Connected to the server");
        });

        this.ws.addEventListener("message", (event) => {
            try {
                const data = JSON.parse(event.data);
                this.listeners.forEach(listener => listener(data));
            } catch (error) {
                console.error("Failed to parse WebSocket message:", error);
            }
        });

        this.ws.addEventListener("error", (error) => {
            this.errorListeners.forEach(listener => listener(error));
        });

        this.ws.addEventListener("close", () => {
            console.log("Disconnected from the server");
        });
    }

    send(message) {
        if (this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(message));
        } else {
            console.error("WebSocket is not open.");
        }
    }

    addMessageListener(listener) {
        this.listeners.push(listener);
    }

    addErrorListener(listener) {
        this.errorListeners.push(listener);
    }
}

/*
  The MessageHandler class is defined to behave similar to an abstract class here since Javascript does not have built in abstract classes.
  This class controls the different types of data sent from the server using abstraction.
  This ensures that we adhere to the single responsibility principle, open closed principle, dependency inversion principle and partially maintain
  the interface segregation principle.
*/
class MessageHandler {
    constructor(gameBoard) {
        this.gameBoard = gameBoard;
    }

    handle(data) {
        throw new Error("Method 'handle' must be implemented.");
    }
}

class MoveHandler extends MessageHandler {
    handle(data) {
        this.gameBoard.handleMove(data);
    }
}

class TurnHandler extends MessageHandler {
    handle(data) {
        this.gameBoard.updateCurrentPlayer(data.player);
    }
}

class GameOverHandler extends MessageHandler {
    handle(data) {
        this.gameBoard.handleGameOver(data.winner);
    }
}

class ErrorHandler extends MessageHandler {
    handle(data) {
        this.gameBoard.handleError(data.message);
    }
}

class GameStartHandler extends MessageHandler {
    handle(data) {
        this.gameBoard.isGameActive = true;
        alert("Game has started! It's your turn if you're Black.");
    }
}

class ResetTimerHandler extends MessageHandler {
    handle(data) {
        this.gameBoard.resetTimer();
    }
}

class AssignRoleHandler extends MessageHandler {
    handle(data) {
        this.gameBoard.assignRole(data.role);
    }
}

class MessageHandlerRegistry {
    constructor() {
        this.handlers = new Map();
    }

    register(type, handler) {
        this.handlers.set(type, handler);
    }

    getHandler(type) {
        return this.handlers.get(type);
    }
}

/*
  All components of the board elements are controlled by the Gameboard class using a Singleton pattern.
  This ensures easy maintainability of code and ensures proper use of the single responsibility principle and open closed principle. 
*/
class GameBoard {
    constructor(board, player1, player2, networkService) {
        this.board = board;
        this.player1 = player1;
        this.player2 = player2;
        this.grid = Array(225).fill(null);
        this.currentPlayer = null;
        this.time = 30;
        this.networkService = networkService;
        this.isGameActive = false;
        this.myRole = null;
        this.handlerRegistry = new MessageHandlerRegistry();
        this.setupHandlers();
        this.setupNetworkListeners();
    }

    setupHandlers() {
        this.handlerRegistry.register("move", new MoveHandler(this));
        this.handlerRegistry.register("turn", new TurnHandler(this));
        this.handlerRegistry.register("gameOver", new GameOverHandler(this));
        this.handlerRegistry.register("error", new ErrorHandler(this));
        this.handlerRegistry.register("gameStart", new GameStartHandler(this));
        this.handlerRegistry.register("resetTimer", new ResetTimerHandler(this));
        this.handlerRegistry.register("assignRole", new AssignRoleHandler(this));
    }

    setupNetworkListeners() {
        this.networkService.addMessageListener((data) => {
            const handler = this.handlerRegistry.getHandler(data.type);
            if (handler) {
                handler.handle(data);
            } else {
                console.error(`No handler found for message type: ${data.type}`);
            }
        });
    }

    assignRole(role) {
        this.myRole = role;
        this.currentPlayer = role === "black" ? this.player1 : this.player2;
        alert(`You are playing as ${role}.`);
    }

    setBoard() {
        setInterval(this.myTimer.bind(this), 1000);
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

    updateCurrentPlayer(player) {
        this.currentPlayer = player === "black" ? this.player1 : this.player2;
        document.querySelector(".currentPlayer").textContent = `Current Player : ${player === "black" ? "Black" : "White"}`;
        document.querySelector(".currentPlayer").style.color = player === "black" ? "black" : "white";
    }

    handleGameOver(winner) {
        this.isGameActive = false;
        this.disableAllButtons();
        alert(`${winner === "black" ? "Black" : "White"} wins!`);
    }

    handleError(message) {
        console.error(message);
        alert(message);
    }

    resetTimer() {
        this.time = 30;
        document.querySelector(".timerValue").textContent = this.time;
    }

    myTimer() {
        if (!this.isGameActive) return;

        const timerValue = document.querySelector(".timerValue");
        this.time -= 1;
        timerValue.textContent = this.time;

        if (this.time === 0) {
            this.networkService.send({ type: "timeout" });
            this.time = 30;
        }
    }

    disableAllButtons() {
        const buttons = document.querySelectorAll(".boardButton");
        buttons.forEach((button) => {
            button.disabled = true;
        });
    }

    addButtonEvents(btn) {
        btn.addEventListener("click", () => {
            if (!this.isGameActive || this.currentPlayer === null) {
                alert("Wait for the game to start.");
                return;
            }

            if (this.grid[btn.value] !== null) {
                alert("Invalid move. This cell is already occupied.");
                return;
            }

            if (this.currentPlayer.color !== this.myRole) {
                alert("Not your turn.");
                return;
            }

            this.networkService.send({
                type: "move",
                buttonIndex: Number(btn.value),
                player: this.currentPlayer.color,
            });
        });
    }
}

const container = document.querySelector(".container");
const player1 = new Player("black");
const player2 = new Player("white");
const networkService = new NetworkService("wss://plucky-heavy-turn.glitch.me");
const currentBoard = new GameBoard(container, player1, player2, networkService);

currentBoard.setBoard();
networkService.connect();