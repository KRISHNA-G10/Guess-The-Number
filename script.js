const screctNUmber = Math.trunc(Math.random() * 20 + 1);

let count = 5;
let click = document.getElementById("check");

document.getElementById("resultScreen").style.display = "none";
document.getElementById('background').style.visibility = 'visiable';

let Restart = document.getElementById("btn-restart");
Restart.addEventListener("click", function () {
  location.reload();
});

click.addEventListener("click", function () {
  let guessNumber = Number(document.getElementById("value").value);

  if (guessNumber === screctNUmber) {
    if (count > 1) {
      document.getElementById("Csound").play();
      document.getElementById('background').style.visibility = 'hidden';
      document.getElementById("resultScreen").style.backgroundColor =
        "green";
      document.getElementById("resultScreen").style.color = "white";
      document.getElementById("tittle").innerText = " ✔ WON GAME";
      document.getElementById("resultScreen").style.display = "block";
    } else {
      document.getElementById('background').style.visibility = 'hidden';
      document.getElementById("resultScreen").style.display = "block";
    }
  } else if (guessNumber > screctNUmber || guessNumber < screctNUmber) {
    if (count > 1) {
      document.getElementById("Wsound").play();
      document.getElementById("value").value = "";
      count--;
      document.getElementById("count").textContent = count;
      document.getElementById("guess").style.color = "white";
      document.getElementById("guess").style.backgroundColor = "red";
      document.getElementById("guess").textContent = "✘";
    } else {
      document.getElementById('background').style.visibility = 'hidden';
      document.getElementById("Wsound").play();
      document.getElementById("resultScreen").style.backgroundColor =
        "red";
      document.getElementById("resultScreen").style.color = "white";
      document.getElementById("tittle").innerText = "GAME OVER";
      document.getElementById("resultScreen").style.display = "block";

    }
  }
});