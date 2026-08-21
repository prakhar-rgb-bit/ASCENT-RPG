import React, { useState } from 'react';
import {
  Award,
  Shield,
  Flame,
  Zap,
  Target,
  ShieldCheck,
  CheckCircle,
  Briefcase,
  User,
  School,
  Code2,
  Calendar,
  ChevronRight,
  TrendingUp,
  LogOut,
  Key,
  ArrowRight,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';
import { DEMO_ACCOUNTS } from '../../data/demoAccounts';

const badgeIcons: Record<string, any> = {
  Target,
  ShieldCheck,
  Zap,
  Flame,
};

export const CyberProfile: React.FC = () => {
  const { user, updateUserTeam, logout, authProvider, loginWithDemo } = useCyber();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="space-y-6 pb-12">
      {/* Banner Card */}
      <div className="rounded-xl border border-cyan-900/50 bg-gradient-to-r from-[#0c1b2a] via-[#08121f] to-[#040911] p-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-800 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center text-white text-2xl font-black font-mono">
              {user.username.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white font-mono">{user.username}</h1>
                <span className="text-xs px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-mono font-bold">
                  {user.currentTitle}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                {user.fullName} | {user.institution} ({user.course}, {user.year})
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs font-mono">
                <span className="text-cyan-400 font-bold">Level {user.level}</span>
                <span className="text-slate-500">|</span>
                <span className="text-amber-400 font-bold">{user.xp.toLocaleString()} XP</span>
                <span className="text-slate-500">|</span>
                <span className="text-purple-400 font-bold">{user.skillPoints} Skill Points</span>
                <span className="text-slate-500">|</span>
                <span className="text-slate-400 font-mono">
                  Auth:{' '}
                  <span className="text-emerald-400 font-bold uppercase">
                    {authProvider || 'Standard'}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Action buttons Box */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-2">
            {/* Team Switcher Box */}
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl font-mono text-xs space-y-2">
              <div className="text-[11px] text-slate-400">FACTION ALIGNMENT:</div>
              <div className="flex gap-2">
                <button
                  onClick={() => updateUserTeam('BLUE')}
                  className={`px-3 py-1.5 rounded font-bold transition-all ${
                    user.team === 'BLUE'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-900/50'
                      : 'bg-slate-950 text-slate-400 hover:text-blue-300'
                  }`}
                >
                  🔵 BLUE
                </button>
                <button
                  onClick={() => updateUserTeam('RED')}
                  className={`px-3 py-1.5 rounded font-bold transition-all ${
                    user.team === 'RED'
                      ? 'bg-red-600 text-white shadow-md shadow-red-900/50'
                      : 'bg-slate-950 text-slate-400 hover:text-red-300'
                  }`}
                >
                  🔴 RED
                </button>
              </div>
            </div>

            {/* Logout button */}
            <button
              onClick={logout}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-red-950/80 border border-slate-800 hover:border-red-500/50 text-slate-300 hover:text-red-300 text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>SIGN OUT / SWITCH ID</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Skills Radar/Bars (6 cols) + Badges & Combat Stats (6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: 6 Core Cyber Skill Ratings (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h2 className="font-bold text-slate-200 uppercase flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                Discipline Mastery Ratings
              </h2>
              <span className="text-[10px] text-slate-400">Weighted Average: 76.3%</span>
            </div>

            <div className="space-y-3.5">
              {[
                { name: 'Threat Detection & SIEM', score: user.skills.threatDetection, color: 'text-cyan-400', bar: 'bg-cyan-400' },
                { name: 'Incident Response & Triage', score: user.skills.incidentResponse, color: 'text-blue-400', bar: 'bg-blue-500' },
                { name: 'Coding & Defensive Scripting', score: user.skills.coding, color: 'text-emerald-400', bar: 'bg-emerald-400' },
                { name: 'Web Application Security', score: user.skills.webSecurity, color: 'text-purple-400', bar: 'bg-purple-400' },
                { name: 'Computer Networking (TCP/IP)', score: user.skills.networking, color: 'text-amber-400', bar: 'bg-amber-400' },
                { name: 'Linux System Architecture', score: user.skills.linux, color: 'text-orange-400', bar: 'bg-orange-400' },
              ].map((skill, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className={`font-bold ${skill.color}`}>{skill.score}%</span>
                  </div>
                  <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div className={`h-full ${skill.bar}`} style={{ width: `${skill.score}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Combat History Summary */}
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3 font-mono text-xs">
            <div className="font-bold text-slate-200 uppercase border-b border-slate-800 pb-2">
              Combat & Activity Analytics
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-xl font-bold text-cyan-400">{user.challengesCompleted}</div>
                <div className="text-[10px] text-slate-400 mt-1">Challenges Solved</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-xl font-bold text-emerald-400">{user.battlesWon} / {user.battlesTotal}</div>
                <div className="text-[10px] text-slate-400 mt-1">Arena Win Rate ({Math.round((user.battlesWon / user.battlesTotal) * 100)}%)</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-xl font-bold text-amber-400">{user.streakDays} Days</div>
                <div className="text-[10px] text-slate-400 mt-1">Active Streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Badges & Titles (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h2 className="font-bold text-slate-200 uppercase flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                Earned Badges & Distinctions ({user.badges.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {user.badges.map((badge) => {
                const Icon = badgeIcons[badge.icon] || Award;
                return (
                  <div
                    key={badge.id}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-800 space-y-2 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] px-2 py-0.2 rounded bg-slate-900 text-amber-400 font-bold border border-slate-800">
                        {badge.rarity}
                      </span>
                    </div>
                    <div className="font-bold text-slate-100">{badge.name}</div>
                    <p className="text-[11px] text-slate-400 font-sans">{badge.description}</p>
                    <div className="text-[9px] text-slate-500">Unlocked on {badge.unlockedAt}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Titles & Ranks Showcase */}
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3 font-mono text-xs">
            <div className="font-bold text-slate-200 uppercase border-b border-slate-800 pb-2">
              Unlocked Operative Titles
            </div>
            <div className="flex flex-wrap gap-2">
              {user.titles.map((title, i) => (
                <span
                  key={i}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold ${
                    title === user.currentTitle
                      ? 'bg-cyan-950 border-cyan-500 text-cyan-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  {title} {title === user.currentTitle && '★'}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Demo Operative ID Switcher & Password Guide */}
      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-amber-400" />
            <h2 className="font-bold text-slate-200 uppercase">
              Demonstration IDs & Role Switcher
            </h2>
          </div>
          <span className="text-[10px] text-slate-400">All demo passwords: <span className="text-amber-300 font-bold">password123</span></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {DEMO_ACCOUNTS.map((account) => {
            const isCurrent = user.email === account.email;
            const isFresh = account.isFreshStart;
            return (
              <div
                key={account.id}
                className={`p-4 rounded-xl border transition-all flex flex-col justify-between space-y-3 ${
                  isCurrent
                    ? 'bg-blue-950/30 border-blue-500 shadow-md'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${account.badgeColor}`}>
                      {account.roleLabel}
                    </span>
                    {isCurrent && (
                      <span className="text-[10px] bg-blue-600 text-white font-bold px-2 py-0.5 rounded">
                        ACTIVE ID
                      </span>
                    )}
                    {isFresh && !isCurrent && (
                      <span className="text-[10px] bg-emerald-600 text-white font-bold px-2 py-0.5 rounded">
                        START FROM SCRATCH
                      </span>
                    )}
                  </div>
                  <div className="text-slate-300 font-bold text-xs pt-1">{account.profile.fullName}</div>
                  <div className="text-slate-400 text-[11px] flex items-center gap-2">
                    <span>Email: <code className="text-slate-200">{account.email}</code></span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans pt-1">{account.tagline}</p>
                </div>

                <button
                  disabled={isCurrent}
                  onClick={() => loginWithDemo(account.id)}
                  className={`w-full py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : isFresh
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                      : 'bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white'
                  }`}
                >
                  <span>{isCurrent ? 'Currently Loaded' : isFresh ? 'Switch to Level 1 Cadet' : 'Switch to this Operative'}</span>
                  {!isCurrent && <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
