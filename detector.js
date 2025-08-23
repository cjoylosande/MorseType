import { interpreter } from './translator.js';
import { playMorseSymbol } from "./sound.js";

let keyDownTime = 0;
let sequence = [];
let listening = true;
let allowed_keys = ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
let wordGapTimer = null;
let decodedMorse = "";

const WORDGAP_MS = 500;
const LISTENING_MS = 150;

const sequenceCount = document.getElementById("count");
const charactersCount = document.getElementById("charactersCount");
const thresholdLabel = document.getElementById("thresholdLabel");
const wordgapLabel = document.getElementById("wordgapLabel");
const decodedLabel = document.getElementById("decodedLabel");
const toggleBtn = document.getElementById("toggleBtn");
const clearBtn = document.getElementById("clearBtn");
const card = document.getElementById("card");

thresholdLabel.textContent = LISTENING_MS + " ms";
wordgapLabel.textContent = WORDGAP_MS + " ms";
card.focus();

function render() {
  const out = document.getElementById("morse-sequence");

 if (sequence.length === 0) {
    out.innerHTML = '<span class="waiting">Waiting for input…</span>';
  } else {
    out.innerHTML = sequence.map(symbol => {
      if (symbol === ".") return '.';
      if (symbol === "-") return '-';
      if (symbol === "/") return '/';
      return symbol;
    }).join(" ");
  }
  sequenceCount.textContent = sequence.length;
  charactersCount.textContent = countcharacters();
  wordgapLabel.textContent = WORDGAP_MS + " ms";
}

function clearSequence() {
  decodedLabel.textContent = " ";
  sequence = [];
  keyDownTime = 0;
  render();
}

function setListening(on) {
  listening = on;
  toggleBtn.textContent = "Listening: " + (on ? "On" : "Off");
  toggleBtn.classList.toggle("primary", on);
}

function countcharacters(){
  return sequence.filter(input =>  input == "/").length ?? 0;
}

window.addEventListener("keydown", (e) => {
  if (!listening) return;
  if (!allowed_keys.includes(e.code)) return;
  if (e.repeat) return;
  if (!keyDownTime) keyDownTime = Date.now();
  if (wordGapTimer) {
    clearTimeout(wordGapTimer);
    wordGapTimer = null;
  }

  if (e.code === "Space") e.preventDefault();
});

window.addEventListener("keyup", (e) => {
  if (!listening) return;
  if (!allowed_keys.includes(e.code)) return;

  const now = Date.now();
  const duration = keyDownTime ? now - keyDownTime : 0;
  keyDownTime = 0;

  if (duration > 0) {
    const pressType = duration < LISTENING_MS ? "." : "-";
    playMorseSymbol(pressType);
    sequence.push(pressType);
    render();
  }

  if(wordGapTimer) clearTimeout(wordGapTimer);
  wordGapTimer = setTimeout(() => {
    if (sequence.length && sequence[sequence.length - 1] !== "/") {
      sequence.push("/");
      decodedMorse = interpreter(sequence)
      decodedLabel.textContent = decodedMorse.toUpperCase();
      render();
    }
  }, WORDGAP_MS);
  
});

toggleBtn.addEventListener("click", () => setListening(!listening));
clearBtn.addEventListener("click", clearSequence);
card.addEventListener("click", () => card.focus());

render();
