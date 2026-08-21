import React from 'react';
import { CyberProvider, useCyber } from './context/CyberContext';
import { CyberNav } from './components/navigation/CyberNav';
import { CyberDashboard } from './components/dashboard/CyberDashboard';
import { RedTeamRange } from './components/redteam/RedTeamRange';
import { BlueTeamRange } from './components/blueteam/BlueTeamRange';
import { BattleArena } from './components/battle/BattleArena';
import { AiCyberCoach } from './components/coach/AiCyberCoach';
import { AnomalyLab } from './components/ml/AnomalyLab';
import { SkillTree } from './components/skills/SkillTree';
import { DailyWorkout } from './components/workout/DailyWorkout';
import { CareerArena } from './components/career/CareerArena';
import { LeaderboardView } from './components/leaderboard/LeaderboardView';
import { CyberProfile } from './components/profile/CyberProfile';
import { AdminPanel } from './components/admin/AdminPanel';
import { CyberAuthPortal } from './components/auth/CyberAuthPortal';
import { LogOut, UserCheck } from 'lucide-react';

const AppContent: React.FC = () => {
  const { user, activeTab, setActiveTab, isAuthenticated, logout, authProvider } = useCyber();

  if (!isAuthenticated) {
    return <CyberAuthPortal />;
  }

  return (
    <div className="min-h-screen bg-[#020408] text-slate-300 font-sans flex overflow-x-hidden selection:bg-blue-600 selection:text-white">
      {/* Immersive Left Sidebar */}
      <CyberNav />

      {/* Main Command Viewport */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#05070a] relative">
        {/* Immersive Top Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-4 sm:px-8 bg-[#06090f]/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4 sm:gap-8">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
                Current Rank
              </span>
              <span className="text-white font-mono font-bold text-xs sm:text-sm">
                {user.level > 1 ? `#${Math.max(1, 100 - user.level * 4)} GLOBAL` : 'UNRANKED CADET'}
              </span>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
                Daily Streak
              </span>
              <span className="text-orange-500 font-mono font-bold text-xs sm:text-sm flex items-center gap-1">
                {user.streakDays} DAYS 🔥
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-white tracking-tight">{user.username}</div>
                <div className={`text-[10px] font-mono font-semibold ${
                  user.team === 'BLUE' ? 'text-blue-400' : 'text-red-400'
                }`}>
                  LEVEL {user.level} — {user.team === 'BLUE' ? 'BLUE TEAM' : 'RED TEAM'}
                </div>
              </div>
              <div className={`w-10 h-10 rounded-full border-2 p-0.5 bg-slate-800 ${
                user.team === 'BLUE' ? 'border-blue-500' : 'border-red-500'
              }`}>
                <div className={`w-full h-full rounded-full flex items-center justify-center text-xs font-bold text-white shadow-inner ${
                  user.team === 'BLUE'
                    ? 'bg-gradient-to-br from-blue-600 to-indigo-900'
                    : 'bg-gradient-to-br from-red-600 to-amber-900'
                }`}>
                  {user.username.substring(0, 2).toUpperCase()}
                </div>
              </div>
            </div>

            {/* Top Logout / Switch Account Button */}
            <button
              id="header-btn-logout"
              onClick={logout}
              title="Sign Out / Switch ID"
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-red-950/80 border border-slate-800 hover:border-red-500/60 text-slate-400 hover:text-red-300 text-xs font-mono font-semibold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">LOGOUT</span>
            </button>
          </div>
        </header>

        {/* Dynamic Route Content with Immersive Spacing */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'dashboard' && <CyberDashboard />}
          {activeTab === 'red-team' && <RedTeamRange />}
          {activeTab === 'blue-team' && <BlueTeamRange />}
          {activeTab === 'battle-arena' && <BattleArena />}
          {activeTab === 'ai-coach' && <AiCyberCoach />}
          {activeTab === 'ml-lab' && <AnomalyLab />}
          {activeTab === 'skills' && <SkillTree />}
          {activeTab === 'workout' && <DailyWorkout />}
          {activeTab === 'career' && <CareerArena />}
          {activeTab === 'leaderboard' && <LeaderboardView />}
          {activeTab === 'profile' && <CyberProfile />}
          {activeTab === 'admin' && <AdminPanel />}
        </main>

        {/* Immersive Telemetry Footer Bar */}
        <footer className="h-10 bg-[#06090f] border-t border-slate-800 flex items-center px-4 sm:px-8 justify-between text-[10px] text-slate-500 uppercase tracking-widest font-mono">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="hidden xs:inline">Mainframe Online</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <span className="hidden sm:inline">Simulator Latency: 4ms</span>
            </div>
          </div>
          <div className="text-slate-600 italic">
            SYSTEM_UPTIME: 142:12:09:44
          </div>
        </footer>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <CyberProvider>
      <AppContent />
    </CyberProvider>
  );
}

