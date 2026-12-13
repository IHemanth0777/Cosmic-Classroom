import { useCallback, useEffect, useMemo, useState } from 'react';
import { Achievement, CosmicProgress, SimulationId } from '../types/cosmic';

const STORAGE_KEY = 'cosmic_classroom_progress_v1';

const DEFAULT_PROGRESS: CosmicProgress = {
  completedLessons: [],
  completedSimulations: [],
  completedTimelineEvents: [],
  quizScores: {},
  totalQuestionsAnswered: 0,
  correctAnswers: 0,
  recentTopics: [
    { id: 'solar-system', title: 'Solar System Explorer', type: 'simulation', timestamp: Date.now() - 3600000 },
    { id: 'big-bang-inflation', title: 'Big Bang & Cosmic Inflation', type: 'timeline', timestamp: Date.now() - 1800000 },
  ],
};

function loadProgress(): CosmicProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<CosmicProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedSimulations: Array.isArray(parsed.completedSimulations) ? parsed.completedSimulations : [],
      completedTimelineEvents: Array.isArray(parsed.completedTimelineEvents) ? parsed.completedTimelineEvents : [],
      recentTopics: Array.isArray(parsed.recentTopics) ? parsed.recentTopics : DEFAULT_PROGRESS.recentTopics,
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useCosmicProgress() {
  const [progress, setProgress] = useState<CosmicProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const recordRecent = useCallback(
    (id: string, title: string, type: 'lesson' | 'simulation' | 'timeline') => {
      setProgress((prev) => {
        const filtered = prev.recentTopics.filter((item) => !(item.id === id && item.type === type));
        return {
          ...prev,
          recentTopics: [{ id, title, type, timestamp: Date.now() }, ...filtered].slice(0, 6),
        };
      });
    },
    [],
  );

  const completeLesson = useCallback((lessonId: string, title: string) => {
    setProgress((prev) => {
      const completedLessons = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];
      const filtered = prev.recentTopics.filter((item) => !(item.id === lessonId && item.type === 'lesson'));
      return {
        ...prev,
        completedLessons,
        recentTopics: [{ id: lessonId, title, type: 'lesson' as const, timestamp: Date.now() }, ...filtered].slice(0, 6),
      };
    });
  }, []);

  const completeSimulation = useCallback((simId: SimulationId, title: string) => {
    setProgress((prev) => {
      const completedSimulations = prev.completedSimulations.includes(simId)
        ? prev.completedSimulations
        : [...prev.completedSimulations, simId];
      const filtered = prev.recentTopics.filter((item) => !(item.id === simId && item.type === 'simulation'));
      return {
        ...prev,
        completedSimulations,
        recentTopics: [{ id: simId, title, type: 'simulation' as const, timestamp: Date.now() }, ...filtered].slice(0, 6),
      };
    });
  }, []);

  const completeTimelineEvent = useCallback((eventId: string, title: string) => {
    setProgress((prev) => {
      const completedTimelineEvents = prev.completedTimelineEvents.includes(eventId)
        ? prev.completedTimelineEvents
        : [...prev.completedTimelineEvents, eventId];
      const filtered = prev.recentTopics.filter((item) => !(item.id === eventId && item.type === 'timeline'));
      return {
        ...prev,
        completedTimelineEvents,
        recentTopics: [{ id: eventId, title, type: 'timeline' as const, timestamp: Date.now() }, ...filtered].slice(0, 6),
      };
    });
  }, []);

  const recordQuizAttempt = useCallback((quizKey: string, score: number, total: number, correctCount: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [quizKey]: Math.max(prev.quizScores[quizKey] ?? 0, score),
      },
      totalQuestionsAnswered: prev.totalQuestionsAnswered + total,
      correctAnswers: prev.correctAnswers + correctCount,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const achievements: Achievement[] = useMemo(
    () => [
      {
        id: 'first-lab',
        title: 'Virtual Astronomer',
        description: 'Run and complete your first interactive physics simulation.',
        unlocked: progress.completedSimulations.length >= 1,
      },
      {
        id: 'lab-master',
        title: 'Astrophysics Investigator',
        description: 'Explore 5 or more Virtual Labs in the laboratory.',
        unlocked: progress.completedSimulations.length >= 5,
      },
      {
        id: 'timeline-scholar',
        title: 'Cosmic Historian',
        description: 'Complete 4 knowledge checks across the Cosmic Timeline.',
        unlocked: progress.completedTimelineEvents.length >= 4,
      },
      {
        id: 'module-explorer',
        title: 'Orbital Cadet',
        description: 'Complete 3 astronomy domain lessons.',
        unlocked: progress.completedLessons.length >= 3,
      },
      {
        id: 'quiz-ace',
        title: 'Observatory Fellow',
        description: 'Answer 10 or more astronomy challenge questions.',
        unlocked: progress.totalQuestionsAnswered >= 10,
      },
    ],
    [progress],
  );

  return {
    progress,
    achievements,
    recordRecent,
    completeLesson,
    completeSimulation,
    completeTimelineEvent,
    recordQuizAttempt,
    resetProgress,
  };
}
