import React, { useState } from 'react';
import {
  Flame,
  Terminal,
  Crosshair,
  Key,
  ShieldAlert,
  Play,
  CheckCircle,
  HelpCircle,
  Code2,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';
import { Challenge } from '../../types/cyber';

export const RedTeamRange: React.FC = () => {
  const { challenges, completeChallenge, addXp } = useCyber();
  const redChallenges = challenges.filter((c) => c.teamAffiliation === 'RED' || c.category === 'Web Security');

  const [selectedChallenge, setSelectedChallenge] = useState<Challenge>(redChallenges[0] || challenges[0]);
  const [code, setCode] = useState<string>(selectedChallenge.starterCode || '');
  const [activeHintIndex, setActiveHintIndex] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<any>(null);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'RED LAB ISOLATED RECON RUNTIME [ONLINE]',
    'SYNTHETIC TARGET: sandbox.corp.internal (10.0.1.55:8080)',
    'SAFE ENVIRONMENT ENFORCED: No external internet packets permitted.',
  ]);

  const handleSelectChallenge = (ch: Challenge) => {
    setSelectedChallenge(ch);
    setCode(ch.starterCode || '');
    setActiveHintIndex(-1);
    setExecutionResult(null);
  };

  const runCode = async () => {
    setIsRunning(true);
    setTerminalLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] COMPILING INJECTION PAYLOAD...`,
      `[SANDBOX] Dispatching to isolated container test runner...`,
    ]);

    try {
      const res = await fetch('/api/sandbox/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language: 'python',
          testCases: selectedChallenge.testCases || [],
        }),
      });

      const data = await res.json();
      setExecutionResult(data);

      if (data.success) {
        setTerminalLogs((prev) => [
          ...prev,
          `[SUCCESS] Vulnerability confirmed in simulated target!`,
          `[RESULT] Status: 200 OK. Auth bypass verified without credentials.`,
          `[XP REWARD] +${selectedChallenge.xpReward} XP awarded.`,
        ]);
        completeChallenge(selectedChallenge.id);
      } else {
        setTerminalLogs((prev) => [
          ...prev,
          `[FAIL] Test assertion failed. Target sandbox returned 401 Unauthorized.`,
          `[DETAIL] ${data.stdout}`,
        ]);
      }
    } catch (err: any) {
      setTerminalLogs((prev) => [...prev, `[ERROR] Sandbox timeout or parse issue: ${err.message}`]);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-xl border border-red-900/50 bg-gradient-to-r from-[#1f0909] via-[#140606] to-[#0a0303] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-bold">
            <Flame className="w-4 h-4 text-red-500 animate-pulse" />
            RED TEAM OFFENSIVE CYBER LAB & SANDBOX
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Offensive Security & Exploit Mechanics
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Analyze vulnerable application architecture, craft safe proofs of concept, and bypass simulated barriers inside isolated sandboxes.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-red-950/60 border border-red-900/80 px-4 py-2 rounded-lg font-mono text-xs text-right">
          <div>
            <div className="text-[10px] text-slate-400">ISOLATION MODE</div>
            <div className="text-emerald-400 font-bold">SANDBOXED LOCAL</div>
          </div>
        </div>
      </div>

      {/* Challenge Selector & Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Challenge Navigation List (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            Available Offensive Missions ({redChallenges.length})
          </h2>
          <div className="space-y-2">
            {redChallenges.map((ch) => (
              <div
                key={ch.id}
                onClick={() => handleSelectChallenge(ch)}
                className={`p-3.5 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                  selectedChallenge.id === ch.id
                    ? 'bg-red-950/50 border-red-500/80 shadow-md shadow-red-950 text-white'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-red-900/40 text-red-300 font-bold border border-red-800/40">
                    {ch.category}
                  </span>
                  <span className="text-[10px] text-amber-400 font-bold">+{ch.xpReward} XP</span>
                </div>
                <div className="font-semibold text-slate-200">{ch.title}</div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                  <span>Difficulty: {ch.difficulty}</span>
                  {ch.completed && (
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <CheckCircle className="w-3 h-3" /> SOLVED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Mission Brief & Code Editor (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Mission Briefing */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <h3 className="font-bold text-sm text-slate-100 font-mono flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-red-400" />
                {selectedChallenge.title}
              </h3>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                Target: {selectedChallenge.targetEnvironment || 'Simulated HTTP Gateway'}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {selectedChallenge.description}
            </p>

            <div className="bg-slate-950 p-2.5 rounded border border-slate-800/80 font-mono text-xs text-slate-300">
              <span className="text-red-400 font-bold">OBJECTIVE: </span>
              {selectedChallenge.objective}
            </div>

            {selectedChallenge.simulatedLogs && (
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-slate-400">SYNTHETIC NETWORK RECON LOGS:</div>
                <div className="bg-black/80 p-2.5 rounded font-mono text-[11px] text-emerald-400 border border-emerald-950 space-y-1">
                  {selectedChallenge.simulatedLogs.map((log, i) => (
                    <div key={i}>&gt; {log}</div>
                  ))}
                </div>
              </div>
            )}

            {/* Hints Accordion */}
            <div className="flex items-center gap-2 pt-1">
              {selectedChallenge.hints.map((hint, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveHintIndex(activeHintIndex === idx ? -1 : idx)}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] text-slate-300 font-mono flex items-center gap-1 transition-all"
                >
                  <HelpCircle className="w-3 h-3 text-amber-400" />
                  Hint {idx + 1}
                </button>
              ))}
            </div>

            {activeHintIndex >= 0 && (
              <div className="p-3 rounded bg-amber-950/40 border border-amber-800/60 text-xs font-mono text-amber-200">
                💡 <span className="font-bold">HINT: </span>
                {selectedChallenge.hints[activeHintIndex]}
              </div>
            )}
          </div>

          {/* Interactive Code Editor / Payload Generator */}
          <div className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>Exploit Workbench (Python 3.11 Sandbox)</span>
              </div>
              <button
                onClick={() => setCode(selectedChallenge.starterCode || '')}
                className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-[11px]"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            <textarea
              id="red-team-code-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={8}
              spellCheck={false}
              className="w-full bg-slate-950 p-4 font-mono text-xs text-cyan-300 focus:outline-none resize-y border-none leading-relaxed"
              placeholder="# Write your injection or exploit payload logic here..."
            />

            <div className="p-3 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">
                Environment: Restricted AST Sandbox
              </span>
              <button
                id="red-execute-btn"
                onClick={runCode}
                disabled={isRunning}
                className="flex items-center gap-2 px-4 py-2 rounded bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-mono text-xs font-bold shadow-md shadow-red-950 transition-all disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isRunning ? 'TESTING PAYLOAD...' : 'RUN EXPLOIT TEST'}
              </button>
            </div>
          </div>

          {/* Terminal Output */}
          <div className="rounded-xl bg-black border border-cyan-950 p-4 font-mono text-xs text-slate-300 space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-[11px] border-b border-slate-900 pb-1.5">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-red-400" />
                TARGET CONSOLE OUTPUT
              </span>
              <span>STDOUT / STDERR</span>
            </div>
            <div className="space-y-1 max-h-40 overflow-y-auto font-mono text-[11px]">
              {terminalLogs.map((log, i) => (
                <div
                  key={i}
                  className={
                    log.includes('SUCCESS') || log.includes('200 OK')
                      ? 'text-emerald-400 font-bold'
                      : log.includes('FAIL') || log.includes('ERROR')
                      ? 'text-red-400 font-bold'
                      : 'text-slate-400'
                  }
                >
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
