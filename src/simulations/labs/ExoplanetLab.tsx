import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { SIMULATIONS_CATALOG } from '../../data/simulationsData';
import { SimulationId } from '../../types/cosmic';
import { SimulationShell } from '../SimulationShell';

interface LabProps {
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

type DetectionMethod = 'transit' | 'radial-velocity' | 'direct-imaging' | 'microlensing';

export const ExoplanetLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'exoplanets')!;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [method, setMethod] = useState<DetectionMethod>('transit');
  const [planetRadiusRe, setPlanetRadiusRe] = useState(6.0); // Earth radii
  const [semiMajorAU, setSemiMajorAU] = useState(0.85);
  const [starMassMsun, setStarMassMsun] = useState(1.0);
  const [phase, setPhase] = useState(0);

  const stateRef = useRef({ isPlaying, method, planetRadiusRe, semiMajorAU, starMassMsun });
  stateRef.current = { isPlaying, method, planetRadiusRe, semiMajorAU, starMassMsun };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phi = 0;
    let lastTs = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const st = stateRef.current;
      if (st.isPlaying) {
        const omega = 1.4 * Math.sqrt(st.starMassMsun / Math.pow(st.semiMajorAU, 1.5));
        phi = (phi + dt * omega) % (Math.PI * 2);
        setPhase(phi);
      }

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

      const cx = w / 2;
      const cy = h / 2;

      // Habitable Zone Ring (scales roughly with sqrt(L) ~ M^1.75)
      const hzCenterPx = 115 * Math.pow(st.starMassMsun, 1.1);
      ctx.beginPath();
      ctx.arc(cx, cy, hzCenterPx, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.22)';
      ctx.lineWidth = 28;
      ctx.stroke();

      // Orbit Track (edge-on ellipse in transit mode, face-on in imaging)
      const rx = Math.min(w * 0.4, 115 * st.semiMajorAU);
      const ry = st.method === 'transit' ? 16 : st.method === 'radial-velocity' ? 42 : rx * 0.72;

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(93, 235, 255, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const starR = 34 * Math.pow(st.starMassMsun, 0.45);
      const px = cx + Math.cos(phi) * rx;
      const py = cy + Math.sin(phi) * ry;
      const isInFront = Math.sin(phi) > 0;
      const planetR = Math.max(3, st.planetRadiusRe * 1.15);

      const drawStar = () => {
        const wobbleX = st.method === 'radial-velocity' ? -Math.cos(phi) * 8 : 0;
        const starColor = st.starMassMsun > 1.2 ? '#DBEAFE' : st.starMassMsun < 0.7 ? '#FCA5A5' : '#FDE047';
        const glow = ctx.createRadialGradient(cx + wobbleX, cy, 4, cx + wobbleX, cy, starR * 2.3);
        glow.addColorStop(0, '#FFFBEB');
        glow.addColorStop(0.45, starColor);
        glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx + wobbleX, cy, starR * 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (st.method === 'direct-imaging') {
          // Coronagraph mask blocking central star glare
          ctx.fillStyle = '#070B18';
          ctx.strokeStyle = '#5DEBFF';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx, cy, starR * 1.05, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = starColor;
          ctx.beginPath();
          ctx.arc(cx + wobbleX, cy, starR, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      const drawPlanet = () => {
        ctx.fillStyle = isInFront && st.method === 'transit' ? '#070B18' : '#38BDF8';
        ctx.strokeStyle = '#5DEBFF';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, planetR, 0, Math.PI * 2);
        ctx.fill();
        if (st.method === 'direct-imaging') {
          ctx.stroke();
        }
      };

      if (isInFront) {
        drawStar();
        drawPlanet();
      } else {
        drawPlanet();
        drawStar();
      }

      ctx.fillStyle = '#34D399';
      ctx.font = '11px monospace';
      ctx.fillText('Green Band: Liquid Water Habitable Zone', 14, h - 14);

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, []);

  const transitDepthPct = Math.pow((planetRadiusRe * 6371) / (696340 * Math.pow(starMassMsun, 0.8)), 2) * 100;
  const periodDays = Math.round(365.25 * Math.sqrt(Math.pow(semiMajorAU, 3) / starMassMsun));
  const hzMin = 0.95 * Math.pow(starMassMsun, 1.75);
  const hzMax = 1.37 * Math.pow(starMassMsun, 1.75);
  const inHabitableZone = semiMajorAU >= hzMin && semiMajorAU <= hzMax;

  const curveData = useMemo(() => {
    return Array.from({ length: 37 }, (_, idx) => {
      const p = (idx / 36) * Math.PI * 2;
      const distFromTransitCenter = Math.abs(p - Math.PI / 2);
      const inTransit = distFromTransitCenter < 0.34;
      const dip = inTransit ? transitDepthPct * Math.cos((distFromTransitCenter / 0.34) * (Math.PI / 2)) : 0;
      const brightness = Number((100 - dip).toFixed(3));
      const rv = Number((Math.cos(p) * (planetRadiusRe * 4.5)).toFixed(1));
      return {
        phase: `${Math.round((idx / 36) * 100)}%`,
        brightness,
        rv,
      };
    });
  }, [transitDepthPct, planetRadiusRe]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setPlanetRadiusRe(6.0);
        setSemiMajorAU(0.85);
        setStarMassMsun(1.0);
        setMethod('transit');
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Orbital Period', value: `${periodDays} days` },
        { label: 'Transit Depth', value: `${transitDepthPct.toFixed(3)}%` },
        { label: 'Habitable Zone', value: inHabitableZone ? 'Inside HZ' : semiMajorAU < hzMin ? 'Too Hot' : 'Too Cold' },
        { label: 'Phase', value: `${Math.round((phase / (Math.PI * 2)) * 100)}%` },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">Detection Technique</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['transit', 'Transit'],
                  ['radial-velocity', 'Radial Vel'],
                  ['direct-imaging', 'Coronagraph'],
                  ['microlensing', 'Microlensing'],
                ] as [DetectionMethod, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                    method === m
                      ? 'border-[#34D399] bg-[#34D399]/15 text-[#34D399]'
                      : 'border-slate-800 bg-[#070B18] text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Planet Radius</span>
              <span className="font-mono text-[#5DEBFF]">{planetRadiusRe.toFixed(1)} R⊕</span>
            </div>
            <input
              type="range"
              min={1}
              max={14}
              step={0.5}
              value={planetRadiusRe}
              onChange={(e) => setPlanetRadiusRe(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Orbital Distance (a)</span>
              <span className="font-mono text-[#5DEBFF]">{semiMajorAU.toFixed(2)} AU</span>
            </div>
            <input
              type="range"
              min={0.25}
              max={2.2}
              step={0.05}
              value={semiMajorAU}
              onChange={(e) => setSemiMajorAU(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Host Star Mass</span>
              <span className="font-mono text-[#5DEBFF]">{starMassMsun.toFixed(2)} M☉</span>
            </div>
            <input
              type="range"
              min={0.4}
              max={1.6}
              step={0.05}
              value={starMassMsun}
              onChange={(e) => setStarMassMsun(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>
        </div>
      }
      centerStage={
        <div className="relative h-[400px] w-full">
          <canvas ref={canvasRef} className="h-full w-full block" />
        </div>
      }
      rightTelemetry={
        <div className="space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-300 mb-1.5">
              {method === 'radial-velocity'
                ? 'Stellar Radial Velocity Wobble (m/s)'
                : 'Transit Photometry Light Curve (% Flux)'}
            </div>
            <div className="h-44 w-full rounded-xl border border-slate-800 bg-[#070B18] p-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={curveData}>
                  <XAxis dataKey="phase" stroke="#64748B" fontSize={10} />
                  <YAxis
                    stroke="#64748B"
                    fontSize={10}
                    domain={method === 'radial-velocity' ? ['auto', 'auto'] : ['dataMin - 0.1', 100.05]}
                  />
                  <Tooltip contentStyle={{ backgroundColor: '#0B1428', borderColor: '#1E293B', fontSize: '11px' }} />
                  <Line
                    type="monotone"
                    dataKey={method === 'radial-velocity' ? 'rv' : 'brightness'}
                    stroke="#34D399"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-xs space-y-1">
            <div className="font-semibold text-[#34D399]">Habitable Zone Bounds</div>
            <div className="font-mono text-slate-300">
              {hzMin.toFixed(2)} AU – {hzMax.toFixed(2)} AU
            </div>
            <p className="text-slate-400">
              Transit depth ΔF/F = (R_p / R_*)² directly yields exoplanet radius relative to its host star.
            </p>
          </div>
        </div>
      }
    />
  );
};
