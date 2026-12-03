# Driving Licence Learning Test

A self-contained driving licence practice website built with plain **HTML, CSS and JavaScript**
(no build step, no backend). Each test serves 30 random questions with the option counts and
correct answers supplied for the selected language.

## 🎯 Project Overview

Visitors choose English or Malayalam, then answer 30 questions drawn at random from the complete
question bank. Each question has a 30-second countdown. Three mistakes end the test as failed;
finishing with fewer mistakes passes. The test ends after 15 minutes at most.

## ✨ Features (implemented)

1. **Question bank** — the English bank has 4 options per question; Malayalam uses the supplied
   option data and correct answer for each matching question ID.
2. **30-question tests** — every attempt shuffles the complete bank and deals a fresh random set.
3. **Language selection** — choose English or the supplied Malayalam question data before each test.
4. **Timed test** — a separate 30-second countdown for each question; automatically advances when
   time runs out and ends after 15 minutes at most.
5. **Mistake limit** — incorrect answers, skips and timeouts count as mistakes; the third ends the
   test as failed.
6. **Answer feedback** — shows whether an answer is correct and displays the correct option.
7. **Live score** — correct-answer and mistake totals update as the test progresses.
8. **Free navigation** — jump between questions with Previous / Next or the 5-column question navigator grid.
9. **Change or clear answers** — before submitting, every answer can be changed or cleared.
10. **Progress tracking** — answered count, progress bar and a live percentage in the sidebar.
11. **Instant scoring** — score ring, percentage, pass/fail result, correct / wrong / unanswered tiles.
12. **Full answer review** — every question with your answer and the correct answer, filterable by All / Wrong / Unanswered / Correct.
13. **Question bank browser** — browse the questions and their correct answers.
14. **Personal best** — best score saved in `localStorage` and shown on the home screen.
15. **Keyboard support** — `1`–`4` select an option, `←` / `→` move between questions.
16. **Confirm dialogs** — warns before submitting with unanswered questions or leaving an attempt.
17. **Responsive + accessible** — mobile-first layout, semantic landmarks, ARIA roles on options and navigator, skip link, visible focus states, reduced-motion support.

## 📁 Project Structure

```
├── index.html          # Home, quiz, result, review and question bank screens
├── style.css           # Design system + responsive layout
├── questions.js        # QUIZ_QUESTIONS — question data
├── malayalam-questions.js # Malayalam question data matched by question ID
├── app.js              # Quiz engine: random draw, timers, scoring and review
├── main.js             # Unlinked legacy Legal Advisory script
└── README.md
```

## 🧩 Question Bank Format

`questions.js` exports a single array, `QUIZ_QUESTIONS`. Each entry has this shape:

```js
{
  id: 2,                              // unique question identifier
  question: "This sign represents",
  options: ["Give way", "Hospital ahead", "Trafficisland ahead", "One way sign"],
  answer: 0                           // 0-based index of the correct option (here: "Give way")
}
```

`answer` is the **0-based index** into `options` — `0` = A, `1` = B, `2` = C, `3` = D.

To add or edit English questions, edit `questions.js` and keep `id` values unique, with 4 options
and one valid `answer` index. The separate Malayalam file uses the same IDs and stores the
supplied Malayalam option order and correct answer indexes independently; the English question
bank is not modified.

## ⚙️ How It Works

- **Draw** — `shuffle(QUIZ_QUESTIONS).slice(0, 30)` picks the questions from the entire array; option order is
  fixed per question so the bank stays authoritative.
- **Answer** — selecting an option stores its index in `state.answers`; only the final
  selection counts. Feedback and correct-answer text use the selected language.
- **Score** — each answered question is `correct` or `wrong`; unset ones are `blank`.
  Three incorrect answers, skips or timeouts end the test as failed. Completion with fewer
  than three mistakes passes.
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
2. **Language selection** — choose English or Malayalam.
3. **Quiz** — question card, answer feedback, live score, timer, navigator and Submit.
4. **Result** — pass/fail verdict, score ring and tiles (correct / wrong / unanswered).
5. **Review** — every question with your answer vs. the correct answer, with status filters.
6. **Question bank** — browse the questions and answers.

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
