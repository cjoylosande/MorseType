# Interactive Morse Code Interpreter

An interactive web app to type, decode, and listen to Morse code in real time.

---

## Features

- Input Morse code using **Space** or **Arrow keys**
  - Quick tap → dot (`.`)  
  - Long hold → dash (`-`)
- Automatic decoding of sequences into letters and words
- Sound feedback for dots and dashes
- Clear sequence button and listening toggle

---

## Demo

You can view a live demo hosted on GitHub Pages:  
[https://cjoylosande.github.io/MorseType](https://cjoylosande.github.io/MorseType)

---

## Usage

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/morse-interpreter.git
cd morse-interpreter
```

### 2. Open with Live Server (recommended)

1. Open the folder in VS Code.
2. Make sure index.html is at the root.
3. Install the Live Server extension if you don’t have it.
4. Right-click index.html → Open with Live Server OR click Go Live at the bottom-right.

Your browser will open the app at http://127.0.0.1:5500/.

> Using Live Server avoids issues with ES module imports that don’t work via file://.

---
## File Structure
```bash
/index.html        → main page
/style.css         → styling
/footer.css        → footer styling
/fonts/            → fonts used
/detector.js       → main JS module
/translator.js     → Morse decoding module
/sound.js          → sound module
/morse_code.js     → Morse code map
```