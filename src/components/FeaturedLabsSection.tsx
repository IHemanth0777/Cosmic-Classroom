import { ArrowRight, CheckCircle2, FlaskConical } from 'lucide-react';
import React from 'react';
import { SIMULATIONS_CATALOG } from '../data/simulationsData';
import { SimulationId } from '../types/cosmic';

interface FeaturedLabsSectionProps {
  onOpenSimulation: (id: SimulationId) => void;
  completedSims: SimulationId[];
}

const LabThumbnailSVG: React.FC<{ id: SimulationId; accent: string }> = ({ id, accent }) => {
  switch (id) {
    case 'solar-system':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <ellipse cx="120" cy="60" rx="92" ry="34" fill="none" stroke="rgba(93,235,255,0.28)" />
          <ellipse cx="120" cy="60" rx="60" ry="22" fill="none" stroke="rgba(67,141,255,0.4)" />
          <ellipse cx="120" cy="60" rx="34" ry="12" fill="none" stroke="rgba(245,158,11,0.45)" />
          <circle cx="120" cy="60" r="12" fill="#FDB813" />
          <circle cx="178" cy="66" r="5" fill="#38BDF8" />
          <circle cx="52" cy="78" r="8" fill="#D9A773" />
        </svg>
      );
    case 'gravity':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <path d="M 20 35 Q 120 112 220 35" fill="none" stroke="rgba(93,235,255,0.35)" />
          <path d="M 30 55 Q 120 110 210 55" fill="none" stroke="rgba(67,141,255,0.35)" />
          <ellipse cx="120" cy="54" rx="75" ry="26" fill="none" stroke="#5DEBFF" strokeDasharray="4 3" />
          <circle cx="120" cy="54" r="10" fill="#FDB813" />
          <circle cx="190" cy="54" r="5" fill="#38BDF8" />
          <line x1="184" y1="54" x2="148" y2="54" stroke="#5DEBFF" strokeWidth="1.8" />
        </svg>
      );
    case 'stellar-evolution':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <circle cx="42" cy="60" r="12" fill="#9A68FF" opacity="0.45" />
          <circle cx="95" cy="60" r="9" fill="#FDE047" />
          <circle cx="152" cy="60" r="22" fill="#EF4444" opacity="0.85" />
          <circle cx="206" cy="60" r="6" fill="#E0F2FE" />
          <path d="M 56 60 L 82 60 M 108 60 L 126 60 M 176 60 L 196 60" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );
    case 'black-hole':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <ellipse cx="120" cy="60" rx="84" ry="20" fill="none" stroke="#F59E0B" strokeWidth="5" opacity="0.7" />
          <circle cx="120" cy="60" r="28" fill="none" stroke="#DB72D9" strokeWidth="2.5" opacity="0.65" />
          <circle cx="120" cy="60" r="18" fill="#03050A" stroke="#FDE047" strokeWidth="1.5" />
        </svg>
      );
    case 'galaxy-formation':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <ellipse cx="120" cy="60" rx="76" ry="28" fill="none" stroke="#9A68FF" strokeOpacity="0.5" strokeWidth="4" />
          <ellipse cx="120" cy="60" rx="48" ry="18" fill="none" stroke="#5DEBFF" strokeOpacity="0.45" strokeWidth="3" />
          <circle cx="120" cy="60" r="12" fill="#FFFBEB" />
          <circle cx="72" cy="52" r="2.5" fill="#DB72D9" />
          <circle cx="168" cy="68" r="2.5" fill="#5DEBFF" />
        </svg>
      );
    case 'big-bang':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <path d="M 28 60 Q 100 18 212 14 L 212 106 Q 100 102 28 60 Z" fill="rgba(154,104,255,0.22)" />
          <ellipse cx="110" cy="60" rx="10" ry="32" fill="none" stroke="#F59E0B" />
          <ellipse cx="165" cy="60" rx="12" ry="42" fill="none" stroke="#5DEBFF" />
          <circle cx="30" cy="60" r="7" fill="#FFFBEB" />
        </svg>
      );
    case 'exoplanets':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <circle cx="120" cy="40" r="20" fill="#FDB813" />
          <circle cx="126" cy="40" r="5" fill="#070B18" />
          <path d="M 24 85 L 92 85 L 106 102 L 134 102 L 148 85 L 216 85" fill="none" stroke="#34D399" strokeWidth="2" />
        </svg>
      );
    case 'spectroscopy':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <defs>
            <linearGradient id="specLab" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="25%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#22C55E" />
              <stop offset="75%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
          </defs>
          <rect x="24" y="38" width="192" height="44" rx="4" fill="url(#specLab)" opacity="0.85" />
          <line x1="65" y1="38" x2="65" y2="82" stroke="#070B18" strokeWidth="3" />
          <line x1="112" y1="38" x2="112" y2="82" stroke="#070B18" strokeWidth="2.5" />
          <line x1="178" y1="38" x2="178" y2="82" stroke="#070B18" strokeWidth="4" />
        </svg>
      );
    case 'eclipses':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <circle cx="42" cy="60" r="20" fill="#FDB813" />
          <polygon points="118,52 195,58 195,62 118,68" fill="rgba(2,6,23,0.9)" />
          <circle cx="118" cy="60" r="8" fill="#CBD5E1" />
          <circle cx="195" cy="60" r="14" fill="#38BDF8" />
        </svg>
      );
    case 'cosmic-scale':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <circle cx="120" cy="60" r="46" fill="none" stroke="rgba(93,235,255,0.25)" />
          <circle cx="120" cy="60" r="30" fill="none" stroke="rgba(67,141,255,0.4)" />
          <circle cx="120" cy="60" r="15" fill="none" stroke="rgba(154,104,255,0.55)" />
          <circle cx="120" cy="60" r="4" fill="#5DEBFF" />
        </svg>
      );
    case 'hr-diagram':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <path d="M 38 22 Q 112 60 198 98" fill="none" stroke="#5DEBFF" strokeWidth="2.5" />
          <path d="M 118 62 Q 160 40 198 28" fill="none" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="58" cy="30" r="4" fill="#60A5FA" />
          <circle cx="118" cy="62" r="4.5" fill="#FDE047" />
          <circle cx="188" cy="32" r="5.5" fill="#EF4444" />
        </svg>
      );
    case 'gravitational-lensing':
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <circle cx="120" cy="60" r="34" fill="none" stroke="#DB72D9" strokeWidth="3.5" strokeDasharray="34 10 24 10" />
          <circle cx="120" cy="60" r="12" fill="#FDE047" opacity="0.8" />
          <path d="M 24 44 Q 120 18 216 44" fill="none" stroke="rgba(93,235,255,0.4)" />
          <path d="M 24 76 Q 120 102 216 76" fill="none" stroke="rgba(93,235,255,0.4)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <circle cx="120" cy="60" r="24" stroke={accent} fill="none" />
        </svg>
      );
  }
};

export const FeaturedLabsSection: React.FC<FeaturedLabsSectionProps> = ({
  onOpenSimulation,
  completedSims,
}) => {
  return (
    <section
      id="virtual-labs-grid"
      className="bg-[#070B18] border-b border-slate-800/80 py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-xs text-[#5DEBFF]">
              SECTION 05 · TWELVE CORE INTERACTIVE SIMULATIONS
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F7FF] sm:text-3xl">
              Virtual Astrophysics Laboratory
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              Experiment directly with real-time physics engines, orbital mechanics, stellar evolution models, relativistic black holes, and spectroscopy instruments.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400">
            {completedSims.length} / {SIMULATIONS_CATALOG.length} labs explored
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SIMULATIONS_CATALOG.map((sim) => {
            const done = completedSims.includes(sim.id);
            return (
              <div
                key={sim.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B1428]/90 p-4 hover:border-[#5DEBFF]/45 transition-all"
              >
                <div>
                  {/* Visual Preview */}
                  <div className="relative h-32 w-full overflow-hidden rounded-xl border border-slate-800 bg-[#070B18]">
                    <LabThumbnailSVG id={sim.id} accent={sim.accentColor} />
                    {done && (
                      <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" /> Explored
                      </span>
                    )}
                  </div>

                  {/* Unboxed Metadata */}
                  <div className="mt-3.5 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                    <span style={{ color: sim.accentColor }}>{sim.code}</span>
                    <span>·</span>
                    <span>{sim.category}</span>
                    <span>·</span>
                    <span>{sim.difficulty}</span>
                  </div>

                  <h3 className="mt-1 font-display text-base font-semibold text-[#F3F7FF] group-hover:text-[#5DEBFF] transition-colors">
                    {sim.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {sim.shortExplanation}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenSimulation(sim.id)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#5DEBFF]/30 bg-[#151F34] px-3.5 py-2.5 text-xs font-semibold text-[#F3F7FF] group-hover:bg-[#5DEBFF] group-hover:text-[#070B18] transition-colors"
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Explore Simulation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
