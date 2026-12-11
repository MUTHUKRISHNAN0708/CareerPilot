import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  ExternalLink,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { EmptyState, SampleDataNotice } from '../components/ui/StateDisplay';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { SAMPLE_LEARNING_RESOURCES } from '../data/sampleData';
import { SkillLevel } from '../types/careerpilot';

export function LearningResourcesPage() {
  const {
    isAuthenticated,
    domains,
    activeDomain,
    bookmarkedResourceIds,
    toggleResourceBookmark,
  } = useAppState();
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');
  const [domainFilter, setDomainFilter] = useState<string>('All');
  const [savedOnly, setSavedOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SAMPLE_LEARNING_RESOURCES.filter((res) => {
      const matchesLevel = levelFilter === 'All' || res.level === levelFilter;
      const matchesDomain = domainFilter === 'All' || res.domainId === domainFilter;
      const matchesSaved = !savedOnly || bookmarkedResourceIds.includes(res.id);
      const matchesQuery =
        !q ||
        res.title.toLowerCase().includes(q) ||
        res.sourceName.toLowerCase().includes(q) ||
        res.description.toLowerCase().includes(q) ||
        (res.sourceUrl ?? '').toLowerCase().includes(q);
      return matchesLevel && matchesDomain && matchesSaved && matchesQuery;
    });
  }, [search, levelFilter, domainFilter, savedOnly, bookmarkedResourceIds]);

  const getDomainTitle = (domainId: string) =>
    domains.find((d) => d.id === domainId)?.title ?? 'General Foundations';

  return (
    <StudentLayout
      title="Learning Hub"
      subtitle="Verified official documentation, reference URLs, and clearly labeled study templates."
    >
      <div className="space-y-6">
        {!isAuthenticated && (
          <SampleDataNotice
            compact
            text="Official Reference Hub: Verified entries link to authentic official documentation (MDN, Git, GitHub, React, TypeScript, Node.js, PostgreSQL, Vite, Python, W3C). Internal templates with no external URL are explicitly marked Unverified."
          />
        )}

        {/* Controls */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search documentation, URL, or topic..."
                aria-label="Search learning resources"
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-[#172554] text-white border-[#172554]'
                      : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
                  }`}
                >
                  {lvl}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setDomainFilter((prev) =>
                    prev === activeDomain.id ? 'All' : activeDomain.id
                  )
                }
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  domainFilter === activeDomain.id
                    ? 'bg-[#172554] text-white border-[#172554]'
                    : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
                }`}
              >
                {activeDomain.title}
              </button>

              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 ${
                  savedOnly
                    ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                    : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                Saved ({bookmarkedResourceIds.length})
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No learning resources match this filter"
            description="Clear your search text or view all skill levels and tracks to browse the full reference list."
            actionLabel="Reset Filters"
            onAction={() => {
              setSearch('');
              setLevelFilter('All');
              setDomainFilter('All');
              setSavedOnly(false);
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((res) => {
              const isSaved = bookmarkedResourceIds.includes(res.id);
              const isVerified =
                res.verificationStatus !== 'unverified' &&
                res.isOfficialReference &&
                Boolean(res.sourceUrl);

              return (
                <SurfaceCard
                  key={res.id}
                  padding="md"
                  hoverable
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs text-slate-500">
                          {getDomainTitle(res.domainId)} · {res.level} · {res.format}
                        </p>
                        {isVerified ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#16A34A]">
                            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            Verified Official Resource
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#D97706]">
                            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            Unverified Internal Outline (No External URL)
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleResourceBookmark(res.id)}
                        aria-label={isSaved ? `Remove ${res.title} from saved` : `Save ${res.title}`}
                        className={`p-1.5 rounded-md transition-colors cursor-pointer shrink-0 ${
                          isSaved
                            ? 'text-[#4F46E5] bg-indigo-50'
                            : 'text-slate-400 hover:text-[#172554] hover:bg-slate-100'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <h2 className="mt-2 font-display text-base font-bold text-[#172554]">
                      {res.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {res.description}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 text-xs">
                      <p className="text-slate-500">
                        Source: <span className="font-medium text-slate-700">{res.sourceName}</span>
                      </p>
                      {res.sourceUrl ? (
                        <a
                          href={res.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[#4F46E5] hover:underline break-all"
                        >
                          <span>{res.sourceUrl}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-1 text-slate-400">
                          No verified external documentation URL attached
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-500 font-mono tabular-nums">
                      Est. reading time: {res.durationMinutes} min
                    </span>

                    {res.sourceUrl ? (
                      <a
                        href={res.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#4F46E5] hover:text-[#172554] whitespace-nowrap shrink-0"
                      >
                        <span>Open Resource</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-slate-500 font-medium whitespace-nowrap shrink-0">
                        Internal Study Template
                      </span>
                    )}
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
