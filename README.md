# Spot the Mistake — Interactive Debugger Game

A **100% offline, zero-dependency** interactive browser game built with vanilla **HTML, CSS, and JavaScript** that trains students' critical thinking, debugging, and exam proofreading skills across **C, Java, Python, JavaScript, SQL, Math, and English**.

---

## Features

- **Multi-Language & Multi-Subject Pool:** Curated problems plus endless procedural generators for **C**, **Java**, **Python**, **JavaScript**, **SQL**, **Math**, and **English**.
- **Sign Up / Sign In + Guest Mode:** Local accounts saved safely in `localStorage`—no backend or API needed.
- **Endless Auto-Scaling Levels:** Starts easy and ramps up dynamically across **Easy → Medium → Hard** with tightening timers in Endless mode, plus untimed Practice mode.
- **Lifelines & Shortcuts:** Use **50/50** (`-30 pts`), **Hint** (`-20 pts`), **Skip**, or keyboard shortcuts (`1–6` to pick a line, `Enter` for next level).
- **Custom Challenge Builder (`+ Add Bug`):** Create and save your own bug challenges in `localStorage` to play alongside the built-in bank.
- **Topic-wise Accuracy, JSON Report Export & Local Leaderboard:** Track performance per subject, download a JSON summary, and compare scores across accounts in the same browser.

---

## Project Structure

```text
spot-the-mistake-debugger/
├── index.html      # Auth screen, game arena, custom builder & stats modal
├── style.css       # Responsive dark/light theme styles
├── sound.js        # Web Audio API sound effects (no MP3s)
├── questions.js    # Curated bank + endless procedural generator
├── app.js          # Game loop, lifelines, auth, custom builder & analytics
└── README.md       # Documentation
```

---

## Deploy on GitHub Pages

1. Extract the ZIP and upload all 6 files directly to the root of a new GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
