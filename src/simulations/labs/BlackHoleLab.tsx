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

export const BlackHoleLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'black-hole')!;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [bhMass, setBhMass] = useState(10); // Solar masses
  const [inclination, setInclination] = useState(72); // degrees
  const [probeDistanceRs, setProbeDistanceRs] = useState(3.5); // in R_s units
  const [showPhotons, setShowPhotons] = useState(true);

  const refState = useRef({ isPlaying, bhMass, inclination, probeDistanceRs, showPhotons });
  refState.current = { isPlaying, bhMass, inclination, probeDistanceRs, showPhotons };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let anglePhase = 0;
    let lastTs = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const st = refState.current;
      if (st.isPlaying) {
        anglePhase += dt * 1.3;
      }

      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.fillStyle = '#04060F';
      ctx.fillRect(0, 0, w, h);

      // Background starfield slightly lensed outward around black hole shadow
      const rsPx = 24 + Math.min(34, st.bhMass * 0.65);
      for (let i = 0; i < 120; i++) {
        let sx = ((i * 733) % 1000) * (w / 1000);
        let sy = ((i * 491) % 1000) * (h / 1000);
        const dx = sx - cx;
        const dy = sy - cy;
        const d = Math.hypot(dx, dy);
        if (d < rsPx * 2.5) continue;
        if (d < rsPx * 5.5) {
          const push = (rsPx * rsPx * 1.4) / d;
          sx += (dx / d) * push * 0.35;
          sy += (dy / d) * push * 0.35;
        }
        ctx.fillStyle = 'rgba(243,247,255,0.45)';
        ctx.fillRect(sx, sy, 1.4, 1.4);
      }

      // Gravitationally lensed upper & lower secondary disk halo
      const tiltRatio = Math.max(0.18, Math.cos((st.inclination * Math.PI) / 180));
      const diskGrad = ctx.createRadialGradient(cx, cy, rsPx * 1.4, cx, cy, rsPx * 4.2);
      diskGrad.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
      diskGrad.addColorStop(0.35, 'rgba(245, 158, 11, 0.55)');
      diskGrad.addColorStop(0.75, 'rgba(219, 114, 217, 0.2)');
      diskGrad.addColorStop(1, 'rgba(4, 6, 15, 0)');

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rsPx * 2.15, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Accretion Disk Rings with Doppler Beaming (left side brighter approaching viewer)
      for (let r = rsPx * 1.85; r < rsPx * 4.1; r += 5) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * tiltRatio, 0, 0, Math.PI * 2);
        ctx.strokeStyle = r < rsPx * 2.6 ? 'rgba(254,240,138,0.45)' : 'rgba(245,158,11,0.28)';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.restore();

      // Animated plasma clumps orbiting accretion disk
      for (let k = 0; k < 22; k++) {
        const orbitR = rsPx * (1.9 + (k % 5) * 0.42);
        const ang = anglePhase * (2.2 / Math.sqrt(orbitR / rsPx)) + k * 0.65;
        const px = cx + Math.cos(ang) * orbitR;
        const py = cy + Math.sin(ang) * orbitR * tiltRatio;
        const approaching = Math.cos(ang) < 0;
        ctx.fillStyle = approaching ? 'rgba(254,249,195,0.85)' : 'rgba(234,88,12,0.45)';
        ctx.beginPath();
        ctx.arc(px, py, approaching ? 2.5 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Photon Sphere & Black Hole Shadow
      ctx.fillStyle = '#020308';
      ctx.beginPath();
      ctx.arc(cx, cy, rsPx * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Event Horizon Boundary (R_s)
      ctx.strokeStyle = 'rgba(253,224,71,0.85)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(cx, cy, rsPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Curving Photon Trajectories
      if (st.showPhotons) {
        for (let b = -3; b <= 3; b++) {
          if (b === 0) continue;
          const impactY = cy + b * rsPx * 0.9;
          ctx.beginPath();
          ctx.moveTo(20, impactY);
          const bend = (rsPx * 1.8) / Math.abs(b);
          ctx.quadraticCurveTo(cx, impactY + (b > 0 ? -bend : bend), w - 20, impactY + (b > 0 ? -bend * 1.6 : bend * 1.6));
          ctx.strokeStyle = 'rgba(93, 235, 255, 0.48)';
          ctx.lineWidth = 1.3;
          ctx.stroke();
        }
      }

      // Probe Spacecraft Marker at probeDistanceRs
      const probeX = cx + rsPx * st.probeDistanceRs;
      ctx.fillStyle = '#5DEBFF';
      ctx.beginPath();
      ctx.arc(probeX, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '11px monospace';
      ctx.fillText(`Probe (${st.probeDistanceRs.toFixed(1)} Rs)`, probeX + 8, cy - 6);

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const schwarzschildKm = (2.95 * bhMass).toFixed(1);
  const timeDilationFactor = Math.sqrt(Math.max(0.01, 1 - 1 / probeDistanceRs));

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setBhMass(10);
        setInclination(72);
        setProbeDistanceRs(3.5);
        setShowPhotons(true);
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Black Hole Mass', value: `${bhMass} M☉` },
        { label: 'Event Horizon (Rs)', value: `${schwarzschildKm} km` },
        { label: 'Probe Clock Rate', value: `${(timeDilationFactor * 100).toFixed(1)}%` },
        { label: 'Photon Sphere', value: `${(1.5 * parseFloat(schwarzschildKm)).toFixed(1)} km` },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Black Hole Mass</span>
              <span className="font-mono text-[#5DEBFF]">{bhMass} M☉</span>
            </div>
            <input
              type="range"
              min={3}
              max={50}
              step={1}
              value={bhMass}
              onChange={(e) => setBhMass(parseInt(e.target.value, 10))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Viewing Inclination</span>
              <span className="font-mono text-[#5DEBFF]">{inclination}°</span>
            </div>
            <input
              type="range"
              min={10}
              max={86}
              step={1}
              value={inclination}
              onChange={(e) => setInclination(parseInt(e.target.value, 10))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Probe Distance (in Rs)</span>
              <span className="font-mono text-[#5DEBFF]">{probeDistanceRs.toFixed(1)} Rs</span>
            </div>
            <input
              type="range"
              min={1.1}
              max={7.0}
              step={0.1}
              value={probeDistanceRs}
              onChange={(e) => setProbeDistanceRs(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <label className="flex items-center justify-between text-xs cursor-pointer border-t border-slate-800 pt-3">
            <span className="text-slate-300">Show Curved Photon Rays</span>
            <input
              type="checkbox"
              checked={showPhotons}
              onChange={(e) => setShowPhotons(e.target.checked)}
              className="accent-[#5DEBFF]"
            />
          </label>
        </div>
      }
      centerStage={
        <div className="relative h-[430px] w-full">
          <canvas ref={canvasRef} className="h-full w-full block" />
          <div className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#070B18]/85 border border-slate-800 px-3 py-1.5 font-mono text-[11px] text-[#DB72D9]">
            Dashed Ring: Event Horizon Rs · Dark Disc: Black Hole Shadow (~2.6 Rs)
          </div>
        </div>
      }
      rightTelemetry={
        <div className="space-y-3 text-xs">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3">
            <div className="text-slate-400">Schwarzschild Radius</div>
            <div className="font-mono text-base font-semibold text-[#5DEBFF] mt-0.5">
              R_s = 2GM / c² = {schwarzschildKm} km
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3">
            <div className="text-slate-400">Gravitational Time Dilation at Probe</div>
            <div className="font-mono text-base font-semibold text-[#DB72D9] mt-0.5">
              1 hr distant = {(timeDilationFactor * 60).toFixed(1)} min at probe
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Computed via Δt_local = Δt_far · √(1 − Rs / r). Clocks run dramatically slower near Rs.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-slate-300 leading-relaxed">
            <span className="font-semibold text-[#F59E0B]">Scientific Fact:</span> A black hole does not act like a vacuum cleaner. Far outside Rs, its gravitational pull is identical to a normal star of the same mass.
          </div>
        </div>
      }
      bottomTimeline={
        <div className="flex flex-wrap justify-between gap-2 text-xs font-mono text-slate-300">
          <span>Event Horizon (1.0 Rs) → Photon Sphere (1.5 Rs) → Shadow (2.6 Rs) → ISCO (3.0 Rs)</span>
        </div>
      }
    />
  );
};
