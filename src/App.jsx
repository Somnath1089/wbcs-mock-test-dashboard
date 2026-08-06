import React, { useEffect, useRef, useState } from 'react';
import HomeScreen from './components/HomeScreen.jsx';
import InstructionsModal from './components/InstructionsModal.jsx';
import TestScreen from './components/TestScreen.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import { examMeta, mockTests } from './data/examData.js';

const TOTAL_SECONDS = examMeta.totalTimeMinutes * 60;

export default function App() {
  const [screen, setScreen] = useState('home');
  const [showInstructions, setShowInstructions] = useState(false);
  const [candidate, setCandidate] = useState({ name: '', roll: '' });
  const [selectedTestId, setSelectedTestId] = useState(mockTests[0].id);
  const activeTest = mockTests.find((t) => t.id === selectedTestId) || mockTests[0];
  const questions = activeTest.questions;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [visited, setVisited] = useState(new Set());
  const [marked, setMarked] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const timerRef = useRef(null);
  const endTimeRef = useRef(null);

  useEffect(() => {
    if (screen !== 'test') return undefined;
    const tick = () => {
      const remaining = Math.max(0, Math.round((endTimeRef.current - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining === 0) clearInterval(timerRef.current);
    };
    tick();
    timerRef.current = setInterval(tick, 1000);
    return () => clearInterval(timerRef.current);
  }, [screen]);

  useEffect(() => {
    if (screen === 'test' && timeLeft === 0) {
      setScreen('result');
    }
  }, [timeLeft, screen]);

  useEffect(() => {
    if (screen !== 'test') return;
    const currentId = questions[currentIndex].id;
    setVisited((prev) => {
      if (prev.has(currentId)) return prev;
      const next = new Set(prev);
      next.add(currentId);
      return next;
    });
  }, [currentIndex, screen]);

  const startTest = () => {
    setCurrentIndex(0);
    setAnswers({});
    setVisited(new Set());
    setMarked(new Set());
    endTimeRef.current = Date.now() + TOTAL_SECONDS * 1000;
    setTimeLeft(TOTAL_SECONDS);
    setScreen('test');
  };

  const submitTest = () => {
    clearInterval(timerRef.current);
    setScreen('result');
  };

  const restartTest = () => {
    setCandidate({ name: '', roll: '' });
    setAnswers({});
    setVisited(new Set());
    setMarked(new Set());
    setCurrentIndex(0);
    setTimeLeft(TOTAL_SECONDS);
    setScreen('home');
  };

  return (
    <>
      {screen === 'home' && (
        <HomeScreen
          candidate={candidate}
          setCandidate={setCandidate}
          mockTests={mockTests}
          selectedTestId={selectedTestId}
          setSelectedTestId={setSelectedTestId}
          onStart={startTest}
          onShowInstructions={() => setShowInstructions(true)}
        />
      )}

      {screen === 'test' && (
        <TestScreen
          candidate={candidate}
          questions={questions}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          answers={answers}
          setAnswers={setAnswers}
          visited={visited}
          marked={marked}
          setMarked={setMarked}
          timeLeft={timeLeft}
          onSubmit={submitTest}
          paletteOpen={paletteOpen}
          setPaletteOpen={setPaletteOpen}
        />
      )}

      {screen === 'result' && (
        <ResultScreen
          candidate={candidate}
          testTitle={`${activeTest.title} · ${activeTest.difficulty}`}
          questions={questions}
          answers={answers}
          onRestart={restartTest}
        />
      )}

      {showInstructions && <InstructionsModal onClose={() => setShowInstructions(false)} />}
    </>
  );
}
