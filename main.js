const secondEl = document.getElementById("second");
const minuteEl = document.getElementById("min");
const hourEl = document.getElementById("hour");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let seconds = 0, minutes = 0, hours = 0;
let timer = null;

function updateDisplay() {
  secondEl.textContent = seconds.toString().padStart(2, "0");
  minuteEl.textContent = minutes.toString().padStart(2, "0");
  hourEl.textContent = hours.toString().padStart(2, "0");
}

function runTimer() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  if (hours === 24) {
    hours = 0;
  }
  updateDisplay();
}

startBtn.addEventListener("click", () => {
  if (!timer) {
    timer = setInterval(runTimer, 1000);
  }
});

stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  seconds = minutes = hours = 0;
  updateDisplay();
});

// Initialize display
updateDisplay();
