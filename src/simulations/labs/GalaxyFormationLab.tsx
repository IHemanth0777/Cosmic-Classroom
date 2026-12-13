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

export const GalaxyFormationLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'galaxy-formation')!;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [cosmicTimeGyr, setCosmicTimeGyr] = useState(10.0); // 0.2 to 13.8 Gyr
  const [gasDensity, setGasDensity] = useState(0.75);
  const [starFormation, setStarFormation] = useState(0.8);
  const [darkMatterHalo, setDarkMatterHalo] = useState(1.0);
  const [showLabels, setShowLabels] = useState(true);

  const stateRef = useRef({
    isPlaying,
    cosmicTimeGyr,
    gasDensity,
    starFormation,
    darkMatterHalo,
    showLabels,
  });
  stateRef.current = {
    isPlaying,
    cosmicTimeGyr,
    gasDensity,
    starFormation,
    darkMatterHalo,
    showLabels,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let spin = 0;
    let lastTs = performance.now();

    const particles = Array.from({ length: 750 }, (_, i) => ({
      seedAngle: ((i * 137.508) % 360) * (Math.PI / 180),
      radNorm: Math.pow((i + 1) / 750, 0.65),
      arm: i % 2,
      zJitter: (((i * 29) % 100) / 100 - 0.5) * 2,
      isStarburst: i % 11 === 0,
      isHalo: i % 15 === 0,
    }));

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
      const st = refVal();

      function refVal() {
        return stateRef.current;
      }

      if (st.isPlaying) {
        spin += dt * (0.28 + 0.15 * st.darkMatterHalo);
      }

      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.min(w, h) * 0.42;

      ctx.fillStyle = '#050812';
      ctx.fillRect(0, 0, w, h);

      // Progress from primordial gas (t<1) -> protogalactic merger (1-4) -> barred spiral (4-13.8)
      const maturity = Math.min(1, Math.max(0, (st.cosmicTimeGyr - 0.3) / 9.5));

      // Dark matter halo glow
      const haloGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, maxR * 1.15);
      haloGrad.addColorStop(0, `rgba(154, 104, 255, ${0.14 * st.darkMatterHalo})`);
      haloGrad.addColorStop(0.55, `rgba(67, 141, 255, ${0.09 * st.darkMatterHalo})`);
      haloGrad.addColorStop(1, 'rgba(5, 8, 18, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Central bulge glow
      if (maturity > 0.15) {
        const bulgeR = maxR * (0.22 + 0.12 * maturity);
        const bulgeGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, bulgeR);
        bulgeGrad.addColorStop(0, 'rgba(255, 248, 225, 0.92)');
        bulgeGrad.addColorStop(0.4, 'rgba(253, 210, 130, 0.38)');
        bulgeGrad.addColorStop(1, 'rgba(5, 8, 18, 0)');
        ctx.fillStyle = bulgeGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, bulgeR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw gas & star particles
      for (const p of particles) {
        const rBase = p.radNorm * maxR;
        const armAngle =
          p.arm * Math.PI +
          p.radNorm * (1.8 + 2.8 * maturity) +
          spin * (1.2 - p.radNorm * 0.45);
        const chaos = (1 - maturity) * 1.45;
        const angle = armAngle * maturity + p.seedAngle * (1 - maturity * 0.72) + Math.sin(p.seedAngle * 3) * chaos * 0.3;

        const scatterR = rBase * (0.75 + 0.3 * (1 - maturity)) + p.zJitter * (1 - maturity) * 38;
        const px = cx + Math.cos(angle) * scatterR;
        const py = cy + Math.sin(angle) * scatterR * (0.58 + 0.3 * (1 - maturity));

        if (p.isHalo) {
          ctx.fillStyle = 'rgba(154, 104, 255, 0.35)';
          ctx.fillRect(px, py, 1.5, 1.5);
        } else if (p.isStarburst && st.starFormation > 0.25) {
          ctx.fillStyle = `rgba(219, 114, 217, ${0.55 + 0.4 * st.starFormation})`;
          ctx.beginPath();
          ctx.arc(px, py, 2.2 * st.starFormation, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const alpha = 0.25 + 0.55 * st.gasDensity;
          ctx.fillStyle =
            p.radNorm < 0.25 && maturity > 0.4
              ? `rgba(254, 243, 199, ${alpha})`
              : `rgba(147, 197, 253, ${alpha})`;
          ctx.fillRect(px, py, 1.6, 1.6);
        }
      }

      // Scientific Annotations (matching Screenshots 1 & 5)
      if (st.showLabels) {
        ctx.font = '11px Inter, sans-serif';
        ctx.strokeStyle = 'rgba(243,247,255,0.4)';
        ctx.lineWidth = 1;

        const labels =
          maturity < 0.35
            ? [
                { x: cx - 10, y: cy - 10, lx: cx - 150, ly: cy - 110, text: 'Primordial Gas Collapse' },
                { x: cx + 70, y: cy + 50, lx: cx + 95, ly: cy + 115, text: 'Dark Matter Halo Filament' },
              ]
            : maturity < 0.75
            ? [
                { x: cx, y: cy, lx: cx - 170, ly: cy - 115, text: 'Protogalactic Core / Bulge' },
                { x: cx + 65, y: cy - 38, lx: cx + 100, ly: cy - 110, text: 'Active Starburst Regions' },
                { x: cx - 80, y: cy + 50, lx: cx - 180, ly: cy + 115, text: 'Emerging Spiral Arms' },
              ]
            : [
                { x: cx, y: cy, lx: cx - 180, ly: cy - 120, text: 'Galactic Center / Bulge & Bar' },
                { x: cx + 75, y: cy - 35, lx: cx + 95, ly: cy - 115, text: 'Orion Spur (Solar System)' },
                { x: cx - 85, y: cy + 52, lx: cx - 185, ly: cy + 118, text: 'Scutum-Centaurus Arm' },
                { x: cx + 80, y: cy + 68, lx: cx + 95, ly: cy + 118, text: 'Globular Cluster Halo' },
              ];

        for (const lb of labels) {
          ctx.beginPath();
          ctx.moveTo(lb.x, lb.y);
          ctx.lineTo(lb.lx, lb.ly);
          ctx.stroke();
          ctx.fillStyle = 'rgba(11, 20, 40, 0.9)';
          const tw = ctx.measureText(lb.text).width + 14;
          ctx.fillRect(lb.lx - 6, lb.ly - 14, tw, 20);
          ctx.strokeRect(lb.lx - 6, lb.ly - 14, tw, 20);
          ctx.fillStyle = '#F3F7FF';
          ctx.fillText(lb.text, lb.lx, lb.ly);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const phaseLabel =
    cosmicTimeGyr < 1.2
      ? 'Primordial Gas & Halo Collapse'
      : cosmicTimeGyr < 4.5
      ? 'Protogalactic Mergers & Starbursts'
      : cosmicTimeGyr < 10.5
      ? 'Milky Way Disk & Spiral Arm Assembly'
      : 'Modern Barred Spiral Galaxy';

  const rotationCurveData = useMemo(() => {
    return Array.from({ length: 10 }, (_, idx) => {
      const rKpc = (idx + 1) * 2;
      const vBaryon = Math.round(210 * Math.sqrt(rKpc / (rKpc + 2.5)) * Math.exp(-rKpc / 22));
      const vObserved = Math.round(
        (165 + 65 * darkMatterHalo) * (1 - Math.exp(-rKpc / 3.2)),
      );
      return { r: `${rKpc} kpc`, observed: vObserved, visibleOnly: vBaryon };
    });
  }, [darkMatterHalo]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setCosmicTimeGyr(10.0);
        setGasDensity(0.75);
        setStarFormation(0.8);
        setDarkMatterHalo(1.0);
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Cosmic Time', value: `T = ${cosmicTimeGyr.toFixed(1)} Gyr` },
        { label: 'Current Phase', value: phaseLabel },
        { label: 'Dark Matter Halo', value: `${darkMatterHalo.toFixed(2)}×` },
        { label: 'Starburst Activity', value: `${Math.round(starFormation * 100)}%` },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Cosmic Time</span>
              <span className="font-mono text-[#5DEBFF]">{cosmicTimeGyr.toFixed(1)} Gyr</span>
            </div>
            <input
              type="range"
              min={0.3}
              max={13.8}
              step={0.1}
              value={cosmicTimeGyr}
              onChange={(e) => setCosmicTimeGyr(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Primordial Gas Density</span>
              <span className="font-mono text-[#5DEBFF]">{Math.round(gasDensity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={1.0}
              step={0.05}
              value={gasDensity}
              onChange={(e) => setGasDensity(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Star Formation Activity</span>
              <span className="font-mono text-[#5DEBFF]">{Math.round(starFormation * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.0}
              max={1.0}
              step={0.05}
              value={starFormation}
              onChange={(e) => setStarFormation(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Dark Matter Halo Influence</span>
              <span className="font-mono text-[#5DEBFF]">{darkMatterHalo.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={1.6}
              step={0.05}
              value={darkMatterHalo}
              onChange={(e) => setDarkMatterHalo(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <label className="flex items-center justify-between text-xs cursor-pointer border-t border-slate-800 pt-3">
            <span className="text-slate-300">Show Structural Annotations</span>
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => setShowLabels(e.target.checked)}
              className="accent-[#5DEBFF]"
            />
          </label>
        </div>
      }
      centerStage={
        <div className="relative h-[430px] w-full">
          <canvas ref={canvasRef} className="h-full w-full block" />
        </div>
      }
      rightTelemetry={
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-xs">
            <div className="font-semibold text-[#9A68FF]">Galactic Rotation Curve (km/s)</div>
            <p className="mt-1 text-[11px] text-slate-400">
              Cyan: Observed flat curve (with dark matter halo). Amber: Predicted curve from visible stars alone.
            </p>
          </div>
          <div className="h-44 w-full rounded-xl border border-slate-800 bg-[#070B18] p-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rotationCurveData}>
                <XAxis dataKey="r" stroke="#64748B" fontSize={10} />
                <YAxis stroke="#64748B" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1428', borderColor: '#1E293B', fontSize: '11px' }} />
                <Line type="monotone" dataKey="observed" stroke="#5DEBFF" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="visibleOnly" stroke="#F59E0B" strokeWidth={2} strokeDasharray="4 3" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      bottomTimeline={
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          {([0.5, 2.0, 6.0, 10.0, 13.8] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setCosmicTimeGyr(t)}
              className={`px-2 py-1 rounded ${
                Math.abs(cosmicTimeGyr - t) < 0.8 ? 'bg-[#9A68FF]/25 text-[#5DEBFF]' : 'text-slate-400'
              }`}
            >
              T = {t} Gyr
            </button>
          ))}
        </div>
      }
    />
  );
};
