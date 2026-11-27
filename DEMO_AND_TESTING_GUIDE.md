# Testing Checklist & 3–5 Minute Video Demonstration Guide

## 1. Functional Testing Checklist

Use this checklist before submitting or demonstrating the project:

### Core Gameplay & Board
- [ ] Board always displays exactly **6 rows** and **5 columns** (30 tiles total).
- [ ] Typing letters fills tiles in the active row from left to right.
- [ ] Maximum of **5 letters** can be typed in the active row.
- [ ] Past submitted guesses remain locked and visible above the active row.
- [ ] Future rows remain empty until reached.

### Physical & Virtual Keyboard
- [ ] Physical keyboard accepts `A–Z` (case-insensitive, converted to uppercase), `Backspace`, and `Enter`.
- [ ] Non-alphabetic keys (numbers, symbols) are ignored.
- [ ] Virtual keyboard displays 3 QWERTY rows plus `ENTER` and `BACKSPACE`.
- [ ] Clicking virtual keys mirrors physical keyboard behavior.
- [ ] Pressing `Escape` closes any open modal.
- [ ] Typing is disabled while a modal is open or once the game ends (`WON` or `LOST`).

### Validation & Two-Pass Evaluation
- [ ] Submitting fewer than 5 letters shows `"Not enough letters"` toast, shakes the row, and does **not** consume an attempt.
- [ ] Submitting an invalid word (e.g., `ZZZZZ`) shows `"Not in word list"` toast, shakes the row, and does **not** consume an attempt.
- [ ] Exact positional matches turn **green** (`correct`).
- [ ] Misplaced letters turn **yellow** (`present`) without exceeding the solution's letter count.
- [ ] Absent letters turn **gray** (`absent`).
- [ ] Virtual keyboard keys upgrade strictly as `GREEN > YELLOW > GRAY > DEFAULT` and never downgrade.

### End States, Modals & Persistence
- [ ] Guessing the solution within 6 tries sets status to `WON`, plays bounce animation, updates stats, and opens the Game Over modal showing attempts used and solution word.
- [ ] Failing on the 6th guess sets status to `LOST`, reveals the answer, updates stats, and opens the Game Over modal.
- [ ] Clicking **Play Again** or the header **New Game** icon picks a new word, clears the board, and resets keyboard colors.
- [ ] Help modal (`?`), Statistics modal, and Settings modal (Hard Mode, Dark Theme, High Contrast) open, function, and close cleanly.
- [ ] Refreshing the browser preserves statistics and settings via `localStorage`.
- [ ] Resizing the browser down to mobile width (`375px`) keeps the grid and virtual keyboard neatly aligned inside the screen.

---

## 2. 3–5 Minute Video Demonstration Script

**Preparation before recording:**
1. Open the project folder in your editor (`App.jsx`, `useGameLogic.js`, `evaluateGuess.js` open in tabs).
2. Start the dev server with `npm run dev` and open the app in a clean browser window.
3. Open Browser DevTools (`F12`) briefly if you want to show mobile responsiveness and zero console errors.

### Timestamped Sequence (Target: ~4 minutes)

- **0:00 – 0:30 | Introduction & Project Setup**
  - Introduce the project: a Wordle clone built with React, Vite, JavaScript, and CSS.
  - Show the clean folder structure in your editor (`components/`, `hooks/`, `utils/`, `data/`, `styles/`).
  - Point out `npm run dev` running cleanly in the terminal.

- **0:30 – 1:00 | Interface Overview & Help Modal**
  - Highlight the minimal centered layout, header controls (Help, New Game, Statistics, Settings), 6×5 grid, and 3-row QWERTY keyboard.
  - Click the **Help (`?`)** icon to show the rules and color-coded examples, then close it.

- **1:00 – 1:45 | Input Handling & Validation**
  - Type 3 letters (`C`, `R`, `A`) using your **physical keyboard** and press **Enter** → show `"Not enough letters"` toast and row shake (attempt not consumed).
  - Type an invalid 5-letter string (`Z`, `Z`, `Z`, `Z`, `Z`) using the **virtual keyboard** and click **ENTER** → show `"Not in word list"` toast and row shake (attempt not consumed).
  - Press **Backspace** to delete letters and replace them with a real word (e.g., `CRANE` or `STARE`), then submit.

- **1:45 – 2:30 | Two-Pass Evaluation & Keyboard Sync**
  - Point out the staggered tile flip animation and explain green/yellow/gray feedback.
  - Show how the on-screen keyboard colors match the best known letter status (`GREEN > YELLOW > GRAY`) and never downgrade on later guesses.
  - Briefly switch to `src/utils/evaluateGuess.js` in the editor to highlight the two-pass algorithm handling duplicate letters.

- **2:30 – 3:15 | Win / Loss Flow, Statistics & New Game**
  - Complete the puzzle (or demonstrate 6 attempts) to trigger the **Game Over** modal showing the revealed answer, attempts used, and **Play Again**.
  - Open **Statistics** to show persisted wins, losses, win percentage, streak, and guess distribution.
  - Click **Play Again** (or the header **Restart** button) to verify the board, keyboard colors, and solution reset cleanly.

- **3:15 – 4:00 | Settings, Mobile Responsiveness & Wrap-Up**
  - Open **Settings**, toggle **Dark Theme** and **High Contrast Mode** (and explain **Hard Mode**), then restore your preferred theme.
  - Open DevTools Device Toolbar (`375 × 667` mobile view) to show the grid and virtual keyboard fitting cleanly on a small screen with zero console errors.
  - Run `npm test` in the terminal to show all 7 automated logic tests passing, and conclude the demo.
