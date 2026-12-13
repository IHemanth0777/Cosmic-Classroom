import React, { useEffect, useRef, useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { SIMULATIONS_CATALOG, SOLAR_SYSTEM_BODIES } from '../../data/simulationsData';
import { SimulationId } from '../../types/cosmic';
import { SimulationShell } from '../SimulationShell';

interface LabProps {
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

export const SolarSystemLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'solar-system')!;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1.0);
  const [zoom, setZoom] = useState(1.0);
  const [showBelts, setShowBelts] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [selectedId, setSelectedId] = useState('earth');
  const [simDays, setSimDays] = useState(0);

  const stateRef = useRef({ isPlaying, speed, zoom, showBelts, showLabels, selectedId });
  stateRef.current = { isPlaying, speed, zoom, showBelts, showLabels, selectedId };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let elapsedDays = 0;
    let lastTs = performance.now();
    let uiSyncAcc = 0;

    const beltParticles = Array.from({ length: 240 }, (_, i) => ({
      angle: ((i * 137.5) % 360) * (Math.PI / 180),
      rOffset: -10 + (i % 21),
      speed: 0.08 + (i % 7) * 0.01,
      isKuiper: i >= 140,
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

      const s = stateRef.current;
      if (s.isPlaying) {
        elapsedDays += dt * 45 * s.speed;
        uiSyncAcc += dt;
        if (uiSyncAcc > 0.15) {
          uiSyncAcc = 0;
          setSimDays(Math.floor(elapsedDays));
        }
      }

      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) / 760 * s.zoom;

      ctx.fillStyle = '#050812';
      ctx.fillRect(0, 0, w, h);

      // Subtle starfield
      for (let i = 0; i < 90; i++) {
        const sx = ((i * 937) % 1000) * (w / 1000);
        const sy = ((i * 571) % 1000) * (h / 1000);
        ctx.fillStyle = 'rgba(243,247,255,0.28)';
        ctx.fillRect(sx, sy, 1.3, 1.3);
      }

      // Asteroid & Kuiper Belts
      if (s.showBelts) {
        for (const p of beltParticles) {
          const baseR = (p.isKuiper ? 372 : 176) * scale;
          const r = baseR + p.rOffset * scale;
          const a = p.angle + (elapsedDays / 365) * p.speed;
          ctx.fillStyle = p.isKuiper ? 'rgba(93,235,255,0.26)' : 'rgba(203,213,225,0.35)';
          ctx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.6, 1.6);
        }
      }

      // Orbit rings & Planets
      const sun = SOLAR_SYSTEM_BODIES[0];
      const sunR = sun.displayRadius * scale;
      const sunGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, sunR * 2.6);
      sunGlow.addColorStop(0, '#FFFBEB');
      sunGlow.addColorStop(0.35, '#FDB813');
      sunGlow.addColorStop(1, 'rgba(253,184,19,0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, sunR * 2.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FDB813';
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(8, sunR * 0.75), 0, Math.PI * 2);
      ctx.fill();

      SOLAR_SYSTEM_BODIES.slice(1).forEach((body, idx) => {
        const r = body.displayOrbitRadius * scale;
        const isSel = s.selectedId === body.id;

        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = isSel ? 'rgba(93,235,255,0.65)' : 'rgba(148,163,184,0.2)';
        ctx.lineWidth = isSel ? 1.5 : 1;
        ctx.stroke();

        const angle = (elapsedDays / body.orbitalPeriodDays) * Math.PI * 2 + idx * 0.9;
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;
        const pr = Math.max(3.5, body.displayRadius * scale * 0.9);

        if (body.ringColor) {
          ctx.beginPath();
          ctx.ellipse(px, py, pr * 2.1, pr * 0.65, -0.3, 0, Math.PI * 2);
          ctx.strokeStyle = body.ringColor;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.fillStyle = body.color;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();

        // Major Moon orbit preview for Earth / Jupiter / Saturn
        if (body.id === 'earth' || body.id === 'jupiter') {
          const moonA = elapsedDays * 0.23;
          const mr = pr + 7 * scale;
          ctx.fillStyle = '#E2E8F0';
          ctx.beginPath();
          ctx.arc(px + Math.cos(moonA) * mr, py + Math.sin(moonA) * mr, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        if (isSel) {
          ctx.strokeStyle = '#5DEBFF';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(px, py, pr + 4, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (s.showLabels) {
          ctx.fillStyle = isSel ? '#5DEBFF' : '#CBD5E1';
          ctx.font = '10px Inter, sans-serif';
          ctx.fillText(body.name, px + pr + 5, py + 3);
        }
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const selectedBody =
    SOLAR_SYSTEM_BODIES.find((b) => b.id === selectedId) || SOLAR_SYSTEM_BODIES[3];

  const radiusComparisonData = SOLAR_SYSTEM_BODIES.slice(1).map((b) => ({
    name: b.name.slice(0, 3),
    radius: Math.round(b.radiusKm / 1000),
  }));

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setSpeed(1.0);
        setZoom(1.0);
        setSelectedId('earth');
        setSimDays(0);
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Selected Body', value: selectedBody.name },
        { label: 'Distance', value: `${selectedBody.semiMajorAxisAU} AU` },
        { label: 'Orbital Velocity', value: `${selectedBody.orbitalVelocityKmS} km/s` },
        { label: 'Elapsed Sim Time', value: `${(simDays / 365.25).toFixed(2)} yr` },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">Select Celestial Body</div>
            <div className="grid grid-cols-3 gap-1.5">
              {SOLAR_SYSTEM_BODIES.map((body) => (
                <button
                  key={body.id}
                  type="button"
                  onClick={() => setSelectedId(body.id)}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors truncate ${
                    selectedId === body.id
                      ? 'border-[#5DEBFF] bg-[#5DEBFF]/15 text-[#5DEBFF]'
                      : 'border-slate-800 bg-[#070B18] text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {body.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Orbital Time Speed</span>
              <span className="font-mono text-[#5DEBFF]">{speed.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={6.0}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Viewport Zoom</span>
              <span className="font-mono text-[#5DEBFF]">{zoom.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min={0.6}
              max={2.2}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div className="space-y-2 border-t border-slate-800 pt-3 text-xs">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-300">Show Asteroid & Kuiper Belts</span>
              <input
                type="checkbox"
                checked={showBelts}
                onChange={(e) => setShowBelts(e.target.checked)}
                className="accent-[#5DEBFF]"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-300">Show Planet Labels</span>
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                className="accent-[#5DEBFF]"
              />
            </label>
          </div>
        </div>
      }
      centerStage={
        <div className="relative h-[430px] w-full">
          <canvas ref={canvasRef} className="h-full w-full block" />
          <div className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#070B18]/85 border border-slate-800 px-3 py-1.5 text-[11px] text-slate-300">
            Keplerian Orbits · {selectedBody.name} ({selectedBody.type})
          </div>
        </div>
      }
      rightTelemetry={
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-[#F3F7FF]">
                {selectedBody.name}
              </span>
              <span className="font-mono text-[11px] text-[#5DEBFF]">{selectedBody.type}</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              {selectedBody.description}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-800 pt-2.5 font-mono text-[11px]">
              <div>
                <span className="text-slate-400 block">Radius</span>
                <span className="text-[#F3F7FF]">{selectedBody.radiusKm.toLocaleString()} km</span>
              </div>
              <div>
                <span className="text-slate-400 block">Mass</span>
                <span className="text-[#F3F7FF]">{selectedBody.massEarths} M⊕</span>
              </div>
              <div>
                <span className="text-slate-400 block">Period</span>
                <span className="text-[#F3F7FF]">{selectedBody.orbitalPeriodDays} d</span>
              </div>
              <div>
                <span className="text-slate-400 block">Major Moons</span>
                <span className="text-[#F3F7FF]">
                  {selectedBody.moons.length > 0 ? selectedBody.moons.slice(0, 2).join(', ') : 'None'}
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">
              Planetary Radius Comparison (×1,000 km)
            </div>
            <div className="h-40 w-full rounded-xl border border-slate-800 bg-[#070B18] p-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={radiusComparisonData}>
                  <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
                  <YAxis stroke="#64748B" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B1428',
                      borderColor: '#1E293B',
                      fontSize: '11px',
                    }}
                  />
                  <Bar dataKey="radius" fill="#5DEBFF" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      }
      bottomTimeline={
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-300">
          <span>Inner Terrestrial (0.39–1.52 AU) → Asteroid Belt (~2.7 AU) → Outer Giants (5.2–30.1 AU) → Kuiper Belt (30–50 AU)</span>
        </div>
      }
    />
  );
};
