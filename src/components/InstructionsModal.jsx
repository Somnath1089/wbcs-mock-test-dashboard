import React from 'react';
import { X, CircleDot, CheckCircle2, HelpCircle, Bookmark, Circle } from 'lucide-react';
import { examMeta } from '../data/examData.js';

export default function InstructionsModal({ onClose }) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="instructions-title" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="instructions-title">General Instructions</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close instructions">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <ol className="instructions-list">
            <li>The test consists of <strong>{examMeta.totalQuestions} questions</strong> carrying a total of <strong>{examMeta.totalMarks} marks</strong>.</li>
            <li>Each question carries <strong>{examMeta.marksPerQuestion} mark</strong>. For every wrong answer, <strong>{examMeta.negativeMarking} marks</strong> will be deducted as negative marking.</li>
            <li>The total duration of the test is <strong>{examMeta.totalTimeMinutes} minutes</strong>. The test will auto-submit when the timer reaches zero.</li>
            <li>The Question Palette on the left displays the status of each question using colour codes.</li>
          </ol>

          <div className="legend-grid">
            <div className="legend-item">
              <span className="palette-swatch not-visited"><Circle size={14} /></span>
              <span>Not Visited — question has not been viewed yet</span>
            </div>
            <div className="legend-item">
              <span className="palette-swatch not-answered"><CircleDot size={14} /></span>
              <span>Not Answered — visited but no answer saved</span>
            </div>
            <div className="legend-item">
              <span className="palette-swatch answered"><CheckCircle2 size={14} /></span>
              <span>Answered — response has been saved</span>
            </div>
            <div className="legend-item">
              <span className="palette-swatch marked"><Bookmark size={14} /></span>
              <span>Marked for Review — flagged to revisit later</span>
            </div>
            <div className="legend-item">
              <span className="palette-swatch answered-marked"><HelpCircle size={14} /></span>
              <span>Answered &amp; Marked — saved, and flagged for review</span>
            </div>
          </div>

          <ol className="instructions-list" start="5">
            <li>Use <strong>Save &amp; Next</strong> to save your response and move to the next question.</li>
            <li>Use <strong>Mark for Review &amp; Next</strong> to flag a question for later revisiting.</li>
            <li>Use <strong>Clear Response</strong> to remove your selected answer for the current question.</li>
            <li>You may navigate directly to any question by clicking its number in the Question Palette.</li>
            <li>Click <strong>Submit Test</strong> at any time to end the test early, or it will auto-submit when time expires.</li>
          </ol>
        </div>

        <div className="modal-footer">
          <button className="btn primary" onClick={onClose}>I Understand, Close</button>
        </div>
      </div>
    </div>
  );
}
