import { Bell, ChevronDown, Compass, Menu, Search, Sparkles, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { LEARNING_MODULES } from '../data/modulesData';
import { SIMULATIONS_CATALOG } from '../data/simulationsData';
import { COSMIC_TIMELINE_EVENTS } from '../data/timelineData';
import { Achievement, NavSection, SimulationId, UniverseScaleId } from '../types/cosmic';

interface NavbarProps {
  activeNav: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSimulation: (simId: SimulationId) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenUniverseScale: (scale: UniverseScaleId) => void;
  onOpenTimelineEvent: (eventId: string) => void;
  onOpenSearch: () => void;
  achievements: Achievement[];
  completedCount: number;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'learn', label: 'Learn Astronomy' },
  { id: 'labs', label: 'Virtual Labs' },
  { id: 'universe3d', label: '3D Universe' },
  { id: 'timeline', label: 'Cosmic Timeline' },
  { id: 'knowledge', label: 'Knowledge Hub' },
  { id: 'quiz', label: 'Quiz & Challenges' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeNav,
  onNavigate,
  onOpenSimulation,
  onOpenModule,
  onOpenUniverseScale,
  onOpenTimelineEvent,
  onOpenSearch,
  achievements,
  completedCount,
}) => {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
        setNotifOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setNotifOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onOpenSearch]);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#070B18]/92"
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => {
            setMegaOpen(false);
            onNavigate('home');
          }}
          className="flex shrink-0 items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5DEBFF] rounded-lg px-1 py-1"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#5DEBFF]/30 via-[#438DFF]/30 to-[#9A68FF]/40 border border-[#5DEBFF]/40">
            <Compass className="h-4 w-4 text-[#5DEBFF]" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-[#F3F7FF] whitespace-nowrap">
            COSMIC <span className="font-medium text-[#5DEBFF]">CLASSROOM</span>
          </span>
        </button>

        {/* Primary Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  setMegaOpen(false);
                }}
                onMouseEnter={() => {
                  if (item.id !== 'home') setMegaOpen(true);
                }}
                className={`relative px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5DEBFF] ${
                  isActive
                    ? 'text-[#5DEBFF]'
                    : 'text-slate-300 hover:text-[#F3F7FF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[#5DEBFF]" />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMegaOpen((prev) => !prev)}
            aria-expanded={megaOpen}
            aria-label="Toggle curriculum directory menu"
            className="ml-1 flex items-center gap-1 rounded-md px-2 py-2 text-xs font-medium text-slate-400 hover:text-[#5DEBFF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
          </button>
        </nav>

        {/* Right Controls: Search + Notifications + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B1428] px-3 py-1.5 text-xs text-slate-300 hover:border-[#5DEBFF]/50 hover:text-[#F3F7FF] transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="h-3.5 w-3.5 text-[#5DEBFF]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-block rounded border border-slate-700 bg-[#151F34] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              ⌘K
            </kbd>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setMegaOpen(false);
              }}
              aria-label="Learning notifications and progress"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0B1428] text-slate-300 hover:border-[#5DEBFF]/50 hover:text-[#F3F7FF] transition-colors"
            >
              <Bell className="h-4 w-4" />
              {completedCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#438DFF] px-1 font-mono text-[10px] font-semibold text-white">
                  {completedCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl cosmic-panel p-4 z-50">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
                  <span className="font-display text-sm font-semibold text-[#F3F7FF]">
                    Observatory Activity
                  </span>
                  <span className="font-mono text-xs text-[#5DEBFF]">
                    {unlockedCount}/{achievements.length} badges
                  </span>
                </div>
                <div className="space-y-2.5 max-h-72 overflow-y-auto">
                  {achievements.map((ach) => (
                    <div
                      key={ach.id}
                      className={`rounded-lg border p-2.5 text-xs ${
                        ach.unlocked
                          ? 'border-[#5DEBFF]/30 bg-[#5DEBFF]/10 text-[#F3F7FF]'
                          : 'border-slate-800 bg-[#0B1428]/70 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between font-medium">
                        <span>{ach.title}</span>
                        <span className="font-mono text-[11px] text-[#5DEBFF]">
                          {ach.unlocked ? 'Unlocked' : 'Locked'}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed opacity-85">
                        {ach.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile navigation"
            className="flex xl:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0B1428] text-slate-200 hover:border-[#5DEBFF]/50"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mega Dropdown matching reference Screenshot 9 */}
      {megaOpen && (
        <div
          onMouseLeave={() => setMegaOpen(false)}
          className="hidden xl:block absolute inset-x-0 top-16 border-b border-slate-700/70 bg-[#0B1428]/97 shadow-2xl"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-6 gap-4 px-8 py-5">
            {/* Column 1: Learn Astronomy */}
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wide text-[#5DEBFF]">
                Learn Astronomy
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {LEARNING_MODULES.map((m) => (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenModule(m.id);
                        setMegaOpen(false);
                      }}
                      className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors truncate"
                    >
                      {m.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Virtual Labs */}
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wide text-[#438DFF]">
                Virtual Labs (1–6)
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {SIMULATIONS_CATALOG.slice(0, 6).map((sim) => (
                  <li key={sim.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenSimulation(sim.id);
                        setMegaOpen(false);
                      }}
                      className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors truncate"
                    >
                      {sim.shortName}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Virtual Labs (7-12) */}
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wide text-[#438DFF]">
                Virtual Labs (7–12)
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {SIMULATIONS_CATALOG.slice(6, 12).map((sim) => (
                  <li key={sim.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenSimulation(sim.id);
                        setMegaOpen(false);
                      }}
                      className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors truncate"
                    >
                      {sim.shortName}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: 3D Universe */}
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wide text-[#9A68FF]">
                3D Universe Explorer
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {(
                  [
                    ['solar-system', 'Interactive Solar System'],
                    ['stars', 'Nearby Stars & Clusters'],
                    ['nebulae', 'Deep Space Nebulae'],
                    ['milky-way', 'Milky Way 3D Map'],
                    ['galaxies', 'Local Galaxies'],
                    ['observable-universe', 'Observable Universe'],
                  ] as [UniverseScaleId, string][]
                ).map(([scale, label]) => (
                  <li key={scale}>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenUniverseScale(scale);
                        setMegaOpen(false);
                      }}
                      className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors truncate"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Cosmic Timeline */}
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wide text-[#DB72D9]">
                Cosmic Timeline
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {COSMIC_TIMELINE_EVENTS.slice(0, 6).map((evt) => (
                  <li key={evt.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenTimelineEvent(evt.id);
                        setMegaOpen(false);
                      }}
                      className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors truncate"
                    >
                      {evt.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 6: Knowledge & Challenges */}
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wide text-[#5DEBFF]">
                Knowledge & Challenges
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('knowledge');
                      setMegaOpen(false);
                    }}
                    className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors"
                  >
                    Articles & Discoveries
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('knowledge');
                      setMegaOpen(false);
                    }}
                    className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors"
                  >
                    Astronomy Glossary
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('quiz');
                      setMegaOpen(false);
                    }}
                    className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors"
                  >
                    Daily Astronomy Quiz
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('quiz');
                      setMegaOpen(false);
                    }}
                    className="w-full text-left rounded px-2 py-1 hover:bg-slate-800/70 hover:text-[#5DEBFF] transition-colors"
                  >
                    Planet & Galaxy Challenges
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('quiz');
                      setMegaOpen(false);
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#438DFF]/20 border border-[#438DFF]/40 px-2.5 py-1.5 text-[11px] font-medium text-[#5DEBFF] hover:bg-[#438DFF]/30"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Open Quiz Center</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-800 bg-[#0B1428] px-4 py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                activeNav === item.id
                  ? 'bg-[#5DEBFF]/15 text-[#5DEBFF]'
                  : 'text-slate-300 hover:bg-slate-800/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
