import React, { useState } from 'react';
import {
  Shield,
  Flame,
  Lock,
  Mail,
  User,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Key,
  Terminal,
  Zap,
  Bot,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';
import { DEMO_ACCOUNTS, DemoAccount } from '../../data/demoAccounts';
import { TeamType } from '../../types/cyber';

export const CyberAuthPortal: React.FC = () => {
  const { loginWithGoogle, loginWithGithub, loginWithDemo, loginWithEmail, signupWithEmail } = useCyber();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [team, setTeam] = useState<TeamType>('BLUE');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsLoading(true);

    setTimeout(() => {
      if (mode === 'signin') {
        const res = loginWithEmail(email, password);
        if (!res.success) {
          setErrorMsg(res.message || 'Authentication failed. Please verify credentials.');
        }
      } else {
        if (!email.includes('@') || password.length < 6 || !fullName.trim()) {
          setErrorMsg('Please fill in all fields (password must be at least 6 characters).');
          setIsLoading(false);
          return;
        }
        signupWithEmail(email, password, fullName, team);
      }
      setIsLoading(false);
    }, 400);
  };

  const handleGoogleClick = () => {
    setShowGoogleModal(true);
  };

  const confirmGoogleAuth = (customMail?: string) => {
    setIsLoading(true);
    setTimeout(() => {
      loginWithGoogle(customMail || 'prakharhackco@gmail.com', customMail ? customMail.split('@')[0] : 'Google Operative');
      setShowGoogleModal(false);
      setIsLoading(false);
    }, 450);
  };

  const handleDemoClick = (account: DemoAccount) => {
    setIsLoading(true);
    setTimeout(() => {
      loginWithDemo(account.id);
      setIsLoading(false);
    }, 300);
  };

  const fillFormWithDemo = (account: DemoAccount) => {
    setEmail(account.email);
    setPassword(account.password);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-200 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 font-sans selection:bg-blue-600 selection:text-white relative overflow-hidden">
      {/* Ambient background glow effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-950/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Authentication Container */}
      <div className="w-full max-w-5xl z-10 space-y-8 my-auto">
        {/* Brand & Security Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-400 text-xs font-mono mb-2">
            <Shield className="w-3.5 h-3.5" />
            SECURE ACCESS MAINFRAME // ZERO-TRUST AUTH
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white flex items-center justify-center gap-3 font-mono">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.6)]">
              <span className="text-white font-black text-2xl">C</span>
            </div>
            CYBER GYM RANGE
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed font-sans">
            Offensive & Defensive Cyber Warfare Simulator, AI Threat Coach, and Placement Readiness RPG.
          </p>
        </div>

        {/* Two-Column Auth Box: Direct Auth (Left) + Preset Demo Profiles (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Column 1: Direct Authentication (5 cols) */}
          <div className="lg:col-span-5 bg-[#0d1117] border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-2xl">
            {/* Social Logins */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                Instant Single Sign-On
              </div>

              {/* Google Login Button */}
              <button
                id="btn-google-login"
                type="button"
                onClick={handleGoogleClick}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-700 hover:border-blue-500 text-white text-xs sm:text-sm font-semibold transition-all shadow-md group cursor-pointer"
              >
                {/* Google Multi-Color SVG Icon */}
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.67v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.16z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.02 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              {/* GitHub Login Button */}
              <button
                id="btn-github-login"
                type="button"
                onClick={() => loginWithGithub('cyber_engineer')}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-slate-600 text-slate-200 text-xs font-semibold transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>Continue with GitHub</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-slate-800"></div>
              <span className="bg-[#0d1117] px-3 text-[11px] font-mono text-slate-500 uppercase tracking-widest absolute">
                or email / password
              </span>
            </div>

            {/* Email Form */}
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/50 text-red-300 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {mode === 'signup' && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Full Name / Handle
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Jordan Reed"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Operative Email ID
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Password
                  </label>
                  {mode === 'signin' && (
                    <span className="text-[10px] text-slate-500 font-mono">
                      (Demo default: <code className="text-blue-400">password123</code>)
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              {mode === 'signup' && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Initial Faction Alignment
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setTeam('BLUE')}
                      className={`py-2 rounded-lg text-xs font-mono font-bold border transition-all flex items-center justify-center gap-1.5 ${
                        team === 'BLUE'
                          ? 'bg-blue-900/50 border-blue-500 text-blue-300 shadow-sm'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <Shield className="w-3.5 h-3.5" /> BLUE DEFENSE
                    </button>
                    <button
                      type="button"
                      onClick={() => setTeam('RED')}
                      className={`py-2 rounded-lg text-xs font-mono font-bold border transition-all flex items-center justify-center gap-1.5 ${
                        team === 'RED'
                          ? 'bg-red-900/50 border-red-500 text-red-300 shadow-sm'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5" /> RED OFFENSE
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-mono font-bold text-xs uppercase tracking-wider text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <span>AUTHENTICATING CIPHER...</span>
                ) : mode === 'signin' ? (
                  <>
                    <span>AUTHENTICATE & ENTER RANGE</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>ENROLL AS RECRUIT (LVL 1)</span>
                    <Sparkles className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Toggle Mode */}
            <div className="pt-2 text-center text-xs font-mono text-slate-400">
              {mode === 'signin' ? (
                <span>
                  New recruit?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup');
                      setErrorMsg(null);
                    }}
                    className="text-blue-400 hover:text-blue-300 font-bold underline cursor-pointer"
                  >
                    Enroll Fresh Account
                  </button>
                </span>
              ) : (
                <span>
                  Already registered?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signin');
                      setErrorMsg(null);
                    }}
                    className="text-blue-400 hover:text-blue-300 font-bold underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </span>
              )}
            </div>
          </div>

          {/* Column 2: Preset Demo Credentials & Instant Roles (7 cols) */}
          <div className="lg:col-span-7 bg-[#0d1117] border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4 shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-400" />
                  <h2 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    Demo Accounts & Role Credentials
                  </h2>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                  Password: <span className="text-amber-300 font-bold">password123</span>
                </span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed font-sans mb-4">
                Click <strong className="text-white">1-Click Launch</strong> to instantly enter the simulation with pre-configured levels, skill trees, and challenges, or test the <strong className="text-emerald-400">Level 1 Fresh Cadet</strong> from the very beginning.
              </p>
            </div>

            {/* Demo Accounts List */}
            <div className="space-y-3">
              {DEMO_ACCOUNTS.map((account) => {
                const isFresh = account.isFreshStart;
                return (
                  <div
                    key={account.id}
                    className={`p-4 rounded-xl border transition-all ${
                      isFresh
                        ? 'bg-emerald-950/20 border-emerald-500/50 hover:border-emerald-400'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider border ${account.badgeColor}`}
                          >
                            {account.roleLabel}
                          </span>
                          {isFresh && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500 text-black animate-pulse">
                              BEGIN FROM ZERO
                            </span>
                          )}
                        </div>

                        <div className="text-xs font-mono flex flex-wrap items-center gap-3 text-slate-300">
                          <span>
                            Email: <code className="text-white font-bold">{account.email}</code>
                          </span>
                          <span className="text-slate-600">|</span>
                          <span>
                            Pass: <code className="text-amber-400 font-bold">{account.password}</code>
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-400 font-sans">{account.tagline}</p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => fillFormWithDemo(account)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-slate-300 transition-all cursor-pointer"
                          title="Copy to Email/Password form"
                        >
                          Fill Form
                        </button>
                        <button
                          type="button"
                          id={`btn-demo-${account.id}`}
                          onClick={() => handleDemoClick(account)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-white transition-all shadow-md flex items-center gap-1.5 cursor-pointer ${
                            isFresh
                              ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/50'
                              : 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/50'
                          }`}
                        >
                          <span>1-Click Launch</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Helper Badge */}
            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                ISOLATED SANDBOX ARCHITECTURE // 0 REAL DAMAGE
              </span>
              <span className="text-emerald-400 font-bold">READY TO DEPLOY</span>
            </div>
          </div>
        </div>
      </div>

      {/* Google Authentication Dialog / Profile Selector */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0d1117] border border-blue-500/50 rounded-2xl p-6 space-y-5 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1.5">
                  <svg className="w-full h-full" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.67v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.16z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.02 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Google Identity Authentication</h3>
                  <p className="text-[11px] text-slate-400">Choose Google Account</p>
                </div>
              </div>
              <button
                onClick={() => setShowGoogleModal(false)}
                className="text-slate-400 hover:text-white text-xs font-mono"
              >
                ✕
              </button>
            </div>

            {/* Quick account selector */}
            <div className="space-y-2">
              <button
                onClick={() => confirmGoogleAuth('prakharhackco@gmail.com')}
                className="w-full p-3 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-700 flex items-center justify-between text-left transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                    P
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Prakhar (User)</div>
                    <div className="text-[11px] text-blue-400 font-mono">prakharhackco@gmail.com</div>
                  </div>
                </div>
                <span className="text-xs text-blue-400 font-mono">Connect &rarr;</span>
              </button>

              <div className="pt-2">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  Or Enter another Google Email:
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={customGoogleEmail}
                    onChange={(e) => setCustomGoogleEmail(e.target.value)}
                    placeholder="developer@gmail.com"
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                  />
                  <button
                    onClick={() => {
                      if (customGoogleEmail.includes('@')) {
                        confirmGoogleAuth(customGoogleEmail);
                      }
                    }}
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-mono font-bold"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-500 font-mono text-center">
              Verified OAuth 2.0 Secure Token Client Flow
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
