# To‑Do App (Vanilla JavaScript)

A clean, minimal, and responsive To‑Do list web app built with plain HTML, CSS, and JavaScript. Tasks persist in the browser using localStorage.
link [https://sensational-biscochitos-dcb66b.netlify.app/]

## Features

- Add tasks
- Mark tasks as completed (strikethrough)
- Delete tasks
- Persistent storage via `localStorage`
- Responsive, pastel/minimal design

## Files

- `index.html` — app markup
- `style.css` — styles and responsive layout
- `script.js` — task logic, localStorage integration

## Usage

1. Open `index.html` in your browser (double-click or open via browser `File → Open`).
2. Alternatively, run a simple local server (recommended for consistent behavior):

```bash
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Implementation notes

- JavaScript exposes clear functions: `saveTasks()`, `loadTasks()`, and `renderTasks()` to manage persistence and UI rendering.
- Tasks are stored under the `todo-tasks` key in `localStorage`.

---

If you want, I can add keyboard shortcuts, inline editing, or a small README with screenshots — which would you prefer next?~
