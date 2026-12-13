import {
  Atom,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  FlaskConical,
  Globe2,
  Orbit,
  Sparkles,
  Sun,
} from 'lucide-react';
import React, { useState } from 'react';
import { LEARNING_MODULES } from '../data/modulesData';
import { ExplanationLevel, LearningModule, ModuleLesson, SimulationId } from '../types/cosmic';

interface LearningModulesSectionProps {
  selectedModuleId: string;
  onSelectModule: (id: string) => void;
  completedLessons: string[];
  onCompleteLesson: (lessonId: string, title: string) => void;
  onOpenSimulation: (simId: SimulationId) => void;
}

const MODULE_ICONS: Record<string, React.ReactNode> = {
  'module-01': <Orbit className="h-5 w-5" />,
  'module-02': <Sun className="h-5 w-5" />,
  'module-03': <Sparkles className="h-5 w-5" />,
  'module-04': <Atom className="h-5 w-5" />,
  'module-05': <Compass className="h-5 w-5" />,
  'module-06': <Eye className="h-5 w-5" />,
  'module-07': <Globe2 className="h-5 w-5" />,
};

export const LearningModulesSection: React.FC<LearningModulesSectionProps> = ({
  selectedModuleId,
  onSelectModule,
  completedLessons,
  onCompleteLesson,
  onOpenSimulation,
}) => {
  const activeModule: LearningModule =
    LEARNING_MODULES.find((m) => m.id === selectedModuleId) || LEARNING_MODULES[0];

  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [level, setLevel] = useState<ExplanationLevel>('beginner');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const activeLesson: ModuleLesson =
    activeModule.lessons[Math.min(selectedLessonIndex, activeModule.lessons.length - 1)];

  const userPick = answers[activeLesson.id];
  const lessonDone = completedLessons.includes(activeLesson.id);

  return (
    <section
      id="learning-domains"
      className="bg-[#080E1E] border-b border-slate-800/80 py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-xs text-[#5DEBFF]">
              SECTION 04 · SEVEN ASTRONOMY LEARNING DOMAINS
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F7FF] sm:text-3xl">
              Structured Astrophysics Curriculum
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              Follow the scientific method—Observe, Predict, Experiment, Visualize, Understand, and Test—across seven comprehensive modules tailored to Beginner, Intermediate, and Advanced depth.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400">
            {completedLessons.length} lessons completed
          </div>
        </div>

        {/* 7 Domain Selector Cards */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {LEARNING_MODULES.map((mod) => {
            const isSelected = mod.id === activeModule.id;
            const modCompleted = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  onSelectModule(mod.id);
                  setSelectedLessonIndex(0);
                }}
                className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-[#5DEBFF]/60 bg-[#151F34] shadow-[0_0_20px_rgba(93,235,255,0.14)]'
                    : 'border-slate-800/90 bg-[#0B1428]/90 hover:border-slate-700 hover:bg-[#101B33]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10"
                      style={{
                        backgroundColor: `${mod.accentColor}1A`,
                        color: mod.accentColor,
                      }}
                    >
                      {MODULE_ICONS[mod.id]}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {modCompleted}/{mod.lessons.length}
                    </span>
                  </div>
                  <div className="mt-3 font-mono text-[11px]" style={{ color: mod.accentColor }}>
                    {mod.number}
                  </div>
                  <h3 className="mt-0.5 font-display text-sm font-semibold text-[#F3F7FF] leading-snug">
                    {mod.shortTitle}
                  </h3>
                </div>
                <div className="mt-3 text-[11px] text-slate-400 line-clamp-2">
                  {mod.topics.slice(0, 3).join(' · ')}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Module Interactive Classroom Workspace */}
        <div className="mt-6 rounded-2xl cosmic-panel p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Module Overview, Topics & Lesson List */}
            <div className="lg:col-span-4 space-y-5 border-b border-slate-800/80 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
              <div>
                <div className="font-mono text-xs" style={{ color: activeModule.accentColor }}>
                  {activeModule.number}
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#F3F7FF]">
                  {activeModule.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {activeModule.subtitle}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-400 mb-2">Core Curriculum Topics</div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {activeModule.topics.map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: activeModule.accentColor }}
                      />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-400 mb-2">Interactive Lessons</div>
                <div className="space-y-2">
                  {activeModule.lessons.map((lesson, idx) => {
                    const isCurr = idx === selectedLessonIndex;
                    const done = completedLessons.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setSelectedLessonIndex(idx)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                          isCurr
                            ? 'border-[#5DEBFF]/50 bg-[#070B18] text-[#F3F7FF]'
                            : 'border-slate-800 bg-[#0B1428]/60 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="text-xs font-semibold truncate">{lesson.title}</div>
                          <div className="text-[11px] text-slate-400 font-mono">
                            {lesson.durationMin} min lesson
                          </div>
                        </div>
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        ) : (
                          <BookOpen className="h-4 w-4 text-slate-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenSimulation(activeModule.featuredSimulation)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#438DFF] to-[#9A68FF] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
              >
                <FlaskConical className="h-4 w-4" />
                <span>Launch Module Virtual Lab</span>
              </button>
            </div>

            {/* Right Column: Active Lesson Content + Level Switcher + Knowledge Check */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <div className="text-xs text-slate-400 font-mono">
                    {activeModule.shortTitle} · {activeLesson.durationMin} min
                  </div>
                  <h4 className="font-display text-xl font-semibold text-[#F3F7FF]">
                    {activeLesson.title}
                  </h4>
                </div>

                <div className="flex items-center rounded-lg border border-slate-800 bg-[#070B18] p-1 text-xs">
                  {(['beginner', 'intermediate', 'advanced'] as ExplanationLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevel(lvl)}
                      className={`rounded-md px-3 py-1.5 font-medium capitalize transition-colors ${
                        level === lvl
                          ? 'bg-[#5DEBFF]/20 text-[#5DEBFF]'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800/90 bg-[#070B18]/75 p-5">
                <div className="text-xs font-semibold text-[#5DEBFF] mb-2 capitalize">
                  {level} Explanation
                </div>
                <p className="text-sm leading-relaxed text-slate-200">
                  {activeLesson[level]}
                </p>

                {activeLesson.equations && activeLesson.equations.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-800/80 pt-3">
                    {activeLesson.equations.map((eq) => (
                      <div
                        key={eq}
                        className="rounded-lg border border-[#438DFF]/30 bg-[#0B1428] px-3 py-1.5 font-mono text-xs text-[#5DEBFF]"
                      >
                        {eq}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-800/80 bg-[#070B18]/60 p-4">
                  <div className="text-xs font-semibold text-[#9A68FF] mb-2">
                    Key Terminology
                  </div>
                  <dl className="space-y-2 text-xs">
                    {activeLesson.terminology.map((item) => (
                      <div key={item.term}>
                        <dt className="font-semibold text-[#F3F7FF]">{item.term}</dt>
                        <dd className="text-slate-400 leading-relaxed">{item.def}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rounded-xl border border-slate-800/80 bg-[#070B18]/60 p-4">
                  <div className="text-xs font-semibold text-[#DB72D9] mb-2">
                    Scientific Facts & Takeaways
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {activeLesson.facts.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                    {activeLesson.takeaways.map((tk) => (
                      <li key={tk} className="text-slate-200">
                        ✓ {tk}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#070B18]/85 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#5DEBFF]">
                    Lesson Knowledge Check
                  </span>
                  {lessonDone && (
                    <span className="text-xs font-medium text-emerald-400">
                      Lesson Completed
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#F3F7FF]">
                  {activeLesson.knowledgeCheck.question}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeLesson.knowledgeCheck.options.map((opt, idx) => {
                    const isCorrect = idx === activeLesson.knowledgeCheck.correctIndex;
                    const picked = userPick === idx;
                    const revealed = userPick !== undefined;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [activeLesson.id]: idx }));
                          if (isCorrect) {
                            onCompleteLesson(activeLesson.id, activeLesson.title);
                          }
                        }}
                        className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                          revealed && isCorrect
                            ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                            : revealed && picked && !isCorrect
                            ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                            : 'border-slate-800 bg-[#0B1428] text-slate-300 hover:border-[#5DEBFF]/40'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {userPick !== undefined && (
                  <p className="mt-2.5 text-xs text-slate-300">
                    {activeLesson.knowledgeCheck.explanation}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
