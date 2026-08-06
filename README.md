# WBCS Mock Test Dashboard

A premium, responsive React + Vite mock test dashboard for competitive examinations
(WBCS / UPSC / SSC style), with a home screen, a full timed test-taking UI with a
live question palette, and a detailed result & review screen.

## Visual Identity

A dark, glassmorphic theme (deep charcoal/midnight background, emerald/electric-blue/
purple accents) with an animated particle field and drifting gradient orbs on the
home and result screens, glass cards with glow borders, a magnetic-hover/ripple
button component, animated count-up numbers, and an SVG radial gauge (used for the
result score ring and a compact colour-shifting exam timer ring). The live
test-taking screen intentionally keeps ambient motion calmer than the home/result
screens — no drifting particles while a candidate is mid-exam — for readability
over a 90-minute session.

## Features

- **10 selectable full-length papers**: Mock Test 1 (Moderate to Difficult), Mock Test 2 (Easy to Moderate), and Mock Tests 3–10 (Moderate to Tough, each with Current Affairs drawn from the last ~12 months — CJI/VP/RBI Governor changes, the 2026 West Bengal Assembly election, Padma Awards & Nobel Prizes 2025-26, sports, defence, Union Budget 2026-27, and global rankings)
- Candidate details capture (name & roll number) before starting
- Home screen with a test picker, exam meta (questions, marks, negative marking, duration) and an instructions modal
- 90-minute countdown timer with auto-submit on expiry
- 120 questions across 8 subjects (15 questions each) per paper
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
  data/examData.js       Exam meta, section list, and the mockTests array (10 papers)
  data/tests/test3-10.js  Raw question sets for Mock Tests 3-10 (105 core + 15 CA each)
  utils/scoring.js        Scoring & section-wise breakdown logic (test-agnostic)
  components/
    HomeScreen.jsx         Candidate form, mock test picker, exam meta, start/instructions
    InstructionsModal.jsx  Rules & palette colour legend
    TestScreen.jsx         Timer, question view, controls
    QuestionPalette.jsx    Sidebar palette (1-120) with status tracking
    ResultScreen.jsx        Score summary, section breakdown, answer review
    ParticleField.jsx       Canvas ambient particle/node background (hero, results)
    MagneticButton.jsx      CTA wrapper: magnetic hover + click ripple
    CountUp.jsx             Animated count-up number
    RadialGauge.jsx         SVG glowing radial progress ring
  App.jsx                 Screen routing, selected test, and test state/timer
  main.jsx                App bootstrap
```

## Adding More Papers

`src/data/examData.js` exports a `mockTests` array — each entry has an `id`, `title`,
`difficulty`, `examName`, `description`, and a `questions` array built via
`buildQuestions(raw)`. Add a new `raw*` question set (15 per section, matching
`sections`) and push another entry onto `mockTests` to add a new paper; it will
automatically appear in the home screen's test picker.

## Next Upgrade

Swap the static question banks in `src/data/examData.js` for a full WBCS PYQ and
current-affairs question database (JSON/API-backed) for real exam preparation.
