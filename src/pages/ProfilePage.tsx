import React, { useEffect, useState } from 'react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { SampleDataNotice } from '../components/ui/StateDisplay';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { VisualAsset } from '../components/ui/VisualAsset';
import { useAppState } from '../context/AppStateContext';
import { BLUEPRINT_LIMITS } from '../firebase';
import { SkillLevel } from '../types/careerpilot';

export function ProfilePage() {
  const {
    profile,
    updateProfile,
    activeDomain,
    domains,
    selectActiveDomain,
    isAuthenticated,
  } = useAppState();

  const [fullName, setFullName] = useState(profile.fullName);
  const [username, setUsername] = useState(profile.username);
  const [institution, setInstitution] = useState(profile.institution);
  const [background, setBackground] = useState(profile.academicBackground);
  const [graduationYear, setGraduationYear] = useState(profile.graduationYear);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(profile.currentSkillLevel);
  const [preferredMethod, setPreferredMethod] = useState(profile.preferredLearningMethod);
  const [learningGoals, setLearningGoals] = useState(profile.learningGoals);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setFullName(profile.fullName);
    setUsername(profile.username);
    setInstitution(profile.institution);
    setBackground(profile.academicBackground);
    setGraduationYear(profile.graduationYear);
    setSkillLevel(profile.currentSkillLevel);
    setPreferredMethod(profile.preferredLearningMethod);
    setLearningGoals(profile.learningGoals);
  }, [profile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: (fullName.trim() || profile.fullName).slice(0, BLUEPRINT_LIMITS.MAX_FULL_NAME_LEN),
      username: (username.trim() || profile.username).slice(0, BLUEPRINT_LIMITS.MAX_USERNAME_LEN),
      institution: institution.trim().slice(0, BLUEPRINT_LIMITS.MAX_INSTITUTION_LEN),
      academicBackground: (background.trim() || profile.academicBackground).slice(
        0,
        BLUEPRINT_LIMITS.MAX_ACADEMIC_BG_LEN
      ),
      graduationYear: graduationYear.trim().slice(0, BLUEPRINT_LIMITS.MAX_GRADUATION_YEAR_LEN),
      currentSkillLevel: skillLevel,
      preferredLearningMethod: preferredMethod.slice(0, BLUEPRINT_LIMITS.MAX_LEARNING_METHOD_LEN),
      learningGoals: learningGoals.trim().slice(0, BLUEPRINT_LIMITS.MAX_LEARNING_GOALS_LEN),
    });
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  return (
    <StudentLayout
      title="My Profile"
      subtitle="Manage your student background, learning preferences, and active career domain."
    >
      <div className="space-y-6">
        {!isAuthenticated && <SampleDataNotice compact />}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <SurfaceCard padding="lg" className="lg:col-span-4 text-center">
            <VisualAsset
              src={profile.avatarUrl}
              alt={`${profile.fullName} avatar`}
              fallbackTitle={profile.fullName}
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h2 className="font-display text-lg font-bold text-[#172554]">{profile.fullName}</h2>
            <p className="font-mono text-xs text-[#4F46E5] mt-0.5">@{profile.username}</p>
            <p className="text-xs text-slate-500 mt-1">{profile.email}</p>
            <p className="text-xs text-slate-600 mt-3">{profile.academicBackground}</p>
            {profile.institution && (
              <p className="text-xs text-slate-500 mt-1">{profile.institution}</p>
            )}

            <div className="mt-5 pt-4 border-t border-slate-100 text-left space-y-2.5 text-xs">
              <div>
                <p className="text-slate-500">Current Learning Track</p>
                <p className="font-semibold text-[#172554]">{activeDomain.title}</p>
              </div>
              <div>
                <p className="text-slate-500">Skill Level &amp; Graduation</p>
                <p className="text-slate-700 font-medium">
                  {profile.currentSkillLevel} · Class of {profile.graduationYear}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Preferred Method</p>
                <p className="text-slate-700">{profile.preferredLearningMethod}</p>
              </div>
            </div>
          </SurfaceCard>

          <SurfaceCard padding="lg" className="lg:col-span-8">
            <h2 className="font-display text-base font-semibold text-[#172554] pb-4 border-b border-slate-100">
              Account &amp; Learning Profile Details
            </h2>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="prof-name"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.MAX_FULL_NAME_LEN}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-username"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Username
                  </label>
                  <input
                    id="prof-username"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.MAX_USERNAME_LEN}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="prof-bg"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Academic Background
                  </label>
                  <input
                    id="prof-bg"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.MAX_ACADEMIC_BG_LEN}
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-grad"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Graduation Year
                  </label>
                  <input
                    id="prof-grad"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.MAX_GRADUATION_YEAR_LEN}
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="prof-institution"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  College Name (Optional)
                </label>
                <input
                  id="prof-institution"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.MAX_INSTITUTION_LEN}
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Add your college or university"
                  className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="prof-domain"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Selected Career Domain
                  </label>
                  <select
                    id="prof-domain"
                    value={activeDomain.id}
                    onChange={(e) => selectActiveDomain(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  >
                    {domains.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="prof-level"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Current Skill Level
                  </label>
                  <select
                    id="prof-level"
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="prof-method"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Preferred Learning Method
                </label>
                <select
                  id="prof-method"
                  value={preferredMethod}
                  onChange={(e) => setPreferredMethod(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                >
                  <option>Mixed Structured Plan</option>
                  <option>Guided Projects</option>
                  <option>Reading Official Docs</option>
                  <option>Practice Drills &amp; Quizzes</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="prof-goals"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Learning Goals
                </label>
                <textarea
                  id="prof-goals"
                  rows={3}
                  maxLength={BLUEPRINT_LIMITS.MAX_LEARNING_GOALS_LEN}
                  value={learningGoals}
                  onChange={(e) => setLearningGoals(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <Button type="submit" variant="primary" size="md">
                  {isAuthenticated ? 'Save Profile to Cloud' : 'Save Preview Changes'}
                </Button>
                {savedFeedback && (
                  <span className="text-xs font-medium text-[#16A34A]">
                    {isAuthenticated ? 'Saved to Cloud Firestore' : 'Updated in local preview'}
                  </span>
                )}
              </div>
            </form>
          </SurfaceCard>
        </div>
      </div>
    </StudentLayout>
  );
}
