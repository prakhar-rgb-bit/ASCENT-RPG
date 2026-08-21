import React, { useState } from 'react';
import {
  Shield,
  Activity,
  AlertTriangle,
  Lock,
  Search,
  Filter,
  CheckCircle,
  Play,
  Terminal,
  Code2,
  HelpCircle,
  Server,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';
import { Challenge, SecurityAlert } from '../../types/cyber';

export const BlueTeamRange: React.FC = () => {
  const { challenges, alerts, mitigateAlert, completeChallenge } = useCyber();
  const blueChallenges = challenges.filter((c) => c.teamAffiliation === 'BLUE' || c.category === 'Log Analysis');

  const [selectedChallenge, setSelectedChallenge] = useState<Challenge>(blueChallenges[0] || challenges[0]);
  const [code, setCode] = useState<string>(selectedChallenge.starterCode || '');
  const [activeHintIndex, setActiveHintIndex] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<any>(null);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');

  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'BLUE TEAM SIEM SENSOR CLUSTER [ONLINE]',
    'INGESTING PACKET FLOWS: 1,420 pkts/sec',
    'BASELINE CORRELATION ENGINE: ACTIVE',
  ]);

  const handleSelectChallenge = (ch: Challenge) => {
    setSelectedChallenge(ch);
    setCode(ch.starterCode || '');
    setActiveHintIndex(-1);
    setExecutionResult(null);
  };

  const runDefenseCode = async () => {
    setIsRunning(true);
    setTerminalLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] COMPILING DEFENSIVE DETECTION RULE...`,
      `[SOC SANDBOX] Streaming synthetic traffic through custom algorithm...`,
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
          `[RULE VALIDATED] Malicious IP signature successfully isolated!`,
          `[ACCURACY] 100% true positive rate, 0 false alarms.`,
          `[XP REWARD] +${selectedChallenge.xpReward} XP added to Blue Team Pool.`,
        ]);
        completeChallenge(selectedChallenge.id);
      } else {
        setTerminalLogs((prev) => [
          ...prev,
          `[FAIL] Detection logic did not catch all malicious patterns.`,
          `[DETAIL] ${data.stdout}`,
        ]);
      }
    } catch (err: any) {
      setTerminalLogs((prev) => [...prev, `[ERROR] Defensive runner error: ${err.message}`]);
    } finally {
      setIsRunning(false);
    }
  };

  const filteredAlerts = alerts.filter((a) => {
    const matchesSearch =
      a.host.toLowerCase().includes(searchFilter.toLowerCase()) ||
      a.sourceIp.includes(searchFilter) ||
      a.threatType.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesSeverity = severityFilter === 'ALL' || a.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-xl border border-blue-900/50 bg-gradient-to-r from-[#09152b] via-[#060e1d] to-[#040812] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-bold">
            <Shield className="w-4 h-4 text-blue-400 animate-pulse" />
            BLUE TEAM SECURITY OPERATIONS CENTER (SOC) & SIEM
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Defensive Operations, Log Triage & Threat Hunting
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Monitor real-time network telemetry, write Python anomaly detection rules, and orchestrate containment countermeasures against active threats.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-blue-950/60 border border-blue-900/80 px-4 py-2 rounded-lg font-mono text-xs text-right">
          <div>
            <div className="text-[10px] text-slate-400">SIEM STATUS</div>
            <div className="text-cyan-400 font-bold">MONITORING 4 NODES</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left = Interactive SIEM Live Alerts, Right = Defensive Rule Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: SIEM Live Incident Stream (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono font-bold text-slate-200 uppercase flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                Live Incident Triage ({filteredAlerts.length})
              </h2>
            </div>

            {/* Filter Bar */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filter host, IP, threat..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-600"
                />
              </div>

              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-1.5 text-xs font-mono text-slate-300 focus:outline-none"
              >
                <option value="ALL">All Severities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>

            {/* Alert Cards */}
            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
              {filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-blue-700/60 font-mono text-xs space-y-2 transition-all"
                >
                  <div className="flex items-center justify-between">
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
                    <span className="text-[10px] text-slate-500">{alert.timestamp}</span>
                  </div>

                  <div className="font-semibold text-slate-100">{alert.threatType}</div>
                  <div className="text-[11px] text-slate-400">
                    Host: <span className="text-cyan-300">{alert.host}</span> | Src IP: <span className="text-slate-300">{alert.sourceIp}</span>
                  </div>
                  <div className="text-[11px] text-amber-300 font-bold">
                    Anomaly Score: {alert.anomalyScore}
                  </div>

                  <div className="bg-black/80 p-2 rounded text-[10px] text-slate-400 font-mono break-all border border-slate-900">
                    {alert.rawLog}
                  </div>

                  {/* Incident Action Buttons */}
                  <div className="pt-2 border-t border-slate-900 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] text-slate-400">
                      STATUS: <span className="text-cyan-400 font-bold">{alert.status}</span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => mitigateAlert(alert.id, 'ISOLATE')}
                        className="px-2 py-1 rounded bg-red-950/80 hover:bg-red-900 border border-red-800 text-[10px] text-red-300 font-bold transition-all"
                      >
                        ISOLATE HOST
                      </button>
                      <button
                        onClick={() => mitigateAlert(alert.id, 'BLOCK')}
                        className="px-2 py-1 rounded bg-blue-950/80 hover:bg-blue-900 border border-blue-800 text-[10px] text-blue-300 font-bold transition-all"
                      >
                        BLOCK IP
                      </button>
                      <button
                        onClick={() => mitigateAlert(alert.id, 'MITIGATE')}
                        className="px-2 py-1 rounded bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800 text-[10px] text-emerald-300 font-bold transition-all"
                      >
                        MITIGATE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Defensive Rule Studio (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Mission Selection Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {blueChallenges.map((ch) => (
              <button
                key={ch.id}
                onClick={() => handleSelectChallenge(ch)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all border ${
                  selectedChallenge.id === ch.id
                    ? 'bg-blue-950 border-blue-500 text-blue-300 font-bold shadow-md shadow-blue-950'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {ch.title}
              </button>
            ))}
          </div>

          {/* Mission Info Briefing */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-sm text-slate-100 font-mono flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-400" />
                {selectedChallenge.title}
              </h3>
              <span className="text-xs font-mono text-amber-400 font-bold">
                +{selectedChallenge.xpReward} XP
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {selectedChallenge.description}
            </p>

            <div className="bg-slate-950 p-2.5 rounded border border-slate-800/80 font-mono text-xs text-slate-300">
              <span className="text-blue-400 font-bold">DEFENSIVE OBJECTIVE: </span>
              {selectedChallenge.objective}
            </div>

            {/* Hints Accordion */}
            <div className="flex items-center gap-2 pt-1">
              {selectedChallenge.hints.map((hint, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveHintIndex(activeHintIndex === idx ? -1 : idx)}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] text-slate-300 font-mono flex items-center gap-1 transition-all"
                >
                  <HelpCircle className="w-3 h-3 text-amber-400" />
                  Defense Hint {idx + 1}
                </button>
              ))}
            </div>

            {activeHintIndex >= 0 && (
              <div className="p-3 rounded bg-amber-950/40 border border-amber-800/60 text-xs font-mono text-amber-200">
                💡 <span className="font-bold">DEFENSE TIP: </span>
                {selectedChallenge.hints[activeHintIndex]}
              </div>
            )}
          </div>

          {/* Code Editor */}
          <div className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-blue-400" />
                <span>Detection Algorithm Editor (Python 3.11)</span>
              </div>
              <button
                onClick={() => setCode(selectedChallenge.starterCode || '')}
                className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-[11px]"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            <textarea
              id="blue-team-code-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={8}
              spellCheck={false}
              className="w-full bg-slate-950 p-4 font-mono text-xs text-cyan-300 focus:outline-none resize-y border-none leading-relaxed"
              placeholder="# Implement defensive log parsing and anomaly detection logic..."
            />

            <div className="p-3 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">
                Verifier: 100 Synthetic Log Test Cases
              </span>
              <button
                id="blue-execute-btn"
                onClick={runDefenseCode}
                disabled={isRunning}
                className="flex items-center gap-2 px-4 py-2 rounded bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-mono text-xs font-bold shadow-md shadow-blue-950 transition-all disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isRunning ? 'EVALUATING SENSOR RULE...' : 'TEST DETECTION RULE'}
              </button>
            </div>
          </div>

          {/* Terminal Console */}
          <div className="rounded-xl bg-black border border-cyan-950 p-4 font-mono text-xs text-slate-300 space-y-2">
            <div className="flex items-center justify-between text-slate-500 text-[11px] border-b border-slate-900 pb-1.5">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                SOC TELEMETRY STREAM
              </span>
              <span>ISOLATION FOREST / TEST RESULTS</span>
            </div>
            <div className="space-y-1 max-h-36 overflow-y-auto font-mono text-[11px]">
              {terminalLogs.map((log, i) => (
                <div
                  key={i}
                  className={
                    log.includes('VALIDATED') || log.includes('SUCCESS')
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
