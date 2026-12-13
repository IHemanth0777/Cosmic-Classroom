import { ArrowRight, Award, BookOpen, Compass, FlaskConical, RotateCcw } from 'lucide-react';
import React from 'react';
import { LEARNING_MODULES } from '../data/modulesData';
import { SIMULATIONS_CATALOG } from '../data/simulationsData';
import { Achievement, CosmicProgress, NavSection, SimulationId } from '../types/cosmic';

interface ContinueLearningFooterProps {
  progress: CosmicProgress;
  achievements: Achievement[];
  onOpenSimulation: (id: SimulationId) => void;
  onOpenModule: (id: string) => void;
  onOpenTimelineEvent: (id: string) => void;
  onNavigate: (section: NavSection) => void;
  onResetProgress: () => void;
}

export const ContinueLearningFooter: React.FC<ContinueLearningFooterProps> = ({
  progress,
  achievements,
  onOpenSimulation,
  onOpenModule,
  onOpenTimelineEvent,
  onNavigate,
  onResetProgress,
}) => {
  const totalLessons = LEARNING_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
  const nextModules = LEARNING_MODULES.filter((m) =>
    m.lessons.some((l) => !progress.completedLessons.includes(l.id)),
  ).slice(0, 3);

  return (
    <>
      {/* SECTION 09 — CONTINUE LEARNING & ACHIEVEMENTS */}
      <section className="bg-[#080E1E] border-b border-slate-800/80 py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs text-[#5DEBFF]">
                SECTION 09 · PERSONAL OBSERVATORY LOG
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F7FF] sm:text-3xl">
                Continue Learning & Progress
              </h2>
            </div>
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070B18] px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Local Progress</span>
            </button>
          </div>

          {/* 4-Card Progress Summary */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-[#0B1428] p-4">
              <div className="text-xs text-slate-400">Domain Lessons Completed</div>
              <div className="mt-1 font-mono text-2xl font-bold text-[#5DEBFF]">
                {progress.completedLessons.length} / {totalLessons}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0B1428] p-4">
              <div className="text-xs text-slate-400">Virtual Labs Explored</div>
              <div className="mt-1 font-mono text-2xl font-bold text-[#438DFF]">
                {progress.completedSimulations.length} / {SIMULATIONS_CATALOG.length}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0B1428] p-4">
              <div className="text-xs text-slate-400">Timeline Epoch Checks</div>
              <div className="mt-1 font-mono text-2xl font-bold text-[#9A68FF]">
                {progress.completedTimelineEvents.length} / 12
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0B1428] p-4">
              <div className="text-xs text-slate-400">Knowledge Badges Earned</div>
              <div className="mt-1 font-mono text-2xl font-bold text-[#DB72D9]">
                {achievements.filter((a) => a.unlocked).length} / {achievements.length}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Recently Explored */}
            <div className="rounded-2xl cosmic-panel p-5">
              <h3 className="font-display text-sm font-semibold text-[#F3F7FF] mb-3">
                Recently Explored Topics
              </h3>
              <div className="space-y-2">
                {progress.recentTopics.map((item) => (
                  <button
                    key={`${item.type}-${item.id}`}
                    type="button"
                    onClick={() => {
                      if (item.type === 'simulation') onOpenSimulation(item.id as SimulationId);
                      else if (item.type === 'timeline') onOpenTimelineEvent(item.id);
                      else onNavigate('learn');
                    }}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-800 bg-[#070B18] px-3 py-2 text-left text-xs hover:border-[#5DEBFF]/45"
                  >
                    <span className="font-medium text-slate-200 truncate">{item.title}</span>
                    <span className="font-mono text-[10px] capitalize text-[#5DEBFF] ml-2 shrink-0">
                      {item.type}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Recommended Next Lessons */}
            <div className="rounded-2xl cosmic-panel p-5">
              <h3 className="font-display text-sm font-semibold text-[#F3F7FF] mb-3">
                Recommended Next Lessons
              </h3>
              <div className="space-y-2">
                {(nextModules.length > 0 ? nextModules : LEARNING_MODULES.slice(0, 3)).map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onOpenModule(mod.id)}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-800 bg-[#070B18] px-3 py-2 text-left text-xs hover:border-[#438DFF]/50"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <BookOpen className="h-3.5 w-3.5 text-[#438DFF] shrink-0" />
                      <span className="truncate text-slate-200">{mod.shortTitle}</span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onOpenSimulation('gravity')}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-800 bg-[#070B18] px-3 py-2 text-left text-xs hover:border-[#5DEBFF]/50"
                >
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-3.5 w-3.5 text-[#5DEBFF]" />
                    <span className="text-slate-200">Experiment in Gravity Playground</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                </button>
              </div>
            </div>

            {/* Knowledge Achievements */}
            <div className="rounded-2xl cosmic-panel p-5">
              <h3 className="font-display text-sm font-semibold text-[#F3F7FF] mb-3">
                Knowledge Achievements
              </h3>
              <div className="space-y-2">
                {achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className={`flex items-start gap-2.5 rounded-lg border p-2.5 text-xs ${
                      ach.unlocked
                        ? 'border-[#5DEBFF]/40 bg-[#5DEBFF]/10 text-[#F3F7FF]'
                        : 'border-slate-800 bg-[#070B18]/70 text-slate-400'
                    }`}
                  >
                    <Award
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        ach.unlocked ? 'text-[#5DEBFF]' : 'text-slate-600'
                      }`}
                    />
                    <div>
                      <div className="font-semibold">{ach.title}</div>
                      <div className="text-[11px] opacity-85">{ach.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN PLATFORM FOOTER */}
      <footer className="bg-[#050812] py-10 text-xs text-slate-400">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[#F3F7FF]">
              <Compass className="h-4 w-4 text-[#5DEBFF]" />
              <span>COSMIC CLASSROOM</span>
            </div>
            <p className="max-w-md text-xs text-slate-400">
              Interactive astronomy & astrophysics learning platform grounded in NASA, ESA, and modern observational cosmology principles.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            {(
              [
                ['home', 'Home'],
                ['timeline', 'Cosmic Timeline'],
                ['learn', '7 Learning Domains'],
                ['labs', '12 Virtual Labs'],
                ['universe3d', '3D Universe'],
                ['knowledge', 'Knowledge Hub'],
                ['quiz', 'Quiz & Challenges'],
              ] as [NavSection, string][]
            ).map(([sec, label]) => (
              <button
                key={sec}
                type="button"
                onClick={() => onNavigate(sec)}
                className="text-slate-300 hover:text-[#5DEBFF] transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
};
