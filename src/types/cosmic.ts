export type NavSection =
  | 'home'
  | 'learn'
  | 'labs'
  | 'universe3d'
  | 'timeline'
  | 'knowledge'
  | 'quiz';

export type ExplanationLevel = 'beginner' | 'intermediate' | 'advanced';

export type SimulationId =
  | 'solar-system'
  | 'gravity'
  | 'stellar-evolution'
  | 'black-hole'
  | 'galaxy-formation'
  | 'big-bang'
  | 'exoplanets'
  | 'spectroscopy'
  | 'eclipses'
  | 'cosmic-scale'
  | 'hr-diagram'
  | 'gravitational-lensing';

export type UniverseScaleId =
  | 'solar-system'
  | 'stars'
  | 'nebulae'
  | 'milky-way'
  | 'galaxies'
  | 'clusters'
  | 'observable-universe';

export interface KnowledgeCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TimelineEvent {
  id: string;
  order: number;
  shortTitle: string;
  title: string;
  cosmicTime: string;
  timeAgoLabel: string;
  temperature: string;
  expansionNote: string;
  markerColor: string;
  beginnerExplanation: string;
  scientificExplanation: string;
  physicalProcesses: string[];
  concepts: string[];
  evidence: string[];
  equations: { label: string; formula: string; note: string }[];
  discoveries: string[];
  unansweredQuestions: string[];
  keyTakeaways: string[];
  relatedSimulation: SimulationId;
  visualType:
    | 'big-bang'
    | 'particles'
    | 'nucleosynthesis'
    | 'cmb'
    | 'dark-ages'
    | 'first-stars'
    | 'first-galaxies'
    | 'galaxy-evolution'
    | 'milky-way'
    | 'solar-system'
    | 'earth'
    | 'modern';
  knowledgeCheck: KnowledgeCheckQuestion;
}

export interface ModuleLesson {
  id: string;
  title: string;
  durationMin: number;
  summary: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  equations?: string[];
  facts: string[];
  terminology: { term: string; def: string }[];
  takeaways: string[];
  relatedSimulation?: SimulationId;
  knowledgeCheck: KnowledgeCheckQuestion;
}

export interface LearningModule {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accentColor: string;
  topics: string[];
  featuredSimulation: SimulationId;
  lessons: ModuleLesson[];
}

export interface SimulationMeta {
  id: SimulationId;
  code: string;
  name: string;
  shortName: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  shortExplanation: string;
  experimentInstructions: string[];
  predictionChallenge: {
    prompt: string;
    answer: string;
  };
  learningOutcomes: string[];
  scienceNote: string;
  modelDistinction: string;
  accentColor: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'Article' | 'Discovery' | 'Mission' | 'Dataset';
  level: ExplanationLevel;
  readTime: string;
  source: string;
  summary: string;
  body: string[];
  keyData?: { label: string; value: string }[];
}

export interface GlossaryEntry {
  term: string;
  category: string;
  definition: string;
  formula?: string;
}

export interface QuizQuestion {
  id: string;
  category: 'daily' | 'physics' | 'planet-id' | 'galaxy-id' | 'constellation' | 'simulation';
  topic: string;
  difficulty: ExplanationLevel;
  prompt: string;
  visualHint?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface CosmicProgress {
  completedLessons: string[];
  completedSimulations: SimulationId[];
  completedTimelineEvents: string[];
  quizScores: Record<string, number>;
  totalQuestionsAnswered: number;
  correctAnswers: number;
  recentTopics: { id: string; title: string; type: 'lesson' | 'simulation' | 'timeline'; timestamp: number }[];
}
