# Gomoku Board Game

Gomoku, also called Five in a Row, is a strategy board game originated from Japan. It is played on a 15x15 Go board with black and white stones known as Go pieces. This is a web application project developed in HTML, CSS and JavaScript that simulates a simple game of Gomoku to allow players the opportunity to play the game without having access to a traditional Go board.

## Features

- Interactive 15x15 game board
- Singleplayer mode (AI controlled)
- Two-player mode (Online Multiplayer)
- Player turn handling
- Win condition checks
- Simple and intuitive UI

## Requirements

1) VSCode or similar code editor with integrated terminal. (Download: https://code.visualstudio.com/)
2) Node.js version 18.0.0 or higher. (Download: https://nodejs.org/en)
3) An online web hosting service such as Glitch, AWS or Heroku. (Signup: https://glitch.com/signup)

## Installation

- Singleplayer
  The singleplayer component of this game does not require any installation and can be played immediately without any setup. Simply extract the singleplayer.html, singleplayer.css and singleplayer.js files into any folder and open the singleplayer.html file in a web browser. The game will be available to play on the browser.

- Multiplayer
  Note: It will be assumed that the reader has already downloaded and installed both VSCode and Node.js. 
  The multiplayer component of this game requires a significant amount of setup since it consists of a number of different moving parts. Firstly, the server will need to be set up. This requires the use of Node.js to facilitate online communication. Open VSCode and open a folder where all the source code will need to be saved. Open up the a new terminal and type the following two commands:

  1) npm init -y
  2) npm i ws

  Do note that neither of these commands will run if Node.js hasn't been downloaded and installed. These commands will create all the necessary dependencies and assets for the Node.js file to compile. Once the dependencies and assets have been created, create another folder named "public" and add the multiplayer.html, multiplayer.css and multiplayer.js files into the folder. In the folder containing the package.json file, add the server.js source code file. For our program, Glitch was used as the web hosting platform and the game was run on port 3000 of Glitch. If other services are used, two changes will need to be made. Firstly, the const server of server.js will need to be changed to the port number of that service. Secondly, at the very bottom of multiplayer.js file the const networkService link will need to be changed to whatever the web hosting service ip address is. For the rest of the installation guidelines, we will describe how to set up the game using Glitch.

  Create a new account on Glitch and create a new Node.js project. Delete all the files that are created by Glitch since they can interfere with the setup. Add the server.js file, the "public" folder, the package.json file and any other files that were created after running the npm commands at the very beginning. Finally, the last step is to go into the multiplayer.js file and change the name of the wss link at the very bottom. Glitch assigns a random name to your projects as soon as a project is made. In our case, the project name was "plucky-heavy-turn". That's why the link is "wss://plucky-heavy-turn.glitch.me". In general, the format for this url should be "wss://<your-project-name>.glitch.me". Simply replace the <your-project-name> with whatever the assigned project name is. The setup is now complete. Go into a web browser and enter "<your-project-name>.glitch.me". The game should be available to play now!

  It should be kept in mind however that this is a multiplayer game and is programmed so that the game will not begin until two players have entered. Share the "<your-project-name>.glitch.me" link to willing players to allows them the chance to play on this server as opponents.

## How to Play

- Players take turns placing stones by clicking on an empty cell.
- Place stones on the board before the time runs out to complete a turn.
- The first player to align five stones in a row (vertically, horizontally, or diagonally) wins.
- The game announces the winner if win conditions have been fulfilled.

## Future Enhancements

- Allow multiple players to play the game in multiple game sessions at one time
- Include a move history and undo feature 
- Create difficulty options for the single player mode (Easy, Normal & Hard) 
- Enhance UI/UX with animations and sound effects
- Storing previous game scores and listing on the leaderboard

## License

[MIT](https://choosealicense.com/licenses/mit/)

## Credits

This is a project for ECE 5010: Software Design course, developed by Anirban Mistry and Oishik Dey.