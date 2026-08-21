import React, { useState } from 'react';
import {
  Swords,
  Shield,
  Flame,
  Activity,
  Server,
  Zap,
  Lock,
  Unlock,
  AlertTriangle,
  RotateCcw,
  Bot,
  Play,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';
import { NetworkNode } from '../../types/cyber';

export const BattleArena: React.FC = () => {
  const {
    user,
    networkNodes,
    battleLogs,
    redTeamXp,
    blueTeamXp,
    executeRedAttack,
    executeBlueDefense,
    resetSimulation,
  } = useCyber();

  const [selectedNode, setSelectedNode] = useState<NetworkNode>(networkNodes[0]);
  const [activeTab, setActiveTab] = useState<'ACTIONS' | 'LOGS' | 'AI_SIM'>('ACTIONS');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiScenario, setAiScenario] = useState<any>(null);

  const handleSelectNode = (node: NetworkNode) => {
    setSelectedNode(node);
  };

  const redExploits = [
    { id: 'sqli', name: 'Blind SQL Injection Payload', cost: 'Low Stealth', power: 'High' },
    { id: 'ddos', name: 'SYN Flood Exhaustion', cost: 'Noisy', power: 'Medium' },
    { id: 'cred', name: 'Credential Stuffing Burst', cost: 'Medium', power: 'Medium' },
    { id: 'c2', name: 'Reverse Shell Beacon Drop', cost: 'High Stealth', power: 'Critical' },
  ];

  const blueDefenses = [
    { id: 'waf', name: 'Deploy Adaptive WAF Signature', effect: 'Block Injections' },
    { id: 'ratelimit', name: 'Apply Token Bucket Rate Limiter', effect: 'Mitigate DDoS' },
    { id: 'isolate', name: 'Emergency Subnet Quarantine', effect: 'Isolate Host' },
    { id: 'patch', name: 'Hot-Patch Zero Day Vector', effect: 'Restore Health' },
  ];

  const triggerAiScenario = async () => {
    setAiGenerating(true);
    try {
      const res = await fetch('/api/ai-attacker/generate-scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          difficulty: 'Advanced',
          targetType: selectedNode.name,
          focusArea: 'Infrastructure Compromise',
        }),
      });
      const data = await res.json();
      setAiScenario(data);
    } catch (e) {
      console.error(e);
    } finally {
      setAiGenerating(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-xl border border-purple-900/50 bg-gradient-to-r from-[#170a24] via-[#0e0718] to-[#06030b] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold">
            <Swords className="w-4 h-4 text-purple-400 animate-pulse" />
            CYBER BATTLE ARENA // REAL-TIME NETWORK WAR ZONE
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Red vs Blue Simulated Cyber Engagement
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Simulate attacks against target enclaves or deploy defensive shields to restore network integrity. All damage and mitigations award live XP.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetSimulation}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-slate-300 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Nodes
          </button>
        </div>
      </div>

      {/* Network Topology Visualization */}
      <div className="rounded-xl bg-slate-950 border border-cyan-950 p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900 pb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
              Live Network Topology Map (5 Enclaves)
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Clean
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span> Probed
            </span>
            <span className="flex items-center gap-1 text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-400"></span> Compromised
            </span>
            <span className="flex items-center gap-1 text-blue-400">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span> Hardened
            </span>
          </div>
        </div>

        {/* Visual Node Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {networkNodes.map((node) => {
            const isSelected = selectedNode.id === node.id;
            return (
              <div
                key={node.id}
                onClick={() => handleSelectNode(node)}
                className={`p-4 rounded-xl border font-mono text-xs cursor-pointer transition-all duration-200 relative ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-400 shadow-lg shadow-cyan-500/20 scale-102'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Status Indicator */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      node.status === 'COMPROMISED'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                        : node.status === 'PROBED'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : node.status === 'HARDENED'
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    }`}
                  >
                    {node.status}
                  </span>
                  <span className="text-[10px] text-slate-400">{node.ip}</span>
                </div>

                <div className="font-bold text-slate-100 mb-1 flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-cyan-400" />
                  {node.name}
                </div>
                <div className="text-[11px] text-slate-400 mb-3">{node.type}</div>

                {/* Health Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Integrity</span>
                    <span
                      className={`font-bold ${
                        node.health > 70
                          ? 'text-emerald-400'
                          : node.health > 40
                          ? 'text-amber-400'
                          : 'text-red-400'
                      }`}
                    >
                      {node.health}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-500 ${
                        node.health > 70
                          ? 'bg-emerald-400'
                          : node.health > 40
                          ? 'bg-amber-400'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${node.health}%` }}
                    ></div>
                  </div>
                </div>

                {/* Firewall Badge */}
                <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-[10px]">
                  <span className="text-slate-400">Firewall Shield</span>
                  {node.activeFirewall ? (
                    <span className="text-cyan-400 font-bold flex items-center gap-0.5">
                      <Lock className="w-3 h-3" /> ACTIVE
                    </span>
                  ) : (
                    <span className="text-red-400 font-bold flex items-center gap-0.5">
                      <Unlock className="w-3 h-3" /> OFF
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Control Deck: Red vs Blue Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Tactical Operation Deck (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono text-cyan-400">TARGET SELECTED</span>
                <h3 className="font-bold text-base text-slate-100 font-mono flex items-center gap-2">
                  <Server className="w-4 h-4 text-cyan-400" />
                  {selectedNode.name} ({selectedNode.ip})
                </h3>
              </div>
              <div className="flex bg-slate-950 border border-slate-800 rounded p-0.5 font-mono text-xs">
                <button
                  onClick={() => setActiveTab('ACTIONS')}
                  className={`px-3 py-1 rounded transition-all ${
                    activeTab === 'ACTIONS' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400'
                  }`}
                >
                  Tactical Actions
                </button>
                <button
                  onClick={() => setActiveTab('AI_SIM')}
                  className={`px-3 py-1 rounded transition-all ${
                    activeTab === 'AI_SIM' ? 'bg-slate-800 text-purple-300 font-bold' : 'text-slate-400'
                  }`}
                >
                  AI Scenario Generator
                </button>
              </div>
            </div>

            {activeTab === 'ACTIONS' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Red Team Attack Capabilities */}
                <div className="p-4 rounded-lg bg-red-950/20 border border-red-900/40 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400">
                    <Flame className="w-4 h-4 text-red-500" />
                    RED TEAM EXPLOIT VECTORS
                  </div>
                  <div className="space-y-2">
                    {redExploits.map((exp) => (
                      <button
                        key={exp.id}
                        onClick={() => executeRedAttack(selectedNode.id, exp.name)}
                        className="w-full p-2.5 rounded bg-red-950/60 hover:bg-red-900/80 border border-red-800/80 text-left font-mono text-xs text-red-200 transition-all flex flex-col gap-1 group"
                      >
                        <div className="font-bold group-hover:text-white flex items-center justify-between">
                          <span>{exp.name}</span>
                          <span className="text-[10px] text-amber-400">+250 XP</span>
                        </div>
                        <div className="text-[10px] text-slate-400 flex justify-between">
                          <span>Stealth: {exp.cost}</span>
                          <span>Impact: {exp.power}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Blue Team Defense Capabilities */}
                <div className="p-4 rounded-lg bg-blue-950/20 border border-blue-900/40 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-400">
                    <Shield className="w-4 h-4 text-blue-400" />
                    BLUE TEAM COUNTERMEASURES
                  </div>
                  <div className="space-y-2">
                    {blueDefenses.map((def) => (
                      <button
                        key={def.id}
                        onClick={() => executeBlueDefense(selectedNode.id, def.name)}
                        className="w-full p-2.5 rounded bg-blue-950/60 hover:bg-blue-900/80 border border-blue-800/80 text-left font-mono text-xs text-blue-200 transition-all flex flex-col gap-1 group"
                      >
                        <div className="font-bold group-hover:text-white flex items-center justify-between">
                          <span>{def.name}</span>
                          <span className="text-[10px] text-cyan-400">+220 XP</span>
                        </div>
                        <div className="text-[10px] text-slate-400">Effect: {def.effect}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* AI Scenario Generator */
              <div className="space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <p className="text-slate-300">
                    Generate an adaptive AI attacker scenario tailored for {selectedNode.name}.
                  </p>
                  <button
                    onClick={triggerAiScenario}
                    disabled={aiGenerating}
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded bg-purple-600 hover:bg-purple-500 text-white font-bold transition-all disabled:opacity-50"
                  >
                    <Bot className="w-4 h-4" />
                    {aiGenerating ? 'SYNTHESIZING SCENARIO...' : 'GENERATE ATTACK PATTERN'}
                  </button>
                </div>

                {aiScenario && (
                  <div className="p-4 rounded-lg bg-black/60 border border-purple-800/50 space-y-3 text-slate-200">
                    <div className="font-bold text-purple-300 text-sm">
                      {aiScenario.scenarioTitle}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Threat Actor: <span className="text-red-400">{aiScenario.threatActor}</span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Attack Vector: <span className="text-amber-400">{aiScenario.attackVector}</span>
                    </div>
                    <div className="text-[11px] text-slate-300 bg-slate-950 p-2.5 rounded border border-slate-800">
                      Indicator: {aiScenario.initialIndicator}
                    </div>
                    <div className="text-[11px] text-emerald-400">
                      Recommended Action: {aiScenario.recommendedDefensiveAction}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Battle Telemetry Feed (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-xs text-slate-200 font-mono uppercase flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Live Combat Telemetry Stream
              </h3>
              <span className="text-[10px] text-slate-500 font-mono">Real-Time Event Bus</span>
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {battleLogs.length === 0 ? (
                <div className="text-center py-12 text-slate-500 font-mono text-xs">
                  No active engagements. Choose an exploit or countermeasure to ignite combat.
                </div>
              ) : (
                battleLogs.map((log) => (
                  <div
                    key={log.id}
                    className={`p-3 rounded-lg border font-mono text-xs space-y-1 transition-all ${
                      log.initiator === 'RED'
                        ? 'bg-red-950/20 border-red-900/50 text-red-200'
                        : 'bg-blue-950/20 border-blue-900/50 text-blue-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold">
                        {log.initiator === 'RED' ? '🔴 RED STRIKE' : '🔵 BLUE COUNTER'}
                      </span>
                      <span className="text-slate-500">{log.timestamp}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed font-sans text-slate-300">
                      {log.details}
                    </p>
                    <div className="text-[10px] text-amber-400 font-bold">+{log.xpDelta} XP</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
