# Driving Licence Learning Test

A self-contained driving licence practice website built with plain **HTML, CSS and JavaScript**
(no build step, no backend). Each test serves 30 random questions, with 4 options and 1 correct
answer per question.

## 🎯 Project Overview

Visitors start a test, answer 30 questions drawn at random from the complete question bank,
and get an instant score with a full answer review. Each question has a 30-second countdown;
the test ends after 15 minutes at most. Everything runs in the browser and needs no server.

## ✨ Features (implemented)

1. **Question bank** — each question has 4 options and 1 correct answer.
2. **30-question tests** — every attempt shuffles the complete bank and deals a fresh random set.
3. **Timed test** — a separate 30-second countdown for each question; automatically advances when
   time runs out and ends after 15 minutes at most.
4. **Free navigation** — jump between questions with Previous / Next or the 5-column question navigator grid.
5. **Change or clear answers** — before submitting, every answer can be changed or cleared.
6. **Progress tracking** — answered count, progress bar and a live percentage in the sidebar.
7. **Instant scoring** — score ring, percentage, grade label, correct / wrong / unanswered tiles.
8. **Full answer review** — every question with your answer and the correct answer, filterable by All / Wrong / Unanswered / Correct.
9. **Question bank browser** — browse the questions and their correct answers.
10. **Personal best** — best score saved in `localStorage` and shown on the home screen.
11. **Keyboard support** — `1`–`4` select an option, `←` / `→` move between questions.
12. **Confirm dialogs** — warns before submitting with unanswered questions or leaving an attempt.
13. **Responsive + accessible** — mobile-first layout, semantic landmarks, ARIA roles on options and navigator, skip link, visible focus states, reduced-motion support.

## 📁 Project Structure

```
├── index.html          # Home, quiz, result, review and question bank screens
├── style.css           # Design system + responsive layout
├── questions.js        # QUIZ_QUESTIONS — question data
├── app.js              # Quiz engine: random draw, timers, scoring and review
├── main.js             # Unlinked legacy Legal Advisory script
└── README.md
```

## 🧩 Question Bank Format

`questions.js` exports a single array, `QUIZ_QUESTIONS`. Each entry has this shape:

```js
{
  id: 1,                              // unique question identifier
  question: "What is the chemical symbol for gold?",
  options: ["Au", "Ag", "Gd", "Go"],  // 4 options
  answer: 0                           // 0-based index of the correct option (here: "Au")
}
```

`answer` is the **0-based index** into `options` — `0` = A, `1` = B, `2` = C, `3` = D.

To add or edit questions, edit `questions.js` only. Keep `id` values unique and keep
exactly 4 options with one valid `answer` index.

## ⚙️ How It Works

- **Draw** — `shuffle(QUIZ_QUESTIONS).slice(0, 30)` picks the questions from the entire array; option order is
  fixed per question so the bank stays authoritative.
- **Answer** — selecting an option stores its index in `state.answers`; only the final
  selection counts.
- **Score** — each answered question is `correct` or `wrong`; unset ones are `blank`.
  Score = correct out of 30. Accuracy = correct ÷ answered.
- **Timer** — each question gets 30 seconds; expiry leaves an unanswered question blank and
  advances automatically. A 15-minute overall limit prevents navigation from extending the test.
- **Persistence** — only the personal best score is stored (`localStorage` key
  `quizcraft.best.v1`). Attempts themselves are not persisted.

## 🚀 Getting Started

Open `index.html` in any modern browser. No install, build or server required.

### Deep links

Add a query string or hash to open a screen directly:

| Link | Opens |
| --- | --- |
| `index.html` | Home screen |
| `index.html?view=quiz` or `index.html#quiz` | Starts a new test immediately |
| `index.html?view=bank` or `index.html#bank` | Question bank browser |
| `index.html?view=home` | Home screen |

## 🎨 Design

- **Palette** — deep indigo canvas (`#0b1020`), mint accent (`#35e0a1`), violet secondary
  (`#7c8cff`), plus red / amber for wrong and unanswered states.
- **Type** — Sora for display headings, Plus Jakarta Sans for body text.
- **Layout** — CSS Grid throughout; single-column stacked layout on phones, two-column
  quiz layout (questions + sticky navigator) on desktop.
- **Motion** — subtle screen fade-in, card lift on hover, animated score ring; all disabled
  under `prefers-reduced-motion`.

### Responsive Breakpoints

- **≥ 981px** — two-column quiz layout, sticky question navigator, side-by-side results.
- **721–980px** — single-column quiz layout, navigator moves below the question card.
- **≤ 720px** — compact header, full-width hero buttons, 2×2 stat grid, 8-column navigator,
  3-across result tiles, stacked review header.
- **≤ 420px** — 6-column navigator, tighter option padding.

## 📊 Screens

1. **Home** — headline, start / browse buttons, key test settings and "How it works".
2. **Quiz** — question card, 4 options, Previous / Clear / Next, timer, navigator, Submit.
3. **Result** — score ring, grade and tiles (correct / wrong / unanswered).
4. **Review** — every question with your answer vs. the correct answer, with status filters.
5. **Question bank** — browse the questions and answers.

## 💾 Data & Storage

| Item | Where |
| --- | --- |
| Question bank | `questions.js` (static data) |
| Personal best score | `localStorage` → `quizcraft.best.v2` |
| Attempts / answers | In memory only (`state` in `app.js`) |

No table schemas, no `fetch()` calls and no external APIs are used. All progress is
client-side and private to the visitor's browser.

## ℹ️ Notes

- Correct answers live in `questions.js`, which is readable by anyone who opens the file.
  That is fine for a practice quiz, but a graded assessment would need server-side checking.

## 🔮 Recommended Next Steps

1. **Save attempt history** — store past attempts (score, date) to chart progress over time.
2. **Question bank editor** — a small form that adds questions to `localStorage` on top of the static bank.
3. **Per-question explanations** — add an `explanation` field to teach why an answer is right.
4. **Shareable results** — encode the score in the URL so results can be shared.

## 🛠 Technologies Used

- HTML5 (semantic landmarks, ARIA)
- CSS3 (Grid, Flexbox, custom properties, transitions)
- Modern vanilla JavaScript (ES6+, IIFE-scoped engine, no dependencies)
- Google Fonts (Sora, Plus Jakarta Sans)

## 📄 License

Demo project for a browser-based multiple-choice quiz.
# quiz
# quiz
# quiz
