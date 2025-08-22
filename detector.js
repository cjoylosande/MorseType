let keyDownTime = 0;
let sequence = [];
let listening = true;
const LISTENING_MS = 150;

const outputEl = document.getElementById("output");
const countEl = document.getElementById("count");
const thresholdLabel = document.getElementById("thresholdLabel");
const toggleBtn = document.getElementById("toggleBtn");
const clearBtn = document.getElementById("clearBtn");
const card = document.getElementById("card");

thresholdLabel.textContent = LISTENING_MS + " ms";
card.focus();

function render() {
  if (sequence.length === 0) {
    outputEl.textContent = "Waiting for input…";
  } else {
    outputEl.textContent = sequence.join(" ");
  }
  countEl.textContent = String(sequence.length);
}

function clearSequence() {
console.log(sequence);
  sequence = [];
  keyDownTime = 0;
  render();
}

function setListening(on) {
  listening = on;
  toggleBtn.textContent = "Listening: " + (on ? "On" : "Off");
  toggleBtn.classList.toggle("primary", on);
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && listening) {
    e.preventDefault();
    if (keyDownTime === 0) {
      keyDownTime = Date.now();
    }
  }
});

window.addEventListener("keyup", (e) => {
  if (!listening) return;

  if (e.code === "Space") {
    const now = Date.now();
    const duration = keyDownTime ? now - keyDownTime : 0;
    keyDownTime = 0;

    if (duration > 0) {
      const pressType = duration < LISTENING_MS ? "." : "-";
      sequence.push(pressType);
      render();
    }
  }
});

toggleBtn.addEventListener("click", () => setListening(!listening));
clearBtn.addEventListener("click", clearSequence);

card.addEventListener("click", () => card.focus());

render();
