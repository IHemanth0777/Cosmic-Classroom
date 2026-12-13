import React, { useCallback, useState } from 'react';
import { ContinueLearningFooter } from './components/ContinueLearningFooter';
import { CosmicTimelineSection } from './components/CosmicTimelineSection';
import { FeaturedLabsSection } from './components/FeaturedLabsSection';
import { HeroSection } from './components/HeroSection';
import { KnowledgeHubSection } from './components/KnowledgeHubSection';
import { LearningModulesSection } from './components/LearningModulesSection';
import { Navbar } from './components/Navbar';
import { QuizAndChallengesSection } from './components/QuizAndChallengesSection';
import { SearchModal } from './components/SearchModal';
import { UniverseExplorer3D } from './components/UniverseExplorer3D';
import { useCosmicProgress } from './hooks/useCosmicProgress';
import { SimulationWorkspace } from './simulations/SimulationWorkspace';
import { NavSection, SimulationId, UniverseScaleId } from './types/cosmic';

export default function App() {
  const {
    progress,
    achievements,
    recordRecent,
    completeLesson,
    completeSimulation,
    completeTimelineEvent,
    recordQuizAttempt,
    resetProgress,
  } = useCosmicProgress();

  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [searchOpen, setSearchOpen] = useState(false);

  // Timeline state
  const [selectedTimelineId, setSelectedTimelineId] = useState('big-bang-inflation');
  const [expandedTimelineIds, setExpandedTimelineIds] = useState<string[]>(['big-bang-inflation']);

  // Learning module state
  const [selectedModuleId, setSelectedModuleId] = useState('module-01');

  // Active simulation state
  const [activeSimId, setActiveSimId] = useState<SimulationId>('gravity');
  const [labOpen, setLabOpen] = useState(true);

  // 3D Universe scale state
  const [universeScale, setUniverseScale] = useState<UniverseScaleId>('solar-system');

  const scrollToElement = useCallback((elId: string) => {
    window.setTimeout(() => {
      const el = document.getElementById(elId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  }, []);

  const handleNavigate = useCallback(
    (section: NavSection) => {
      setActiveNav(section);
      const map: Record<NavSection, string> = {
        home: 'hero',
        timeline: 'timeline-section',
        learn: 'learning-domains',
        labs: 'simulation-laboratory',
        universe3d: 'universe-3d',
        knowledge: 'knowledge-hub',
        quiz: 'quiz-challenges',
      };
      if (section === 'labs') {
        setLabOpen(true);
      }
      scrollToElement(map[section]);
    },
    [scrollToElement],
  );

  const handleOpenSimulation = useCallback(
    (simId: SimulationId) => {
      setActiveSimId(simId);
      setLabOpen(true);
      setActiveNav('labs');
      recordRecent(simId, simId.replace(/-/g, ' '), 'simulation');
      scrollToElement('simulation-laboratory');
    },
    [recordRecent, scrollToElement],
  );

  const handleOpenModule = useCallback(
    (moduleId: string) => {
      setSelectedModuleId(moduleId);
      setActiveNav('learn');
      scrollToElement('learning-domains');
    },
    [scrollToElement],
  );

  const handleOpenTimelineEvent = useCallback(
    (eventId: string) => {
      setSelectedTimelineId(eventId);
      setExpandedTimelineIds((prev) => (prev.includes(eventId) ? prev : [...prev, eventId]));
      setActiveNav('timeline');
      scrollToElement(`accordion-${eventId}`);
    },
    [scrollToElement],
  );

  const handleOpenUniverseScale = useCallback(
    (scale: UniverseScaleId) => {
      setUniverseScale(scale);
      setActiveNav('universe3d');
      scrollToElement('universe-3d');
    },
    [scrollToElement],
  );

  const handleToggleExpandTimeline = useCallback((id: string) => {
    setExpandedTimelineIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const totalCompletedCount =
    progress.completedLessons.length +
    progress.completedSimulations.length +
    progress.completedTimelineEvents.length;

  return (
    <div className="min-h-screen bg-[#070B18] text-[#F3F7FF]">
      <Navbar
        activeNav={activeNav}
        onNavigate={handleNavigate}
        onOpenSimulation={handleOpenSimulation}
        onOpenModule={handleOpenModule}
        onOpenUniverseScale={handleOpenUniverseScale}
        onOpenTimelineEvent={handleOpenTimelineEvent}
        onOpenSearch={() => setSearchOpen(true)}
        achievements={achievements}
        completedCount={totalCompletedCount}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenSimulation={handleOpenSimulation}
        onOpenModule={handleOpenModule}
        onOpenTimelineEvent={handleOpenTimelineEvent}
        onOpenKnowledge={() => handleNavigate('knowledge')}
      />

      <main>
        {/* SECTION 01 — COSMIC CLASSROOM HERO */}
        <HeroSection
          onStartLearning={() => handleNavigate('learn')}
          onExploreLabs={() => handleNavigate('labs')}
          onOpenSimulation={handleOpenSimulation}
        />

        {/* SECTION 02 & 03 — COSMIC TIMELINE & EXPANDABLE ACCORDIONS */}
        <CosmicTimelineSection
          selectedEventId={selectedTimelineId}
          onSelectEvent={setSelectedTimelineId}
          expandedIds={expandedTimelineIds}
          onToggleExpand={handleToggleExpandTimeline}
          onOpenSimulation={handleOpenSimulation}
          completedEvents={progress.completedTimelineEvents}
          onCompleteEventCheck={completeTimelineEvent}
        />

        {/* SECTION 04 — SEVEN ASTRONOMY LEARNING DOMAINS */}
        <LearningModulesSection
          selectedModuleId={selectedModuleId}
          onSelectModule={setSelectedModuleId}
          completedLessons={progress.completedLessons}
          onCompleteLesson={completeLesson}
          onOpenSimulation={handleOpenSimulation}
        />

        {/* SECTION 05 — FEATURED VIRTUAL LABS & LIVE 12-SIMULATION WORKSPACE */}
        {labOpen && (
          <SimulationWorkspace
            activeSimId={activeSimId}
            onSelectSim={handleOpenSimulation}
            onBack={() => scrollToElement('virtual-labs-grid')}
            completedSims={progress.completedSimulations}
            onCompleteSim={completeSimulation}
          />
        )}
        <FeaturedLabsSection
          onOpenSimulation={handleOpenSimulation}
          completedSims={progress.completedSimulations}
        />

        {/* SECTION 06 — 3D UNIVERSE EXPLORER */}
        <UniverseExplorer3D
          activeScale={universeScale}
          onChangeScale={setUniverseScale}
        />

        {/* SECTION 07 — KNOWLEDGE HUB */}
        <KnowledgeHubSection />

        {/* SECTION 08 — QUIZ AND CHALLENGES */}
        <QuizAndChallengesSection
          quizScores={progress.quizScores}
          totalAnswered={progress.totalQuestionsAnswered}
          correctAnswers={progress.correctAnswers}
          onRecordAttempt={recordQuizAttempt}
        />

        {/* SECTION 09 — CONTINUE LEARNING & FOOTER */}
        <ContinueLearningFooter
          progress={progress}
          achievements={achievements}
          onOpenSimulation={handleOpenSimulation}
          onOpenModule={handleOpenModule}
          onOpenTimelineEvent={handleOpenTimelineEvent}
          onNavigate={handleNavigate}
          onResetProgress={resetProgress}
        />
      </main>
    </div>
  );
}
