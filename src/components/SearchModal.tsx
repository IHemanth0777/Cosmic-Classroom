import { ArrowRight, BookOpen, Clock, FlaskConical, Search, X } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { ASTRONOMY_GLOSSARY, KNOWLEDGE_ARTICLES } from '../data/knowledgeAndQuizzesData';
import { LEARNING_MODULES } from '../data/modulesData';
import { SIMULATIONS_CATALOG } from '../data/simulationsData';
import { COSMIC_TIMELINE_EVENTS } from '../data/timelineData';
import { SimulationId } from '../types/cosmic';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onOpenSimulation: (id: SimulationId) => void;
  onOpenModule: (id: string) => void;
  onOpenTimelineEvent: (id: string) => void;
  onOpenKnowledge: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onOpenSimulation,
  onOpenModule,
  onOpenTimelineEvent,
  onOpenKnowledge,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sims = SIMULATIONS_CATALOG.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.shortExplanation.toLowerCase().includes(q),
    ).slice(0, 4);

    const modules = LEARNING_MODULES.filter(
      (m) =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.topics.some((t) => t.toLowerCase().includes(q)),
    ).slice(0, 4);

    const timeline = COSMIC_TIMELINE_EVENTS.filter(
      (e) =>
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.concepts.some((c) => c.toLowerCase().includes(q)),
    ).slice(0, 4);

    const glossary = ASTRONOMY_GLOSSARY.filter(
      (g) => !q || g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q),
    ).slice(0, 3);

    const articles = KNOWLEDGE_ARTICLES.filter(
      (a) => !q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q),
    ).slice(0, 2);

    return { sims, modules, timeline, glossary, articles };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#040711]/80 px-4 pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl cosmic-panel overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#5DEBFF] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search simulations, modules, cosmic epochs, or astronomy terms..."
            className="w-full bg-transparent text-sm text-[#F3F7FF] placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {results.sims.length > 0 && (
            <div>
              <div className="mb-2 text-xs font-medium text-slate-400">Virtual Simulations</div>
              <div className="space-y-1.5">
                {results.sims.map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    onClick={() => {
                      onOpenSimulation(sim.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-800/80 bg-[#0B1428]/80 px-3 py-2 text-left hover:border-[#5DEBFF]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FlaskConical className="h-4 w-4 text-[#5DEBFF] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#F3F7FF] truncate">{sim.name}</div>
                        <div className="text-xs text-slate-400 truncate">{sim.category} · {sim.difficulty}</div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.timeline.length > 0 && (
            <div>
              <div className="mb-2 text-xs font-medium text-slate-400">Cosmic Timeline</div>
              <div className="space-y-1.5">
                {results.timeline.map((evt) => (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() => {
                      onOpenTimelineEvent(evt.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-800/80 bg-[#0B1428]/80 px-3 py-2 text-left hover:border-[#9A68FF]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Clock className="h-4 w-4 text-[#9A68FF] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#F3F7FF] truncate">{evt.title}</div>
                        <div className="font-mono text-xs text-slate-400 truncate">{evt.cosmicTime}</div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.modules.length > 0 && (
            <div>
              <div className="mb-2 text-xs font-medium text-slate-400">Learning Modules</div>
              <div className="space-y-1.5">
                {results.modules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      onOpenModule(mod.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-800/80 bg-[#0B1428]/80 px-3 py-2 text-left hover:border-[#438DFF]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="h-4 w-4 text-[#438DFF] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#F3F7FF] truncate">
                          {mod.number}: {mod.title}
                        </div>
                        <div className="text-xs text-slate-400 truncate">{mod.subtitle}</div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {(results.glossary.length > 0 || results.articles.length > 0) && (
            <div>
              <div className="mb-2 text-xs font-medium text-slate-400">Knowledge Hub & Glossary</div>
              <div className="space-y-1.5">
                {results.articles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      onOpenKnowledge();
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-800/80 bg-[#0B1428]/80 px-3 py-2 text-left hover:border-[#5DEBFF]/40"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#F3F7FF] truncate">{art.title}</div>
                      <div className="text-xs text-slate-400 truncate">{art.category} · {art.readTime}</div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  </button>
                ))}
                {results.glossary.map((g) => (
                  <button
                    key={g.term}
                    type="button"
                    onClick={() => {
                      onOpenKnowledge();
                      onClose();
                    }}
                    className="block w-full rounded-lg border border-slate-800/70 bg-[#0B1428]/60 px-3 py-2 text-left hover:border-[#5DEBFF]/40"
                  >
                    <div className="text-sm font-medium text-[#5DEBFF]">{g.term}</div>
                    <div className="text-xs text-slate-300 mt-0.5">{g.definition}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
