import React, { useState } from 'react';
import {
  ListChecks, Award, MinusCircle, Timer, PlayCircle, Info,
  UserRound, Hash, GraduationCap, LayoutGrid, CheckCircle2, Gauge,
} from 'lucide-react';
import { examMeta, sections } from '../data/examData.js';
import ParticleField from './ParticleField.jsx';
import MagneticButton from './MagneticButton.jsx';
import CountUp from './CountUp.jsx';

const difficultyClass = {
  'Moderate to Difficult': 'difficulty-hard',
  'Easy to Moderate': 'difficulty-easy',
  'Moderate to Tough': 'difficulty-tough',
};

export default function HomeScreen({
  candidate, setCandidate, mockTests, selectedTestId, setSelectedTestId, onStart, onShowInstructions,
}) {
  const [touched, setTouched] = useState(false);
  const isValid = candidate.name.trim().length > 0 && candidate.roll.trim().length > 0;
  const activeTest = mockTests.find((t) => t.id === selectedTestId) || mockTests[0];

  const handleStart = () => {
    if (!isValid) {
      setTouched(true);
      return;
    }
    onStart();
  };

  const metaCards = [
    { icon: ListChecks, label: 'Total Questions', value: examMeta.totalQuestions, numeric: true },
    { icon: Award, label: 'Total Marks', value: examMeta.totalMarks, numeric: true },
    { icon: MinusCircle, label: 'Negative Marking', value: `-${examMeta.negativeMarking} / wrong`, numeric: false },
    { icon: Timer, label: 'Total Time', value: `${examMeta.totalTimeMinutes} Minutes`, numeric: false },
  ];

  return (
    <main className="home-shell">
      <div className="bg-orbs">
        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
        <div className="bg-orb orb-3" />
      </div>
      <div className="bg-grid" />
      <ParticleField density={65} />

      <div className="home-grid">
        <section className="exam-card glass-card">
          <div className="exam-card-header">
            <span className="eyebrow"><GraduationCap size={16} /> Competitive Examination Mock Test</span>
            <h1>{activeTest.title} <span className="gradient-text">— {activeTest.difficulty}</span></h1>
            <p className="exam-sub">
              A full-length, timed mock test replicating the WBCS / UPSC / SSC preliminary exam pattern —
              8 subjects, {examMeta.totalQuestions} questions, real-time palette tracking and instant results.
            </p>
          </div>

          <div className="test-picker">
            <span className="test-picker-label"><Gauge size={15} /> Choose Your Mock Test</span>
            <div className="test-picker-grid">
              {mockTests.map((test) => (
                <button
                  key={test.id}
                  type="button"
                  className={`test-option ${selectedTestId === test.id ? 'selected' : ''}`}
                  onClick={() => setSelectedTestId(test.id)}
                >
                  <div className="test-option-head">
                    <span className="test-option-title">{test.title}</span>
                    {selectedTestId === test.id && <CheckCircle2 size={18} />}
                  </div>
                  <span className={`difficulty-badge ${difficultyClass[test.difficulty] || ''}`}>{test.difficulty}</span>
                  <p>{test.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="candidate-form">
            <label className="field">
              <span><UserRound size={15} /> Candidate Name</span>
              <input
                type="text"
                placeholder="Enter your full name"
                value={candidate.name}
                onChange={(e) => setCandidate({ ...candidate, name: e.target.value })}
              />
              {touched && !candidate.name.trim() && <em className="field-error">Name is required</em>}
            </label>
            <label className="field">
              <span><Hash size={15} /> Roll Number</span>
              <input
                type="text"
                placeholder="Enter your roll number"
                value={candidate.roll}
                onChange={(e) => setCandidate({ ...candidate, roll: e.target.value })}
              />
              {touched && !candidate.roll.trim() && <em className="field-error">Roll number is required</em>}
            </label>
          </div>

          <div className="meta-grid">
            {metaCards.map(({ icon: Icon, label, value, numeric }) => (
              <div className="meta-card" key={label}>
                <Icon size={20} />
                <span>{label}</span>
                <strong>{numeric ? <CountUp value={value} /> : value}</strong>
              </div>
            ))}
          </div>

          <div className="home-actions">
            <MagneticButton className="primary lg" onClick={handleStart}>
              <PlayCircle size={20} /> Start Test
            </MagneticButton>
            <button className="btn secondary lg" onClick={onShowInstructions}>
              <Info size={20} /> Instructions
            </button>
          </div>
        </section>

        <aside className="section-card glass-card">
          <div className="section-card-title">
            <LayoutGrid size={18} />
            <h2>Question Distribution</h2>
          </div>
          <ul className="section-list">
            {sections.map((s, i) => (
              <li key={s.id}>
                <span className="section-index">{i + 1}</span>
                <span className="section-name">{s.name}</span>
                <span className="section-count">15 Q</span>
              </li>
            ))}
          </ul>
          <div className="section-total">
            <span>Total</span>
            <strong>{examMeta.totalQuestions} Questions · {examMeta.totalMarks} Marks</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}
