import React, { useState } from 'react';
import {
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { SIMULATIONS_CATALOG } from '../../data/simulationsData';
import { SimulationId } from '../../types/cosmic';
import { SimulationShell } from '../SimulationShell';

interface LabProps {
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

interface CatalogStar {
  name: string;
  tempK: number;
  lumSun: number;
  spectral: string;
  group: 'Main Sequence' | 'Red Giant' | 'Supergiant' | 'White Dwarf';
  color: string;
  massMsun: number;
}

const CATALOG_STARS: CatalogStar[] = [
  { name: 'Proxima Centauri', tempK: 3042, lumSun: 0.0017, spectral: 'M5.5V', group: 'Main Sequence', color: '#FB7185', massMsun: 0.12 },
  { name: 'Barnard’s Star', tempK: 3134, lumSun: 0.0035, spectral: 'M4V', group: 'Main Sequence', color: '#FB7185', massMsun: 0.14 },
  { name: 'Sun', tempK: 5772, lumSun: 1.0, spectral: 'G2V', group: 'Main Sequence', color: '#FDE047', massMsun: 1.0 },
  { name: 'Alpha Centauri A', tempK: 5790, lumSun: 1.52, spectral: 'G2V', group: 'Main Sequence', color: '#FDE047', massMsun: 1.1 },
  { name: 'Sirius A', tempK: 9940, lumSun: 25.4, spectral: 'A1V', group: 'Main Sequence', color: '#E0F2FE', massMsun: 2.06 },
  { name: 'Vega', tempK: 9602, lumSun: 40.1, spectral: 'A0V', group: 'Main Sequence', color: '#E0F2FE', massMsun: 2.13 },
  { name: 'Spica', tempK: 22400, lumSun: 12100, spectral: 'B1III', group: 'Main Sequence', color: '#60A5FA', massMsun: 11.4 },
  { name: 'Arcturus', tempK: 4286, lumSun: 170, spectral: 'K1.5III', group: 'Red Giant', color: '#F59E0B', massMsun: 1.08 },
  { name: 'Aldebaran', tempK: 3910, lumSun: 439, spectral: 'K5III', group: 'Red Giant', color: '#F97316', massMsun: 1.16 },
  { name: 'Betelgeuse', tempK: 3600, lumSun: 126000, spectral: 'M1-2', group: 'Supergiant', color: '#EF4444', massMsun: 16.5 },
  { name: 'Rigel', tempK: 12100, lumSun: 120000, spectral: 'B8Ia', group: 'Supergiant', color: '#93C5FD', massMsun: 21.0 },
  { name: 'Sirius B', tempK: 25200, lumSun: 0.056, spectral: 'DA2', group: 'White Dwarf', color: '#5DEBFF', massMsun: 1.02 },
  { name: 'Procyon B', tempK: 7740, lumSun: 0.00055, spectral: 'DQZ', group: 'White Dwarf', color: '#BAE6FD', massMsun: 0.6 },
];

export const HRDiagramLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'hr-diagram')!;
  const [selectedStarName, setSelectedStarName] = useState('Sun');
  const [filterGroup, setFilterGroup] = useState<string>('All');
  const [isPlaying, setIsPlaying] = useState(false);

  const visibleStars = CATALOG_STARS.filter(
    (s) => filterGroup === 'All' || s.group === filterGroup,
  );
  const activeStar =
    CATALOG_STARS.find((s) => s.name === selectedStarName) || CATALOG_STARS[2];

  // Stefan-Boltzmann radius in Solar radii: R/R_sun = (T_sun / T)^2 * sqrt(L/L_sun)
  const radiusRsun =
    Math.pow(5772 / activeStar.tempK, 2) * Math.sqrt(activeStar.lumSun);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setSelectedStarName('Sun');
        setFilterGroup('All');
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Selected Star', value: activeStar.name },
        { label: 'Spectral Class', value: activeStar.spectral },
        { label: 'Surface Temp', value: `${activeStar.tempK.toLocaleString()} K` },
        { label: 'Luminosity', value: `${activeStar.lumSun} L☉` },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">Filter Stellar Group</div>
            <div className="grid grid-cols-2 gap-1.5">
              {['All', 'Main Sequence', 'Red Giant', 'Supergiant', 'White Dwarf'].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setFilterGroup(grp)}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium ${
                    filterGroup === grp
                      ? 'border-[#9A68FF] bg-[#9A68FF]/20 text-[#5DEBFF]'
                      : 'border-slate-800 bg-[#070B18] text-slate-300'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">Catalog Stars</div>
            <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
              {visibleStars.map((st) => (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => setSelectedStarName(st.name)}
                  className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs ${
                    activeStar.name === st.name
                      ? 'border-[#5DEBFF] bg-[#5DEBFF]/15 text-[#5DEBFF]'
                      : 'border-slate-800 bg-[#070B18] text-slate-300'
                  }`}
                >
                  <span>{st.name}</span>
                  <span className="font-mono text-[10px] text-slate-400">{st.spectral}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      centerStage={
        <div className="p-4 bg-[#050812]">
          <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>← Hotter (O B A)</span>
            <span className="text-[#5DEBFF]">Hertzsprung–Russell Diagram (Log Luminosity vs. Temperature)</span>
            <span>Cooler (K M) →</span>
          </div>
          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 15, right: 20, bottom: 20, left: 10 }}>
                <XAxis
                  type="number"
                  dataKey="tempK"
                  name="Temperature"
                  unit=" K"
                  reversed
                  domain={[2500, 28000]}
                  stroke="#64748B"
                  fontSize={11}
                />
                <YAxis
                  type="number"
                  dataKey="lumSun"
                  name="Luminosity"
                  unit=" L☉"
                  scale="log"
                  domain={[0.0001, 500000]}
                  stroke="#64748B"
                  fontSize={11}
                />
                <ZAxis type="number" dataKey="massMsun" range={[70, 340]} />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ backgroundColor: '#0B1428', borderColor: '#1E293B', fontSize: '11px' }}
                  formatter={(val: unknown, name: unknown) => [String(val), String(name)]}
                />
                <Scatter
                  name="Stars"
                  data={visibleStars}
                  onClick={(node: unknown) => {
                    const star = (node as { payload?: CatalogStar })?.payload;
                    if (star?.name) setSelectedStarName(star.name);
                  }}
                >
                  {visibleStars.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                      stroke={entry.name === activeStar.name ? '#FFFFFF' : 'none'}
                      strokeWidth={2}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      rightTelemetry={
        <div className="space-y-3 text-xs">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 space-y-1.5">
            <div className="font-display text-sm font-semibold text-[#F3F7FF]">
              {activeStar.name} ({activeStar.group})
            </div>
            <div className="font-mono text-slate-300">Mass: {activeStar.massMsun} M☉</div>
            <div className="font-mono text-slate-300">Temperature: {activeStar.tempK.toLocaleString()} K</div>
            <div className="font-mono text-slate-300">Luminosity: {activeStar.lumSun} L☉</div>
            <div className="font-mono text-[#5DEBFF]">
              Computed Radius: {radiusRsun < 0.1 ? radiusRsun.toFixed(4) : radiusRsun.toFixed(1)} R☉
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-slate-300 leading-relaxed">
            Stefan-Boltzmann Law: <span className="font-mono text-[#5DEBFF]">L = 4πR²σT⁴</span>. Notice how hot White Dwarfs sit at the bottom-left because their tiny Earth-sized radii limit total brightness.
          </div>
        </div>
      }
    />
  );
};
