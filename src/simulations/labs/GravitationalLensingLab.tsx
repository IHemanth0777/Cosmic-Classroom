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

export const GravitationalLensingLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'gravitational-lensing')!;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [lensMass10e12, setLensMass10e12] = useState(12); // x10^12 M_sun
  const [alignmentOffset, setAlignmentOffset] = useState(12); // px offset (0 = Einstein Ring)
  const [showPhotonRays, setShowPhotonRays] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = w / 2;
    const cy = h / 2;

    ctx.fillStyle = '#050812';
    ctx.fillRect(0, 0, w, h);

    // Subtle starfield
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = 'rgba(243,247,255,0.28)';
      ctx.fillRect(((i * 811) % 1000) * (w / 1000), ((i * 467) % 1000) * (h / 1000), 1.3, 1.3);
    }

    const einsteinR = 26 + Math.sqrt(lensMass10e12) * 14;
    const srcX = cx + alignmentOffset;
    const srcY = cy - alignmentOffset * 0.4;

    // Distorted Lensed Arcs / Einstein Ring from Thin-Lens Deflection
    const absOff = Math.abs(alignmentOffset);
    if (absOff <= 6) {
      // Nearly Symmetric Einstein Ring
      const ringGrad = ctx.createRadialGradient(cx, cy, einsteinR - 10, cx, cy, einsteinR + 10);
      ringGrad.addColorStop(0, 'rgba(93, 235, 255, 0)');
      ringGrad.addColorStop(0.5, 'rgba(93, 235, 255, 0.92)');
      ringGrad.addColorStop(1, 'rgba(219, 114, 217, 0)');
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(cx, cy, einsteinR, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Primary & Counter Lensed Tangential Arcs
      const arcAngle = Math.atan2(srcY - cy, srcX - cx);
      const spread = Math.max(0.4, 1.45 - absOff * 0.015);
      ctx.strokeStyle = '#5DEBFF';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, einsteinR + absOff * 0.25, arcAngle - spread, arcAngle + spread);
      ctx.stroke();

      ctx.strokeStyle = '#DB72D9';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(
        cx,
        cy,
        Math.max(18, einsteinR - absOff * 0.22),
        arcAngle + Math.PI - spread * 0.7,
        arcAngle + Math.PI + spread * 0.7,
      );
      ctx.stroke();
    }

    // Optional Curved Light Path Schematic
    if (showPhotonRays) {
      ctx.strokeStyle = 'rgba(93, 235, 255, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(20, cy - 35);
      ctx.quadraticCurveTo(cx, cy - einsteinR * 1.4, w - 20, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(20, cy + 35);
      ctx.quadraticCurveTo(cx, cy + einsteinR * 1.4, w - 20, cy);
      ctx.stroke();
    }

    // Foreground Massive Galaxy Cluster Lens
    const lensGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 26);
    lensGlow.addColorStop(0, '#FFFBEB');
    lensGlow.addColorStop(0.45, '#F59E0B');
    lensGlow.addColorStop(1, 'rgba(245,158,11,0)');
    ctx.fillStyle = lensGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, 26, 0, Math.PI * 2);
    ctx.fill();

    // Unlensed True Source Position Indicator
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(srcX, srcY, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }, [lensMass10e12, alignmentOffset, showPhotonRays]);

  const einsteinArcsec = (1.15 * Math.sqrt(lensMass10e12)).toFixed(2);
  const magnification = Math.max(1.4, Math.min(28, (32 / (Math.abs(alignmentOffset) + 1.2)))).toFixed(1);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setLensMass10e12(12);
        setAlignmentOffset(12);
        setShowPhotonRays(true);
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Foreground Lens Mass', value: `${lensMass10e12} × 10¹² M☉` },
        { label: 'Einstein Radius (θ_E)', value: `${einsteinArcsec}"` },
        { label: 'Flux Magnification', value: `${magnification}×` },
        { label: 'Lensing Regime', value: Math.abs(alignmentOffset) <= 6 ? 'Einstein Ring' : 'Multiple Lensed Arcs' },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Foreground Cluster Mass</span>
              <span className="font-mono text-[#5DEBFF]">{lensMass10e12} × 10¹² M☉</span>
            </div>
            <input
              type="range"
              min={2}
              max={40}
              step={1}
              value={lensMass10e12}
              onChange={(e) => setLensMass10e12(parseInt(e.target.value, 10))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Source Alignment Offset</span>
              <span className="font-mono text-[#5DEBFF]">{alignmentOffset} px</span>
            </div>
            <input
              type="range"
              min={-60}
              max={60}
              step={1}
              value={alignmentOffset}
              onChange={(e) => setAlignmentOffset(parseInt(e.target.value, 10))}
              className="cosmic-slider"
            />
            <button
              type="button"
              onClick={() => setAlignmentOffset(0)}
              className="mt-2 w-full rounded-lg border border-[#5DEBFF]/40 bg-[#5DEBFF]/10 px-2.5 py-1.5 text-xs font-medium text-[#5DEBFF]"
            >
              Center Align (Form Einstein Ring)
            </button>
          </div>

          <label className="flex items-center justify-between text-xs cursor-pointer border-t border-slate-800 pt-3">
            <span className="text-slate-300">Show Curved Light Rays</span>
            <input
              type="checkbox"
              checked={showPhotonRays}
              onChange={(e) => setShowPhotonRays(e.target.checked)}
              className="accent-[#5DEBFF]"
            />
          </label>
        </div>
      }
      centerStage={
        <div className="relative h-[400px] w-full">
          <canvas ref={canvasRef} className="h-full w-full block" />
          <div className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#070B18]/85 border border-slate-800 px-3 py-1.5 font-mono text-[11px] text-[#DB72D9]">
            Dashed Circle: True Background Source · Glowing Arcs: Observed Lensed Images
          </div>
        </div>
      }
      rightTelemetry={
        <div className="space-y-3 text-xs">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3">
            <div className="text-slate-400">Einstein Ring Formula</div>
            <div className="font-mono text-sm text-[#5DEBFF] mt-1">
              θ_E = √(4GM/c² · D_LS / (D_L D_S))
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-slate-300 leading-relaxed">
            Because light follows curved spacetime geodesics, foreground galaxy clusters act as natural cosmic telescopes—magnifying faint early galaxies and revealing invisible dark matter mass.
          </div>
        </div>
      }
    />
  );
};
