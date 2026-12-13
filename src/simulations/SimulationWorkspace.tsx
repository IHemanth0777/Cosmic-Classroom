import React from 'react';
import { SIMULATIONS_CATALOG } from '../data/simulationsData';
import { SimulationId } from '../types/cosmic';
import { BigBangLab } from './labs/BigBangLab';
import { BlackHoleLab } from './labs/BlackHoleLab';
import { CosmicScaleLab } from './labs/CosmicScaleLab';
import { EclipseLab } from './labs/EclipseLab';
import { ExoplanetLab } from './labs/ExoplanetLab';
import { GalaxyFormationLab } from './labs/GalaxyFormationLab';
import { GravitationalLensingLab } from './labs/GravitationalLensingLab';
import { GravityPlaygroundLab } from './labs/GravityPlaygroundLab';
import { HRDiagramLab } from './labs/HRDiagramLab';
import { SolarSystemLab } from './labs/SolarSystemLab';
import { SpectroscopyLab } from './labs/SpectroscopyLab';
import { StellarEvolutionLab } from './labs/StellarEvolutionLab';

interface SimulationWorkspaceProps {
  activeSimId: SimulationId;
  onSelectSim: (id: SimulationId) => void;
  onBack?: () => void;
  completedSims: SimulationId[];
  onCompleteSim: (id: SimulationId, title: string) => void;
}

export const SimulationWorkspace: React.FC<SimulationWorkspaceProps> = ({
  activeSimId,
  onSelectSim,
  onBack,
  completedSims,
  onCompleteSim,
}) => {
  const activeMeta = SIMULATIONS_CATALOG.find((s) => s.id === activeSimId) || SIMULATIONS_CATALOG[0];
  const isCompleted = completedSims.includes(activeSimId);
  const handleMarkCompleted = () => onCompleteSim(activeSimId, activeMeta.name);

  const renderLab = () => {
    const props = {
      onSwitchSimulation: onSelectSim,
      onBack,
      isCompleted,
      onMarkCompleted: handleMarkCompleted,
    };

    switch (activeSimId) {
      case 'solar-system':
        return <SolarSystemLab {...props} />;
      case 'gravity':
        return <GravityPlaygroundLab {...props} />;
      case 'stellar-evolution':
        return <StellarEvolutionLab {...props} />;
      case 'black-hole':
        return <BlackHoleLab {...props} />;
      case 'galaxy-formation':
        return <GalaxyFormationLab {...props} />;
      case 'big-bang':
        return <BigBangLab {...props} />;
      case 'exoplanets':
        return <ExoplanetLab {...props} />;
      case 'spectroscopy':
        return <SpectroscopyLab {...props} />;
      case 'eclipses':
        return <EclipseLab {...props} />;
      case 'cosmic-scale':
        return <CosmicScaleLab {...props} />;
      case 'hr-diagram':
        return <HRDiagramLab {...props} />;
      case 'gravitational-lensing':
        return <GravitationalLensingLab {...props} />;
      default:
        return <SolarSystemLab {...props} />;
    }
  };

  return (
    <section id="simulation-laboratory" className="bg-[#070B18] border-b border-slate-800/80">
      {/* Quick 12-Lab Horizontal Switcher Bar */}
      <div className="border-b border-slate-800/80 bg-[#080E1E]">
        <div className="mx-auto flex max-w-[1440px] items-center gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6">
          {SIMULATIONS_CATALOG.map((sim) => {
            const active = sim.id === activeSimId;
            return (
              <button
                key={sim.id}
                type="button"
                onClick={() => onSelectSim(sim.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-[#5DEBFF]/60 bg-[#151F34] text-[#5DEBFF]'
                    : 'border-slate-800 bg-[#0B1428] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span className="font-mono text-[10px] opacity-75 mr-1.5">{sim.code}</span>
                {sim.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {renderLab()}
    </section>
  );
};
