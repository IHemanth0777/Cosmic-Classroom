import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  HelpCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import React, { useState } from 'react';
import { COSMIC_TIMELINE_EVENTS } from '../data/timelineData';
import { SimulationId, TimelineEvent } from '../types/cosmic';
import { TimelineCanvasVisual } from './TimelineCanvasVisual';

interface CosmicTimelineSectionProps {
  selectedEventId: string;
  onSelectEvent: (id: string) => void;
  expandedIds: string[];
  onToggleExpand: (id: string) => void;
  onOpenSimulation: (simId: SimulationId) => void;
  completedEvents: string[];
  onCompleteEventCheck: (eventId: string, title: string) => void;
}

type TimelineZoomMode = 'all' | 'early' | 'structure';

export const CosmicTimelineSection: React.FC<CosmicTimelineSectionProps> = ({
  selectedEventId,
  onSelectEvent,
  expandedIds,
  onToggleExpand,
  onOpenSimulation,
  completedEvents,
  onCompleteEventCheck,
}) => {
  const [zoomMode, setZoomMode] = useState<TimelineZoomMode>('all');
  const [hoveredEvent, setHoveredEvent] = useState<TimelineEvent | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const visibleEvents = COSMIC_TIMELINE_EVENTS.filter((e) => {
    if (zoomMode === 'early') return e.order <= 6;
    if (zoomMode === 'structure') return e.order >= 6;
    return true;
  });

  const activeIndex = COSMIC_TIMELINE_EVENTS.findIndex((e) => e.id === selectedEventId);
  const currentEvent = COSMIC_TIMELINE_EVENTS[Math.max(0, activeIndex)];

  const jumpToEvent = (eventId: string) => {
    onSelectEvent(eventId);
    if (!expandedIds.includes(eventId)) {
      onToggleExpand(eventId);
    }
    const el = document.getElementById(`accordion-${eventId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stepEvent = (delta: number) => {
    const nextIdx = Math.min(
      COSMIC_TIMELINE_EVENTS.length - 1,
      Math.max(0, activeIndex + delta),
    );
    jumpToEvent(COSMIC_TIMELINE_EVENTS[nextIdx].id);
  };

  const progressPct = ((Math.max(0, activeIndex) + 1) / COSMIC_TIMELINE_EVENTS.length) * 100;

  return (
    <div id="timeline-section" className="bg-[#070B18] border-b border-slate-800/80">
      {/* SECTION 02 — HORIZONTAL COSMIC TIMELINE */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-xs text-[#5DEBFF]">SECTION 02 · 13.8 BILLION YEARS</div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F7FF] sm:text-3xl">
              Interactive Cosmic Timeline
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              Trace the evolution of spacetime, matter, stars, galaxies, and Earth across 12 key cosmic epochs. Click any milestone to open its interactive textbook section below.
            </p>
          </div>

          {/* Zoom & Navigation Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-lg border border-slate-800 bg-[#0B1428] p-1 text-xs">
              <button
                type="button"
                onClick={() => setZoomMode('all')}
                className={`rounded-md px-2.5 py-1.5 font-medium transition-colors whitespace-nowrap ${
                  zoomMode === 'all' ? 'bg-[#438DFF]/25 text-[#5DEBFF]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <ZoomOut className="inline h-3.5 w-3.5 mr-1" />
                Full 13.8 Gyr
              </button>
              <button
                type="button"
                onClick={() => setZoomMode('early')}
                className={`rounded-md px-2.5 py-1.5 font-medium transition-colors whitespace-nowrap ${
                  zoomMode === 'early' ? 'bg-[#438DFF]/25 text-[#5DEBFF]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <ZoomIn className="inline h-3.5 w-3.5 mr-1" />
                Early Universe
              </button>
              <button
                type="button"
                onClick={() => setZoomMode('structure')}
                className={`rounded-md px-2.5 py-1.5 font-medium transition-colors whitespace-nowrap ${
                  zoomMode === 'structure' ? 'bg-[#438DFF]/25 text-[#5DEBFF]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Stars to Present
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => stepEvent(-1)}
                disabled={activeIndex <= 0}
                aria-label="Previous cosmic event"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1428] text-slate-300 hover:border-[#5DEBFF]/50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepEvent(1)}
                disabled={activeIndex >= COSMIC_TIMELINE_EVENTS.length - 1}
                aria-label="Next cosmic event"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1428] text-slate-300 hover:border-[#5DEBFF]/50 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Glowing Horizontal Timeline Track */}
        <div className="mt-7 rounded-2xl cosmic-panel p-5 sm:p-6">
          {/* Active Epoch Summary Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
            <div>
              <span className="font-mono text-xs text-[#5DEBFF]">
                EPOCH {String(currentEvent.order).padStart(2, '0')} · {currentEvent.cosmicTime}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#F3F7FF]">
                {currentEvent.title}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300">
              <span>Temp: {currentEvent.temperature}</span>
              <span className="text-slate-600">|</span>
              <span className="text-[#9A68FF]">{currentEvent.timeAgoLabel}</span>
            </div>
          </div>

          {/* Interactive Track */}
          <div className="relative overflow-x-auto pb-3">
            <div className="min-w-[820px] px-4 pt-6 pb-4 relative">
              {/* Background Rail */}
              <div className="absolute left-6 right-6 top-[34px] h-1.5 rounded-full bg-slate-800" />
              {/* Animated Progress Rail */}
              <div
                className="absolute left-6 top-[34px] h-1.5 rounded-full bg-gradient-to-r from-[#5DEBFF] via-[#9A68FF] to-[#DB72D9] transition-all duration-300"
                style={{ width: `calc(${progressPct}% - 48px)` }}
              />

              <div className="relative grid gap-2" style={{ gridTemplateColumns: `repeat(${visibleEvents.length}, minmax(0, 1fr))` }}>
                {visibleEvents.map((evt) => {
                  const isSelected = evt.id === selectedEventId;
                  const isDone = completedEvents.includes(evt.id);
                  return (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() => jumpToEvent(evt.id)}
                      onMouseEnter={() => setHoveredEvent(evt)}
                      onMouseLeave={() => setHoveredEvent(null)}
                      className="group flex flex-col items-center text-center focus-visible:outline-none"
                    >
                      <span
                        className={`relative z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-transform ${
                          isSelected
                            ? 'scale-125 border-white shadow-[0_0_16px_rgba(93,235,255,0.85)]'
                            : 'border-[#070B18] group-hover:scale-110'
                        }`}
                        style={{ backgroundColor: evt.markerColor }}
                      >
                        {isDone && <span className="h-1.5 w-1.5 rounded-full bg-[#070B18]" />}
                      </span>
                      <span
                        className={`mt-3 text-[11px] font-medium leading-tight transition-colors ${
                          isSelected ? 'text-[#5DEBFF]' : 'text-slate-300 group-hover:text-white'
                        }`}
                      >
                        {evt.shortTitle}
                      </span>
                      <span className="mt-1 font-mono text-[10px] text-slate-400">
                        {evt.order <= 4 ? evt.cosmicTime.replace('T = ', '').replace('T ≈ ', '') : evt.timeAgoLabel.replace(' Billion Years Ago', ' Gya').replace(' (Present)', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Hover Preview Strip */}
          <div className="mt-2 rounded-xl border border-slate-800/80 bg-[#070B18]/75 px-4 py-2.5 text-xs text-slate-300">
            <span className="font-semibold text-[#5DEBFF]">
              {(hoveredEvent || currentEvent).title}:{' '}
            </span>
            <span>{(hoveredEvent || currentEvent).beginnerExplanation}</span>
          </div>
        </div>
      </section>

      {/* SECTION 03 — EXPANDABLE COSMIC TIMELINE DROPDOWNS (MANDATORY ACCORDION SYSTEM) */}
      <section
        id="cosmic-accordions"
        className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="font-mono text-xs text-[#9A68FF]">
              SECTION 03 · INTERACTIVE COSMIC TEXTBOOK
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F7FF]">
              Cosmic Evolution Deep-Dive Accordions
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Expand any epoch to examine physical processes, equations, observational evidence, unanswered questions, and interactive checks.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-400">
            {completedEvents.length} / {COSMIC_TIMELINE_EVENTS.length} epoch checks completed
          </div>
        </div>

        <div className="space-y-3">
          {COSMIC_TIMELINE_EVENTS.map((evt, idx) => {
            const isOpen = expandedIds.includes(evt.id);
            const isSelected = selectedEventId === evt.id;
            const userAnswer = quizAnswers[evt.id];
            const isCompleted = completedEvents.includes(evt.id);

            return (
              <article
                key={evt.id}
                id={`accordion-${evt.id}`}
                className={`rounded-2xl border transition-colors ${
                  isSelected
                    ? 'border-[#5DEBFF]/45 bg-[#0E172C]'
                    : 'border-slate-800/90 bg-[#0B1428]/85'
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    onSelectEvent(evt.id);
                    onToggleExpand(evt.id);
                  }}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold text-[#070B18]"
                      style={{ backgroundColor: evt.markerColor }}
                    >
                      {String(evt.order).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                        <h3 className="font-display text-base font-semibold text-[#F3F7FF] sm:text-lg">
                          {evt.title}
                        </h3>
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono">
                        <span>{evt.cosmicTime}</span>
                        <span>·</span>
                        <span>{evt.timeAgoLabel}</span>
                        <span>·</span>
                        <span>{evt.temperature}</span>
                      </div>
                    </div>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#5DEBFF]' : ''
                    }`}
                  />
                </button>

                {/* Accordion Body */}
                {isOpen && (
                  <div className="border-t border-slate-800/80 px-5 py-6 space-y-6">
                    {/* Top Grid: Beginner + Scientific Explanation + Interactive Visual */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <div className="text-xs font-semibold text-[#5DEBFF] mb-1">
                            Intuitive Explanation
                          </div>
                          <p className="text-sm leading-relaxed text-slate-200">
                            {evt.beginnerExplanation}
                          </p>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-[#9A68FF] mb-1">
                            Astrophysics & Cosmology Model
                          </div>
                          <p className="text-sm leading-relaxed text-slate-300">
                            {evt.scientificExplanation}
                          </p>
                        </div>

                        {/* Equations */}
                        {evt.equations.length > 0 && (
                          <div className="rounded-xl border border-slate-800 bg-[#070B18] p-3.5">
                            {evt.equations.map((eq) => (
                              <div key={eq.label}>
                                <div className="text-[11px] font-medium text-slate-400">
                                  {eq.label}
                                </div>
                                <div className="mt-1 font-mono text-sm font-semibold text-[#5DEBFF]">
                                  {eq.formula}
                                </div>
                                <div className="mt-1 text-xs text-slate-400">{eq.note}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-5 space-y-4">
                        <TimelineCanvasVisual event={evt} />

                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#070B18]/80 p-3.5">
                          <div>
                            <div className="text-xs text-slate-400">Related Virtual Lab</div>
                            <div className="text-sm font-semibold text-[#F3F7FF]">
                              Explore this epoch interactively
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenSimulation(evt.relatedSimulation)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#438DFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5DEBFF] hover:text-[#070B18] transition-colors whitespace-nowrap"
                          >
                            <FlaskConical className="h-3.5 w-3.5" />
                            <span>Open Simulation</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Details Grid: Physical Processes, Evidence, Discoveries & Open Questions */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <div className="rounded-xl border border-slate-800/80 bg-[#070B18]/65 p-4">
                        <h4 className="text-xs font-semibold text-[#5DEBFF] mb-2">
                          Physical Processes
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {evt.physicalProcesses.map((p) => (
                            <li key={p}>• {p}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-slate-800/80 bg-[#070B18]/65 p-4">
                        <h4 className="text-xs font-semibold text-[#438DFF] mb-2">
                          Scientific Evidence
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {evt.evidence.map((ev) => (
                            <li key={ev}>• {ev}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-slate-800/80 bg-[#070B18]/65 p-4">
                        <h4 className="text-xs font-semibold text-[#9A68FF] mb-2">
                          Key Concepts & Discoveries
                        </h4>
                        <div className="text-xs text-slate-300 mb-2">
                          {evt.concepts.join(' · ')}
                        </div>
                        <ul className="space-y-1 text-xs text-slate-400">
                          {evt.discoveries.map((d) => (
                            <li key={d}>• {d}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-slate-800/80 bg-[#070B18]/65 p-4">
                        <h4 className="text-xs font-semibold text-[#DB72D9] mb-2">
                          Unanswered Questions & Takeaways
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {evt.unansweredQuestions.map((uq) => (
                            <li key={uq}>? {uq}</li>
                          ))}
                        </ul>
                        <div className="mt-3 border-t border-slate-800 pt-2 text-[11px] text-slate-400">
                          Takeaway: {evt.keyTakeaways[0]}
                        </div>
                      </div>
                    </div>

                    {/* Knowledge Check */}
                    <div className="rounded-xl border border-slate-800 bg-[#070B18]/85 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#5DEBFF]">
                        <HelpCircle className="h-4 w-4" />
                        <span>Epoch Knowledge Check</span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-[#F3F7FF]">
                        {evt.knowledgeCheck.question}
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {evt.knowledgeCheck.options.map((opt, optIdx) => {
                          const picked = userAnswer === optIdx;
                          const isCorrect = optIdx === evt.knowledgeCheck.correctIndex;
                          const showState = userAnswer !== undefined;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setQuizAnswers((prev) => ({ ...prev, [evt.id]: optIdx }));
                                if (isCorrect) {
                                  onCompleteEventCheck(evt.id, evt.title);
                                }
                              }}
                              className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                                showState && isCorrect
                                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                                  : showState && picked && !isCorrect
                                  ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                                  : 'border-slate-800 bg-[#0B1428] text-slate-300 hover:border-[#5DEBFF]/40'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {userAnswer !== undefined && (
                        <p className="mt-2.5 text-xs text-slate-300">
                          <span
                            className={
                              userAnswer === evt.knowledgeCheck.correctIndex
                                ? 'font-semibold text-emerald-400'
                                : 'font-semibold text-amber-400'
                            }
                          >
                            {userAnswer === evt.knowledgeCheck.correctIndex
                              ? 'Correct: '
                              : 'Explanation: '}
                          </span>
                          {evt.knowledgeCheck.explanation}
                        </p>
                      )}
                    </div>

                    {/* Previous / Next Event Navigation */}
                    <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs">
                      {idx > 0 ? (
                        <button
                          type="button"
                          onClick={() => jumpToEvent(COSMIC_TIMELINE_EVENTS[idx - 1].id)}
                          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#5DEBFF]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          <span>Previous: {COSMIC_TIMELINE_EVENTS[idx - 1].shortTitle}</span>
                        </button>
                      ) : (
                        <span />
                      )}

                      {idx < COSMIC_TIMELINE_EVENTS.length - 1 && (
                        <button
                          type="button"
                          onClick={() => jumpToEvent(COSMIC_TIMELINE_EVENTS[idx + 1].id)}
                          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#5DEBFF]"
                        >
                          <span>Next: {COSMIC_TIMELINE_EVENTS[idx + 1].shortTitle}</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
