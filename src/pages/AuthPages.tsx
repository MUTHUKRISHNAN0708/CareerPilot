import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Button } from '../components/ui/Button';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { BLUEPRINT_LIMITS } from '../firebase';
import { SkillLevel } from '../types/careerpilot';

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const {
    navigate,
    signInWithEmail,
    signInWithGoogle,
    sendPasswordReset,
    signOutUser,
    authLoading,
    authError,
    clearAuthError,
    isAuthenticated,
    profile,
  } = useAppState();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [resetMode, setResetMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearAuthError();

    if (!EMAIL_PATTERN.test(email.trim())) {
      setLocalError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }

    const ok = await signInWithEmail(email, password);
    if (ok) {
      navigate('/dashboard');
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearAuthError();
    setResetSent(false);

    const targetEmail = resetEmail.trim() || email.trim();
    if (!EMAIL_PATTERN.test(targetEmail)) {
      setLocalError('Please enter a valid email address to receive a reset link.');
      return;
    }

    const ok = await sendPasswordReset(targetEmail);
    if (ok) {
      setResetSent(true);
    }
  };

  const handleGoogleLogin = async () => {
    setLocalError('');
    clearAuthError();
    const ok = await signInWithGoogle();
    if (ok) {
      navigate('/dashboard');
    }
  };

  const activeError = localError || authError;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <BrandLogo onClick={() => navigate('/')} />
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#172554] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-5">
          <div className="text-center">
            <h1 className="font-display text-2xl font-bold text-[#172554]">
              {resetMode ? 'Reset your password' : 'Sign in to CareerPilot'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              {resetMode
                ? 'Enter your registered email to receive a password reset link.'
                : 'Continue your structured career learning roadmap and saved projects.'}
            </p>
          </div>

          <SurfaceCard padding="lg">
            {activeError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 leading-relaxed"
              >
                {activeError}
              </div>
            )}

            {isAuthenticated ? (
              <div className="space-y-4 text-center py-2">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#16A34A]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Signed in as {profile.fullName}</span>
                </div>
                <p className="text-xs text-slate-600">{profile.email}</p>
                <div className="space-y-2.5 pt-1">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => navigate('/dashboard')}
                  >
                    Open Student Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    className="w-full"
                    onClick={() => void signOutUser()}
                  >
                    Sign Out
                  </Button>
                </div>
              </div>
            ) : resetMode ? (
              <form onSubmit={(e) => void handlePasswordReset(e)} className="space-y-4" noValidate>
                {resetSent && (
                  <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-xs text-[#16A34A] leading-relaxed">
                    Password reset email sent. Check your inbox (and spam folder) for instructions.
                  </div>
                )}

                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Account email
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    value={resetEmail || email}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="student@university.edu"
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={authLoading}
                  className="w-full"
                >
                  {authLoading ? 'Sending reset link...' : 'Send Reset Link'}
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    setResetMode(false);
                    setResetSent(false);
                    setLocalError('');
                    clearAuthError();
                  }}
                  className="w-full text-center text-xs font-medium text-slate-600 hover:text-[#172554] cursor-pointer pt-1"
                >
                  Back to Sign In
                </button>
              </form>
            ) : (
              <div className="space-y-5">
                <form onSubmit={(e) => void handleEmailLogin(e)} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-sm font-medium text-[#1E293B] mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="login-password"
                        className="block text-sm font-medium text-[#1E293B]"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetEmail(email);
                          setResetMode(true);
                          setLocalError('');
                          clearAuthError();
                        }}
                        className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <input
                      id="login-password"
                      type="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={authLoading}
                    className="w-full"
                  >
                    {authLoading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </form>

                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-slate-200" />
                  <span className="shrink-0 mx-3 text-xs text-slate-400">or</span>
                  <div className="flex-grow border-t border-slate-200" />
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  disabled={authLoading}
                  onClick={() => void handleGoogleLogin()}
                  className="w-full border-slate-300 text-[#1E293B]"
                >
                  <GoogleMark />
                  <span>Continue with Google</span>
                </Button>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-600 space-y-2">
              <p>
                New to CareerPilot?{' '}
                <button
                  type="button"
                  onClick={() => {
                    clearAuthError();
                    navigate('/register');
                  }}
                  className="font-semibold text-[#4F46E5] hover:underline cursor-pointer"
                >
                  Create a student account
                </button>
              </p>
              <p>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="font-medium text-slate-700 hover:text-[#172554] underline cursor-pointer"
                >
                  Back to Landing Page
                </button>
              </p>
            </div>
          </SurfaceCard>
        </div>
      </main>
    </div>
  );
}

export function RegisterPage() {
  const {
    navigate,
    domains,
    registerWithEmail,
    signInWithGoogle,
    authLoading,
    authError,
    clearAuthError,
  } = useAppState();

  const [step, setStep] = useState<1 | 2>(1);
  const [localError, setLocalError] = useState('');

  // Step 1 — Account Creation
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Step 2 — Learning Profile
  const [academicBackground, setAcademicBackground] = useState('Engineering / Technology');
  const [collegeName, setCollegeName] = useState('');
  const [graduationYear, setGraduationYear] = useState('2027');
  const [selectedDomainId, setSelectedDomainId] = useState(domains[0].id);
  const [currentSkillLevel, setCurrentSkillLevel] = useState<SkillLevel>('Beginner');
  const [preferredLearningMethod, setPreferredLearningMethod] = useState('Mixed Structured Plan');
  const [learningGoals, setLearningGoals] = useState('');

  const validateStep1 = (): boolean => {
    if (fullName.trim().length < 2) {
      setLocalError('Please enter your full name (at least 2 characters).');
      return false;
    }
    const cleanUsername = username.trim();
    if (
      cleanUsername.length < BLUEPRINT_LIMITS.MIN_USERNAME_LEN ||
      cleanUsername.length > BLUEPRINT_LIMITS.MAX_USERNAME_LEN ||
      !BLUEPRINT_LIMITS.USERNAME_REGEX.test(cleanUsername)
    ) {
      setLocalError(
        'Username must be 3–30 characters using only letters, numbers, dots, underscores, or hyphens.'
      );
      return false;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setLocalError('Please enter a valid email address.');
      return false;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters long.');
      return false;
    }
    if (password !== confirmPassword) {
      setLocalError('Password and Confirm Password do not match.');
      return false;
    }
    return true;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearAuthError();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearAuthError();

    if (!validateStep1()) {
      setStep(1);
      return;
    }
    if (!academicBackground.trim()) {
      setLocalError('Please select your academic background.');
      return;
    }
    if (learningGoals.trim().length < 5) {
      setLocalError('Please share a brief learning goal (at least 5 characters).');
      return;
    }

    const ok = await registerWithEmail(password, {
      fullName: fullName.trim(),
      username: username.trim().toLowerCase(),
      email: email.trim(),
      academicBackground,
      institution: collegeName.trim(),
      graduationYear,
      activeDomainId: selectedDomainId,
      currentSkillLevel,
      preferredLearningMethod,
      learningGoals: learningGoals.trim(),
    });

    if (ok) {
      navigate('/dashboard');
    }
  };

  const handleGoogleAlternative = async () => {
    setLocalError('');
    clearAuthError();
    const ok = await signInWithGoogle({
      academicBackground,
      activeDomainId: selectedDomainId,
    });
    if (ok) {
      navigate('/dashboard');
    }
  };

  const activeError = localError || authError;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <BrandLogo onClick={() => navigate('/')} />
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#172554] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl space-y-6">
          <div className="text-center">
            <h1 className="font-display text-2xl font-bold text-[#172554]">
              Create your CareerPilot account
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Open to students and freshers from every educational background
            </p>
          </div>

          {/* Two-Step Progress Indicator */}
          <div className="grid grid-cols-2 gap-3" aria-label="Registration steps">
            <button
              type="button"
              onClick={() => {
                setLocalError('');
                setStep(1);
              }}
              className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                step === 1
                  ? 'bg-white border-[#4F46E5] ring-1 ring-[#4F46E5]/20'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <p className="font-mono text-xs text-[#4F46E5] font-semibold">Step 01</p>
              <p className="text-sm font-semibold text-[#172554] mt-0.5">Account Creation</p>
            </button>

            <button
              type="button"
              onClick={() => {
                setLocalError('');
                if (validateStep1()) setStep(2);
              }}
              className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                step === 2
                  ? 'bg-white border-[#4F46E5] ring-1 ring-[#4F46E5]/20'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <p className="font-mono text-xs text-[#4F46E5] font-semibold">Step 02</p>
              <p className="text-sm font-semibold text-[#172554] mt-0.5">Learning Profile</p>
            </button>
          </div>

          <SurfaceCard padding="lg">
            {activeError && (
              <div
                role="alert"
                className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 leading-relaxed"
              >
                {activeError}
              </div>
            )}

            {step === 1 ? (
              <div className="space-y-5">
                <form onSubmit={handleNextStep} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="reg-fullname"
                        className="block text-sm font-medium text-[#1E293B] mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="reg-fullname"
                        type="text"
                        autoComplete="name"
                        maxLength={BLUEPRINT_LIMITS.MAX_FULL_NAME_LEN}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Priya Nair"
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reg-username"
                        className="block text-sm font-medium text-[#1E293B] mb-1.5"
                      >
                        Username
                      </label>
                      <input
                        id="reg-username"
                        type="text"
                        autoComplete="username"
                        maxLength={BLUEPRINT_LIMITS.MAX_USERNAME_LEN}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g., priya.nair"
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block text-sm font-medium text-[#1E293B] mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      autoComplete="email"
                      maxLength={BLUEPRINT_LIMITS.MAX_EMAIL_LEN}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="reg-password"
                        className="block text-sm font-medium text-[#1E293B] mb-1.5"
                      >
                        Password
                      </label>
                      <input
                        id="reg-password"
                        type="password"
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reg-confirm-password"
                        className="block text-sm font-medium text-[#1E293B] mb-1.5"
                      >
                        Confirm password
                      </label>
                      <input
                        id="reg-confirm-password"
                        type="password"
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                      />
                    </div>
                  </div>

                  <div className="pt-1">
                    <Button type="submit" variant="primary" size="lg" className="w-full">
                      <span>Next: Learning Profile</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Button>
                  </div>
                </form>

                <div className="relative flex items-center">
                  <div className="flex-grow border-t border-slate-200" />
                  <span className="shrink-0 mx-3 text-xs text-slate-400">or</span>
                  <div className="flex-grow border-t border-slate-200" />
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  disabled={authLoading}
                  onClick={() => void handleGoogleAlternative()}
                  className="w-full border-slate-300 text-[#1E293B]"
                >
                  <GoogleMark />
                  <span>Continue with Google</span>
                </Button>
              </div>
            ) : (
              <form
                onSubmit={(e) => void handleCompleteRegistration(e)}
                className="space-y-4"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reg-background"
                      className="block text-sm font-medium text-[#1E293B] mb-1.5"
                    >
                      Academic background
                    </label>
                    <select
                      id="reg-background"
                      value={academicBackground}
                      onChange={(e) => setAcademicBackground(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    >
                      <option>Engineering / Technology</option>
                      <option>Computer Applications / IT</option>
                      <option>Science &amp; Mathematics</option>
                      <option>Commerce &amp; Management</option>
                      <option>Arts &amp; Humanities</option>
                      <option>Recent Graduate / Fresher</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-grad-year"
                      className="block text-sm font-medium text-[#1E293B] mb-1.5"
                    >
                      Graduation year
                    </label>
                    <select
                      id="reg-grad-year"
                      value={graduationYear}
                      onChange={(e) => setGraduationYear(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    >
                      <option value="2025">2025</option>
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                      <option value="2028">2028</option>
                      <option value="2029">2029</option>
                      <option value="2030">2030</option>
                      <option value="Graduated">Already Graduated</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-college"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    College name <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="reg-college"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.MAX_INSTITUTION_LEN}
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    placeholder="e.g., National Institute of Engineering"
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reg-domain"
                      className="block text-sm font-medium text-[#1E293B] mb-1.5"
                    >
                      Selected career domain
                    </label>
                    <select
                      id="reg-domain"
                      value={selectedDomainId}
                      onChange={(e) => setSelectedDomainId(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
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
                      htmlFor="reg-skill-level"
                      className="block text-sm font-medium text-[#1E293B] mb-1.5"
                    >
                      Current skill level
                    </label>
                    <select
                      id="reg-skill-level"
                      value={currentSkillLevel}
                      onChange={(e) => setCurrentSkillLevel(e.target.value as SkillLevel)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-method"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Preferred learning method
                  </label>
                  <select
                    id="reg-method"
                    value={preferredLearningMethod}
                    onChange={(e) => setPreferredLearningMethod(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  >
                    <option>Mixed Structured Plan</option>
                    <option>Guided Projects</option>
                    <option>Reading Official Docs</option>
                    <option>Practice Drills &amp; Quizzes</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-goals"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Learning goals
                  </label>
                  <textarea
                    id="reg-goals"
                    rows={3}
                    maxLength={BLUEPRINT_LIMITS.MAX_LEARNING_GOALS_LEN}
                    value={learningGoals}
                    onChange={(e) => setLearningGoals(e.target.value)}
                    placeholder="e.g., Master TypeScript fundamentals and complete two guided projects this semester."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                  <p className="mt-1 text-xs text-slate-400 text-right font-mono tabular-nums">
                    {learningGoals.length}/{BLUEPRINT_LIMITS.MAX_LEARNING_GOALS_LEN}
                  </p>
                </div>

                <div className="pt-2 flex flex-col-reverse sm:flex-row items-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    disabled={authLoading}
                    onClick={() => {
                      setLocalError('');
                      clearAuthError();
                      setStep(1);
                    }}
                    className="w-full sm:w-auto"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Back</span>
                  </Button>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={authLoading}
                    className="w-full sm:flex-1"
                  >
                    {authLoading
                      ? 'Creating account & saving profile...'
                      : 'Complete Registration'}
                  </Button>
                </div>
              </form>
            )}

            <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-600">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  clearAuthError();
                  navigate('/login');
                }}
                className="font-semibold text-[#4F46E5] hover:underline cursor-pointer"
              >
                Sign in
              </button>
            </div>
          </SurfaceCard>
        </div>
      </main>
    </div>
  );
}
