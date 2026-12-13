import { ArrowRight, FlaskConical, Play, Pause } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { SOLAR_SYSTEM_BODIES } from '../data/simulationsData';
import { SimulationId } from '../types/cosmic';

interface HeroSectionProps {
  onStartLearning: () => void;
  onExploreLabs: () => void;
  onOpenSimulation: (simId: SimulationId) => void;
}

const FEATURED_HERO_SIMS: {
  id: SimulationId;
  title: string;
  subtitle: string;
  accent: string;
}[] = [
  {
    id: 'solar-system',
    title: 'Solar System Explorer',
    subtitle: 'Keplerian orbits & planets',
    accent: '#5DEBFF',
  },
  {
    id: 'black-hole',
    title: 'Black Hole Event Horizon',
    subtitle: 'Lensing & accretion disk',
    accent: '#DB72D9',
  },
  {
    id: 'hr-diagram',
    title: 'Stellar Evolution / H-R Diagram',
    subtitle: 'Luminosity & fusion tracks',
    accent: '#F59E0B',
  },
  {
    id: 'big-bang',
    title: 'Big Bang Expansion',
    subtitle: '13.8 Gyr cosmic evolution',
    accent: '#9A68FF',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartLearning,
  onExploreLabs,
  onOpenSimulation,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [speedMult, setSpeedMult] = useState(1.2);
  const [starMass, setStarMass] = useState(1.0);
  const [orbitScale, setOrbitScale] = useState(1.0);
  const [paused, setPaused] = useState(false);
  const [hoveredPlanet, setHoveredPlanet] = useState<string>('Earth');

  const paramsRef = useRef({ speedMult, starMass, orbitScale, paused });
  paramsRef.current = { speedMult, starMass, orbitScale, paused };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 12.4;

    // Generate deterministic starfield
    const stars = Array.from({ length: 240 }, (_, i) => ({
      x: ((i * 7919) % 1000) / 1000,
      y: ((i * 6271) % 1000) / 1000,
      r: (i % 5 === 0 ? 1.8 : i % 2 === 0 ? 1.1 : 0.7),
      alpha: 0.25 + ((i * 17) % 70) / 100,
      twinkleSpeed: 0.5 + (i % 7) * 0.3,
    }));

    // Asteroid belt dots
    const asteroids = Array.from({ length: 130 }, (_, i) => ({
      angle: ((i * 137.5) % 360) * (Math.PI / 180),
      offset: -6 + ((i * 29) % 13),
      speed: 0.14 + (i % 5) * 0.015,
      size: i % 4 === 0 ? 1.5 : 0.9,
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

    let lastTs = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const { speedMult: sp, starMass: sm, orbitScale: os, paused: isPaused } = paramsRef.current;
      if (!isPaused) {
        // Keplerian angular velocity scales with sqrt(starMass)
        time += dt * sp * Math.sqrt(sm) * 0.75;
      }

      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      // Deep space background gradient + subtle nebula clouds
      const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.58, 30, w * 0.5, h * 0.5, w * 0.75);
      bgGrad.addColorStop(0, '#101C3B');
      bgGrad.addColorStop(0.45, '#0B1328');
      bgGrad.addColorStop(1, '#070B18');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Soft magenta & cyan cosmic nebula glows
      const neb1 = ctx.createRadialGradient(w * 0.24, h * 0.34, 10, w * 0.24, h * 0.34, w * 0.32);
      neb1.addColorStop(0, 'rgba(154, 104, 255, 0.16)');
      neb1.addColorStop(0.5, 'rgba(219, 114, 217, 0.07)');
      neb1.addColorStop(1, 'rgba(7, 11, 24, 0)');
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, w, h);

      const neb2 = ctx.createRadialGradient(w * 0.78, h * 0.68, 10, w * 0.78, h * 0.68, w * 0.28);
      neb2.addColorStop(0, 'rgba(93, 235, 255, 0.12)');
      neb2.addColorStop(0.6, 'rgba(67, 141, 255, 0.05)');
      neb2.addColorStop(1, 'rgba(7, 11, 24, 0)');
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, w, h);

      // Background starfield
      for (const s of stars) {
        const pulse = 0.75 + 0.25 * Math.sin(now * 0.001 * s.twinkleSpeed + s.x * 20);
        ctx.fillStyle = `rgba(243, 247, 255, ${s.alpha * pulse})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Distant background spiral galaxy at bottom-right (matching screenshot 3)
      ctx.save();
      ctx.translate(w * 0.81, h * 0.82);
      ctx.rotate(-0.35);
      ctx.scale(1.3, 0.56);
      const galGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 72);
      galGlow.addColorStop(0, 'rgba(255, 240, 200, 0.55)');
      galGlow.addColorStop(0.35, 'rgba(154, 104, 255, 0.22)');
      galGlow.addColorStop(1, 'rgba(7, 11, 24, 0)');
      ctx.fillStyle = galGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 72, 0, Math.PI * 2);
      ctx.fill();
      for (let arm = 0; arm < 2; arm++) {
        ctx.beginPath();
        for (let t = 0.2; t < 4.2; t += 0.15) {
          const rad = t * 14;
          const ang = t * 1.45 + arm * Math.PI;
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (t === 0.2) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = 'rgba(200, 225, 255, 0.22)';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.restore();

      // Central Interactive Solar System (tilted perspective ellipse like reference screenshot 3)
      const cx = w * 0.5;
      const cy = h * 0.62;
      const tiltY = 0.44;
      const baseScale = Math.min(w / 1150, 1.05) * os;

      // Orbit rings & Asteroid belt
      const planets = SOLAR_SYSTEM_BODIES.slice(1);
      planets.forEach((p, idx) => {
        const rx = p.displayOrbitRadius * 1.15 * baseScale;
        const ry = rx * tiltY;

        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          hoveredPlanet === p.name
            ? 'rgba(93, 235, 255, 0.55)'
            : idx % 2 === 0
            ? 'rgba(93, 235, 255, 0.22)'
            : 'rgba(148, 163, 184, 0.18)';
        ctx.lineWidth = hoveredPlanet === p.name ? 1.5 : 1;
        ctx.stroke();
      });

      // Asteroid belt between Mars (idx 3) and Jupiter (idx 4)
      const beltRadius = 176 * 1.15 * baseScale;
      for (const ast of asteroids) {
        const a = ast.angle + time * ast.speed;
        const rx = beltRadius + ast.offset * baseScale;
        const ry = rx * tiltY;
        const ax = cx + Math.cos(a) * rx;
        const ay = cy + Math.sin(a) * ry;
        ctx.fillStyle = 'rgba(203, 213, 225, 0.45)';
        ctx.beginPath();
        ctx.arc(ax, ay, ast.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Depth-sorted rendering of Sun & Planets so front planets pass over Sun cleanly
      const renderItems: { y: number; draw: () => void }[] = [];

      // Sun
      const sunRadius = Math.max(18, 28 * Math.pow(sm, 0.28) * Math.min(w / 1050, 1.05));
      renderItems.push({
        y: cy,
        draw: () => {
          const sunCorona = ctx.createRadialGradient(cx, cy, sunRadius * 0.3, cx, cy, sunRadius * 3.1);
          sunCorona.addColorStop(0, 'rgba(255, 235, 165, 0.95)');
          sunCorona.addColorStop(0.28, 'rgba(253, 184, 19, 0.55)');
          sunCorona.addColorStop(0.6, 'rgba(245, 158, 11, 0.14)');
          sunCorona.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = sunCorona;
          ctx.beginPath();
          ctx.arc(cx, cy, sunRadius * 3.1, 0, Math.PI * 2);
          ctx.fill();

          const sunDisc = ctx.createRadialGradient(
            cx - sunRadius * 0.25,
            cy - sunRadius * 0.25,
            2,
            cx,
            cy,
            sunRadius,
          );
          sunDisc.addColorStop(0, '#FFFBEB');
          sunDisc.addColorStop(0.45, '#FDE047');
          sunDisc.addColorStop(1, '#EA580C');
          ctx.fillStyle = sunDisc;
          ctx.beginPath();
          ctx.arc(cx, cy, sunRadius, 0, Math.PI * 2);
          ctx.fill();
        },
      });

      // Planets
      planets.forEach((p, idx) => {
        const angularSpeed = (365.25 / p.orbitalPeriodDays) * 0.85;
        const angle = time * angularSpeed + idx * 1.15;
        const rx = p.displayOrbitRadius * 1.15 * baseScale;
        const ry = rx * tiltY;
        const px = cx + Math.cos(angle) * rx;
        const py = cy + Math.sin(angle) * ry;
        const pr = Math.max(3.5, p.displayRadius * Math.min(w / 1100, 1.0));

        renderItems.push({
          y: py,
          draw: () => {
            // Saturn ring back/front
            if (p.ringColor) {
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(-0.26);
              ctx.beginPath();
              ctx.ellipse(0, 0, pr * 2.15, pr * 0.65, 0, 0, Math.PI * 2);
              ctx.strokeStyle = 'rgba(229, 206, 154, 0.75)';
              ctx.lineWidth = Math.max(2, pr * 0.35);
              ctx.stroke();
              ctx.restore();
            }

            // Planet sphere shading
            const grad = ctx.createRadialGradient(px - pr * 0.3, py - pr * 0.3, pr * 0.1, px, py, pr);
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(0.28, p.color);
            grad.addColorStop(1, '#0B1428');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(px, py, pr, 0, Math.PI * 2);
            ctx.fill();

            if (hoveredPlanet === p.name) {
              ctx.strokeStyle = '#5DEBFF';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(px, py, pr + 4, 0, Math.PI * 2);
              ctx.stroke();
            }
          },
        });
      });

      renderItems.sort((a, b) => a.y - b.y).forEach((item) => item.draw());

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [hoveredPlanet]);

  const selectedBody =
    SOLAR_SYSTEM_BODIES.find((b) => b.name === hoveredPlanet) || SOLAR_SYSTEM_BODIES[3];

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800/80 bg-[#070B18]"
    >
      {/* Interactive Solar System Canvas Backdrop */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
        {/* Top Hero Title & Primary CTAs (matches Screenshot 3 centerpiece) */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#F3F7FF] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
            COSMIC CLASSROOM
          </h1>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Explore the Universe. Visualize the Impossible. Understand the Cosmos.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onStartLearning}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5DEBFF] via-[#438DFF] to-[#9A68FF] px-6 py-3 text-sm font-semibold text-[#070B18] shadow-[0_0_24px_rgba(93,235,255,0.35)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
            >
              <span>Start Learning</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onExploreLabs}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600/80 bg-[#151F34]/85 px-6 py-3 text-sm font-semibold text-[#F3F7FF] hover:border-[#5DEBFF]/60 hover:bg-[#1A2742] transition-all whitespace-nowrap shrink-0"
            >
              <FlaskConical className="h-4 w-4 text-[#5DEBFF]" />
              <span>Explore Virtual Labs</span>
            </button>
          </div>
        </div>

        {/* Floating Left & Right Observatory Panels flanking the Interactive Solar System */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          {/* LEFT FLOATING PANEL — MODULE 01: SOLAR SYSTEM & PLANETARY SCIENCE */}
          <div className="lg:col-span-3 rounded-2xl cosmic-panel p-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div>
                <div className="font-mono text-[11px] font-medium text-[#5DEBFF]">MODULE 01</div>
                <h2 className="font-display text-xs font-semibold tracking-wide text-[#F3F7FF]">
                  SOLAR SYSTEM & PLANETARY SCIENCE
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play hero solar system' : 'Pause hero solar system'}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700 bg-[#0B1428] text-[#5DEBFF] hover:border-[#5DEBFF]/50"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            </div>

            {/* Mini Solar System Diagram with Gravity Vectors */}
            <div className="mt-3 rounded-xl border border-slate-800/90 bg-[#070B18]/80 p-3">
              <svg viewBox="0 0 240 120" className="w-full h-28" aria-label="Mini solar system gravity vector diagram">
                <ellipse cx="120" cy="60" rx="95" ry="38" fill="none" stroke="rgba(93,235,255,0.22)" strokeWidth="1" />
                <ellipse cx="120" cy="60" rx="68" ry="27" fill="none" stroke="rgba(67,141,255,0.28)" strokeWidth="1" />
                <ellipse cx="120" cy="60" rx="40" ry="16" fill="none" stroke="rgba(154,104,255,0.3)" strokeWidth="1" />
                <circle cx="120" cy="60" r="11" fill="#FDB813" />
                <circle cx="120" cy="60" r="18" fill="rgba(253,184,19,0.18)" />
                {/* Gravity vector arrows */}
                <line x1="184" y1="68" x2="152" y2="63" stroke="#5DEBFF" strokeWidth="1.4" strokeDasharray="3 2" />
                <polygon points="150,63 156,60 155,66" fill="#5DEBFF" />
                <circle cx="188" cy="69" r="5" fill="#38BDF8" />
                <circle cx="84" cy="48" r="3.5" fill="#E06B47" />
                <circle cx="48" cy="78" r="6" fill="#D9A773" />
                <text x="155" y="55" fill="#5DEBFF" fontSize="8" fontFamily="monospace">Fg</text>
              </svg>

              {/* Quick Planet Inspector Pills */}
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-300">
                <span className="font-medium text-[#5DEBFF]">{selectedBody.name}</span>
                <span className="font-mono text-slate-400">
                  {selectedBody.semiMajorAxisAU} AU · {selectedBody.orbitalVelocityKmS} km/s
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {SOLAR_SYSTEM_BODIES.slice(1, 6).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setHoveredPlanet(b.name)}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
                      hoveredPlanet === b.name
                        ? 'bg-[#5DEBFF]/20 text-[#5DEBFF] border border-[#5DEBFF]/40'
                        : 'bg-[#0B1428] text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Gravity Vector & Orbital Controls */}
            <div className="mt-3.5 space-y-2.5">
              <div className="text-[11px] font-medium text-slate-400">GRAVITY VECTORS & ORBITS</div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Speed</span>
                  <span className="font-mono text-[#5DEBFF]">{speedMult.toFixed(1)}×</span>
                </div>
                <input
                  type="range"
                  min={0.2}
                  max={4.0}
                  step={0.1}
                  value={speedMult}
                  onChange={(e) => setSpeedMult(parseFloat(e.target.value))}
                  aria-label="Solar system orbital speed"
                  className="cosmic-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Mass</span>
                  <span className="font-mono text-[#5DEBFF]">{starMass.toFixed(2)} M☉</span>
                </div>
                <input
                  type="range"
                  min={0.4}
                  max={2.5}
                  step={0.05}
                  value={starMass}
                  onChange={(e) => setStarMass(parseFloat(e.target.value))}
                  aria-label="Central star mass"
                  className="cosmic-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Distance</span>
                  <span className="font-mono text-[#5DEBFF]">{orbitScale.toFixed(2)}×</span>
                </div>
                <input
                  type="range"
                  min={0.7}
                  max={1.25}
                  step={0.05}
                  value={orbitScale}
                  onChange={(e) => setOrbitScale(parseFloat(e.target.value))}
                  aria-label="Orbital distance scale"
                  className="cosmic-slider"
                />
              </div>
            </div>
          </div>

          {/* CENTER STAGE SPACER (lets the interactive 3D-perspective solar system breathe unobstructed) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col items-center justify-end min-h-[340px] pointer-events-none">
            <div className="rounded-lg bg-[#070B18]/75 border border-slate-800/80 px-3 py-1.5 text-[11px] text-slate-400">
              Interactive Keplerian Solar System · Illustrative planetary radii for visual clarity
            </div>
          </div>

          {/* RIGHT FLOATING PANEL — VIRTUAL SIMULATION LAB */}
          <div className="lg:col-span-3 rounded-2xl cosmic-panel p-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <h2 className="font-display text-xs font-semibold tracking-wide text-[#F3F7FF]">
                VIRTUAL SIMULATION LAB
              </h2>
              <button
                type="button"
                onClick={onExploreLabs}
                className="text-[11px] font-medium text-[#5DEBFF] hover:underline"
              >
                All 12 Labs
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {FEATURED_HERO_SIMS.map((sim) => (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => onOpenSimulation(sim.id)}
                  className="group rounded-xl border border-slate-800/90 bg-[#0B1428]/90 p-2 text-left hover:border-[#5DEBFF]/55 transition-all"
                >
                  {/* Procedural Thumbnail Graphic */}
                  <div className="h-16 w-full rounded-lg bg-[#070B18] border border-slate-800/70 overflow-hidden flex items-center justify-center relative">
                    {sim.id === 'solar-system' && (
                      <svg viewBox="0 0 120 64" className="w-full h-full">
                        <ellipse cx="60" cy="32" rx="46" ry="18" fill="none" stroke="rgba(93,235,255,0.35)" />
                        <ellipse cx="60" cy="32" rx="30" ry="11" fill="none" stroke="rgba(67,141,255,0.4)" />
                        <circle cx="60" cy="32" r="7" fill="#FDB813" />
                        <circle cx="90" cy="32" r="3" fill="#38BDF8" />
                        <circle cx="22" cy="40" r="4.5" fill="#D9A773" />
                      </svg>
                    )}
                    {sim.id === 'black-hole' && (
                      <svg viewBox="0 0 120 64" className="w-full h-full">
                        <ellipse cx="60" cy="32" rx="44" ry="12" fill="none" stroke="#F59E0B" strokeWidth="3" opacity="0.7" />
                        <ellipse cx="60" cy="32" rx="22" ry="20" fill="none" stroke="#DB72D9" strokeWidth="1.5" opacity="0.6" />
                        <circle cx="60" cy="32" r="11" fill="#03050A" stroke="#FDE047" strokeWidth="1.2" />
                      </svg>
                    )}
                    {sim.id === 'hr-diagram' && (
                      <svg viewBox="0 0 120 64" className="w-full h-full">
                        <path d="M 18 12 Q 55 32 102 52" fill="none" stroke="#5DEBFF" strokeWidth="2" />
                        <path d="M 60 34 Q 82 22 98 16" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
                        <circle cx="30" cy="18" r="2.5" fill="#5DEBFF" />
                        <circle cx="62" cy="34" r="3" fill="#FDE047" />
                        <circle cx="95" cy="16" r="3.5" fill="#EF4444" />
                      </svg>
                    )}
                    {sim.id === 'big-bang' && (
                      <svg viewBox="0 0 120 64" className="w-full h-full">
                        <defs>
                          <linearGradient id="bbHeroGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#FDE047" />
                            <stop offset="50%" stopColor="#DB72D9" />
                            <stop offset="100%" stopColor="#438DFF" />
                          </linearGradient>
                        </defs>
                        <path d="M 16 32 Q 48 10 104 8 L 104 56 Q 48 54 16 32 Z" fill="url(#bbHeroGrad)" opacity="0.28" />
                        <ellipse cx="104" cy="32" rx="6" ry="24" fill="none" stroke="#5DEBFF" strokeWidth="1.2" />
                        <ellipse cx="70" cy="32" rx="5" ry="18" fill="none" stroke="#9A68FF" strokeWidth="1" />
                        <circle cx="18" cy="32" r="5" fill="#FFFBEB" />
                      </svg>
                    )}
                  </div>
                  <div className="mt-2 text-xs font-medium text-[#F3F7FF] group-hover:text-[#5DEBFF] leading-snug">
                    {sim.title}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-400 truncate">{sim.subtitle}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
