import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Info,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import React, { useState } from 'react';
import { SIMULATIONS_CATALOG } from '../data/simulationsData';
import { SimulationId, SimulationMeta } from '../types/cosmic';

interface SimulationShellProps {
  meta: SimulationMeta;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  topMetrics: { label: string; value: string }[];
  leftControls: React.ReactNode;
  centerStage: React.ReactNode;
  rightTelemetry: React.ReactNode;
  bottomTimeline?: React.ReactNode;
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

export const SimulationShell: React.FC<SimulationShellProps> = ({
  meta,
  isPlaying,
  onTogglePlay,
  onReset,
  topMetrics,
  leftControls,
  centerStage,
  rightTelemetry,
  bottomTimeline,
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const [mobilePanel, setMobilePanel] = useState<'canvas' | 'controls' | 'telemetry' | 'guide'>('canvas');
  const [showAnswer, setShowAnswer] = useState(false);

  const relatedSims = SIMULATIONS_CATALOG.filter((s) => s.id !== meta.id).slice(0, 4);

  return (
    <div className="bg-[#070B18] text-[#F3F7FF]">
      {/* TOP TELEMETRY BAR (matches reference Simulation screenshots) */}
      <div className="border-b border-slate-800/90 bg-[#0B1428]/95">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#070B18] px-2.5 py-1.5 text-xs text-slate-300 hover:border-[#5DEBFF]/50 hover:text-white shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">All Labs</span>
              </button>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span style={{ color: meta.accentColor }}>{meta.code}</span>
                <span className="text-slate-500">·</span>
                <span className="text-slate-400">{meta.category}</span>
                <span className="text-slate-500">·</span>
                <span className={isPlaying ? 'text-emerald-400' : 'text-amber-400'}>
                  {isPlaying ? 'Running' : 'Paused'}
                </span>
              </div>
              <h2 className="font-display text-base font-bold text-[#F3F7FF] sm:text-lg truncate">
                {meta.name}
              </h2>
            </div>
          </div>

          {/* Live Physical Telemetry Pills (unboxed tabular monospace) */}
          <div className="hidden lg:flex items-center gap-5 rounded-xl border border-slate-800 bg-[#070B18]/80 px-4 py-1.5">
            {topMetrics.map((m) => (
              <div key={m.label} className="text-left">
                <div className="text-[10px] text-slate-400">{m.label}</div>
                <div className="font-mono text-xs font-semibold text-[#5DEBFF]">{m.value}</div>
              </div>
            ))}
          </div>

          {/* Primary Simulation Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#438DFF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#5DEBFF] hover:text-[#070B18] transition-colors whitespace-nowrap"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#070B18] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#5DEBFF]/50 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={onMarkCompleted}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isCompleted
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-slate-700 bg-[#070B18] text-slate-300 hover:border-[#5DEBFF]/50'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isCompleted ? 'Completed' : 'Complete Lab'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Panel Switcher */}
        <div className="flex lg:hidden border-t border-slate-800/80 px-4 py-2 gap-1.5 overflow-x-auto">
          {(
            [
              ['canvas', 'Viewport'],
              ['controls', 'Controls'],
              ['telemetry', 'Telemetry'],
              ['guide', 'Experiment Guide'],
            ] as const
          ).map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMobilePanel(tab)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                mobilePanel === tab
                  ? 'bg-[#5DEBFF]/20 text-[#5DEBFF]'
                  : 'bg-[#070B18] text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* THREE-PANEL SIMULATION WORKSPACE */}
      <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* LEFT PANEL — CONTROLS & PARAMETERS */}
          <aside
            className={`lg:col-span-3 rounded-2xl cosmic-panel-solid p-4 space-y-4 ${
              mobilePanel === 'controls' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="border-b border-slate-800 pb-2">
              <div className="font-mono text-[11px] text-[#5DEBFF]">SIMULATION CONTROLS</div>
              <div className="text-xs text-slate-400 mt-0.5">Adjust parameters in real time</div>
            </div>
            {leftControls}
          </aside>

          {/* CENTER STAGE — SCIENTIFIC VISUALIZATION + GUIDE */}
          <main
            className={`lg:col-span-6 space-y-4 ${
              mobilePanel === 'canvas' || mobilePanel === 'guide' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className={mobilePanel === 'guide' ? 'hidden lg:block' : 'block'}>
              <div className="rounded-2xl border border-slate-800 bg-[#050812] overflow-hidden relative">
                {centerStage}
              </div>

              {bottomTimeline && (
                <div className="mt-3 rounded-xl cosmic-panel-solid px-4 py-3">
                  {bottomTimeline}
                </div>
              )}
            </div>

            {/* Experiment Guide, Prediction Challenge & Scientific Accuracy Notice */}
            <div
              className={`rounded-2xl cosmic-panel-solid p-4 space-y-4 ${
                mobilePanel === 'guide' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5DEBFF] mb-1.5">
                    <Info className="h-3.5 w-3.5" />
                    <span>Experiment Instructions</span>
                  </div>
                  <ol className="space-y-1 text-xs text-slate-300 list-decimal list-inside">
                    {meta.experimentInstructions.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#DB72D9] mb-1">
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>Prediction Challenge</span>
                  </div>
                  <p className="text-xs text-slate-200">{meta.predictionChallenge.prompt}</p>
                  <button
                    type="button"
                    onClick={() => setShowAnswer((s) => !s)}
                    className="mt-2 text-[11px] font-medium text-[#5DEBFF] hover:underline"
                  >
                    {showAnswer ? 'Hide Scientific Answer' : 'Reveal Scientific Answer'}
                  </button>
                  {showAnswer && (
                    <p className="mt-1.5 text-xs text-emerald-300 leading-relaxed">
                      {meta.predictionChallenge.answer}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-2.5 text-[11px] text-slate-400">
                <span>
                  <strong className="text-slate-300">Model Note:</strong> {meta.modelDistinction}
                </span>
                <span className="font-mono text-[#5DEBFF]">{meta.scienceNote}</span>
              </div>
            </div>
          </main>

          {/* RIGHT PANEL — TELEMETRY, GRAPHS & RELATED LABS */}
          <aside
            className={`lg:col-span-3 space-y-4 ${
              mobilePanel === 'telemetry' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="rounded-2xl cosmic-panel-solid p-4 space-y-4">
              <div className="border-b border-slate-800 pb-2">
                <div className="font-mono text-[11px] text-[#5DEBFF]">REAL-TIME PHYSICS & TELEMETRY</div>
                <div className="text-xs text-slate-400 mt-0.5">Live computed values & models</div>
              </div>
              {rightTelemetry}
            </div>

            <div className="rounded-2xl cosmic-panel-solid p-4">
              <div className="font-mono text-[11px] text-[#9A68FF] mb-2.5">
                RELATED SIMULATIONS
              </div>
              <div className="grid grid-cols-1 gap-2">
                {relatedSims.map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    onClick={() => onSwitchSimulation(sim.id)}
                    className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#070B18] px-3 py-2 text-left hover:border-[#5DEBFF]/45 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F3F7FF] truncate">
                        {sim.shortName}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">{sim.category}</div>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
