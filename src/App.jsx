import React, { useEffect, useRef, useState } from 'react';
import HomeScreen from './components/HomeScreen.jsx';
import InstructionsModal from './components/InstructionsModal.jsx';
import TestScreen from './components/TestScreen.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import { examMeta, questionBank } from './data/examData.js';

const TOTAL_SECONDS = examMeta.totalTimeMinutes * 60;

export default function App() {
  const [screen, setScreen] = useState('home');
  const [showInstructions, setShowInstructions] = useState(false);
  const [candidate, setCandidate] = useState({ name: '', roll: '' });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [visited, setVisited] = useState(new Set());
  const [marked, setMarked] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    if (screen !== 'test') return undefined;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [screen]);

  useEffect(() => {
    if (screen === 'test' && timeLeft === 0) {
      setScreen('result');
    }
  }, [timeLeft, screen]);

  useEffect(() => {
    if (screen !== 'test') return;
    const currentId = questionBank[currentIndex].id;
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
          onStart={startTest}
          onShowInstructions={() => setShowInstructions(true)}
        />
      )}

      {screen === 'test' && (
        <TestScreen
          candidate={candidate}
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
        <ResultScreen candidate={candidate} answers={answers} onRestart={restartTest} />
      )}

      {showInstructions && <InstructionsModal onClose={() => setShowInstructions(false)} />}
    </>
  );
}
