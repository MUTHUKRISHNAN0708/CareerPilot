import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, ShieldAlert } from 'lucide-react';
import { AdminLayout, AdminSection } from '../components/layout/AdminLayout';
import { Button } from '../components/ui/Button';
import { SampleDataNotice } from '../components/ui/StateDisplay';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import {
  SAMPLE_ADMIN_SUMMARIES,
  SAMPLE_GUIDED_PROJECTS,
  SAMPLE_LEARNING_RESOURCES,
  SAMPLE_ROADMAP_STAGES,
} from '../data/sampleData';
import { classifyFirestoreError } from '../firebase';
import {
  fetchCurriculumReviews,
  saveCurriculumReviewStatus,
} from '../services/firestoreService';
import { AdminDomainSummary } from '../types/careerpilot';

export function AdminDashboardPage() {
  const { domains, authReady, syncingData, isAuthenticated, isAdminUser, authUser, signInWithGoogle } =
    useAppState();
  const [section, setSection] = useState<AdminSection>('overview');
  const [summaries, setSummaries] = useState<AdminDomainSummary[]>(SAMPLE_ADMIN_SUMMARIES);
  const [statusError, setStatusError] = useState<string | null>(null);

  useEffect(() => {
    if (!authReady || syncingData || !isAuthenticated || !authUser) {
      if (!isAuthenticated) {
        setSummaries(SAMPLE_ADMIN_SUMMARIES);
      }
      return;
    }

    let active = true;
    void fetchCurriculumReviews(isAdminUser)
      .then((persisted) => {
        if (!active) return;
        setSummaries(
          SAMPLE_ADMIN_SUMMARIES.map((row) => ({
            ...row,
            reviewStatus: persisted[row.id] ?? row.reviewStatus,
          }))
        );
        setStatusError(null);
      })
      .catch((err) => {
        if (!active) return;
        setStatusError(classifyFirestoreError(err).message);
      });

    return () => {
      active = false;
    };
  }, [authReady, syncingData, isAuthenticated, isAdminUser, authUser]);

  const toggleReviewStatus = (row: AdminDomainSummary) => {
    if (!authUser || !isAdminUser) {
      setStatusError(
        'Admin privileges required: Sign in with an authorized admin Google account to save curriculum status changes to Firestore.'
      );
      return;
    }

    const nextStatus = row.reviewStatus === 'Published' ? 'Draft Review' : 'Published';
    setSummaries((prev) =>
      prev.map((item) =>
        item.id === row.id ? { ...item, reviewStatus: nextStatus } : item
      )
    );

    void saveCurriculumReviewStatus(authUser.uid, row, nextStatus)
      .then(() => setStatusError(null))
      .catch((err) => setStatusError(classifyFirestoreError(err).message));
  };

  return (
    <AdminLayout activeSection={section} onSelectSection={setSection}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172554] tracking-tight">
              Curriculum Administration
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Separate admin workspace for organizing career domains, roadmaps, and learning guides.
            </p>
          </div>
        </div>

        {isAuthenticated && isAdminUser ? (
          <SampleDataNotice compact />
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-amber-50/70 border border-amber-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-amber-900">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                {isAuthenticated
                  ? 'Signed in as a student account. Read-only curriculum preview — Firestore admin writes are restricted to authorized admin accounts.'
                  : 'Sign in with an authorized admin Google account to persist curriculum publication updates to Cloud Firestore.'}
              </p>
            </div>
            {!isAuthenticated && (
              <Button variant="outline" size="sm" onClick={() => void signInWithGoogle()}>
                Admin Sign In
              </Button>
            )}
          </div>
        )}

        {statusError && (
          <div
            role="alert"
            className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
          >
            {statusError}
          </div>
        )}

        {section === 'overview' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <SurfaceCard padding="md">
                <p className="text-xs text-slate-500">Career Domains</p>
                <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
                  {domains.length}
                </p>
              </SurfaceCard>
              <SurfaceCard padding="md">
                <p className="text-xs text-slate-500">Roadmap Stages</p>
                <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
                  {SAMPLE_ROADMAP_STAGES.length}
                </p>
              </SurfaceCard>
              <SurfaceCard padding="md">
                <p className="text-xs text-slate-500">Reference Guides</p>
                <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
                  {SAMPLE_LEARNING_RESOURCES.length}
                </p>
              </SurfaceCard>
              <SurfaceCard padding="md">
                <p className="text-xs text-slate-500">Guided Projects</p>
                <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
                  {SAMPLE_GUIDED_PROJECTS.length}
                </p>
              </SurfaceCard>
            </div>

            <SurfaceCard padding="lg">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#172554]">
                    Domain Curriculum Registry
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isAdminUser
                      ? 'Click a status button to publish or return a domain to draft review in Firestore'
                      : 'Read-only preview of domain curriculum status'}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto mt-2">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-3 pr-4 font-medium">Domain</th>
                      <th className="py-3 px-4 font-medium">Category</th>
                      <th className="py-3 px-4 font-medium text-right">Stages</th>
                      <th className="py-3 px-4 font-medium text-right">Practice Sets</th>
                      <th className="py-3 px-4 font-medium text-right">Projects</th>
                      <th className="py-3 pl-4 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {summaries.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 pr-4 font-medium text-[#1E293B]">
                          {row.domainTitle}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600">{row.category}</td>
                        <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-slate-600">
                          {row.roadmapStages}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-slate-600">
                          {row.practiceSets}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-slate-600">
                          {row.guidedProjects}
                        </td>
                        <td className="py-3.5 pl-4 text-right">
                          <button
                            type="button"
                            onClick={() => toggleReviewStatus(row)}
                            className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md border cursor-pointer ${
                              row.reviewStatus === 'Published'
                                ? 'text-[#16A34A] border-green-200 bg-green-50/50'
                                : 'text-[#D97706] border-amber-200 bg-amber-50/50'
                            }`}
                          >
                            {row.reviewStatus === 'Published' ? (
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>{row.reviewStatus}</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SurfaceCard>
          </>
        )}

        {section === 'domains' && (
          <SurfaceCard padding="lg">
            <h2 className="font-display text-lg font-bold text-[#172554] pb-3 border-b border-slate-100">
              Domain Catalog Structure
            </h2>
            <div className="divide-y divide-slate-100 mt-2">
              {domains.map((d) => (
                <div
                  key={d.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-medium text-[#1E293B]">{d.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {d.category} · {d.coreSkills.join(' · ')}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                    {d.moduleCount} modules · {d.projectCount} projects
                  </span>
                </div>
              ))}
            </div>
          </SurfaceCard>
        )}

        {section === 'roadmaps' && (
          <SurfaceCard padding="lg">
            <h2 className="font-display text-lg font-bold text-[#172554] pb-3 border-b border-slate-100">
              Roadmap Stage Templates
            </h2>
            <div className="divide-y divide-slate-100 mt-2">
              {SAMPLE_ROADMAP_STAGES.map((stage) => (
                <div key={stage.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#4F46E5] font-medium">{stage.level}</p>
                    <p className="font-medium text-[#1E293B]">{stage.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{stage.objective}</p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                    {stage.topics.length} topics
                  </span>
                </div>
              ))}
            </div>
          </SurfaceCard>
        )}

        {section === 'resources' && (
          <SurfaceCard padding="lg">
            <h2 className="font-display text-lg font-bold text-[#172554] pb-3 border-b border-slate-100">
              Verified Reference Curation
            </h2>
            <div className="divide-y divide-slate-100 mt-2">
              {SAMPLE_LEARNING_RESOURCES.map((res) => (
                <div key={res.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-sm text-[#1E293B]">{res.title}</p>
                    <p className="text-xs text-slate-500">
                      {res.sourceName} · {res.level} · {res.format}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#16A34A] shrink-0">
                    {res.isOfficialReference ? 'Official Docs' : 'Sample Outline'}
                  </span>
                </div>
              ))}
            </div>
          </SurfaceCard>
        )}

        {section === 'cohorts' && (
          <SurfaceCard padding="lg">
            <h2 className="font-display text-lg font-bold text-[#172554]">
              Learner Cohorts
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-2xl">
              Student profile records are strictly isolated per authenticated UID under{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                /users/&#123;userId&#125;
              </code>{' '}
              in Cloud Firestore, ensuring PII privacy across learners.
            </p>
            <div className="mt-5">
              <Button variant="outline" size="sm" onClick={() => setSection('overview')}>
                Return to Admin Overview
              </Button>
            </div>
          </SurfaceCard>
        )}
      </div>
    </AdminLayout>
  );
}
