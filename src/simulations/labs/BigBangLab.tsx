import React, { useEffect, useRef, useState } from 'react';
import { SIMULATIONS_CATALOG } from '../../data/simulationsData';
import { SimulationId } from '../../types/cosmic';
import { SimulationShell } from '../SimulationShell';

interface LabProps {
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

const BIG_BANG_STAGES = [
  { name: 'Earliest Epoch & Inflation', time: '10⁻³⁶ – 10⁻³² s', temp: '> 10²⁷ K', rate: 'Exponential Inflation' },
  { name: 'Quark-Gluon Plasma', time: '10⁻¹² – 10⁻⁵ s', temp: '~10¹⁵ K', rate: 'Radiation-Dominated' },
  { name: 'Particle Formation', time: '10⁻⁵ – 1 s', temp: '~10¹² → 10¹⁰ K', rate: 'Hadronization' },
  { name: 'Primordial Nucleosynthesis', time: '3 – 20 min', temp: '~10⁹ K', rate: 'H & He Fusion' },
  { name: 'Recombination & CMB', time: '~380,000 yr', temp: '~3,000 K', rate: 'Photon Decoupling (z ≈ 1100)' },
  { name: 'Cosmic Dark Ages', time: '0.4 – 150 Myr', temp: '3,000 → 60 K', rate: 'Dark Matter Collapse' },
  { name: 'First Stars (Pop III)', time: '100 – 400 Myr', temp: '60 → 30 K', rate: 'Reionization (z ≈ 15)' },
  { name: 'First Galaxies & Assembly', time: '0.5 – 3 Gyr', temp: '10 → 4 K', rate: 'Hierarchical Mergers' },
  { name: 'Modern Accelerated Universe', time: '13.8 Gyr (Now)', temp: '2.725 K (CMB)', rate: 'Dark Energy Accelerated (z = 0)' },
];

export const BigBangLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'big-bang')!;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [stageProgress, setStageProgress] = useState(3.2); // 0 to 8
  const [expansionRate, setExpansionRate] = useState(1.0);
  const [energyDensity, setEnergyDensity] = useState(1.0);
  const [showCmbMap, setShowCmbMap] = useState(true);
  const [showParticles, setShowParticles] = useState(true);

  const refState = useRef({
    isPlaying,
    stageProgress,
    expansionRate,
    energyDensity,
    showCmbMap,
    showParticles,
  });
  refState.current = {
    isPlaying,
    stageProgress,
    expansionRate,
    energyDensity,
    showCmbMap,
    showParticles,
  };

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setStageProgress((prev) => (prev >= 8 ? 0 : Number((prev + 0.04 * expansionRate).toFixed(2))));
    }, 80);
    return () => window.clearInterval(id);
  }, [isPlaying, expansionRate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;

    const draw = (now: number) => {
      const st = refState.current;
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = '#050812';
      ctx.fillRect(0, 0, w, h);

      // Metric expansion funnel (Time left -> right, Spatial Scale vertically)
      const leftX = w * 0.1;
      const rightX = w * 0.9;
      const cy = h * 0.52;
      const maxHalfH = h * 0.36;

      // Draw expanding spacetime funnel curves
      const funnelGrad = ctx.createLinearGradient(leftX, 0, rightX, 0);
      funnelGrad.addColorStop(0, 'rgba(255, 250, 220, 0.72)');
      funnelGrad.addColorStop(0.25, 'rgba(245, 158, 11, 0.32)');
      funnelGrad.addColorStop(0.5, 'rgba(219, 114, 217, 0.25)');
      funnelGrad.addColorStop(0.75, 'rgba(154, 104, 255, 0.22)');
      funnelGrad.addColorStop(1, 'rgba(67, 141, 255, 0.18)');

      const getHalfH = (u: number) => {
        // u in [0,1]: rapid inflation jump near 0.08, steady expansion, late acceleration
        const infl = Math.pow(Math.min(1, u / 0.15), 0.45) * 0.34;
        const late = Math.pow(u, 1.35) * 0.66;
        return Math.max(8, maxHalfH * (infl + late) * (0.85 + 0.15 * st.expansionRate));
      };

      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const x = leftX + (rightX - leftX) * u;
        const hh = getHalfH(u);
        if (i === 0) ctx.moveTo(x, cy - hh);
        else ctx.lineTo(x, cy - hh);
      }
      for (let i = 40; i >= 0; i--) {
        const u = i / 40;
        const x = leftX + (rightX - leftX) * u;
        const hh = getHalfH(u);
        ctx.lineTo(x, cy + hh);
      }
      ctx.closePath();
      ctx.fillStyle = funnelGrad;
      ctx.fill();

      // Epoch cross-section ellipses
      const slices = [
        { u: 0.15, color: '#F59E0B', label: 'QGP' },
        { u: 0.36, color: '#DB72D9', label: 'Nucleosynthesis' },
        { u: 0.54, color: '#5DEBFF', label: 'CMB (380 kyr)' },
        { u: 0.76, color: '#9A68FF', label: 'First Stars' },
        { u: 0.96, color: '#438DFF', label: 'Modern Web' },
      ];

      for (const sl of slices) {
        const x = leftX + (rightX - leftX) * sl.u;
        const hh = getHalfH(sl.u);
        ctx.beginPath();
        ctx.ellipse(x, cy, 12, hh, 0, 0, Math.PI * 2);
        ctx.strokeStyle = sl.color;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        if (sl.label === 'CMB (380 kyr)' && st.showCmbMap) {
          const cmbGrad = ctx.createLinearGradient(x - 12, cy - hh, x + 12, cy + hh);
          cmbGrad.addColorStop(0, 'rgba(56,189,248,0.45)');
          cmbGrad.addColorStop(0.5, 'rgba(245,158,11,0.45)');
          cmbGrad.addColorStop(1, 'rgba(56,189,248,0.45)');
          ctx.fillStyle = cmbGrad;
          ctx.fill();
        }

        ctx.fillStyle = '#CBD5E1';
        ctx.font = '10px monospace';
        ctx.fillText(sl.label, x - 28, cy + hh + 16);
      }

      // Particles / galaxies inside the expanding spacetime metric
      if (st.showParticles) {
        const count = Math.round(90 * st.energyDensity);
        for (let i = 0; i < count; i++) {
          const u = ((i * 73) % 100) / 100;
          const x = leftX + (rightX - leftX) * u;
          const hh = getHalfH(u) * 0.82;
          const vOffset = Math.sin(i * 1.9 + now * 0.0008) * hh;
          ctx.fillStyle = u < 0.3 ? '#FDE047' : u < 0.6 ? '#DB72D9' : '#5DEBFF';
          ctx.beginPath();
          ctx.arc(x, cy + vOffset, u > 0.65 ? 2.2 : 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Active Time Marker Line
      const activeU = st.stageProgress / 8;
      const activeX = leftX + (rightX - leftX) * activeU;
      const activeH = getHalfH(activeU);
      ctx.strokeStyle = '#5DEBFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(activeX, cy - activeH - 14);
      ctx.lineTo(activeX, cy + activeH + 14);
      ctx.stroke();

      ctx.fillStyle = '#5DEBFF';
      ctx.font = '11px monospace';
      ctx.fillText('Active Epoch', Math.min(w - 95, Math.max(12, activeX - 36)), cy - activeH - 20);

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, []);

  const currentStage = BIG_BANG_STAGES[Math.min(8, Math.round(stageProgress))];

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setStageProgress(0);
        setExpansionRate(1.0);
        setEnergyDensity(1.0);
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Current Phase', value: currentStage.name },
        { label: 'Cosmic Time', value: currentStage.time },
        { label: 'Temperature', value: currentStage.temp },
        { label: 'Dynamics', value: currentStage.rate },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Epoch Scrubber</span>
              <span className="font-mono text-[#5DEBFF]">{currentStage.time}</span>
            </div>
            <input
              type="range"
              min={0}
              max={8}
              step={0.1}
              value={stageProgress}
              onChange={(e) => setStageProgress(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Expansion Rate Multiplier</span>
              <span className="font-mono text-[#5DEBFF]">{expansionRate.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={0.3}
              max={2.0}
              step={0.1}
              value={expansionRate}
              onChange={(e) => setExpansionRate(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Energy / Particle Density</span>
              <span className="font-mono text-[#5DEBFF]">{Math.round(energyDensity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.3}
              max={1.5}
              step={0.1}
              value={energyDensity}
              onChange={(e) => setEnergyDensity(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div className="space-y-2 border-t border-slate-800 pt-3 text-xs">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-300">Toggle CMB Thermal Map</span>
              <input
                type="checkbox"
                checked={showCmbMap}
                onChange={(e) => setShowCmbMap(e.target.checked)}
                className="accent-[#5DEBFF]"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-300">Particle Density Overlay</span>
              <input
                type="checkbox"
                checked={showParticles}
                onChange={(e) => setShowParticles(e.target.checked)}
                className="accent-[#5DEBFF]"
              />
            </label>
          </div>
        </div>
      }
      centerStage={
        <div className="relative h-[420px] w-full">
          <canvas ref={canvasRef} className="h-full w-full block" />
          <div className="pointer-events-none absolute left-3 top-3 max-w-md rounded-lg bg-[#070B18]/88 border border-slate-800 px-3 py-1.5 text-[11px] text-slate-300">
            <span className="text-[#5DEBFF] font-semibold">Key Distinction:</span> Space itself expands everywhere—not an explosion from a central point into empty space.
          </div>
        </div>
      }
      rightTelemetry={
        <div className="space-y-3 text-xs">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3">
            <div className="text-slate-400">Active Cosmic Epoch</div>
            <div className="font-display text-sm font-semibold text-[#5DEBFF] mt-0.5">
              {currentStage.name}
            </div>
            <div className="mt-2 font-mono text-slate-300">
              Time: {currentStage.time} · Temp: {currentStage.temp}
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-slate-300 leading-relaxed">
            Cosmological redshift stretches photon wavelengths proportionally to the scale factor <span className="font-mono text-[#5DEBFF]">a(t)</span>, cooling early 3,000 K radiation into today’s 2.725 K CMB.
          </div>
        </div>
      }
      bottomTimeline={
        <div className="flex items-center gap-2 overflow-x-auto text-[11px] font-mono">
          {BIG_BANG_STAGES.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setStageProgress(idx)}
              className={`px-2 py-1 rounded whitespace-nowrap ${
                Math.round(stageProgress) === idx
                  ? 'bg-[#5DEBFF]/20 text-[#5DEBFF]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>
      }
    />
  );
};
