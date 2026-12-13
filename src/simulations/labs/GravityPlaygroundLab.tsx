import { Plus, Trash2 } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Area,
  AreaChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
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

interface NBody {
  id: string;
  name: string;
  mass: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  isStar?: boolean;
  trail: { x: number; y: number }[];
}

const G_BASE = 1800;

function createInitialBodies(primaryMass: number, gScale: number, ecc: number, sma: number): NBody[] {
  const G = G_BASE * gScale;
  const starMass = primaryMass * 1.0;

  const makeOrbitBody = (
    id: string,
    name: string,
    mass: number,
    dist: number,
    eFactor: number,
    radius: number,
    color: string,
    angleOffset: number,
  ): NBody => {
    const vCirc = Math.sqrt((G * starMass) / dist);
    const v = vCirc * Math.sqrt(Math.max(0.2, 1 - eFactor * 0.45));
    return {
      id,
      name,
      mass,
      x: Math.cos(angleOffset) * dist,
      y: Math.sin(angleOffset) * dist,
      vx: -Math.sin(angleOffset) * v,
      vy: Math.cos(angleOffset) * v,
      radius,
      color,
      trail: [],
    };
  };

  return [
    {
      id: 'primary',
      name: 'Primary Star',
      mass: starMass,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      radius: 17,
      color: '#FDB813',
      isStar: true,
      trail: [],
    },
    makeOrbitBody('b1', 'Inner Rocky', 0.002, 74 * sma, ecc, 5.5, '#E06B47', 0.4),
    makeOrbitBody('b2', 'Habitable World', 0.004, 122 * sma, ecc * 0.5, 7, '#38BDF8', 2.2),
    makeOrbitBody('b3', 'Gas Giant', 0.045, 185 * sma, ecc * 0.8, 12, '#D9A773', 4.3),
  ];
}

export const GravityPlaygroundLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'gravity')!;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [primaryMass, setPrimaryMass] = useState(1.0);
  const [orbitalVelMult, setOrbitalVelMult] = useState(1.0);
  const [eccentricity, setEccentricity] = useState(0.05);
  const [semiMajorAxis, setSemiMajorAxis] = useState(1.0);
  const [gConstant, setGConstant] = useState(1.0);
  const [showGrid, setShowGrid] = useState(true);
  const [showVelocity, setShowVelocity] = useState(true);
  const [showForces, setShowForces] = useState(true);
  const [showLagrange, setShowLagrange] = useState(true);
  const [showTrails, setShowTrails] = useState(true);

  const [telemetry, setTelemetry] = useState({
    simYear: 0,
    activeBodies: 4,
    ke: 0,
    pe: 0,
    speedKmS: 29.8,
    stability: 'Stable',
  });
  const [energyHistory, setEnergyHistory] = useState<{ t: number; ke: number; pe: number }[]>([]);

  const bodiesRef = useRef<NBody[]>(createInitialBodies(1.0, 1.0, 0.05, 1.0));
  const simYearRef = useRef(0);
  const configRef = useRef({
    isPlaying,
    primaryMass,
    gConstant,
    showGrid,
    showVelocity,
    showForces,
    showLagrange,
    showTrails,
  });
  configRef.current = {
    isPlaying,
    primaryMass,
    gConstant,
    showGrid,
    showVelocity,
    showForces,
    showLagrange,
    showTrails,
  };

  const resetSystem = (mass = primaryMass, g = gConstant, ecc = eccentricity, sma = semiMajorAxis) => {
    bodiesRef.current = createInitialBodies(mass, g, ecc, sma);
    simYearRef.current = 0;
    setEnergyHistory([]);
  };

  const addPresetBody = (preset: 'rocky' | 'giant' | 'moon' | 'star' | 'blackhole') => {
    const G = G_BASE * gConstant;
    const dist = 105 + Math.random() * 110;
    const angle = Math.random() * Math.PI * 2;
    const vCirc = Math.sqrt((G * primaryMass) / dist) * orbitalVelMult;
    const map = {
      rocky: { name: 'Rocky Planet', mass: 0.003, radius: 6, color: '#38BDF8' },
      giant: { name: 'Gas Giant', mass: 0.05, radius: 11, color: '#D9A773' },
      moon: { name: 'Captured Moon', mass: 0.0005, radius: 3.5, color: '#CBD5E1' },
      star: { name: 'Companion Star', mass: 0.55, radius: 13, color: '#F59E0B' },
      blackhole: { name: 'Compact Black Hole', mass: 0.9, radius: 9, color: '#DB72D9' },
    }[preset];

    bodiesRef.current.push({
      id: `${preset}-${Date.now()}`,
      name: map.name,
      mass: map.mass,
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      vx: -Math.sin(angle) * vCirc,
      vy: Math.cos(angle) * vCirc,
      radius: map.radius,
      color: map.color,
      trail: [],
    });
  };

  // Sync primary star mass slider live
  useEffect(() => {
    const primary = bodiesRef.current.find((b) => b.id === 'primary');
    if (primary) {
      primary.mass = primaryMass;
    }
  }, [primaryMass]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTs = performance.now();
    let telemetryTimer = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const stepPhysics = (dt: number) => {
      const bodies = bodiesRef.current;
      const G = G_BASE * configRef.current.gConstant;
      const softening = 140;

      const computeAcc = () =>
        bodies.map((b, i) => {
          let ax = 0;
          let ay = 0;
          for (let j = 0; j < bodies.length; j++) {
            if (i === j) continue;
            const dx = bodies[j].x - b.x;
            const dy = bodies[j].y - b.y;
            const r2 = dx * dx + dy * dy + softening;
            const invR3 = 1 / (r2 * Math.sqrt(r2));
            ax += G * bodies[j].mass * dx * invR3;
            ay += G * bodies[j].mass * dy * invR3;
          }
          return { ax, ay };
        });

      const a0 = computeAcc();
      for (let i = 0; i < bodies.length; i++) {
        bodies[i].x += bodies[i].vx * dt + 0.5 * a0[i].ax * dt * dt;
        bodies[i].y += bodies[i].vy * dt + 0.5 * a0[i].ay * dt * dt;
      }
      const a1 = computeAcc();
      for (let i = 0; i < bodies.length; i++) {
        bodies[i].vx += 0.5 * (a0[i].ax + a1[i].ax) * dt;
        bodies[i].vy += 0.5 * (a0[i].ay + a1[i].ay) * dt;
        if (configRef.current.showTrails) {
          bodies[i].trail.push({ x: bodies[i].x, y: bodies[i].y });
          if (bodies[i].trail.length > 90) bodies[i].trail.shift();
        } else {
          bodies[i].trail = [];
        }
      }
    };

    const draw = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.04);
      lastTs = now;

      const cfg = configRef.current;
      if (cfg.isPlaying) {
        const substeps = 4;
        const subDt = (dt * 0.95) / substeps;
        for (let s = 0; s < substeps; s++) {
          stepPhysics(subDt);
        }
        simYearRef.current += dt * 0.6;
      }

      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.fillStyle = '#050812';
      ctx.fillRect(0, 0, w, h);

      const bodies = bodiesRef.current;

      // Spacetime Gravitational Potential Grid (warped toward massive bodies)
      if (cfg.showGrid) {
        ctx.strokeStyle = 'rgba(67, 141, 255, 0.22)';
        ctx.lineWidth = 1;
        const step = 28;
        const warp = (gx: number, gy: number) => {
          let wx = gx;
          let wy = gy;
          for (const b of bodies) {
            if (b.mass < 0.03) continue;
            const dx = b.x - gx;
            const dy = b.y - gy;
            const d2 = dx * dx + dy * dy + 900;
            const pull = (b.mass * 380) / d2;
            wx += dx * pull;
            wy += dy * pull + (b.mass * 650) / Math.sqrt(d2);
          }
          return { x: cx + wx, y: cy + wy * 0.88 };
        };

        for (let gx = -260; gx <= 260; gx += step) {
          ctx.beginPath();
          for (let gy = -220; gy <= 220; gy += 14) {
            const p = warp(gx, gy);
            if (gy === -220) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        for (let gy = -220; gy <= 220; gy += step) {
          ctx.beginPath();
          for (let gx = -260; gx <= 260; gx += 14) {
            const p = warp(gx, gy);
            if (gx === -260) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
      }

      // Lagrange Points L1–L5 relative to primary star & largest planet
      if (cfg.showLagrange && bodies.length >= 2) {
        const star = bodies[0];
        const planet = bodies[2] || bodies[1];
        const dx = planet.x - star.x;
        const dy = planet.y - star.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 20) {
          const angle = Math.atan2(dy, dx);
          const pts = [
            { label: 'L1', r: dist * 0.84, a: angle },
            { label: 'L2', r: dist * 1.16, a: angle },
            { label: 'L3', r: dist, a: angle + Math.PI },
            { label: 'L4', r: dist, a: angle + Math.PI / 3 },
            { label: 'L5', r: dist, a: angle - Math.PI / 3 },
          ];
          ctx.font = '10px monospace';
          for (const lp of pts) {
            const lx = cx + star.x + Math.cos(lp.a) * lp.r;
            const ly = cy + star.y + Math.sin(lp.a) * lp.r * 0.88;
            ctx.strokeStyle = 'rgba(219,114,217,0.75)';
            ctx.beginPath();
            ctx.arc(lx, ly, 4, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#DB72D9';
            ctx.fillText(lp.label, lx + 6, ly + 3);
          }
        }
      }

      // Trails, Vectors & Bodies
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (cfg.showTrails && b.trail.length > 1) {
          ctx.beginPath();
          b.trail.forEach((pt, idx) => {
            const sx = cx + pt.x;
            const sy = cy + pt.y * 0.88;
            if (idx === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.strokeStyle = `${b.color}88`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        const bx = cx + b.x;
        const by = cy + b.y * 0.88;

        // Gravity Force Vector toward Primary
        if (cfg.showForces && i > 0 && bodies[0]) {
          const dx = bodies[0].x - b.x;
          const dy = bodies[0].y - b.y;
          const d = Math.hypot(dx, dy) || 1;
          const len = Math.min(48, Math.max(16, (2800 * cfg.primaryMass) / (d * d) + 14));
          const fx = bx + (dx / d) * len;
          const fy = by + (dy / d) * len * 0.88;
          ctx.strokeStyle = '#5DEBFF';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(fx, fy);
          ctx.stroke();
        }

        // Velocity Vector
        if (cfg.showVelocity && i > 0) {
          const vx = bx + b.vx * 0.38;
          const vy = by + b.vy * 0.38 * 0.88;
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(vx, vy);
          ctx.stroke();
        }

        if (b.isStar) {
          const glow = ctx.createRadialGradient(bx, by, 2, bx, by, b.radius * 2.4);
          glow.addColorStop(0, '#FFFBEB');
          glow.addColorStop(0.4, b.color);
          glow.addColorStop(1, 'rgba(253,184,19,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(bx, by, b.radius * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(bx, by, b.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Periodic Telemetry Update
      telemetryTimer += dt;
      if (telemetryTimer > 0.25) {
        telemetryTimer = 0;
        let ke = 0;
        let pe = 0;
        const G = G_BASE * cfg.gConstant;
        for (let i = 0; i < bodies.length; i++) {
          const bi = bodies[i];
          ke += 0.5 * bi.mass * (bi.vx * bi.vx + bi.vy * bi.vy);
          for (let j = i + 1; j < bodies.length; j++) {
            const bj = bodies[j];
            const d = Math.hypot(bj.x - bi.x, bj.y - bi.y) + 8;
            pe -= (G * bi.mass * bj.mass) / d;
          }
        }
        const refBody = bodies[2] || bodies[1];
        const refSpeed = refBody ? Math.hypot(refBody.vx, refBody.vy) * 2.1 : 0;
        const totalE = ke + pe;
        setTelemetry({
          simYear: Number(simYearRef.current.toFixed(1)),
          activeBodies: bodies.length,
          ke: Math.round(ke),
          pe: Math.round(pe),
          speedKmS: Number(refSpeed.toFixed(1)),
          stability: totalE < 0 ? 'Bound (Stable)' : 'Unbound / Escape',
        });
        setEnergyHistory((prev) =>
          [...prev, { t: Number(simYearRef.current.toFixed(1)), ke: Math.round(ke), pe: Math.round(Math.abs(pe)) }].slice(-24),
        );
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const potentialCurveData = useMemo(() => {
    return Array.from({ length: 19 }, (_, idx) => {
      const dist = (idx - 9) * 0.25;
      const r = Math.max(0.18, Math.abs(dist));
      const potential = -(primaryMass * gConstant) / r;
      return {
        dist: dist.toFixed(2),
        potential: Number(Math.max(-6, potential).toFixed(2)),
      };
    });
  }, [primaryMass, gConstant]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => resetSystem(1.0, 1.0, 0.05, 1.0)}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Active Bodies', value: `${telemetry.activeBodies}` },
        { label: 'Orbital Path', value: telemetry.stability },
        { label: 'Sim Time', value: `T + ${telemetry.simYear} yr` },
        { label: 'Reference Velocity', value: `${telemetry.speedKmS} km/s` },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">Object Presets (Add Body)</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['rocky', 'Rocky Planet'],
                  ['giant', 'Gas Giant'],
                  ['moon', 'Moon'],
                  ['star', 'Star'],
                  ['blackhole', 'Black Hole'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => addPresetBody(key)}
                  className="flex items-center justify-center gap-1 rounded-lg border border-slate-800 bg-[#070B18] px-2 py-1.5 text-[11px] text-slate-200 hover:border-[#5DEBFF]/50"
                >
                  <Plus className="h-3 w-3 text-[#5DEBFF]" />
                  <span>{label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  bodiesRef.current = bodiesRef.current.slice(0, 1);
                }}
                className="flex items-center justify-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2 py-1.5 text-[11px] text-rose-300 hover:bg-rose-500/20"
              >
                <Trash2 className="h-3 w-3" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Primary Mass</span>
                <span className="font-mono text-[#5DEBFF]">{primaryMass.toFixed(2)} M☉</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={2.5}
                step={0.05}
                value={primaryMass}
                onChange={(e) => setPrimaryMass(parseFloat(e.target.value))}
                className="cosmic-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Spawn Velocity Multiplier</span>
                <span className="font-mono text-[#5DEBFF]">{orbitalVelMult.toFixed(2)}×</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={1.6}
                step={0.05}
                value={orbitalVelMult}
                onChange={(e) => setOrbitalVelMult(parseFloat(e.target.value))}
                className="cosmic-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Initial Eccentricity</span>
                <span className="font-mono text-[#5DEBFF]">{eccentricity.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.6}
                step={0.05}
                value={eccentricity}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setEccentricity(val);
                  resetSystem(primaryMass, gConstant, val, semiMajorAxis);
                }}
                className="cosmic-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Semi-Major Axis Scale</span>
                <span className="font-mono text-[#5DEBFF]">{semiMajorAxis.toFixed(2)} AU</span>
              </div>
              <input
                type="range"
                min={0.7}
                max={1.3}
                step={0.05}
                value={semiMajorAxis}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setSemiMajorAxis(val);
                  resetSystem(primaryMass, gConstant, eccentricity, val);
                }}
                className="cosmic-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Gravitational Constant (G)</span>
                <span className="font-mono text-[#5DEBFF]">{gConstant.toFixed(2)}×</span>
              </div>
              <input
                type="range"
                min={0.4}
                max={2.0}
                step={0.05}
                value={gConstant}
                onChange={(e) => setGConstant(parseFloat(e.target.value))}
                className="cosmic-slider"
              />
            </div>
          </div>

          <div className="space-y-1.5 border-t border-slate-800 pt-3 text-xs">
            {(
              [
                ['Show Spacetime Grid', showGrid, setShowGrid],
                ['Show Velocity Vectors', showVelocity, setShowVelocity],
                ['Show Gravity Forces (Fg)', showForces, setShowForces],
                ['Show Lagrange Points (L1–L5)', showLagrange, setShowLagrange],
                ['Trace Orbital Paths', showTrails, setShowTrails],
              ] as const
            ).map(([label, val, setter]) => (
              <label key={label} className="flex items-center justify-between cursor-pointer">
                <span className="text-slate-300">{label}</span>
                <input
                  type="checkbox"
                  checked={val}
                  onChange={(e) => setter(e.target.checked)}
                  className="accent-[#5DEBFF]"
                />
              </label>
            ))}
          </div>
        </div>
      }
      centerStage={
        <div className="relative h-[430px] w-full">
          <canvas ref={canvasRef} className="h-full w-full block" />
          <div className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#070B18]/85 border border-slate-800 px-3 py-1.5 font-mono text-[11px] text-[#5DEBFF]">
            F = G(m₁m₂)/r² · Cyan: Gravity Vector · Green: Velocity
          </div>
        </div>
      }
      rightTelemetry={
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="rounded-lg border border-slate-800 bg-[#070B18] p-2.5">
              <div className="text-[10px] text-slate-400">Kinetic Energy</div>
              <div className="text-sm font-semibold text-[#5DEBFF]">{telemetry.ke} J*</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#070B18] p-2.5">
              <div className="text-[10px] text-slate-400">Potential Energy</div>
              <div className="text-sm font-semibold text-[#DB72D9]">{telemetry.pe} J*</div>
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-300 mb-1.5">
              Gravitational Potential Well (Φ vs. r)
            </div>
            <div className="h-36 w-full rounded-xl border border-slate-800 bg-[#070B18] p-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={potentialCurveData}>
                  <XAxis dataKey="dist" stroke="#64748B" fontSize={10} />
                  <YAxis stroke="#64748B" fontSize={10} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0B1428', borderColor: '#1E293B', fontSize: '11px' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="potential"
                    stroke="#5DEBFF"
                    fill="rgba(93,235,255,0.18)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-300 mb-1.5">
              Orbital Energy Exchange (K.E. vs |P.E.|)
            </div>
            <div className="h-36 w-full rounded-xl border border-slate-800 bg-[#070B18] p-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={energyHistory}>
                  <XAxis dataKey="t" stroke="#64748B" fontSize={10} />
                  <YAxis stroke="#64748B" fontSize={10} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0B1428', borderColor: '#1E293B', fontSize: '11px' }}
                  />
                  <Line type="monotone" dataKey="ke" stroke="#5DEBFF" dot={false} strokeWidth={2} />
                  <Line type="monotone" dataKey="pe" stroke="#DB72D9" dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      }
      bottomTimeline={
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 font-mono">
          <span>Newtonian N-Body Symplectic Integrator</span>
          <span className="text-[#5DEBFF]">Active Bodies: {telemetry.activeBodies} · {telemetry.stability}</span>
        </div>
      }
    />
  );
};
