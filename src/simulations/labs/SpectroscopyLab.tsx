import React, { useMemo, useState } from 'react';
import { SIMULATIONS_CATALOG } from '../../data/simulationsData';
import { SimulationId } from '../../types/cosmic';
import { SimulationShell } from '../SimulationShell';

interface LabProps {
  onSwitchSimulation: (id: SimulationId) => void;
  onBack?: () => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

type SpectrumMode = 'absorption' | 'emission' | 'continuous';
type ElementKey = 'hydrogen' | 'helium' | 'sodium' | 'iron' | 'mystery';

const ELEMENT_LINES: Record<ElementKey, { name: string; linesNm: number[] }> = {
  hydrogen: { name: 'Hydrogen (Balmer Series)', linesNm: [410.2, 434.0, 486.1, 656.3] },
  helium: { name: 'Helium (He I)', linesNm: [447.1, 471.3, 501.6, 587.6, 667.8] },
  sodium: { name: 'Sodium (Na D Doublet)', linesNm: [589.0, 589.6] },
  iron: { name: 'Iron (Fe I / Fe II)', linesNm: [438.4, 495.8, 516.9, 527.0, 532.8] },
  mystery: { name: 'Mystery Star (H + Na)', linesNm: [434.0, 486.1, 589.0, 589.6, 656.3] },
};

function wavelengthToColor(nm: number): string {
  if (nm < 380 || nm > 750) return '#334155';
  if (nm < 440) return '#8B5CF6';
  if (nm < 490) return '#3B82F6';
  if (nm < 510) return '#06B6D4';
  if (nm < 580) return '#22C55E';
  if (nm < 645) return '#F59E0B';
  return '#EF4444';
}

export const SpectroscopyLab: React.FC<LabProps> = ({
  onSwitchSimulation,
  onBack,
  isCompleted,
  onMarkCompleted,
}) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === 'spectroscopy')!;
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<SpectrumMode>('absorption');
  const [element, setElement] = useState<ElementKey>('hydrogen');
  const [redshiftZ, setRedshiftZ] = useState(0); // -0.15 (blueshift) to +0.25 (redshift)
  const [guess, setGuess] = useState('');

  const shiftedLines = useMemo(() => {
    return ELEMENT_LINES[element].linesNm.map((lam) => ({
      rest: lam,
      observed: Number((lam * (1 + redshiftZ)).toFixed(1)),
    }));
  }, [element, redshiftZ]);

  const shiftLabel =
    redshiftZ > 0.005 ? 'Redshifted (Receding)' : redshiftZ < -0.005 ? 'Blueshifted (Approaching)' : 'Rest Frame (z = 0)';

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setMode('absorption');
        setElement('hydrogen');
        setRedshiftZ(0);
        setGuess('');
      }}
      onSwitchSimulation={onSwitchSimulation}
      onBack={onBack}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      topMetrics={[
        { label: 'Spectrum Mode', value: mode.toUpperCase() },
        { label: 'Sample', value: ELEMENT_LINES[element].name },
        { label: 'Redshift (z)', value: redshiftZ.toFixed(3) },
        { label: 'Doppler State', value: shiftLabel },
      ]}
      leftControls={
        <div className="space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">Spectrum Type</div>
            <div className="grid grid-cols-3 gap-1.5">
              {(['continuous', 'absorption', 'emission'] as SpectrumMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium capitalize ${
                    mode === m
                      ? 'border-[#5DEBFF] bg-[#5DEBFF]/15 text-[#5DEBFF]'
                      : 'border-slate-800 bg-[#070B18] text-slate-300'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">Element / Star Sample</div>
            <div className="space-y-1.5">
              {(Object.keys(ELEMENT_LINES) as ElementKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setElement(key)}
                  className={`w-full rounded-lg border px-3 py-1.5 text-left text-xs ${
                    element === key
                      ? 'border-[#5DEBFF] bg-[#5DEBFF]/15 text-[#5DEBFF]'
                      : 'border-slate-800 bg-[#070B18] text-slate-300'
                  }`}
                >
                  {ELEMENT_LINES[key].name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Redshift / Blueshift (z)</span>
              <span className="font-mono text-[#5DEBFF]">{redshiftZ.toFixed(3)}</span>
            </div>
            <input
              type="range"
              min={-0.15}
              max={0.25}
              step={0.005}
              value={redshiftZ}
              onChange={(e) => setRedshiftZ(parseFloat(e.target.value))}
              className="cosmic-slider"
            />
          </div>
        </div>
      }
      centerStage={
        <div className="p-6 space-y-6 bg-[#050812] min-h-[380px] flex flex-col justify-center">
          <div>
            <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
              <span>380 nm (Violet)</span>
              <span>Observed Spectrum ({shiftLabel})</span>
              <span>750 nm (Red)</span>
            </div>

            {/* Interactive Visible Light Spectrum Bar */}
            <div className="relative h-28 w-full rounded-xl border border-slate-700 overflow-hidden bg-[#04060D]">
              {mode !== 'emission' && (
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, #4C1D95 0%, #2563EB 20%, #06B6D4 35%, #22C55E 52%, #EAB308 70%, #EF4444 88%, #7F1D1D 100%)',
                  }}
                />
              )}

              {mode !== 'continuous' &&
                shiftedLines.map((ln, idx) => {
                  const pct = ((ln.observed - 380) / (750 - 380)) * 100;
                  if (pct < 0 || pct > 100) return null;
                  return (
                    <div
                      key={`${ln.rest}-${idx}`}
                      title={`Rest: ${ln.rest} nm → Observed: ${ln.observed} nm`}
                      className="absolute top-0 bottom-0 w-1"
                      style={{
                        left: `${pct}%`,
                        backgroundColor: mode === 'absorption' ? '#04060D' : wavelengthToColor(ln.observed),
                        boxShadow:
                          mode === 'emission'
                            ? `0 0 10px ${wavelengthToColor(ln.observed)}`
                            : 'none',
                      }}
                    />
                  );
                })}
            </div>
          </div>

          {/* Reference Rest Frame Hydrogen Comparison */}
          <div>
            <div className="text-xs font-mono text-slate-400 mb-1.5">
              Rest-Frame Laboratory Reference (z = 0)
            </div>
            <div className="relative h-12 w-full rounded-lg border border-slate-800 bg-[#04060D] overflow-hidden">
              {ELEMENT_LINES[element].linesNm.map((nm, idx) => {
                const pct = ((nm - 380) / (750 - 380)) * 100;
                return (
                  <div
                    key={idx}
                    className="absolute top-0 bottom-0 w-1"
                    style={{ left: `${pct}%`, backgroundColor: wavelengthToColor(nm) }}
                  />
                );
              })}
            </div>
          </div>

          {/* Mystery Star Element Identification Activity */}
          {element === 'mystery' && (
            <div className="rounded-xl border border-[#5DEBFF]/30 bg-[#0B1428] p-3.5 text-xs">
              <div className="font-semibold text-[#5DEBFF] mb-1.5">
                Identify the Elements in the Mystery Star Spectrum
              </div>
              <div className="flex flex-wrap gap-2">
                {['Hydrogen + Sodium', 'Helium Only', 'Iron Only'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGuess(opt)}
                    className={`rounded-lg border px-3 py-1.5 ${
                      guess === opt
                        ? opt === 'Hydrogen + Sodium'
                          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                          : 'border-rose-400 bg-rose-500/20 text-rose-200'
                        : 'border-slate-700 bg-[#070B18] text-slate-300'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      }
      rightTelemetry={
        <div className="space-y-3 text-xs">
          <div className="font-semibold text-[#5DEBFF]">Measured Spectral Lines (nm)</div>
          <div className="space-y-1.5 font-mono">
            {shiftedLines.map((ln, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#070B18] px-3 py-1.5"
              >
                <span className="text-slate-400">λ₀ = {ln.rest} nm</span>
                <span className="text-[#5DEBFF]">λ_obs = {ln.observed} nm</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3 text-slate-300 leading-relaxed">
            Equation: <span className="font-mono text-[#5DEBFF]">λ_obs = λ₀(1 + z)</span>. Positive z shifts lines toward red (receding source); negative z shifts toward blue (approaching).
          </div>
        </div>
      }
    />
  );
};
