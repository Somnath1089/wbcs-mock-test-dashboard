# WBCS Mock Test Dashboard

A premium, responsive React + Vite mock test dashboard for competitive examinations
(WBCS / UPSC / SSC style), with a home screen, a full timed test-taking UI with a
live question palette, and a detailed result & review screen.

## Features

- Candidate details capture (name & roll number) before starting
- Home screen with exam meta (questions, marks, negative marking, duration) and an instructions modal
- 90-minute countdown timer with auto-submit on expiry
- 120 questions across 8 subjects (15 questions each)
- Question palette (1–120) with live status colours: Not Visited, Not Answered, Answered, Marked for Review, Answered & Marked
- Save & Next, Mark for Review & Next, Clear Response, and direct navigation via the palette
- Auto-scoring with negative marking, section-wise performance breakdown, and full answer review
- Fully responsive: collapsible palette drawer on mobile/tablet

## Exam Pattern

| Area | Value |
|---|---:|
| Total Questions | 120 |
| Total Marks | 120 |
| Marks per Question | 1 |
| Negative Marking | -0.25 per wrong answer |
| Total Time | 90 minutes |
| Subjects | 8 (15 questions each) |

### Subjects

1. English Composition
2. General Science
3. Current Affairs
4. History of India
5. Geography (India & World)
6. Indian Polity & Economy
7. Indian National Movement
8. General Mental Ability (Reasoning & Aptitude)

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in terminal, usually:

```text
http://localhost:5000
```

## Build

```bash
npm run build
```

## Project Structure

```text
src/
  data/examData.js       Exam meta, section list, and the 120-question bank
  utils/scoring.js        Scoring & section-wise breakdown logic
  components/
    HomeScreen.jsx         Candidate form, exam meta, start/instructions
    InstructionsModal.jsx  Rules & palette colour legend
    TestScreen.jsx         Timer, question view, controls
    QuestionPalette.jsx    Sidebar palette (1-120) with status tracking
    ResultScreen.jsx        Score summary, section breakdown, answer review
  App.jsx                 Screen routing & test state/timer
  main.jsx                App bootstrap
```

## Next Upgrade

Swap the static question bank in `src/data/examData.js` for a full WBCS PYQ and
current-affairs question database (JSON/API-backed) for real exam preparation.
