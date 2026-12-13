import { BookOpen, Database, FlaskConical, Search } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { ASTRONOMY_GLOSSARY, KNOWLEDGE_ARTICLES } from '../data/knowledgeAndQuizzesData';
import { ExplanationLevel } from '../types/cosmic';

export const KnowledgeHubSection: React.FC = () => {
  const [tab, setTab] = useState<'articles' | 'glossary' | 'formulas'>('articles');
  const [levelFilter, setLevelFilter] = useState<'all' | ExplanationLevel>('all');
  const [selectedArticleId, setSelectedArticleId] = useState(KNOWLEDGE_ARTICLES[0].id);
  const [glossarySearch, setGlossarySearch] = useState('');

  const filteredArticles = useMemo(
    () =>
      KNOWLEDGE_ARTICLES.filter(
        (a) => levelFilter === 'all' || a.level === levelFilter,
      ),
    [levelFilter],
  );

  const activeArticle =
    filteredArticles.find((a) => a.id === selectedArticleId) ||
    filteredArticles[0] ||
    KNOWLEDGE_ARTICLES[0];

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    return ASTRONOMY_GLOSSARY.filter(
      (g) =>
        !q ||
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q),
    );
  }, [glossarySearch]);

  return (
    <section
      id="knowledge-hub"
      className="bg-[#080E1E] border-b border-slate-800/80 py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-xs text-[#5DEBFF]">
              SECTION 07 · SCIENTIFIC RESEARCH & REFERENCE
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F7FF] sm:text-3xl">
              Astronomy Knowledge Hub
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              Authoritative discoveries, observatory datasets, terminology glossary, and key astrophysics equations indexed by learning level.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-lg border border-slate-800 bg-[#070B18] p-1 text-xs">
              {(
                [
                  ['articles', 'Articles & Missions'],
                  ['glossary', 'Astronomy Glossary'],
                  ['formulas', 'Equations & EM Spectrum'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`rounded-md px-3 py-1.5 font-medium whitespace-nowrap ${
                    tab === key ? 'bg-[#438DFF]/25 text-[#5DEBFF]' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* TAB 1: ARTICLES, DISCOVERIES, MISSIONS & DATASETS */}
        {tab === 'articles' && (
          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400 mr-1">Depth Filter:</span>
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-lg border px-3 py-1 capitalize ${
                    levelFilter === lvl
                      ? 'border-[#5DEBFF] bg-[#5DEBFF]/15 text-[#5DEBFF]'
                      : 'border-slate-800 bg-[#070B18] text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-3">
                {filteredArticles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => setSelectedArticleId(art.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors ${
                      activeArticle.id === art.id
                        ? 'border-[#5DEBFF]/55 bg-[#151F34]'
                        : 'border-slate-800 bg-[#0B1428] hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                      <span className="text-[#5DEBFF]">{art.category}</span>
                      <span>·</span>
                      <span className="capitalize">{art.level}</span>
                      <span>·</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h3 className="mt-1 font-display text-sm font-semibold text-[#F3F7FF]">
                      {art.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300 line-clamp-2">{art.summary}</p>
                  </button>
                ))}
              </div>

              <article className="lg:col-span-7 rounded-2xl cosmic-panel p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#5DEBFF]">
                    <BookOpen className="h-4 w-4" />
                    <span>{activeArticle.category}</span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-400">{activeArticle.source}</span>
                  </div>
                  <span className="font-mono text-xs text-slate-400 capitalize">
                    Level: {activeArticle.level}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#F3F7FF]">
                  {activeArticle.title}
                </h3>

                <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                  {activeArticle.body.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {activeArticle.keyData && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-slate-800 pt-4">
                    {activeArticle.keyData.map((kd) => (
                      <div
                        key={kd.label}
                        className="rounded-xl border border-slate-800 bg-[#070B18] p-3"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <Database className="h-3 w-3 text-[#5DEBFF]" />
                          <span>{kd.label}</span>
                        </div>
                        <div className="mt-1 font-mono text-sm font-semibold text-[#F3F7FF]">
                          {kd.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </div>
          </div>
        )}

        {/* TAB 2: SEARCHABLE ASTRONOMY GLOSSARY */}
        {tab === 'glossary' && (
          <div className="mt-8 space-y-5">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={glossarySearch}
                onChange={(e) => setGlossarySearch(e.target.value)}
                placeholder="Filter glossary terms (e.g., Redshift, Parsec, CMB)..."
                className="w-full rounded-xl border border-slate-700 bg-[#070B18] py-2 pl-9 pr-4 text-sm text-[#F3F7FF] placeholder-slate-400 focus:border-[#5DEBFF] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredGlossary.map((entry) => (
                <div
                  key={entry.term}
                  className="rounded-xl border border-slate-800 bg-[#0B1428] p-4 space-y-2"
                >
                  <div className="font-mono text-[11px] text-[#9A68FF]">{entry.category}</div>
                  <h3 className="font-display text-base font-semibold text-[#F3F7FF]">
                    {entry.term}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">{entry.definition}</p>
                  {entry.formula && (
                    <div className="rounded-lg border border-slate-800 bg-[#070B18] px-2.5 py-1.5 font-mono text-xs text-[#5DEBFF]">
                      {entry.formula}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: KEY EQUATIONS & ELECTROMAGNETIC SPECTRUM DIAGRAM */}
        {tab === 'formulas' && (
          <div className="mt-8 space-y-6">
            <div className="rounded-2xl cosmic-panel p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5DEBFF] mb-3">
                <FlaskConical className="h-4 w-4" />
                <span>Multi-Wavelength Electromagnetic Spectrum & Space Observatories</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 text-xs">
                {[
                  { band: 'Radio', obs: 'ALMA · VLA · EHT', target: 'Cold molecular gas & black hole shadows', color: '#3B82F6' },
                  { band: 'Infrared', obs: 'JWST · Spitzer', target: 'Early galaxies & dusty exoplanet nurseries', color: '#EF4444' },
                  { band: 'Visible', obs: 'Hubble · Rubin · Gaia', target: 'Stellar spectra & optical galaxies', color: '#22C55E' },
                  { band: 'Ultraviolet', obs: 'Hubble · GALEX', target: 'Hot massive stars & reionization', color: '#8B5CF6' },
                  { band: 'X-Ray', obs: 'Chandra · XMM-Newton', target: 'Superheated accretion disks & cluster gas', color: '#5DEBFF' },
                  { band: 'Gamma Ray', obs: 'Fermi · Swift', target: 'Pulsars, blazars & gamma-ray bursts', color: '#DB72D9' },
                ].map((item) => (
                  <div
                    key={item.band}
                    className="rounded-xl border border-slate-800 bg-[#070B18] p-3 space-y-1"
                  >
                    <div className="font-display font-semibold" style={{ color: item.color }}>
                      {item.band}
                    </div>
                    <div className="font-mono text-[11px] text-[#F3F7FF]">{item.obs}</div>
                    <div className="text-[11px] text-slate-400">{item.target}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Newtonian Gravity', eq: 'F = G(m₁m₂) / r²', desc: 'Inverse-square gravitational attraction between masses m₁ and m₂.' },
                { name: 'Kepler’s Third Law', eq: 'T² = (4π² / GM) · a³', desc: 'Connects orbital period T to semi-major axis a and central mass M.' },
                { name: 'Schwarzschild Radius', eq: 'R_s = 2GM / c²', desc: 'Event horizon radius of a non-rotating black hole of mass M.' },
                { name: 'Stefan–Boltzmann Law', eq: 'L = 4πR²σT⁴', desc: 'Relates stellar luminosity L to radius R and surface temperature T.' },
                { name: 'Hubble–Lemaître Law', eq: 'v = H₀ · d', desc: 'Recession velocity scales linearly with cosmological distance d.' },
                { name: 'Einstein Radius', eq: 'θ_E = √(4GM/c² · D_LS/(D_L D_S))', desc: 'Angular scale of gravitational lensing distortion.' },
              ].map((f) => (
                <div
                  key={f.name}
                  className="rounded-xl border border-slate-800 bg-[#0B1428] p-4 space-y-2"
                >
                  <div className="font-display text-sm font-semibold text-[#F3F7FF]">{f.name}</div>
                  <div className="rounded-lg border border-[#5DEBFF]/30 bg-[#070B18] px-3 py-2 font-mono text-xs text-[#5DEBFF]">
                    {f.eq}
                  </div>
                  <p className="text-xs text-slate-400">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
