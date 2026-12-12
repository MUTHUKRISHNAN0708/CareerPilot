import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Compass, FolderKanban, Map } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { SAMPLE_CAREER_DOMAINS, SAMPLE_ROADMAP_STAGES } from '../data/sampleData';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Button } from '../components/ui/Button';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { VisualAsset } from '../components/ui/VisualAsset';

export function LandingPage() {
  const { navigate, selectActiveDomain, isAdminUser } = useAppState();
  const [previewLevel, setPreviewLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>(
    'Beginner'
  );

  const webStages = SAMPLE_ROADMAP_STAGES.filter((s) => s.domainId === 'full-stack-web');
  const activePreviewStage =
    webStages.find((s) => s.level === previewLevel) ?? webStages[0];

  const featuredDomains = SAMPLE_CAREER_DOMAINS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] flex flex-col">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 md:gap-8">
          <BrandLogo onClick={() => navigate('/')} />

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#domains"
              className="hover:text-[#172554] hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Domains
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#172554] hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#roadmap-preview"
              className="hover:text-[#172554] hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Roadmaps
            </a>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="hover:text-[#172554] hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="hover:text-[#172554] hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="md:hidden min-h-[40px] px-2.5 py-2 text-sm font-medium text-slate-600 hover:text-[#172554] hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate('/register')}
              className="px-3.5 sm:px-4"
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#4F46E5] tracking-wide mb-3">
                  Structured Career Learning Platform
                </p>
                <h1
                  className="font-display font-bold tracking-tight text-[#172554] leading-[1.12]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
                >
                  Your Learning Journey Starts Here.
                </h1>
                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Built for college students and freshers from every academic stream. Explore
                  career domains, understand core skills, follow structured roadmaps from beginner
                  to advanced, and build practical projects at your own pace.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => navigate('/register')}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => navigate('/domains')}
                  >
                    Explore Domains
                  </Button>
                </div>

                <p className="mt-6 text-xs text-slate-500">
                  Dedicated to skill mastery and structured study · No job boards or distractions
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <VisualAsset
                    src="/src/assets/images/hero_career_learning_1796925626939.jpg"
                    alt="Focused student workspace with structured notebooks and a learning roadmap diagram"
                    fallbackTitle="CareerPilot Study Workspace"
                    className="w-full h-full object-cover rounded-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Features */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172554] tracking-tight">
              Everything required to go from curiosity to capability
            </h2>
            <p className="mt-2.5 text-slate-600 text-base leading-relaxed">
              Whether your degree is in engineering, commerce, science, or arts, CareerPilot breaks
              unfamiliar technical and product fields into clear learning milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <SurfaceCard className="md:col-span-7 flex flex-col justify-between" padding="lg">
              <div>
                <p className="font-mono text-xs text-[#4F46E5] font-medium mb-2">
                  01. Guided Curriculum
                </p>
                <h3 className="font-display text-xl font-semibold text-[#172554]">
                  Beginner-to-advanced roadmaps with clear prerequisites
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  Every career domain is organized into sequential stages so you always know what to
                  learn first, why each concept matters, and how modules connect.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-6 text-xs text-slate-500">
                <span>Sequential stage pacing</span>
                <span aria-hidden="true">·</span>
                <span>Beginner-to-advanced track</span>
                <span aria-hidden="true">·</span>
                <span>Official reference links</span>
              </div>
            </SurfaceCard>

            <SurfaceCard className="md:col-span-5 flex flex-col justify-between" padding="lg">
              <div>
                <p className="font-mono text-xs text-[#4F46E5] font-medium mb-2">
                  02. Active Practice
                </p>
                <h3 className="font-display text-xl font-semibold text-[#172554]">
                  Check understanding before moving forward
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Short concept drills and topic checkpoints help you verify comprehension instead of
                  passively reading documentation.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate('/practice')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4F46E5] hover:text-[#172554] cursor-pointer"
                >
                  Open Practice Zone
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </SurfaceCard>

            <SurfaceCard className="md:col-span-5 flex flex-col justify-between" padding="lg">
              <div>
                <p className="font-mono text-xs text-[#4F46E5] font-medium mb-2">
                  03. Curated Reference Hub
                </p>
                <h3 className="font-display text-xl font-semibold text-[#172554]">
                  Trustworthy documentation, never guesswork
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Access authoritative standards and official language guides paired directly with
                  each roadmap milestone.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate('/domains')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4F46E5] hover:text-[#172554] cursor-pointer"
                >
                  Explore Domains
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </SurfaceCard>

            <SurfaceCard className="md:col-span-7 flex flex-col justify-between" padding="lg">
              <div>
                <p className="font-mono text-xs text-[#4F46E5] font-medium mb-2">
                  04. Applied Projects
                </p>
                <h3 className="font-display text-xl font-semibold text-[#172554]">
                  Build practical milestone-driven projects
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  Reinforce every skill block through structured project briefs with concrete
                  milestones—turning theoretical study into tangible academic and portfolio work.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-6 text-xs text-slate-500">
                <span>Step-by-step milestones</span>
                <span aria-hidden="true">·</span>
                <span>Clear learning outcomes</span>
                <span aria-hidden="true">·</span>
                <span>Beginner to advanced scope</span>
              </div>
            </SurfaceCard>
          </div>
        </section>

        {/* How CareerPilot Works */}
        <section id="how-it-works" className="bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172554] tracking-tight">
                How CareerPilot works
              </h2>
              <p className="mt-2.5 text-slate-600">
                Four straightforward habits designed for steady weekly progress alongside college
                coursework.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Explore Domains',
                  description:
                    'Compare skill foundations across computing, data, design, and business systems.',
                  icon: Compass,
                },
                {
                  step: '02',
                  title: 'Follow Your Roadmap',
                  description:
                    'Work through beginner, intermediate, and advanced stages in logical order.',
                  icon: Map,
                },
                {
                  step: '03',
                  title: 'Study & Practise',
                  description:
                    'Use curated official docs alongside short drills and checkpoint quizzes.',
                  icon: BookOpen,
                },
                {
                  step: '04',
                  title: 'Complete Projects',
                  description:
                    'Apply concepts in guided milestone projects and track steady topic progress.',
                  icon: FolderKanban,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <span className="font-mono text-sm font-semibold text-[#4F46E5] tabular-nums">
                        {item.step}
                      </span>
                      <Icon className="w-4 h-4 text-slate-500" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#172554]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Career Domain Previews */}
        <section id="domains" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172554] tracking-tight">
                Explore career learning domains
              </h2>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Preview the core domains available in Stage 1. Each domain maps out foundational
                skills, study modules, and hands-on projects.
              </p>
            </div>
            <Button variant="outline" size="md" onClick={() => navigate('/domains')}>
              View All Domains
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredDomains.map((domain) => (
              <SurfaceCard key={domain.id} padding="md" hoverable className="flex flex-col">
                <VisualAsset
                  src={domain.imageUrl}
                  alt={`${domain.title} domain illustration`}
                  fallbackTitle={domain.title}
                  glyph={domain.accentGlyph}
                  className="w-full h-44 mb-4"
                />
                <p className="text-xs text-slate-500 mb-1.5">
                  {domain.category} · {domain.estimatedMonths} months · {domain.moduleCount} modules
                </p>
                <h3 className="font-display text-lg font-semibold text-[#172554]">
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {domain.shortDescription}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 truncate">
                    {domain.coreSkills.slice(0, 2).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      selectActiveDomain(domain.id);
                      navigate('/roadmap');
                    }}
                    className="text-xs font-semibold text-[#4F46E5] hover:text-[#172554] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Preview Track
                  </button>
                </div>
              </SurfaceCard>
            ))}
          </div>
        </section>

        {/* Learning Roadmap Preview */}
        <section
          id="roadmap-preview"
          className="bg-white border-t border-slate-200"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-medium text-[#4F46E5]">
                  Interactive Sample Curriculum Preview
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172554] tracking-tight">
                  See how a roadmap progresses from basics to projects
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Switch between skill stages below to inspect how CareerPilot structures Full Stack
                  Web Development into manageable, structured topics.
                </p>

                <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
                  {(['Beginner', 'Intermediate', 'Advanced'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setPreviewLevel(level)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        previewLevel === level
                          ? 'bg-white text-[#172554] shadow-sm'
                          : 'text-slate-600 hover:text-[#172554]'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <Button variant="secondary" size="md" onClick={() => navigate('/dashboard')}>
                    Open Student Dashboard Preview
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                {activePreviewStage && (
                  <SurfaceCard padding="lg">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                      <div>
                        <p className="text-xs text-slate-500">
                          Sample Track · {activePreviewStage.level} Level
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#172554] mt-0.5">
                          {activePreviewStage.title}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {activePreviewStage.topics.length} topics
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">{activePreviewStage.objective}</p>

                    <div className="mt-5 divide-y divide-slate-100">
                      {activePreviewStage.topics.map((topic) => (
                        <div
                          key={topic.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#1E293B]">{topic.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{topic.summary}</p>
                          </div>
                          <div className="flex items-center gap-4 shrink-0">
                            <StatusIndicator status={topic.status} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </SurfaceCard>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#172554] text-slate-200 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <BrandLogo inverted onClick={() => navigate('/')} />
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                A structured career learning and skill-development workspace for college students and
                freshers across all disciplines.
              </p>
              <p className="text-xs text-indigo-200 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Strictly a learning platform — not a job portal.</span>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-display font-semibold text-white">Learning Workspace</p>
              <ul className="space-y-2 text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/domains')}
                    className="hover:text-white cursor-pointer"
                  >
                    Explore Domains
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/roadmap')}
                    className="hover:text-white cursor-pointer"
                  >
                    Career Roadmaps
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/practice')}
                    className="hover:text-white cursor-pointer"
                  >
                    Practice &amp; Assessments
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/progress')}
                    className="hover:text-white cursor-pointer"
                  >
                    Learning Progress
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="font-display font-semibold text-white">Account &amp; Portals</p>
              <ul className="space-y-2 text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="hover:text-white cursor-pointer"
                  >
                    Student Dashboard
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="hover:text-white cursor-pointer"
                  >
                    Student Sign In
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/register')}
                    className="hover:text-white cursor-pointer"
                  >
                    Create Learning Account
                  </button>
                </li>
                {isAdminUser && (
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/admin')}
                      className="hover:text-white cursor-pointer"
                    >
                      Admin Workspace
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
            <p>© 2026 CareerPilot. Stage 1 Visual Foundation.</p>
            <p>Designed for focused student skill progression.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
