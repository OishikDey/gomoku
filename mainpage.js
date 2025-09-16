document.getElementById('startGameButton').addEventListener('click', function() {
  window.location.href = 'https://plucky-heavy-turn.glitch.me'; 
});

document.getElementById('startwithAI').addEventListener('click', function() {
  window.location.href = 'singleplayer.html'; 
});

var modal = document.getElementById("infoGame");
var btn = document.getElementById("aboutGame");
var span = document.getElementsByClassName("close")[0];


btn.onclick = function() {
modal.style.display = "block";
}

span.onclick = function() {
modal.style.display = "none";
}

window.onclick = function(event) {
if (event.target == modal) {
  modal.style.display = "none";
}
}