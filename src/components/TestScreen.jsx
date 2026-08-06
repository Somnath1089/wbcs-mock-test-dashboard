import React from 'react';
import {
  Clock, LayoutGrid, ChevronLeft, ChevronRight, Bookmark, Eraser, Send,
} from 'lucide-react';
import { examMeta } from '../data/examData.js';
import QuestionPalette, { getStatus } from './QuestionPalette.jsx';
import RadialGauge from './RadialGauge.jsx';
import MagneticButton from './MagneticButton.jsx';

const TOTAL_SECONDS = examMeta.totalTimeMinutes * 60;

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function TestScreen({
  candidate, questions, currentIndex, setCurrentIndex, answers, setAnswers,
  visited, marked, setMarked, timeLeft, onSubmit, paletteOpen, setPaletteOpen,
}) {
  const question = questions[currentIndex];
  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(((currentIndex + 1) / total) * 100);
  const isLow = timeLeft <= 5 * 60;
  const isWarn = !isLow && timeLeft <= 15 * 60;
  const timePct = Math.max(0, Math.min(100, (timeLeft / TOTAL_SECONDS) * 100));
  const timerColors = isLow ? ['#fb7185', '#f43f5e'] : isWarn ? ['#fbbf24', '#fb923c'] : ['#10b981', '#38bdf8'];

  const goTo = (index) => {
    if (index < 0 || index >= total) return;
    setCurrentIndex(index);
    setPaletteOpen(false);
  };

  const selectOption = (option) => {
    setAnswers((prev) => ({ ...prev, [question.id]: option }));
  };

  const clearResponse = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });
  };

  const toggleMark = (advance) => {
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(question.id)) next.delete(question.id);
      else next.add(question.id);
      return next;
    });
    if (advance) goTo(currentIndex + 1);
  };

  const saveAndNext = () => goTo(currentIndex + 1);

  return (
    <div className="test-shell">
      <header className="test-topbar">
        <div className="topbar-left">
          <button className="icon-btn mobile-only" onClick={() => setPaletteOpen(true)} aria-label="Open question palette">
            <LayoutGrid size={20} />
          </button>
          <div className="topbar-question-info">
            <span className="topbar-section">{question.sectionName}</span>
            <span className="topbar-qnum">Question {currentIndex + 1} of {total}</span>
          </div>
        </div>

        <div className="topbar-progress">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <span>{answeredCount} / {total} answered</span>
        </div>

        <div className="timer-cluster">
          <div className="timer-ring-wrap">
            <RadialGauge value={timePct} size={38} strokeWidth={4} colors={timerColors} />
          </div>
          <div className={`timer-pill ${isLow ? 'low' : isWarn ? 'warn' : ''}`}>
            <Clock size={18} />
            <span>{formatTime(timeLeft)}</span>
          </div>
        </div>
      </header>

      <div className="test-bg-wash" aria-hidden="true" />

      <div className="test-body">
        <QuestionPalette
          candidate={candidate}
          questions={questions}
          answers={answers}
          visited={visited}
          marked={marked}
          currentId={question.id}
          onJump={goTo}
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
        />
        {paletteOpen && <div className="palette-backdrop" onClick={() => setPaletteOpen(false)} />}

        <main className="question-panel">
          <div className="question-card-main glass-card">
            <div className="question-card-head">
              <span className="q-badge">Q{currentIndex + 1}</span>
              <span className="q-marks">+{examMeta.marksPerQuestion} / -{examMeta.negativeMarking}</span>
            </div>
            <h2 className="question-text">{question.question}</h2>

            <div className="options-list">
              {question.options.map((option, i) => (
                <label
                  key={option}
                  className={`option-row ${answers[question.id] === option ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={question.id}
                    checked={answers[question.id] === option}
                    onChange={() => selectOption(option)}
                  />
                  <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                  <span className="option-text">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="test-controls">
            <div className="controls-left">
              <button className="btn ghost" onClick={() => goTo(currentIndex - 1)} disabled={currentIndex === 0}>
                <ChevronLeft size={18} /> Previous
              </button>
              <button className="btn ghost" onClick={() => goTo(currentIndex + 1)} disabled={currentIndex === total - 1}>
                Next <ChevronRight size={18} />
              </button>
            </div>
            <div className="controls-right">
              <button className="btn outline" onClick={clearResponse}>
                <Eraser size={16} /> Clear Response
              </button>
              <button className="btn purple" onClick={() => toggleMark(true)}>
                <Bookmark size={16} /> {marked.has(question.id) ? 'Unmark' : 'Mark for Review'} &amp; Next
              </button>
              <button className="btn primary" onClick={saveAndNext}>
                Save &amp; Next <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="submit-bar">
            <MagneticButton className="danger lg" onClick={onSubmit}>
              <Send size={18} /> Submit Test
            </MagneticButton>
          </div>
        </main>
      </div>
    </div>
  );
}
