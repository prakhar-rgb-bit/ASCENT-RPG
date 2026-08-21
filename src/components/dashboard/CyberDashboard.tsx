import React, { useState, useEffect } from 'react';
import {
  Activity,
  Shield,
  Flame,
  AlertTriangle,
  Zap,
  TrendingUp,
  Bot,
  Swords,
  ChevronRight,
  ShieldAlert,
  Server,
  Lock,
  ArrowUpRight,
  CheckCircle2,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';

export const CyberDashboard: React.FC = () => {
  const {
    user,
    setActiveTab,
    alerts,
    redTeamXp,
    blueTeamXp,
    dailyTasks,
    completeDailyTask,
    mitigateAlert,
  } = useCyber();

  const [networkHealth, setNetworkHealth] = useState(91);

  // Live telemetry subtle fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setNetworkHealth((prev) => {
        const delta = (Math.random() - 0.48) * 1.5;
        return Math.min(99, Math.max(82, Number((prev + delta).toFixed(1))));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const criticalAlerts = alerts.filter((a) => a.severity === 'CRITICAL');
  const highAlerts = alerts.filter((a) => a.severity === 'HIGH');
  const mediumAlerts = alerts.filter((a) => a.severity === 'MEDIUM');
  const lowAlerts = alerts.filter((a) => a.severity === 'LOW');

  const completedDailyCount = dailyTasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-8">
      {/* Top Banner / Hero HUD with Circular Health Gauge */}
      <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-6 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                user.team === 'BLUE'
                  ? 'bg-blue-900/40 border border-blue-500/50 text-blue-400'
                  : 'bg-red-900/40 border border-red-500/50 text-red-400'
              }`}>
                {user.team === 'BLUE' ? '🔵 BLUE TEAM DEFENDER' : '🔴 RED TEAM ATTACKER'}
              </span>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                SYS LEVEL {user.level} // READY FOR DEPLOYMENT
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-3">
              Welcome back, Agent {user.username}
            </h1>

            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Mainframe defense posture is optimal. Automated AI attacker probes detected anomalous telemetry streams across 4 enclaves. Prepare firewall policies or launch counter-reconnaissance.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                id="dash-btn-arena"
                onClick={() => setActiveTab('battle-arena')}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 px-5 rounded-lg text-xs font-mono tracking-wider transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center gap-2"
              >
                <Swords className="w-4 h-4" />
                ENTER BATTLE ARENA
              </button>
              <button
                id="dash-btn-red"
                onClick={() => setActiveTab('red-team')}
                className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-bold py-2.5 px-4 rounded-lg text-xs font-mono transition-all border border-slate-700 flex items-center gap-2"
              >
                <Flame className="w-4 h-4 text-red-400" />
                OFFENSIVE LAB
              </button>
              <button
                id="dash-btn-blue"
                onClick={() => setActiveTab('blue-team')}
                className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-bold py-2.5 px-4 rounded-lg text-xs font-mono transition-all border border-slate-700 flex items-center gap-2"
              >
                <Shield className="w-4 h-4 text-blue-400" />
                BLUE SOC
              </button>
            </div>
          </div>

          {/* Immersive Circular Network Gauge */}
          <div className="flex flex-col sm:flex-row items-center gap-6 self-center lg:self-auto bg-slate-900/40 p-4 rounded-xl border border-slate-800/80">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-[8px] border-slate-800 flex items-center justify-center relative shrink-0">
              <div
                className="absolute inset-0 rounded-full border-[8px] border-blue-500 border-t-transparent animate-spin"
                style={{ animationDuration: '4s' }}
              ></div>
              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-mono font-bold text-white tracking-tight">
                  {networkHealth}%
                </span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                  INTEGRITY
                </span>
              </div>
            </div>

            <div className="text-xs font-mono space-y-1.5 text-slate-400 text-center sm:text-left">
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Telemetry Enclaves</div>
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Active Nodes: 5/5</span>
              </div>
              <div className="text-slate-400">Firewall Rules: <span className="text-blue-400 font-bold">128 Active</span></div>
              <div className="text-slate-400">Packet Loss: <span className="text-white font-bold">0.02%</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: 4 Glowing Immersive Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: XP Progress */}
        <div className="bg-blue-900/10 border border-blue-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            <span>XP Progress</span>
            <Zap className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-mono font-bold text-white tracking-tight">
              {user.xp.toLocaleString()} <span className="text-xs text-blue-400 font-normal">XP</span>
            </div>
            <span className="text-xs text-slate-400 font-mono">Level {user.level}</span>
          </div>
          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: '68%' }}></div>
          </div>
        </div>

        {/* Card 2: Daily Workouts */}
        <div className="bg-emerald-900/10 border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            <span>Daily Workouts</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-mono font-bold text-white tracking-tight">
              {completedDailyCount}/{dailyTasks.length} <span className="text-xs text-emerald-400 font-normal">DONE</span>
            </div>
            <span className="text-xs text-emerald-400 font-mono font-bold">
              {Math.round((completedDailyCount / dailyTasks.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
            <div
              className="bg-emerald-500 h-full rounded-full"
              style={{ width: `${(completedDailyCount / dailyTasks.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Card 3: Placement Score */}
        <div className="bg-purple-900/10 border border-purple-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            <span>Career Readiness</span>
            <TrendingUp className="w-4 h-4 text-purple-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-mono font-bold text-white tracking-tight">
              79% <span className="text-xs text-purple-400 font-normal">SCORE</span>
            </div>
            <span className="text-xs text-purple-300 font-mono">SOC Analyst L2</span>
          </div>
          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
            <div className="bg-purple-500 h-full rounded-full" style={{ width: '79%' }}></div>
          </div>
        </div>

        {/* Card 4: Threat Queue */}
        <div className="bg-amber-900/10 border border-amber-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            <span>Active Threats</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-mono font-bold text-white tracking-tight">
              {criticalAlerts.length} <span className="text-xs text-red-400 font-normal">CRITICAL</span>
            </div>
            <button
              onClick={() => setActiveTab('blue-team')}
              className="text-xs text-blue-400 hover:text-blue-300 font-mono flex items-center gap-0.5"
            >
              Triage &rarr;
            </button>
          </div>
          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Live Alerts / SIEM Queue + AI Coach */}
        <div className="lg:col-span-2 space-y-6">
          {/* Security Alert Feed */}
          <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-blue-400" />
                <h2 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-mono">
                  Live Security Alert Queue (SIEM Stream)
                </h2>
              </div>
              <button
                onClick={() => setActiveTab('blue-team')}
                className="text-xs text-blue-400 hover:underline font-mono"
              >
                View Full SOC &rarr;
              </button>
            </div>

            <div className="space-y-3">
              {alerts.slice(0, 3).map((alert) => (
                <div
                  key={alert.id}
                  className="bg-slate-800/30 border border-slate-800 rounded-lg p-4 group hover:border-blue-500/50 transition-all font-mono text-xs space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          alert.severity === 'CRITICAL'
                            ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                            : alert.severity === 'HIGH'
                            ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        }`}
                      >
                        {alert.severity}
                      </span>
                      <span className="font-semibold text-white">{alert.threatType}</span>
                    </div>
                    <span className="text-[11px] text-slate-500">{alert.timestamp}</span>
                  </div>

                  <div className="text-slate-400 text-[11px] flex flex-wrap items-center gap-4">
                    <span>Host: <span className="text-blue-300">{alert.host}</span></span>
                    <span>Src IP: <span className="text-slate-300">{alert.sourceIp}</span></span>
                    <span>Anomaly Score: <span className="text-amber-400 font-bold">{alert.anomalyScore}</span></span>
                  </div>

                  <p className="text-slate-400 text-xs font-sans leading-relaxed">{alert.description}</p>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">
                      STATUS: <span className="text-blue-400 font-bold">{alert.status}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => mitigateAlert(alert.id, 'ISOLATE')}
                        className="px-2.5 py-1 rounded bg-red-950/60 hover:bg-red-900 border border-red-800 text-[10px] text-red-300 font-bold transition-all"
                      >
                        ISOLATE HOST
                      </button>
                      <button
                        onClick={() => mitigateAlert(alert.id, 'BLOCK')}
                        className="px-2.5 py-1 rounded bg-blue-950/60 hover:bg-blue-900 border border-blue-800 text-[10px] text-blue-300 font-bold transition-all"
                      >
                        BLOCK IP
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Coach Recommendation Card */}
          <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-950/60 border border-blue-500/40 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-blue-400" />
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xs uppercase tracking-widest text-blue-400 font-mono">
                    AI Tutor Adaptive Recommendation
                  </h3>
                  <span className="text-[10px] text-slate-500 font-mono">Neural Guidance</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  "Your <strong className="text-blue-400">Threat Detection</strong> proficiency is high (88%), but your <strong className="text-amber-400">Linux Security</strong> (65%) and <strong className="text-amber-400">Networking</strong> (72%) have room for growth before your upcoming placement readiness assessment."
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setActiveTab('ai-coach')}
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                  >
                    Open AI Mentor Studio <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setActiveTab('skills')}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-mono transition-all"
                  >
                    Upgrade Skill Tree ({user.skillPoints} pts)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Daily Cyber Workout & Career Readiness Meter */}
        <div className="space-y-6">
          {/* Daily Cyber Workout Card */}
          <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <h3 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-mono">
                  Today's Cyber Circuit
                </h3>
              </div>
              <span className="text-xs font-mono text-amber-400 font-bold">
                {completedDailyCount}/{dailyTasks.length} Done
              </span>
            </div>

            <div className="space-y-2">
              {dailyTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => completeDailyTask(task.id)}
                  className={`p-3 rounded-lg border text-xs font-mono cursor-pointer transition-all flex items-start gap-2.5 ${
                    task.completed
                      ? 'bg-emerald-950/20 border-emerald-800/30 text-slate-400'
                      : 'bg-slate-800/30 border-slate-800 hover:border-amber-500/40 text-slate-200'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      task.completed ? 'text-emerald-400' : 'text-slate-600'
                    }`}
                  />
                  <div className="flex-1 space-y-1">
                    <p className={task.completed ? 'line-through text-slate-500' : 'font-medium text-slate-200'}>
                      {task.title}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-slate-500">
                      <span className="text-blue-400">{task.category}</span>
                      <span className="text-amber-400 font-bold">+{task.xp} XP</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveTab('workout')}
              className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 font-mono font-bold transition-all text-center block"
            >
              Open Full Daily Circuit &rarr;
            </button>
          </div>

          {/* Career Readiness Score Card */}
          <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">Placement Assessment</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-600/50 text-emerald-400 font-mono font-bold">
                DEVELOPING (79%)
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Threat Detection</span>
                  <span className="text-blue-400 font-bold">88%</span>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-blue-500" style={{ width: '88%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Coding & Algorithms</span>
                  <span className="text-emerald-400 font-bold">78%</span>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-emerald-500" style={{ width: '78%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Web Security</span>
                  <span className="text-purple-400 font-bold">74%</span>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-purple-500" style={{ width: '74%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Computer Networks</span>
                  <span className="text-amber-400 font-bold">72%</span>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-amber-500" style={{ width: '72%' }}></div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('career')}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-xs text-white font-mono font-bold transition-all text-center flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
            >
              Start Mock Interview Prep <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

