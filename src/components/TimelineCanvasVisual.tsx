import React from 'react';
import { TimelineEvent } from '../types/cosmic';

interface TimelineCanvasVisualProps {
  event: TimelineEvent;
}

export const TimelineCanvasVisual: React.FC<TimelineCanvasVisualProps> = ({ event }) => {
  switch (event.visualType) {
    case 'big-bang':
      return (
        <svg viewBox="0 0 420 180" className="w-full h-44 rounded-xl bg-[#070B18] border border-slate-800">
          <defs>
            <linearGradient id="bbCone" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="30%" stopColor="#F59E0B" />
              <stop offset="65%" stopColor="#9A68FF" />
              <stop offset="100%" stopColor="#438DFF" />
            </linearGradient>
          </defs>
          <path d="M 38 90 C 90 36, 200 22, 385 18 L 385 162 C 200 158, 90 144, 38 90 Z" fill="url(#bbCone)" opacity="0.22" />
          <ellipse cx="145" cy="90" rx="14" ry="48" fill="none" stroke="#F59E0B" strokeOpacity="0.55" />
          <ellipse cx="255" cy="90" rx="18" ry="62" fill="none" stroke="#9A68FF" strokeOpacity="0.6" />
          <ellipse cx="375" cy="90" rx="18" ry="70" fill="none" stroke="#5DEBFF" strokeOpacity="0.7" />
          <circle cx="42" cy="90" r="10" fill="#FFFBEB" />
          <text x="48" y="22" fill="#94A3B8" fontSize="10" fontFamily="monospace">Inflation: 10⁻³² s</text>
          <text x="220" y="22" fill="#5DEBFF" fontSize="10" fontFamily="monospace">Space itself stretches</text>
        </svg>
      );
    case 'particles':
      return (
        <svg viewBox="0 0 420 180" className="w-full h-44 rounded-xl bg-[#070B18] border border-slate-800">
          <circle cx="110" cy="90" r="46" fill="rgba(67,141,255,0.12)" stroke="#438DFF" strokeDasharray="4 3" />
          <circle cx="88" cy="78" r="7" fill="#DB72D9" />
          <circle cx="122" cy="74" r="7" fill="#5DEBFF" />
          <circle cx="108" cy="110" r="7" fill="#F59E0B" />
          <path d="M 165 90 L 235 90" stroke="#5DEBFF" strokeWidth="2" strokeDasharray="4 3" />
          <polygon points="240,90 232,85 232,95" fill="#5DEBFF" />
          <circle cx="300" cy="90" r="34" fill="rgba(93,235,255,0.1)" stroke="#5DEBFF" />
          <circle cx="290" cy="82" r="8" fill="#5DEBFF" />
          <circle cx="312" cy="84" r="8" fill="#438DFF" />
          <circle cx="301" cy="103" r="8" fill="#DB72D9" />
          <text x="64" y="158" fill="#94A3B8" fontSize="10" fontFamily="monospace">Free Quarks & Gluons</text>
          <text x="255" y="158" fill="#5DEBFF" fontSize="10" fontFamily="monospace">Bound Protons & Neutrons</text>
        </svg>
      );
    case 'nucleosynthesis':
      return (
        <svg viewBox="0 0 420 180" className="w-full h-44 rounded-xl bg-[#070B18] border border-slate-800">
          <circle cx="75" cy="90" r="12" fill="#5DEBFF" />
          <text x="71" y="94" fill="#070B18" fontSize="11" fontWeight="bold">p</text>
          <text x="112" y="95" fill="#94A3B8" fontSize="16">+</text>
          <circle cx="150" cy="90" r="12" fill="#9A68FF" />
          <text x="146" y="94" fill="#F3F7FF" fontSize="11" fontWeight="bold">n</text>
          <path d="M 182 90 L 236 90" stroke="#F59E0B" strokeWidth="2" />
          <polygon points="242,90 234,85 234,95" fill="#F59E0B" />
          <circle cx="305" cy="82" r="11" fill="#5DEBFF" />
          <circle cx="323" cy="82" r="11" fill="#9A68FF" />
          <circle cx="305" cy="100" r="11" fill="#9A68FF" />
          <circle cx="323" cy="100" r="11" fill="#5DEBFF" />
          <text x="268" y="148" fill="#5DEBFF" fontSize="11" fontFamily="monospace">⁴He (~25% mass) · ¹H (~75%)</text>
        </svg>
      );
    case 'cmb':
      return (
        <svg viewBox="0 0 420 180" className="w-full h-44 rounded-xl bg-[#070B18] border border-slate-800">
          <defs>
            <radialGradient id="cmbGrad" cx="45%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="45%" stopColor="#1E3A8A" />
              <stop offset="75%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EF4444" />
            </radialGradient>
          </defs>
          <ellipse cx="210" cy="86" rx="145" ry="64" fill="url(#cmbGrad)" opacity="0.45" stroke="#5DEBFF" strokeWidth="1" />
          <circle cx="155" cy="72" r="16" fill="#F59E0B" opacity="0.45" />
          <circle cx="255" cy="96" r="22" fill="#38BDF8" opacity="0.45" />
          <circle cx="205" cy="68" r="12" fill="#EF4444" opacity="0.45" />
          <circle cx="290" cy="74" r="14" fill="#FDE047" opacity="0.35" />
          <text x="108" y="168" fill="#5DEBFF" fontSize="10" fontFamily="monospace">T₀ = 2.725 K · ΔT/T ≈ 10⁻⁵ anisotropies</text>
        </svg>
      );
    case 'dark-ages':
      return (
        <svg viewBox="0 0 420 180" className="w-full h-44 rounded-xl bg-[#070B18] border border-slate-800">
          <path d="M 40 35 Q 140 85 210 75 T 380 135" fill="none" stroke="#64748B" strokeWidth="2.5" opacity="0.7" />
          <path d="M 35 140 Q 130 95 210 75 T 385 45" fill="none" stroke="#9A68FF" strokeWidth="2" opacity="0.55" />
          <circle cx="210" cy="75" r="24" fill="rgba(154,104,255,0.22)" />
          <circle cx="210" cy="75" r="6" fill="#9A68FF" />
          <circle cx="115" cy="108" r="4" fill="#64748B" />
          <circle cx="310" cy="102" r="5" fill="#9A68FF" />
          <text x="86" y="164" fill="#94A3B8" fontSize="10" fontFamily="monospace">Dark matter filaments pulling neutral hydrogen</text>
        </svg>
      );
    case 'first-stars':
    case 'first-galaxies':
    case 'galaxy-evolution':
    case 'milky-way':
      return (
        <svg viewBox="0 0 420 180" className="w-full h-44 rounded-xl bg-[#070B18] border border-slate-800">
          <defs>
            <radialGradient id="galCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#070B18" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="210" cy="90" rx="135" ry="48" fill="none" stroke="#438DFF" strokeOpacity="0.3" strokeWidth="8" />
          <ellipse cx="210" cy="90" rx="95" ry="33" fill="none" stroke="#9A68FF" strokeOpacity="0.45" strokeWidth="5" />
          <ellipse cx="210" cy="90" rx="55" ry="20" fill="none" stroke="#5DEBFF" strokeOpacity="0.45" strokeWidth="3" />
          <circle cx="210" cy="90" r="36" fill="url(#galCore)" />
          <circle cx="155" cy="75" r="3" fill="#DB72D9" />
          <circle cx="268" cy="104" r="3" fill="#5DEBFF" />
          <circle cx="295" cy="84" r="2.5" fill="#DB72D9" />
          <text x="115" y="166" fill="#5DEBFF" fontSize="10" fontFamily="monospace">
            {event.shortTitle} · {event.temperature}
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 420 180" className="w-full h-44 rounded-xl bg-[#070B18] border border-slate-800">
          <ellipse cx="210" cy="90" rx="140" ry="46" fill="none" stroke="rgba(93,235,255,0.28)" />
          <ellipse cx="210" cy="90" rx="95" ry="31" fill="none" stroke="rgba(67,141,255,0.35)" />
          <ellipse cx="210" cy="90" rx="55" ry="18" fill="none" stroke="rgba(245,158,11,0.4)" />
          <circle cx="210" cy="90" r="14" fill="#FDB813" />
          <circle cx="265" cy="90" r="5" fill="#38BDF8" />
          <circle cx="115" cy="90" r="8" fill="#D9A773" />
          <text x="122" y="166" fill="#5DEBFF" fontSize="10" fontFamily="monospace">
            {event.timeAgoLabel} · {event.expansionNote}
          </text>
        </svg>
      );
  }
};
