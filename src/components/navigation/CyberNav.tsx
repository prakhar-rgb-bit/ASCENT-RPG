import React, { useState } from 'react';
import {
  Activity,
  Flame,
  Shield,
  Swords,
  Bot,
  Sliders,
  GitBranch,
  Zap,
  Briefcase,
  Users,
  Award,
  Settings,
  Menu,
  X,
  Sparkles,
  LogOut,
  User,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';

interface CyberNavProps {
  children?: React.ReactNode;
}

export const CyberNav: React.FC<CyberNavProps> = () => {
  const { user, activeTab, setActiveTab, updateUserTeam, redTeamXp, blueTeamXp, logout, authProvider } = useCyber();
  const [mobileOpen, setMobileOpen] = useState(false);

  const systemNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity, badge: 'Live' },
    { id: 'red-team', label: 'Offensive Ops', icon: Flame, color: 'text-red-500' },
    { id: 'blue-team', label: 'Defensive Ops', icon: Shield, color: 'text-blue-500' },
    { id: 'battle-arena', label: 'Battle Arena', icon: Swords, color: 'text-amber-500' },
    { id: 'ml-lab', label: 'ML Anomaly Lab', icon: Sliders, color: 'text-purple-400' },
  ];

  const growthNavItems = [
    { id: 'skills', label: 'Skill Tree', icon: GitBranch },
    { id: 'ai-coach', label: 'AI Cyber Coach', icon: Bot, color: 'text-cyan-400' },
    { id: 'workout', label: 'Daily Workout', icon: Zap, color: 'text-amber-400' },
    { id: 'career', label: 'Career Arena', icon: Briefcase, color: 'text-emerald-400' },
    { id: 'leaderboard', label: 'Global Rankings', icon: Users },
    { id: 'profile', label: 'Cyber Profile', icon: Award },
    { id: 'admin', label: 'Range Control', icon: Settings },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  const totalWarXp = redTeamXp + blueTeamXp;
  const bluePercent = Math.round((blueTeamXp / totalWarXp) * 100);

  return (
    <>
      {/* Mobile Top Header */}
      <div className="lg:hidden h-16 border-b border-slate-800 bg-[#06090f]/95 backdrop-blur-md px-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)]">
            <span className="text-white font-black text-xl">C</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold tracking-widest text-sm">CYBER GYM</span>
            <span className="text-[10px] text-blue-400 font-mono">v2.4.0-STABLE</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => updateUserTeam(user.team === 'BLUE' ? 'RED' : 'BLUE')}
            className={`px-2 py-1 rounded text-[10px] font-mono font-bold ${
              user.team === 'BLUE' ? 'bg-blue-900/60 text-blue-300 border border-blue-600' : 'bg-red-900/60 text-red-300 border border-red-600'
            }`}
          >
            {user.team}
          </button>
          <button
            id="mobile-btn-logout"
            onClick={logout}
            title="Log Out"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400 hover:border-red-500/50 transition-all"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Desktop Persistent Sidebar & Mobile Drawer */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-64 border-r border-slate-800 bg-[#06090f] flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Banner */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)] shrink-0">
              <span className="text-white font-black text-xl">C</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold tracking-widest text-sm">CYBER GYM</span>
              <span className="text-[10px] text-blue-400 font-mono">v2.4.0-STABLE</span>
            </div>
          </div>
        </div>

        {/* Scrollable Nav Items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto no-scrollbar">
          {/* SYSTEMS CATEGORY */}
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2 px-2 font-bold">
            Systems
          </div>
          {systemNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 p-2.5 rounded transition-all text-left text-sm ${
                  isActive
                    ? 'bg-blue-600/10 text-blue-400 border-l-2 border-blue-500 font-medium'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-400' : item.color || 'text-slate-500'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          {/* GROWTH & PROGRESSION CATEGORY */}
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mt-5 mb-2 px-2 font-bold">
            Growth
          </div>
          {growthNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 p-2.5 rounded transition-all text-left text-sm ${
                  isActive
                    ? 'bg-blue-600/10 text-blue-400 border-l-2 border-blue-500 font-medium'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-400' : item.color || 'text-slate-500'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* AI Coach Mini Insight Card */}
        <div className="p-3.5 bg-slate-900/50 mx-4 mb-3 rounded-lg border border-slate-800">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-mono font-bold text-blue-400 flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-blue-400" />
              AI COACH
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed font-sans line-clamp-2">
            Analysis: SQL Injection defense latency high. Target 'Blind SQLi Range'.
          </p>
          <button
            onClick={() => handleNavClick('ai-coach')}
            className="mt-1.5 text-[10px] font-mono text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1"
          >
            Launch Tutor Studio &rarr;
          </button>
        </div>

        {/* Team War Quick Gauge in Sidebar */}
        <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-950/40 text-[11px] font-mono">
          <div className="flex justify-between text-[10px] text-slate-400 mb-1">
            <span className="text-blue-400 font-bold">BLU {bluePercent}%</span>
            <span className="text-red-400 font-bold">{100 - bluePercent}% RED</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden flex">
            <div className="bg-blue-500" style={{ width: `${bluePercent}%` }}></div>
            <div className="bg-red-500" style={{ width: `${100 - bluePercent}%` }}></div>
          </div>
        </div>

        {/* Persistent User Account & Logout Bar */}
        <div className="p-3 border-t border-slate-800 bg-[#04070d] flex items-center justify-between">
          <div
            onClick={() => handleNavClick('profile')}
            className="flex items-center gap-2.5 overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
            title="View Profile"
          >
            <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs text-white shrink-0 ${
              user.team === 'BLUE' ? 'border-blue-500 bg-blue-900/60' : 'border-red-500 bg-red-900/60'
            }`}>
              {user.username.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-white truncate">{user.username}</span>
              <span className="text-[10px] text-slate-400 font-mono">Lvl {user.level} {user.team}</span>
            </div>
          </div>

          <button
            id="sidebar-btn-logout"
            onClick={logout}
            title="Sign Out / Switch ID"
            className="p-2 rounded-lg bg-slate-900 hover:bg-red-950/80 border border-slate-800 hover:border-red-600/50 text-slate-400 hover:text-red-400 transition-all flex items-center gap-1 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden backdrop-blur-sm"
        />
      )}
    </>
  );
};


