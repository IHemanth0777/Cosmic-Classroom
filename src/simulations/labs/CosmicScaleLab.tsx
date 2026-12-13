import React, { useState } from 'react';
import { SIMULATIONS_CATALOG } from '../../data/simulationsData';
import { SimulationId } from '../../types/cosmic';
import { SimulationShell } from '../SimulationShell';

interface LabProps {
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

const SCALE_STOPS = [
  { exp: 0, name: 'Human Scale', span: '1.7 meters', lightTime: '5.7 nanoseconds', desc: 'Everyday terrestrial biology and laboratory instruments.', color: '#5DEBFF' },
  { exp: 7, name: 'Planet Earth', span: '12,742 km (1.27 × 10⁷ m)', lightTime: '42.5 milliseconds', desc: 'Our rocky ocean world and its thin protective atmosphere.', color: '#38BDF8' },
  { exp: 13, name: 'Solar System', span: '~9 × 10¹² m (~60 AU)', lightTime: '8.3 hours across', desc: 'Sun, eight planets, Asteroid Belt, and Kuiper Belt.', color: '#FDB813' },
  { exp: 17, name: 'Solar Neighborhood', span: '~30 light-years (3 × 10¹⁷ m)', lightTime: '30 years', desc: 'Nearby stars including Alpha Centauri (4.24 ly) and Sirius.', color: '#F59E0B' },
  { exp: 21, name: 'Milky Way Galaxy', span: '~100,000 light-years (10²¹ m)', lightTime: '100,000 years', desc: 'Barred spiral galaxy of 100–400 billion stars; Sun sits in Orion Spur.', color: '#9A68FF' },
  { exp: 23, name: 'Local Group', span: '~10 million light-years (10²³ m)', lightTime: '10 million years', desc: 'Milky Way, Andromeda (M31), Triangulum, and 50+ dwarf galaxies.', color: '#DB72D9' },
  { exp: 24, name: 'Galaxy Clusters (Laniakea)', span: '~520 million light-years (5 × 10²⁴ m)', lightTime: '520 million years', desc: 'Virgo Cluster and vast gravitational supercluster basins.', color: '#438DFF' },
  { exp: 27, name: 'Observable Universe', span: '~93 billion light-years (8.8 × 10²⁶ m)', lightTime: 'Cosmic Horizon', desc: 'Cosmic web of filaments and voids spanning all light reachable since the Big Bang.', color: '#5DEBFF' },
];

export const CosmicScaleLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'cosmic-scale')!;
  const [logExp, setLogExp] = useState(13);
  const [isPlaying, setIsPlaying] = useState(false);

  const nearestStop = SCALE_STOPS.reduce((prev, curr) =>
    Math.abs(curr.exp - logExp) < Math.abs(prev.exp - logExp) ? curr : prev,
  );

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setLogExp(13)}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Scale Order', value: `10^${logExp} meters` },
        { label: 'Cosmic Domain', value: nearestStop.name },
        { label: 'Physical Span', value: nearestStop.span },
        { label: 'Light-Travel Time', value: nearestStop.lightTime },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Logarithmic Scale (10ⁿ m)</span>
              <span className="font-mono text-[#5DEBFF]">10^{logExp} m</span>
            </div>
            <input
              type="range"
              min={0}
              max={27}
              step={1}
              value={logExp}
              onChange={(e) => setLogExp(parseInt(e.target.value, 10))}
              className="cosmic-slider"
            />
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-300">Jump to Benchmark Scale</div>
            {SCALE_STOPS.map((st) => (
              <button
                key={st.name}
                type="button"
                onClick={() => setLogExp(st.exp)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-1.5 text-left text-xs ${
                  nearestStop.name === st.name
                    ? 'border-[#5DEBFF] bg-[#5DEBFF]/15 text-[#5DEBFF]'
                    : 'border-slate-800 bg-[#070B18] text-slate-300 hover:border-slate-700'
                }`}
              >
                <span>{st.name}</span>
                <span className="font-mono text-[10px] text-slate-400">10^{st.exp} m</span>
              </button>
            ))}
          </div>
        </div>
      }
      centerStage={
        <div className="flex h-[400px] flex-col items-center justify-center p-6 bg-[#050812]">
          <svg viewBox="0 0 360 260" className="w-full h-64">
            {SCALE_STOPS.map((st, idx) => {
              const diff = st.exp - logExp;
              const radius = Math.max(4, Math.min(130, 56 + diff * 14));
              const opacity = Math.max(0.08, 1 - Math.abs(diff) * 0.16);
              return (
                <circle
                  key={st.name}
                  cx="180"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke={st.color}
                  strokeWidth={idx === SCALE_STOPS.indexOf(nearestStop) ? 2.5 : 1}
                  opacity={opacity}
                />
              );
            })}
            <circle cx="180" cy="130" r="14" fill={nearestStop.color} opacity="0.28" />
            <circle cx="180" cy="130" r="5" fill={nearestStop.color} />
            <text x="180" y="246" textAnchor="middle" fill="#5DEBFF" fontSize="12" fontFamily="monospace">
              10^{logExp} m · {nearestStop.name}
            </text>
          </svg>
          <p className="mt-2 max-w-md text-center text-xs text-slate-300">{nearestStop.desc}</p>
        </div>
      }
      rightTelemetry={
        <div className="space-y-3 text-xs">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3">
            <div className="text-slate-400">Light-Travel Benchmark</div>
            <div className="font-mono text-base font-semibold text-[#5DEBFF] mt-1">
              {nearestStop.lightTime}
            </div>
            <div className="mt-1 text-slate-400">Span: {nearestStop.span}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-slate-300 leading-relaxed">
            Each increment of +1 on this slider multiplies spatial distance by <span className="font-mono text-[#5DEBFF]">10×</span>. Jumping from Earth (10⁷ m) to the Observable Universe (10²⁷ m) spans 20 orders of magnitude.
          </div>
        </div>
      }
    />
  );
};
