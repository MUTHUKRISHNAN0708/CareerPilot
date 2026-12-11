import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Compass,
  FolderKanban,
  Layers,
  LineChart,
  Network,
  Search,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { EmptyState, SampleDataNotice } from '../components/ui/StateDisplay';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { CareerDomain, DomainCategory } from '../types/careerpilot';
import { getEffectiveStagesForDomain } from '../utils/learningPlan';

const CATEGORIES: DomainCategory[] = [
  'All Domains',
  'Software Development',
  'AI & Data',
  'Infrastructure & Security',
  'Design & Experience',
];

function renderDomainIcon(glyph: CareerDomain['accentGlyph'], className = 'w-5 h-5') {
  switch (glyph) {
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'brain':
      return <Brain className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'chart':
      return <LineChart className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} aria-hidden="true" />;
    case 'network':
      return <Network className={className} aria-hidden="true" />;
    case 'compass':
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}

function getDomainIdFromLocation(domains: CareerDomain[]): string | null {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('domain');
  if (!raw) return null;
  return domains.some((d) => d.id === raw) ? raw : null;
}

export function ExploreDomainsPage() {
  const {
    isAuthenticated,
    domains,
    activeDomain,
    hasSelectedDomain,
    selectActiveDomain,
    roadmapStages,
    navigate,
  } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<DomainCategory>('All Domains');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedDomainId, setInspectedDomainId] = useState<string | null>(() =>
    getDomainIdFromLocation(domains)
  );
  const [pendingSwitchDomainId, setPendingSwitchDomainId] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setInspectedDomainId(getDomainIdFromLocation(domains));
      setPendingSwitchDomainId(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [domains]);

  const openDomainDetails = (domainId: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('domain', domainId);
    window.history.pushState({}, '', `${url.pathname}${url.search}`);
    setInspectedDomainId(domainId);
    setPendingSwitchDomainId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDomainDetails = () => {
    window.history.pushState({}, '', '/domains');
    setInspectedDomainId(null);
    setPendingSwitchDomainId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const inspectedDomain = useMemo(
    () => (inspectedDomainId ? domains.find((d) => d.id === inspectedDomainId) ?? null : null),
    [domains, inspectedDomainId]
  );

  const inspectedStages = useMemo(() => {
    if (!inspectedDomain) return [];
    return getEffectiveStagesForDomain(roadmapStages, inspectedDomain.id);
  }, [inspectedDomain, roadmapStages]);

  const filteredDomains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return domains.filter((domain) => {
      const matchesCat =
        selectedCategory === 'All Domains' || domain.category === selectedCategory;
      const matchesQuery =
        !q ||
        domain.title.toLowerCase().includes(q) ||
        domain.shortDescription.toLowerCase().includes(q) ||
        domain.coreSkills.some((s) => s.toLowerCase().includes(q)) ||
        domain.toolsAndTechnologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [domains, selectedCategory, searchQuery]);

  const handleStartLearningClick = (domain: CareerDomain) => {
    if (hasSelectedDomain && activeDomain.id === domain.id) {
      navigate('/roadmap');
      return;
    }

    if (hasSelectedDomain && activeDomain.id !== domain.id) {
      setPendingSwitchDomainId(domain.id);
      return;
    }

    selectActiveDomain(domain.id);
    navigate('/roadmap');
  };

  const confirmDomainSwitch = (domainId: string) => {
    selectActiveDomain(domainId);
    setPendingSwitchDomainId(null);
    navigate('/roadmap');
  };

  if (inspectedDomain) {
    const isCurrentActive = hasSelectedDomain && activeDomain.id === inspectedDomain.id;
    const isConfirmingSwitch = pendingSwitchDomainId === inspectedDomain.id;
    const totalDomainModules = inspectedStages.reduce((sum, s) => sum + s.modules.length, 0);
    const totalDomainTopics = inspectedStages.reduce((sum, s) => sum + s.topics.length, 0);
    const hasDistinctModules = totalDomainModules !== inspectedStages.length;

    return (
      <StudentLayout
        title={inspectedDomain.title}
        subtitle={`${inspectedDomain.category} · Structured beginner-to-advanced learning pathway`}
        primaryAction={
          <Button variant="outline" size="sm" onClick={closeDomainDetails}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Domains
          </Button>
        }
      >
        <div className="space-y-6">
          {!isAuthenticated && (
            <SampleDataNotice
              compact
              text="Guest Preview: Sign in to save your active learning domain and roadmap progress to Cloud Firestore."
            />
          )}

          {/* Top Domain Overview & Action Card */}
          <SurfaceCard padding="lg" className="border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 text-[#4F46E5] flex items-center justify-center shrink-0">
                  {renderDomainIcon(inspectedDomain.accentGlyph, 'w-6 h-6')}
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-medium text-slate-600">{inspectedDomain.category}</span>
                    <span className="text-slate-300">·</span>
                    <span className="font-medium text-slate-700">
                      {inspectedDomain.difficultyRange}
                    </span>
                    <span className="text-slate-300">·</span>
                    {isCurrentActive ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#16A34A]">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Your Active Learning Domain
                      </span>
                    ) : (
                      <span className="text-slate-500">
                        Exploration Preview (Does not change your active domain)
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
                    {inspectedDomain.shortDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600 pt-1">
                    <span>
                      <strong className="text-[#172554]">Programming requirement:</strong>{' '}
                      {inspectedDomain.programmingRequirement}
                    </span>
                    <span className="font-mono tabular-nums">
                      <strong className="font-sans text-[#172554]">Roadmap scope:</strong> ~
                      {inspectedDomain.estimatedMonths} months · {inspectedStages.length} stages
                      {hasDistinctModules ? ` · ${totalDomainModules} modules` : ''} ·{' '}
                      {totalDomainTopics} topics
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Button variant="primary" size="md" onClick={() => handleStartLearningClick(inspectedDomain)}>
                  {isCurrentActive ? (
                    <>
                      Continue in My Roadmap
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Start Learning
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </div>

            {isConfirmingSwitch && (
              <div
                role="region"
                aria-label="Confirm switching active domain"
                className="mt-6 p-4 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#172554]">
                    Switch your active domain from {activeDomain.title} to {inspectedDomain.title}?
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Your existing learning progress in {activeDomain.title} (completed roadmap
                    topics, practice drills, and assessment scores) will remain safely preserved in
                    your account. Only one primary domain is active at a time, and you can switch
                    back anytime.
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPendingSwitchDomainId(null)}
                  >
                    Keep {activeDomain.title}
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => confirmDomainSwitch(inspectedDomain.id)}
                  >
                    Confirm & Start Learning
                  </Button>
                </div>
              </div>
            )}
          </SurfaceCard>

          {/* Sections 1 & 2: What is this domain? + Why learn this domain? */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SurfaceCard padding="md">
              <div className="flex items-center gap-2 text-[#172554] mb-2.5">
                <BookOpen className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                <h2 className="font-display text-base font-bold">1. What is this domain?</h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {inspectedDomain.whatIsThisDomain}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                <strong className="text-slate-700">Ideal for:</strong> {inspectedDomain.whoItSuits}
              </p>
            </SurfaceCard>

            <SurfaceCard padding="md">
              <div className="flex items-center gap-2 text-[#172554] mb-2.5">
                <Sparkles className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                <h2 className="font-display text-base font-bold">2. Why learn this domain?</h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {inspectedDomain.whyLearnThisDomain}
              </p>
            </SurfaceCard>
          </div>

          {/* Sections 3, 4 & 5: Skills, Tools, Prerequisites */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SurfaceCard padding="md">
              <h2 className="font-display text-base font-bold text-[#172554] mb-3">
                3. What skills will be learned?
              </h2>
              <ul className="space-y-2 text-sm text-slate-700">
                {inspectedDomain.coreSkills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </SurfaceCard>

            <SurfaceCard padding="md">
              <div className="flex items-center gap-2 text-[#172554] mb-3">
                <Wrench className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                <h2 className="font-display text-base font-bold">4. Tools and technologies</h2>
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                {inspectedDomain.toolsAndTechnologies.map((tool) => (
                  <li key={tool} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] mt-2 shrink-0" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </SurfaceCard>

            <SurfaceCard padding="md">
              <h2 className="font-display text-base font-bold text-[#172554] mb-3">
                5. Prerequisites
              </h2>
              <p className="text-xs text-slate-600 mb-3">
                <strong className="text-slate-800">Programming requirement:</strong>{' '}
                {inspectedDomain.programmingRequirement}
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {inspectedDomain.prerequisites.map((prereq) => (
                  <li key={prereq} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0" />
                    <span>{prereq}</span>
                  </li>
                ))}
              </ul>
            </SurfaceCard>
          </div>

          {/* Section 6: Beginner, Intermediate and Advanced Stages */}
          <SurfaceCard padding="md">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-[#172554]">
                <Layers className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                <h2 className="font-display text-base font-bold">
                  6. Beginner, intermediate and advanced stages
                </h2>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {inspectedStages.length} stages
                {hasDistinctModules ? ` · ${totalDomainModules} modules` : ''} · {totalDomainTopics}{' '}
                topics
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              {inspectedDomain.stageSummaries.map((stageOverview) => {
                const levelStages = inspectedStages.filter(
                  (s) => s.level === stageOverview.level
                );
                const levelModuleCount = levelStages.reduce((sum, s) => sum + s.modules.length, 0);
                const levelTopicCount = levelStages.reduce((sum, s) => sum + s.topics.length, 0);

                return (
                  <div
                    key={stageOverview.level}
                    className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#4F46E5]">
                        {stageOverview.level}
                      </p>
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {levelStages.length} stages
                        {hasDistinctModules ? ` · ${levelModuleCount} modules` : ''} ·{' '}
                        {levelTopicCount} topics
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#172554]">{stageOverview.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{stageOverview.focus}</p>
                  </div>
                );
              })}
            </div>

            {inspectedStages.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-700 mb-2.5">
                  Stages &amp; topics included in this skill roadmap:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {inspectedStages.map((stage) => {
                    const isSingleModule =
                      stage.modules.length === 1 && stage.modules[0].title === stage.title;
                    return (
                      <div
                        key={stage.id}
                        className="px-3.5 py-3 rounded-lg bg-white border border-slate-200 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-[#172554]">{stage.title}</p>
                          <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                            {stage.level}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {isSingleModule
                            ? `${stage.topics.length} skill topics`
                            : `${stage.modules.length} modules · ${stage.topics.length} skill topics`}
                        </p>
                        <ul className="space-y-0.5 text-xs text-slate-600 list-disc pl-4 pt-0.5">
                          {isSingleModule
                            ? stage.topics.map((topic) => <li key={topic.id}>{topic.title}</li>)
                            : stage.modules.map((mod) => <li key={mod.id}>{mod.title}</li>)}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </SurfaceCard>

          {/* Sections 7 & 8: Example learning projects + Estimated learning duration */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SurfaceCard padding="md" className="lg:col-span-2">
              <div className="flex items-center gap-2 text-[#172554] mb-3">
                <FolderKanban className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                <h2 className="font-display text-base font-bold">
                  7. Example learning projects
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {inspectedDomain.exampleProjects.map((project) => (
                  <div
                    key={project.title}
                    className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1.5"
                  >
                    <p className="text-xs font-medium text-[#4F46E5]">{project.level}</p>
                    <h3 className="text-sm font-semibold text-[#172554]">{project.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{project.description}</p>
                  </div>
                ))}
              </div>
            </SurfaceCard>

            <SurfaceCard padding="md" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#172554] mb-2.5">
                  <Clock className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold">
                    8. Estimated learning duration
                  </h2>
                </div>
                <p className="font-mono text-2xl font-bold text-[#172554] tabular-nums">
                  ~{inspectedDomain.estimatedMonths} months
                </p>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  Structured progression across {inspectedStages.length} stages
                  {hasDistinctModules ? `, ${totalDomainModules} modules,` : ''} and{' '}
                  {totalDomainTopics} skill topics.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-700 mb-2">
                  9. Ready to follow this roadmap?
                </p>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => handleStartLearningClick(inspectedDomain)}
                >
                  {isCurrentActive ? 'Continue in My Roadmap' : 'Start Learning'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </SurfaceCard>
          </div>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout
      title="Explore Career Domains"
      subtitle="Browse beginner-friendly technology domains, compare skills and prerequisites, and pick one active learning track."
      primaryAction={
        hasSelectedDomain ? (
          <Button variant="primary" size="sm" onClick={() => navigate('/roadmap')}>
            Go to My Roadmap
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-6">
        {!isAuthenticated && (
          <SampleDataNotice
            compact
            text="Guest Preview: Sign in to save your selected career learning domain and personalized roadmap to Cloud Firestore."
          />
        )}

        {/* Active Domain Status OR Explicit Selection Prompt */}
        {!hasSelectedDomain ? (
          <SurfaceCard padding="md" className="border-[#F59E0B]/40 bg-amber-50/50">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-[#172554]">
                  Select your primary learning domain
                </h2>
                <p className="text-xs text-slate-700 mt-1">
                  You have not selected an active learning domain yet. Open any domain below with{' '}
                  <strong>Explore Domain</strong> to review its stages and choose{' '}
                  <strong>Start Learning</strong>.
                </p>
              </div>
            </div>
          </SurfaceCard>
        ) : (
          <SurfaceCard padding="sm" className="border-slate-200 bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-1">
              <div className="flex items-center gap-2.5 text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
                <span className="text-slate-600">
                  Active learning track:{' '}
                  <strong className="text-[#172554]">{activeDomain.title}</strong>
                  <span className="hidden md:inline text-slate-500">
                    {' '}
                    · Exploring other domains keeps your current progress safe.
                  </span>
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => openDomainDetails(activeDomain.id)}
              >
                View Active Details
              </Button>
            </div>
          </SurfaceCard>
        )}

        {/* Search, Category Filter & Domain Count */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="relative w-full md:max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search domains or skills (e.g., React, Python, Docker, Figma)"
                aria-label="Search career domains and skills"
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>

            <p className="text-xs font-mono text-slate-600 tabular-nums">
              {filteredDomains.length === domains.length
                ? `${domains.length} available domains`
                : `Showing ${filteredDomains.length} of ${domains.length} domains`}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter career domains by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#172554] text-white border-[#172554]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#172554]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive 3/2/1 Domain Grid */}
        {filteredDomains.length === 0 ? (
          <EmptyState
            title="No matching career domains"
            description="Try clearing your search term or switching back to All Domains."
            actionLabel="Reset Filters"
            onAction={() => {
              setSelectedCategory('All Domains');
              setSearchQuery('');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDomains.map((domain) => {
              const isActive = hasSelectedDomain && activeDomain.id === domain.id;
              return (
                <SurfaceCard
                  key={domain.id}
                  padding="md"
                  hoverable
                  className={`flex flex-col ${
                    isActive ? 'border-[#4F46E5] ring-1 ring-[#4F46E5]/20' : ''
                  }`}
                >
                  {/* Icon + Category + Active Indicator */}
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-[#4F46E5] flex items-center justify-center shrink-0">
                      {renderDomainIcon(domain.accentGlyph, 'w-5 h-5')}
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-slate-500">{domain.category}</p>
                      {isActive && (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Active Track
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Domain Name & Beginner Description */}
                  <h2 className="font-display text-lg font-bold text-[#172554] leading-snug">
                    {domain.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {domain.shortDescription}
                  </p>

                  {/* Structured Metadata */}
                  <dl className="mt-4 pt-3.5 border-t border-slate-100 space-y-2 text-xs text-slate-600 flex-1">
                    <div>
                      <dt className="inline font-semibold text-[#172554]">Difficulty level: </dt>
                      <dd className="inline">{domain.difficultyRange}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[#172554]">Programming: </dt>
                      <dd className="inline">{domain.programmingRequirement}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[#172554]">Skills covered: </dt>
                      <dd className="inline">{domain.coreSkills.join(' · ')}</dd>
                    </div>
                    <div className="font-mono text-slate-500 tabular-nums pt-0.5">
                      <dt className="inline font-sans font-semibold text-[#172554]">
                        Estimated duration:{' '}
                      </dt>
                      <dd className="inline">
                        ~{domain.estimatedMonths} months (
                        {roadmapStages.filter((s) => s.domainId === domain.id).length} stages ·{' '}
                        {roadmapStages
                          .filter((s) => s.domainId === domain.id)
                          .reduce((sum, s) => sum + s.topics.length, 0)}{' '}
                        topics)
                      </dd>
                    </div>
                  </dl>

                  {/* Primary Card Action */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Button
                      variant={isActive ? 'secondary' : 'primary'}
                      size="sm"
                      className="w-full"
                      onClick={() => openDomainDetails(domain.id)}
                    >
                      Explore Domain
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </SurfaceCard>
              );
            })}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
