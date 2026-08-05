import { examMeta, sections, questionBank } from '../data/examData.js';

export function calculateResult(answers) {
  let correct = 0;
  let wrong = 0;
  let unattempted = 0;

  const bySection = Object.fromEntries(
    sections.map((s) => [s.id, { name: s.name, correct: 0, wrong: 0, unattempted: 0, total: 0 }])
  );

  questionBank.forEach((q) => {
    const bucket = bySection[q.sectionId];
    bucket.total += 1;
    const given = answers[q.id];
    if (!given) {
      unattempted += 1;
      bucket.unattempted += 1;
    } else if (given === q.answer) {
      correct += 1;
      bucket.correct += 1;
    } else {
      wrong += 1;
      bucket.wrong += 1;
    }
  });

  const score = Number((correct * examMeta.marksPerQuestion - wrong * examMeta.negativeMarking).toFixed(2));
  const attempted = correct + wrong;

  return {
    correct,
    wrong,
    unattempted,
    attempted,
    score,
    accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
    percentage: Math.max(0, Math.round((score / examMeta.totalMarks) * 100)),
    bySection: Object.values(bySection),
  };
}
