
const board = document.getElementById("board");

const cells = [];

// Create 16 cells
for (let i = 0; i < 16; i++) {
    const cell = document.createElement("div");

    cell.classList.add("cell");

    board.appendChild(cell);

    cells.push(cell);
}

// Add a random number tile
function spawnTile() {

    const emptyCells = cells.filter(
        cell => cell.textContent === ""
    );

    if (emptyCells.length === 0) return;

    const randomIndex = Math.floor(
        Math.random() * emptyCells.length
    );

    const newCell = emptyCells[randomIndex];

newCell.textContent = "2";
newCell.classList.add("filled", "tile-2", "just-spawned");

newCell.addEventListener("animationend", function() {
    newCell.classList.remove("just-spawned");
}, { once: true });
}

// Start with two tiles
spawnTile();
spawnTile();


 
function move(direction) {
  
if (gameOver || isPaused) return false;
  const before = cells.map(cell => cell.textContent);
  const hadWon = gameWon;

    for (let line = 0; line < 4; line++) {

        let indexes = [];

        for (let step = 0; step < 4; step++) {

            if (direction === "left") {
                indexes.push(line * 4 + step);
            }

            if (direction === "right") {
                indexes.push(line * 4 + (3 - step));
            }

            if (direction === "up") {
                indexes.push(step * 4 + line);
            }

            if (direction === "down") {
                indexes.push((3 - step) * 4 + line);
            }
        }

        let values = [];

        for (let index of indexes) {
            let value = cells[index].textContent;

            if (value !== "") {
                values.push(value);
            }
        }

      const merged = mergeValues(values);

values = merged.values;
const mergedIndexes = merged.mergedIndexes;
      

      document.getElementById("score").textContent =
    "Score: " + score;
      
      
        for (let step = 0; step < 4; step++) {

            let cell = cells[indexes[step]];

            cell.textContent = values[step] || "";

            cell.classList.toggle(
    "filled",
    values[step] !== undefined
);

cell.className = "cell";

if (values[step] !== undefined) {
    cell.classList.add("filled");
    cell.classList.add("tile-" + values[step]);
}
          if (mergedIndexes.includes(step)) {

    cell.classList.add("merged");

    cell.addEventListener("animationend", function() {
        cell.classList.remove("merged");
    }, { once: true });

          }
        }
    }

  const after = cells.map(cell => cell.textContent);

const changed = before.some(
    (value, index) => value !== after[index]
);

if (changed) {

    if (!hadWon && gameWon) {
      playVictory();
        document.getElementById("victoryScreen").style.display = "flex";
        return true;
    }

    spawnTile();
    checkGameOver();
}

return changed;
}

document.addEventListener("keydown", function(event) {

    const directions = {
        ArrowLeft: "left",
        ArrowRight: "right",
        ArrowUp: "up",
        ArrowDown: "down"
    };

    if (directions[event.key]) {
        move(directions[event.key]);
    }

});


let startX = 0;
let startY = 0;

board.addEventListener("touchstart", function(event) {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
}, { passive: true });

board.addEventListener("touchend", function(event) {

    let endX = event.changedTouches[0].clientX;
    let endY = event.changedTouches[0].clientY;

    let diffX = endX - startX;
    let diffY = endY - startY;

    if (Math.max(Math.abs(diffX), Math.abs(diffY)) < 25) {
        return;
    }

    if (Math.abs(diffX) > Math.abs(diffY)) {

        if (diffX > 0) {
            move("right");
        } else {
            move("left");
        }

    } else {

        if (diffY > 0) {
            move("down");
        } else {
            move("up");
        }
    }

 // spawnTile();

});



let score = 0;
let gameOver = false;
let gameWon = false;
let currentTheme = localStorage.getItem("gameTheme") || "pastel";
let soundOn = localStorage.getItem("soundOn") !== "false";
let vibrationOn = localStorage.getItem("vibrationOn") === "true";
let bestScore = Number(localStorage.getItem("bestScore")) || 0;
document.getElementById("homeBest").textContent =
    "Best: " + bestScore;

document.getElementById("best").textContent =
    "Best: " + bestScore;


function mergeValues(values) {

    const result = [];
    const mergedIndexes = [];

    for (let i = 0; i < values.length; i++) {

        if (values[i] === values[i + 1]) {

            let mergedValue = Number(values[i]) * 2;
          playPop();
          if (vibrationOn && navigator.vibrate) {
    navigator.vibrate(40);
          }

          if (mergedValue >= 2048) {
    gameWon = true;
          }

            mergedIndexes.push(result.length);
            result.push(String(mergedValue));

            score += mergedValue;

            if (score > bestScore) {
                bestScore = score;
                localStorage.setItem("bestScore", bestScore);

                document.getElementById("best").textContent =
                    "Best: " + bestScore;
              document.getElementById("homeBest").textContent =
    "Best: " + bestScore;
            }

            i++;

        } else {
            result.push(values[i]);
        }
    }

    return {
        values: result,
        mergedIndexes: mergedIndexes
    };
}
function confirmNewGame() {
    confirmAction = "newGame";

    document.getElementById("confirmScreen").style.display = "flex";

    document.querySelector("#confirmScreen h2").textContent =
        "Start a New Game? ♡";

    document.querySelector("#confirmScreen p").textContent =
        "Your current progress will be lost.";

    document.getElementById("confirmYesBtn").textContent =
        "YES, START NEW GAME";
}

function cancelNewGame() {
    document.getElementById("confirmScreen").style.display = "none";
}

function startNewGameConfirmed() {
    document.getElementById("confirmScreen").style.display = "none";

    if (confirmAction === "home") {
        document.getElementById("pauseScreen").style.display = "none";
        document.getElementById("game").style.display = "none";
        document.getElementById("homeScreen").style.display = "flex";
        isPaused = false;
    } else {
        newGame();
    }
}

function newGame() {

  gameWon = false;
  isPaused = false;
document.getElementById("pauseScreen").style.display = "none";

document.getElementById("victoryScreen").style.display = "none";
document.getElementById("gameOver").style.display = "none";

  gameOver = false;

document.getElementById("gameOver").style.display = "none";

  cells.forEach(cell => {
    cell.textContent = "";
    cell.className = "cell";
});
  
gameOver = false;
    score = 0;

    document.getElementById("score").textContent =
        "Score: 0";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("filled");
    });

    spawnTile();
    spawnTile();
}


function checkGameOver() {

    // Check for empty cells
    for (let cell of cells) {
        if (cell.textContent === "") {
            return false;
        }
    }

    // Check neighbouring cells
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {

            let index = row * 4 + col;
            let value = cells[index].textContent;

            // Check right
            if (col < 3 &&
                value === cells[index + 1].textContent) {
                return false;
            }

            // Check below
            if (row < 3 &&
                value === cells[index + 4].textContent) {
                return false;
            }
        }
    }

    gameOver = true;
    document.getElementById("finalScore").textContent = score;

document.getElementById("finalBest").textContent = bestScore;

document.getElementById("gameOver").style.display = "flex";

    return true;
}
function continueGame() {
    document.getElementById("victoryScreen").style.display = "none";
}

let isPaused = false;
let confirmAction = "newGame";

function pauseGame() {
    isPaused = true;
    document.getElementById("pauseScreen").style.display = "flex";
}

function resumeGame() {
    isPaused = false;
    document.getElementById("pauseScreen").style.display = "none";
}
function goHome() {
    confirmAction = "home";

    document.getElementById("confirmScreen").style.display = "flex";

    document.querySelector("#confirmScreen h2").textContent =
        "Wanna go back? ♡";

    document.querySelector("#confirmScreen p").textContent =
        "Your current progress will be lost.";

    document.querySelector("#confirmScreen button").textContent =
    "YES, CONTINUE";
}

function toggleSound() {
    soundOn = !soundOn;

    localStorage.setItem("soundOn", soundOn);

    const soundText = soundOn ? "🔊 Sound: ON" : "🔇 Sound: OFF";

    document.getElementById("soundBtn").textContent = soundText;
    document.getElementById("settingsSoundBtn").textContent = soundText;
}
let audioContext;

function playPop() {
    if (!soundOn) return;

    if (!audioContext) {
        audioContext = new AudioContext();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();

    oscillator.connect(volume);
    volume.connect(audioContext.destination);

    const now = audioContext.currentTime;

    oscillator.frequency.setValueAtTime(600, now);
    oscillator.frequency.exponentialRampToValueAtTime(250, now + 0.12);

    volume.gain.setValueAtTime(0.2, now);
    volume.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

    oscillator.start(now);
    oscillator.stop(now + 0.12);
}
function playVictory() {
    if (!soundOn) return;

    if (!audioContext) {
        audioContext = new AudioContext();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const notes = [523.25, 659.25, 783.99];

    notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const volume = audioContext.createGain();

        const startTime = audioContext.currentTime + index * 0.16;

        oscillator.connect(volume);
        volume.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = "sine";

        volume.gain.setValueAtTime(0.2, startTime);
        volume.gain.exponentialRampToValueAtTime(
            0.01, startTime + 0.3
        );

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.3);
    });
}
function startGame() {
    document.getElementById("homeScreen").style.display = "none";
    document.getElementById("game").style.display = "block";

    newGame();
}
function showInstructions() {
    document.getElementById("homeScreen").style.display = "none";
    document.getElementById("instructionsScreen").style.display = "block";
}

function showSettings() {
    document.getElementById("homeScreen").style.display = "none";
    document.getElementById("settingsScreen").style.display = "block";
}

function backToHome() {
    document.getElementById("settingsScreen").style.display = "none";
    document.getElementById("instructionsScreen").style.display = "none";
    document.getElementById("homeScreen").style.display = "flex";
}

function toggleVibration() {
    vibrationOn = !vibrationOn;

    localStorage.setItem("vibrationOn", vibrationOn);

    document.getElementById("vibrationBtn").textContent =
        vibrationOn ? "📳 Vibration: ON" : "OFF";
}
function updateSettingButtons() {
    const soundText = soundOn ? "🔊 Sound: ON" : "🔇 Sound: OFF";

    document.getElementById("soundBtn").textContent = soundText;
    document.getElementById("settingsSoundBtn").textContent = soundText;

    document.getElementById("vibrationBtn").textContent =
        vibrationOn ? "📳 Vibration: ON" : "OFF";
}

updateSettingButtons();
function changeTheme(theme) {
    currentTheme = theme;

    document.body.classList.remove(
        "pastel-theme",
        "dark-theme",
        "lavender-theme"
    );

    document.body.classList.add(theme + "-theme");

    localStorage.setItem("gameTheme", theme);
}
changeTheme(currentTheme);