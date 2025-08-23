const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

export function playBeep(duration = 200, frequency = 600) {
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.type = "sine";       // clean tone
  oscillator.frequency.value = frequency; 

  oscillator.start();
  gainNode.gain.setValueAtTime(1, audioCtx.currentTime);
  oscillator.stop(audioCtx.currentTime + duration / 1000);
}

export function playMorseSymbol(symbol) {
  if (symbol === ".") {
    playBeep(150);
  } else if (symbol === "-") {
    playBeep(200);
  } else if (symbol === "/") {
    // pause = silence
    setTimeout(() => {}, 300);
  }
}