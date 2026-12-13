import React, { useEffect, useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { SIMULATIONS_CATALOG } from '../../data/simulationsData';
import { SimulationId } from '../../types/cosmic';
import { SimulationShell } from '../SimulationShell';

interface LabProps {
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

const STAGES = [
  { id: 0, label: 'Molecular Cloud', desc: 'Cold hydrogen-helium cloud collapses under self-gravity.' },
  { id: 1, label: 'Protostar', desc: 'Gravitational contraction heats the core toward fusion.' },
  { id: 2, label: 'Main Sequence', desc: 'Core fuses hydrogen into helium in hydrostatic equilibrium.' },
  { id: 3, label: 'Red Giant / Supergiant', desc: 'Core hydrogen exhausted; outer envelope expands dramatically.' },
  { id: 4, label: 'Final Stellar Remnant', desc: 'Outcome depends strongly on initial stellar mass.' },
];

export const StellarEvolutionLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'stellar-evolution')!;
  const [mass, setMass] = useState(1.0);
  const [stageIdx, setStageIdx] = useState(2);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % STAGES.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const remnant =
    mass < 8
      ? 'Planetary Nebula + White Dwarf'
      : mass < 20
      ? 'Core-Collapse Supernova + Neutron Star'
      : 'Core-Collapse Supernova + Black Hole';

  const msLifetimeGyr = 10 * Math.pow(mass, -2.5);
  const msLifetimeStr =
    msLifetimeGyr >= 1
      ? `${msLifetimeGyr.toFixed(1)} Gyr`
      : `${(msLifetimeGyr * 1000).toFixed(0)} Myr`;

  const starColor =
    stageIdx === 0
      ? '#9A68FF'
      : stageIdx === 1
      ? '#F59E0B'
      : stageIdx === 2
      ? mass > 8
        ? '#60A5FA'
        : mass > 1.5
        ? '#F8FAFC'
        : mass > 0.7
        ? '#FDE047'
        : '#FB7185'
      : stageIdx === 3
      ? '#EF4444'
      : mass < 8
      ? '#E0F2FE'
      : mass < 20
      ? '#5DEBFF'
      : '#090D16';

  const visualRadius =
    stageIdx === 0
      ? 68
      : stageIdx === 1
      ? 36
      : stageIdx === 2
      ? Math.min(58, 22 + mass * 1.4)
      : stageIdx === 3
      ? Math.min(115, 74 + mass * 1.6)
      : mass < 8
      ? 14
      : mass < 20
      ? 9
      : 16;

  const tempK =
    stageIdx === 0
      ? 25
      : stageIdx === 1
      ? 3200
      : stageIdx === 2
      ? Math.round(5770 * Math.pow(mass, 0.55))
      : stageIdx === 3
      ? 3400
      : mass < 8
      ? 28000
      : mass < 20
      ? 600000
      : 0;

  const comparisonChart = [
    { label: '0.5 M☉', lifeMyr: Math.round(10000 * Math.pow(0.5, -2.5)) },
    { label: '1.0 M☉', lifeMyr: 10000 },
    { label: '3.0 M☉', lifeMyr: Math.round(10000 * Math.pow(3, -2.5)) },
    { label: '10 M☉', lifeMyr: Math.round(10000 * Math.pow(10, -2.5)) },
  ];

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setMass(1.0);
        setStageIdx(2);
        setIsPlaying(false);
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Initial Mass', value: `${mass.toFixed(1)} M☉` },
        { label: 'Current Stage', value: STAGES[stageIdx].label },
        { label: 'Surface Temp', value: tempK > 0 ? `${tempK.toLocaleString()} K` : 'Event Horizon' },
        { label: 'Main Sequence Life', value: msLifetimeStr },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Initial Stellar Mass</span>
              <span className="font-mono text-[#5DEBFF]">{mass.toFixed(1)} M☉</span>
            </div>
            <input
              type="range"
              min={0.3}
              max={30}
              step={0.5}
              value={mass}
              onChange={(e) => setMass(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
              <span>0.3 M☉ (Red Dwarf)</span>
              <span>8 M☉</span>
              <span>30 M☉</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-300">Evolutionary Stage</div>
            {STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageIdx(st.id)}
                className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                  stageIdx === st.id
                    ? 'border-[#5DEBFF] bg-[#5DEBFF]/15 text-[#5DEBFF]'
                    : 'border-slate-800 bg-[#070B18] text-slate-300 hover:border-slate-700'
                }`}
              >
                {st.id + 1}. {st.label}
              </button>
            ))}
          </div>
        </div>
      }
      centerStage={
        <div className="flex h-[400px] flex-col items-center justify-center p-6 relative">
          <svg viewBox="0 0 420 280" className="w-full h-full max-h-[300px]">
            {/* Cloud or Planetary Nebula Halo */}
            {(stageIdx === 0 || (stageIdx === 4 && mass < 8)) && (
              <circle
                cx="210"
                cy="140"
                r={stageIdx === 0 ? 85 : 75}
                fill="none"
                stroke={stageIdx === 0 ? '#9A68FF' : '#5DEBFF'}
                strokeWidth="12"
                strokeOpacity="0.25"
                strokeDasharray="8 5"
              />
            )}
            {/* Supernova Shockwave */}
            {stageIdx === 4 && mass >= 8 && (
              <circle
                cx="210"
                cy="140"
                r="92"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeOpacity="0.55"
                strokeDasharray="6 4"
              />
            )}
            {/* Outer Glow */}
            <circle
              cx="210"
              cy="140"
              r={visualRadius * 1.45}
              fill={starColor}
              opacity={stageIdx === 4 && mass >= 20 ? 0.35 : 0.2}
            />
            {/* Core / Star */}
            <circle
              cx="210"
              cy="140"
              r={visualRadius}
              fill={starColor}
              stroke={stageIdx === 4 && mass >= 20 ? '#DB72D9' : 'none'}
              strokeWidth={stageIdx === 4 && mass >= 20 ? 3 : 0}
            />
          </svg>

          <div className="mt-2 text-center max-w-md">
            <div className="font-display text-sm font-semibold text-[#F3F7FF]">
              {stageIdx === 4 ? remnant : STAGES[stageIdx].label}
            </div>
            <p className="mt-1 text-xs text-slate-300">{STAGES[stageIdx].desc}</p>
          </div>
        </div>
      }
      rightTelemetry={
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 space-y-2 text-xs">
            <div className="font-semibold text-[#F59E0B]">Mass-Dependent Fate</div>
            <div className="text-slate-300">
              Predicted Endpoint: <span className="font-semibold text-[#5DEBFF]">{remnant}</span>
            </div>
            <div className="text-slate-400">
              Stars below ~8 M☉ shed planetary nebulae into white dwarfs. Massive stars above ~8 M☉ fuse up to iron and undergo core-collapse supernovae.
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">
              Main-Sequence Lifespan by Mass (Myr)
            </div>
            <div className="h-44 w-full rounded-xl border border-slate-800 bg-[#070B18] p-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonChart}>
                  <XAxis dataKey="label" stroke="#64748B" fontSize={10} />
                  <YAxis stroke="#64748B" fontSize={10} scale="log" domain={[10, 60000]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0B1428', borderColor: '#1E293B', fontSize: '11px' }}
                  />
                  <Bar dataKey="lifeMyr" fill="#F59E0B" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      }
      bottomTimeline={
        <div className="flex items-center justify-between gap-2 overflow-x-auto text-xs font-mono">
          {STAGES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`px-2 py-1 rounded whitespace-nowrap ${
                stageIdx === idx ? 'bg-[#F59E0B]/20 text-[#F59E0B]' : 'text-slate-400'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      }
    />
  );
};
