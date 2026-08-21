import React, { useState } from 'react';
import {
  Users,
  Trophy,
  Award,
  Flame,
  Shield,
  Search,
  School,
  TrendingUp,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';
import { LeaderboardEntry } from '../../types/cyber';

export const LeaderboardView: React.FC = () => {
  const { leaderboard, user, redTeamXp, blueTeamXp } = useCyber();
  const [activeFilter, setActiveFilter] = useState<'GLOBAL' | 'WEEKLY' | 'RED' | 'BLUE' | 'COLLEGE'>('GLOBAL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = leaderboard
    .filter((entry) => {
      if (activeFilter === 'RED') return entry.team === 'RED';
      if (activeFilter === 'BLUE') return entry.team === 'BLUE';
      return true;
    })
    .filter((entry) =>
      entry.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.institution.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="rounded-xl border border-cyan-900/50 bg-gradient-to-r from-[#071d2b] via-[#04121c] to-[#020910] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
            <Trophy className="w-4 h-4 text-amber-400 animate-pulse" />
            CYBER GYM LEADERBOARD & FACTION WAR
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Global Rankings & Team War Standings
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Compare tactical proficiency across global operatives, collegiate institutions, and offensive vs defensive factions.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg font-mono text-xs">
          <div className="text-right">
            <div className="text-[10px] text-slate-400">YOUR GLOBAL STANDING</div>
            <div className="text-cyan-400 font-bold">#5 // TOP 2%</div>
          </div>
        </div>
      </div>

      {/* Team War Summary Strip */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="text-blue-400 font-bold text-sm">🔵 BLUE TEAM: {blueTeamXp.toLocaleString()} XP</span>
          <span className="text-slate-500">VS</span>
          <span className="text-red-400 font-bold text-sm">🔴 RED TEAM: {redTeamXp.toLocaleString()} XP</span>
        </div>

        <div className="text-slate-400 text-xs">
          Weekly War Closes In: <span className="text-amber-400 font-bold">2d 14h 22m</span>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'GLOBAL', label: 'Global Ranking' },
            { id: 'WEEKLY', label: 'Weekly War' },
            { id: 'RED', label: '🔴 Red Team' },
            { id: 'BLUE', label: '🔵 Blue Team' },
            { id: 'COLLEGE', label: 'University Tier' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg transition-all border ${
                activeFilter === tab.id
                  ? 'bg-cyan-950 border-cyan-500 text-cyan-300 font-bold shadow-sm shadow-cyan-950'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search operative or college..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 pr-3 py-1.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-600"
          />
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="rounded-xl bg-slate-900/90 border border-slate-800 overflow-hidden font-mono text-xs">
        <div className="grid grid-cols-12 px-4 py-3 bg-slate-950 text-slate-400 border-b border-slate-800 font-bold">
          <div className="col-span-1">RANK</div>
          <div className="col-span-4 sm:col-span-3">OPERATIVE</div>
          <div className="hidden sm:block sm:col-span-3">INSTITUTION</div>
          <div className="col-span-3 sm:col-span-2 text-right">TOTAL XP</div>
          <div className="col-span-2 text-right">BATTLES</div>
          <div className="col-span-2 sm:col-span-1 text-right">READINESS</div>
        </div>

        <div className="divide-y divide-slate-800/60">
          {filteredEntries.map((entry) => {
            const isUser = entry.isCurrentUser || entry.username === user.username;
            return (
              <div
                key={entry.rank}
                className={`grid grid-cols-12 px-4 py-3 items-center transition-all ${
                  isUser
                    ? 'bg-cyan-950/40 border-l-4 border-l-cyan-400 text-white font-bold'
                    : 'hover:bg-slate-800/40 text-slate-300'
                }`}
              >
                <div className="col-span-1 font-black">
                  {entry.rank === 1 ? '🥇 #1' : entry.rank === 2 ? '🥈 #2' : entry.rank === 3 ? '🥉 #3' : `#${entry.rank}`}
                </div>

                <div className="col-span-4 sm:col-span-3 flex items-center gap-2">
                  <span className={entry.team === 'RED' ? 'text-red-400' : 'text-blue-400'}>
                    {entry.team === 'RED' ? '🔴' : '🔵'}
                  </span>
                  <span className="truncate">{entry.username}</span>
                  {isUser && (
                    <span className="text-[9px] px-1.5 py-0.2 bg-cyan-900 text-cyan-300 rounded">
                      YOU
                    </span>
                  )}
                </div>

                <div className="hidden sm:block sm:col-span-3 text-slate-400 truncate">
                  {entry.institution}
                </div>

                <div className="col-span-3 sm:col-span-2 text-right text-cyan-400 font-bold">
                  {entry.xp.toLocaleString()} XP
                </div>

                <div className="col-span-2 text-right text-slate-300">
                  {entry.battlesWon} W
                </div>

                <div className="col-span-2 sm:col-span-1 text-right text-emerald-400 font-bold">
                  {entry.readinessScore}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
