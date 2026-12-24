# Study Steroid 💉🧠

**Turn a chapter into flashcards and a quiz you will actually finish.**

> Proof: SM-2 spaced repetition with due queue, quiz questions generated from your own text, Pomodoro timer and retention stats.
> **Try it: open `index.html`, paste a chapter, review the first cards.**

![Study Steroid](assets/hero.svg)

**Problem:** Rereading notes feels productive, then everything is gone on exam day. Flashcard apps want accounts, subscriptions, or lock your deck in their cloud.
**Result:** A single free HTML file: SM-2 spaced repetition, instant multiple-choice quiz generated from your own text, Pomodoro timer, retention/streak stats, Anki TSV export. Data stays in your browser.
**Try it:** Download this repo (green **Code** → **Download ZIP**), unzip, open `index.html` in any browser — phone or computer. No install, no account, no build step.

> "Steroid" is a metaphor for performance. This is a local tool, not a drug, and it unlocks no paid plan.

## Start in 30 seconds

1. Open `index.html`.
2. Tap the demo card, grade yourself, then add your own cards or paste text in **Quiz**.
3. Export your data from the **Data** tab as a backup.

Works offline after first load. Mobile-first, thumb-friendly, dark UI.

## Features

- **SM-2 flashcards** — Again/Hard/Good/Easy grading, ease factor, lapses, due queue
- **Quiz from text** — paste a chapter; keywords blanked, distractors drawn from the same text; one tap turns questions into flashcards
- **Pomodoro** — custom focus/break, vibration on phase change, focus minutes logged
- **Stats** — due now, reviewed today, retention %, day streak, 7-day chart
- **Cards** — decks, bulk import `question | answer`, delete
- **Data** — localStorage persistence, JSON import/export, TSV export for Anki, erase-all

## Honest limits

Quiz generation is a keyword heuristic, not an examiner — odd questions happen, check them. SM-2 is the classic algorithm (not FSRS). Browser storage can be cleared by the OS/browser: export JSON regularly. No sync, no account — by design.

## Tests

```bash
node tests/test.mjs
```

Pure logic (SM-2, quiz generation, stats, Pomodoro plan) is extracted from `index.html` and asserted — no dependencies.

## Licence

MIT — see [LICENSE](LICENSE). Use it, remix it, ship it. Keep it free.
