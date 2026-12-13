import React, { useEffect, useState } from 'react';
import { SIMULATIONS_CATALOG } from '../../data/simulationsData';
import { SimulationId } from '../../types/cosmic';
import { SimulationShell } from '../SimulationShell';

interface LabProps {
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

export const EclipseLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'eclipses')!;
  const [isPlaying, setIsPlaying] = useState(false);
  const [moonAngleDeg, setMoonAngleDeg] = useState(180); // 180 = between Sun & Earth (Solar Eclipse); 0 = behind Earth (Lunar Eclipse)
  const [orbitalTiltDeg, setOrbitalTiltDeg] = useState(0); // 0° to 5.14°
  const [moonDistanceKm, setMoonDistanceKm] = useState(363300); // Perigee 363,300 to Apogee 405,500

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setMoonAngleDeg((prev) => (prev + 1.5) % 360);
    }, 50);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  // Compute alignment geometry
  const rad = (moonAngleDeg * Math.PI) / 180;
  const earthX = 270;
  const earthY = 140;
  const orbitRx = 92 * (moonDistanceKm / 384400);
  const moonX = earthX + Math.cos(rad) * orbitRx;
  const moonY = earthY + Math.sin(rad) * 42 + (orbitalTiltDeg / 5.14) * Math.cos(rad) * 26;

  const isSolarAlign = Math.abs(moonAngleDeg - 180) < 14 && orbitalTiltDeg < 1.8;
  const isLunarAlign = (moonAngleDeg < 14 || moonAngleDeg > 346) && orbitalTiltDeg < 2.2;
  const isAnnular = moonDistanceKm > 388000;

  const eclipseStatus = isSolarAlign
    ? isAnnular
      ? 'Annular Solar Eclipse (Ring of Fire)'
      : 'Total Solar Eclipse (Umbra Hits Earth)'
    : isLunarAlign
    ? 'Total Lunar Eclipse (Coppery Red Moon)'
    : orbitalTiltDeg > 2
    ? 'Shadow Misses (5.14° Orbital Tilt)'
    : 'No Eclipse Alignment';

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setMoonAngleDeg(180);
        setOrbitalTiltDeg(0);
        setMoonDistanceKm(363300);
        setIsPlaying(false);
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Alignment State', value: eclipseStatus },
        { label: 'Moon Phase Angle', value: `${Math.round(moonAngleDeg)}°` },
        { label: 'Orbital Tilt', value: `${orbitalTiltDeg.toFixed(2)}°` },
        { label: 'Earth–Moon Dist', value: `${moonDistanceKm.toLocaleString()} km` },
      ]}
      leftControls={
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMoonAngleDeg(180);
                setOrbitalTiltDeg(0);
              }}
              className="rounded-lg border border-slate-700 bg-[#070B18] px-2.5 py-1.5 text-xs text-[#5DEBFF] hover:border-[#5DEBFF]/50"
            >
              Solar Alignment
            </button>
            <button
              type="button"
              onClick={() => {
                setMoonAngleDeg(0);
                setOrbitalTiltDeg(0);
              }}
              className="rounded-lg border border-slate-700 bg-[#070B18] px-2.5 py-1.5 text-xs text-[#DB72D9] hover:border-[#DB72D9]/50"
            >
              Lunar Alignment
            </button>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Moon Orbital Position</span>
              <span className="font-mono text-[#5DEBFF]">{Math.round(moonAngleDeg)}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              step={1}
              value={moonAngleDeg}
              onChange={(e) => setMoonAngleDeg(parseInt(e.target.value, 10))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Orbital Inclination (Real = 5.14°)</span>
              <span className="font-mono text-[#5DEBFF]">{orbitalTiltDeg.toFixed(2)}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={5.14}
              step={0.1}
              value={orbitalTiltDeg}
              onChange={(e) => setOrbitalTiltDeg(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Earth–Moon Distance</span>
              <span className="font-mono text-[#5DEBFF]">{(moonDistanceKm / 1000).toFixed(1)}k km</span>
            </div>
            <input
              type="range"
              min={360000}
              max={405500}
              step={1000}
              value={moonDistanceKm}
              onChange={(e) => setMoonDistanceKm(parseInt(e.target.value, 10))}
              className="cosmic-slider"
            />
          </div>
        </div>
      }
      centerStage={
        <div className="p-4 bg-[#050812]">
          <svg viewBox="0 0 440 280" className="w-full h-[360px]">
            {/* Sun */}
            <circle cx="48" cy="140" r="32" fill="#FDB813" />
            <circle cx="48" cy="140" r="46" fill="rgba(253,184,19,0.18)" />
            <text x="36" y="196" fill="#FDE047" fontSize="11" fontFamily="monospace">Sun</text>

            {/* Moon Orbit Ellipse */}
            <ellipse
              cx={earthX}
              cy={earthY}
              rx={orbitRx}
              ry={42}
              fill="none"
              stroke="rgba(148,163,184,0.3)"
              strokeDasharray="4 3"
            />

            {/* Penumbra & Umbra Shadow Cones from Moon when near Solar Eclipse */}
            {moonX < earthX && (
              <>
                <polygon
                  points={`${moonX},${moonY - 8} ${moonX + 180},${moonY - 28} ${moonX + 180},${moonY + 28} ${moonX},${moonY + 8}`}
                  fill="rgba(148,163,184,0.12)"
                />
                <polygon
                  points={`${moonX},${moonY - 7} ${moonX + (isAnnular ? 78 : 115)},${moonY} ${moonX},${moonY + 7}`}
                  fill="rgba(2,6,23,0.9)"
                  stroke="rgba(93,235,255,0.25)"
                />
              </>
            )}

            {/* Earth Shadow Cone for Lunar Eclipse */}
            <polygon
              points={`${earthX},${earthY - 18} ${earthX + 145},${earthY} ${earthX},${earthY + 18}`}
              fill="rgba(2,6,23,0.85)"
              stroke="rgba(239,68,68,0.2)"
            />

            {/* Earth */}
            <circle cx={earthX} cy={earthY} r="18" fill="#38BDF8" />
            <text x={earthX - 16} y={earthY + 34} fill="#38BDF8" fontSize="11" fontFamily="monospace">
              Earth
            </text>

            {/* Moon */}
            <circle
              cx={moonX}
              cy={moonY}
              r="7.5"
              fill={isLunarAlign ? '#DC2626' : '#E2E8F0'}
              stroke="#94A3B8"
              strokeWidth="1"
            />
            <text x={moonX - 14} y={moonY - 13} fill="#E2E8F0" fontSize="10" fontFamily="monospace">
              Moon
            </text>
          </svg>
        </div>
      }
      rightTelemetry={
        <div className="space-y-4 text-xs">
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-center">
            <div className="text-slate-400 mb-2">Simulated Sky View from Earth</div>
            <svg viewBox="0 0 140 140" className="mx-auto h-32 w-32 rounded-full bg-[#02040A] border border-slate-800">
              {isSolarAlign ? (
                <>
                  <circle cx="70" cy="70" r="38" fill="rgba(253,224,71,0.25)" />
                  <circle cx="70" cy="70" r="24" fill="#FDB813" />
                  <circle cx="70" cy="70" r={isAnnular ? 20 : 25} fill="#02040A" />
                </>
              ) : isLunarAlign ? (
                <circle cx="70" cy="70" r="24" fill="#B91C1C" />
              ) : (
                <circle cx="70" cy="70" r="24" fill="#FDB813" />
              )}
            </svg>
            <div className="mt-2 font-semibold text-[#5DEBFF]">{eclipseStatus}</div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-slate-300 leading-relaxed">
            <span className="font-semibold text-[#F59E0B]">Umbra vs Penumbra:</span> Inside the dark central umbra, sunlight is completely blocked; inside the outer penumbra, only part of the Sun is covered.
          </div>
        </div>
      }
    />
  );
};
