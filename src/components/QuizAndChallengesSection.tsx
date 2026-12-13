import { Award, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/knowledgeAndQuizzesData';
import { QuizQuestion } from '../types/cosmic';

interface QuizAndChallengesSectionProps {
  quizScores: Record<string, number>;
  totalAnswered: number;
  correctAnswers: number;
  onRecordAttempt: (quizKey: string, score: number, total: number, correctCount: number) => void;
}

type QuizCategoryFilter = 'all' | QuizQuestion['category'];

const CHALLENGE_TABS: { id: QuizCategoryFilter; label: string }[] = [
  { id: 'all', label: 'Daily & All Challenges' },
  { id: 'daily', label: 'Daily Astronomy Quiz' },
  { id: 'physics', label: 'Physics & Cosmology' },
  { id: 'planet-id', label: 'Identify the Planet' },
  { id: 'galaxy-id', label: 'Galaxy Identification' },
  { id: 'constellation', label: 'Constellation Challenge' },
  { id: 'simulation', label: 'Simulation Challenges' },
];

export const QuizAndChallengesSection: React.FC<QuizAndChallengesSectionProps> = ({
  quizScores,
  totalAnswered,
  correctAnswers,
  onRecordAttempt,
}) => {
  const [category, setCategory] = useState<QuizCategoryFilter>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionAnswered, setSessionAnswered] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(
    () =>
      category === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.category === category),
    [category],
  );

  const currentQ = questions[Math.min(currentIdx, questions.length - 1)];

  const handleCategoryChange = (cat: QuizCategoryFilter) => {
    setCategory(cat);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSessionCorrect(0);
    setSessionAnswered(0);
    setFinished(false);
  };

  const handleAnswer = (optIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    const isRight = optIdx === currentQ.correctIndex;
    const nextCorrect = sessionCorrect + (isRight ? 1 : 0);
    const nextAnswered = sessionAnswered + 1;
    setSessionCorrect(nextCorrect);
    setSessionAnswered(nextAnswered);

    if (currentIdx === questions.length - 1) {
      const pct = Math.round((nextCorrect / questions.length) * 100);
      onRecordAttempt(category, pct, questions.length, nextCorrect);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSessionCorrect(0);
    setSessionAnswered(0);
    setFinished(false);
  };

  const accuracyPct =
    totalAnswered > 0 ? Math.round((correctAnswers / totalAnswered) * 100) : 0;

  return (
    <section
      id="quiz-challenges"
      className="bg-[#070B18] border-b border-slate-800/80 py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-xs text-[#DB72D9]">
              SECTION 08 · INTERACTIVE OBSERVATORY ASSESSMENT
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F7FF] sm:text-3xl">
              Astronomy Quiz & Visual Challenges
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              Test your mastery of planetary science, galaxy classification, constellations, astrophysics equations, and simulation concepts with instant feedback.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-[#0B1428] px-4 py-2.5 text-xs font-mono">
            <div>
              <span className="text-slate-400">Answered: </span>
              <span className="text-[#5DEBFF]">{totalAnswered}</span>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-slate-400">Accuracy: </span>
              <span className="text-emerald-400">{accuracyPct}%</span>
            </div>
            {quizScores[category] !== undefined && (
              <>
                <span className="text-slate-700">|</span>
                <div>
                  <span className="text-slate-400">Best: </span>
                  <span className="text-[#DB72D9]">{quizScores[category]}%</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CHALLENGE_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleCategoryChange(t.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                category === t.id
                  ? 'border-[#5DEBFF] bg-[#5DEBFF]/15 text-[#5DEBFF]'
                  : 'border-slate-800 bg-[#0B1428] text-slate-300 hover:border-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Interactive Quiz Card */}
        <div className="mt-6 rounded-2xl cosmic-panel p-6 sm:p-8 max-w-4xl">
          {finished ? (
            <div className="text-center py-6 space-y-4">
              <Award className="mx-auto h-12 w-12 text-[#5DEBFF]" />
              <h3 className="font-display text-2xl font-bold text-[#F3F7FF]">
                Challenge Complete
              </h3>
              <p className="font-mono text-lg text-[#5DEBFF]">
                Score: {sessionCorrect} / {questions.length} (
                {Math.round((sessionCorrect / questions.length) * 100)}%)
              </p>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Your progress and scores have been saved locally. Try another challenge mode or revisit a virtual simulation lab to sharpen your intuition.
              </p>
              <button
                type="button"
                onClick={restartQuiz}
                className="inline-flex items-center gap-2 rounded-xl bg-[#438DFF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5DEBFF] hover:text-[#070B18] transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Retry Challenge</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs font-mono">
                <div className="flex items-center gap-2 text-[#5DEBFF]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{currentQ.topic}</span>
                  <span className="text-slate-600">·</span>
                  <span className="capitalize text-slate-400">{currentQ.difficulty}</span>
                </div>
                <span className="text-slate-400">
                  Question {currentIdx + 1} of {questions.length}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-[#F3F7FF] leading-snug">
                  {currentQ.prompt}
                </h3>
                {currentQ.visualHint && (
                  <p className="mt-2 rounded-lg border border-slate-800 bg-[#070B18] px-3 py-2 font-mono text-xs text-[#9A68FF]">
                    Observational Cue: {currentQ.visualHint}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQ.options.map((opt, idx) => {
                  const answered = selectedOption !== null;
                  const isCorrect = idx === currentQ.correctIndex;
                  const isSelected = idx === selectedOption;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswer(idx)}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                        answered && isCorrect
                          ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-200'
                          : answered && isSelected && !isCorrect
                          ? 'border-rose-500/70 bg-rose-500/15 text-rose-200'
                          : 'border-slate-800 bg-[#0B1428] text-slate-200 hover:border-[#5DEBFF]/50'
                      }`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                      {answered && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B18] p-4">
                  <div className="text-xs text-slate-300 leading-relaxed">
                    <span
                      className={`font-semibold mr-1.5 ${
                        selectedOption === currentQ.correctIndex
                          ? 'text-emerald-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {selectedOption === currentQ.correctIndex ? 'Correct:' : 'Scientific Explanation:'}
                    </span>
                    {currentQ.explanation}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-lg bg-[#5DEBFF] px-4 py-2 text-xs font-semibold text-[#070B18] hover:brightness-110 whitespace-nowrap shrink-0"
                  >
                    {currentIdx < questions.length - 1 ? 'Next Question' : 'Finish Challenge'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
