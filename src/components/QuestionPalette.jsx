import React from 'react';
import { UserRound, Hash, X } from 'lucide-react';
import { sections, questionBank } from '../data/examData.js';

export function getStatus(id, answers, visited, marked) {
  const isAnswered = Boolean(answers[id]);
  const isMarked = marked.has(id);
  const isVisited = visited.has(id);
  if (isAnswered && isMarked) return 'answered-marked';
  if (isMarked) return 'marked';
  if (isAnswered) return 'answered';
  if (isVisited) return 'not-answered';
  return 'not-visited';
}

export default function QuestionPalette({
  candidate, answers, visited, marked, currentId, onJump, open, onClose,
}) {
  const counts = { 'not-visited': 0, 'not-answered': 0, answered: 0, marked: 0, 'answered-marked': 0 };
  questionBank.forEach((q) => {
    counts[getStatus(q.id, answers, visited, marked)] += 1;
  });
  const answeredTotal = counts.answered + counts['answered-marked'];
  const markedTotal = counts.marked + counts['answered-marked'];

  return (
    <aside className={`palette-sidebar ${open ? 'open' : ''}`}>
      <div className="palette-sidebar-inner">
        <div className="palette-mobile-head">
          <h3>Question Palette</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close palette">
            <X size={20} />
          </button>
        </div>

        <div className="candidate-mini">
          <div><UserRound size={15} /> <span>{candidate.name || 'Candidate'}</span></div>
          <div><Hash size={15} /> <span>{candidate.roll || '—'}</span></div>
        </div>

        <div className="status-summary">
          <div className="status-row"><i className="dot not-visited" /> Not Visited <b>{counts['not-visited']}</b></div>
          <div className="status-row"><i className="dot not-answered" /> Not Answered <b>{counts['not-answered']}</b></div>
          <div className="status-row"><i className="dot answered" /> Answered <b>{answeredTotal}</b></div>
          <div className="status-row"><i className="dot marked" /> Marked for Review <b>{markedTotal}</b></div>
        </div>

        <div className="palette-scroll">
          {sections.map((section) => (
            <div className="palette-section" key={section.id}>
              <p className="palette-section-title">{section.name}</p>
              <div className="palette-grid">
                {questionBank
                  .filter((q) => q.sectionId === section.id)
                  .map((q, idx) => {
                    const globalIndex = questionBank.findIndex((x) => x.id === q.id);
                    const status = getStatus(q.id, answers, visited, marked);
                    return (
                      <button
                        key={q.id}
                        className={`palette-btn ${status} ${currentId === q.id ? 'current' : ''}`}
                        onClick={() => onJump(globalIndex)}
                        title={`Question ${globalIndex + 1} — ${section.name}`}
                      >
                        {globalIndex + 1}
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
