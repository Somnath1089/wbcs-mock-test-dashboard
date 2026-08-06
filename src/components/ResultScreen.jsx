import React, { useState } from 'react';
import {
  Trophy, CheckCircle2, XCircle, MinusCircle, Target, RefreshCcw, ListChecks, ChevronDown,
} from 'lucide-react';
import { examMeta } from '../data/examData.js';
import { calculateResult } from '../utils/scoring.js';
import RadialGauge from './RadialGauge.jsx';
import CountUp from './CountUp.jsx';
import MagneticButton from './MagneticButton.jsx';

export default function ResultScreen({ candidate, testTitle, questions, answers, onRestart }) {
  const [showReview, setShowReview] = useState(false);
  const result = calculateResult(answers, questions);

  const stats = [
    { icon: Trophy, label: 'Final Score', node: <><CountUp value={result.score} decimals={2} /> / {examMeta.totalMarks}</>, tone: 'primary' },
    { icon: CheckCircle2, label: 'Correct', node: <CountUp value={result.correct} />, tone: 'success' },
    { icon: XCircle, label: 'Wrong', node: <CountUp value={result.wrong} />, tone: 'danger' },
    { icon: MinusCircle, label: 'Unattempted', node: <CountUp value={result.unattempted} />, tone: 'neutral' },
    { icon: Target, label: 'Accuracy', node: <><CountUp value={result.accuracy} />%</>, tone: 'purple' },
  ];

  return (
    <main className="result-shell">
      <div className="bg-orbs">
        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
      </div>

      <section className="result-hero glass-card">
        <div>
          <span className="eyebrow">{testTitle} · Completed</span>
          <h1>Result Summary</h1>
          <p>{candidate.name || 'Candidate'} · Roll No. {candidate.roll || '—'}</p>
        </div>
        <RadialGauge value={result.percentage} size={120} strokeWidth={11}>
          <strong><CountUp value={result.percentage} />%</strong>
          <span>Overall</span>
        </RadialGauge>
      </section>

      <section className="stats-grid">
        {stats.map(({ icon: Icon, label, node, tone }) => (
          <div className={`stat-card glass-card ${tone}`} key={label}>
            <Icon size={22} />
            <span>{label}</span>
            <strong>{node}</strong>
          </div>
        ))}
      </section>

      <section className="section-breakdown glass-card">
        <h2>Section-wise Performance</h2>
        <div className="breakdown-table">
          {result.bySection.map((s) => {
            const sectionScore = Number((s.correct * examMeta.marksPerQuestion - s.wrong * examMeta.negativeMarking).toFixed(2));
            const pct = (n) => (s.total ? (n / s.total) * 100 : 0);
            return (
              <div className="breakdown-row-wrap" key={s.name}>
                <div className="breakdown-row-top">
                  <span className="breakdown-name">{s.name}</span>
                  <span className="breakdown-score">{sectionScore}</span>
                </div>
                <div className="breakdown-bar">
                  <span className="breakdown-seg correct" style={{ width: `${pct(s.correct)}%` }} />
                  <span className="breakdown-seg wrong" style={{ width: `${pct(s.wrong)}%` }} />
                  <span className="breakdown-seg unattempted" style={{ width: `${pct(s.unattempted)}%` }} />
                </div>
                <div className="breakdown-legend">
                  <span><i className="correct" /> {s.correct} correct</span>
                  <span><i className="wrong" /> {s.wrong} wrong</span>
                  <span><i className="unattempted" /> {s.unattempted} unattempted</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="review-toggle-section">
        <button className="btn outline lg" onClick={() => setShowReview((v) => !v)}>
          <ListChecks size={18} /> {showReview ? 'Hide' : 'Review'} Answers
          <ChevronDown size={16} className={showReview ? 'rotated' : ''} />
        </button>

        {showReview && (
          <div className="review-list">
            {questions.map((q, idx) => {
              const given = answers[q.id];
              const isCorrect = given === q.answer;
              return (
                <article className={`review-card glass-card ${!given ? 'unattempted' : isCorrect ? 'correct' : 'wrong'}`} key={q.id}>
                  <div className="review-card-head">
                    <span>Q{idx + 1} · {q.sectionName}</span>
                    {!given ? (
                      <span className="review-tag neutral">Unattempted</span>
                    ) : isCorrect ? (
                      <span className="review-tag success">Correct</span>
                    ) : (
                      <span className="review-tag danger">Wrong</span>
                    )}
                  </div>
                  <p className="review-question">{q.question}</p>
                  <div className="review-answers">
                    <span>Your answer: <strong>{given || '—'}</strong></span>
                    <span>Correct answer: <strong>{q.answer}</strong></span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <div className="result-actions">
        <MagneticButton className="primary lg" onClick={onRestart}>
          <RefreshCcw size={18} /> Restart Test
        </MagneticButton>
      </div>
    </main>
  );
}
