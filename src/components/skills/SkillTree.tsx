import React, { useState } from 'react';
import {
  GitBranch,
  Lock,
  Unlock,
  CheckCircle2,
  Zap,
  Flame,
  Shield,
  Binary,
  Terminal,
  Key,
  Search,
  Crosshair,
  Skull,
  Activity,
  Radar,
  ShieldAlert,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';
import { SkillTreeNode } from '../../types/cyber';

const iconMap: Record<string, any> = {
  Binary,
  Terminal,
  Key,
  Search,
  Crosshair,
  Skull,
  Activity,
  Radar,
  ShieldAlert,
};

export const SkillTree: React.FC = () => {
  const { user, skillTree, unlockSkillNode } = useCyber();
  const [selectedNode, setSelectedNode] = useState<SkillTreeNode>(skillTree[0]);
  const [message, setMessage] = useState<string | null>(null);

  const coreNodes = skillTree.filter((n) => n.branch === 'CORE');
  const offNodes = skillTree.filter((n) => n.branch === 'OFFENSIVE');
  const defNodes = skillTree.filter((n) => n.branch === 'DEFENSIVE');

  const handleUnlock = (node: SkillTreeNode) => {
    const success = unlockSkillNode(node.id);
    if (success) {
      setMessage(`🎉 Successfully mastered [${node.name}]! Your cyber skills received an instant boost.`);
      setTimeout(() => setMessage(null), 4000);
    } else {
      setMessage(`❌ Cannot unlock: insufficient skill points (${user.skillPoints}/${node.cost}) or unmet prerequisites.`);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const renderNode = (node: SkillTreeNode) => {
    const Icon = iconMap[node.icon] || Binary;
    const isSelected = selectedNode.id === node.id;
    const canUnlock = !node.mastered && user.skillPoints >= node.cost;

    return (
      <div
        key={node.id}
        onClick={() => setSelectedNode(node)}
        className={`p-4 rounded-xl border font-mono text-xs cursor-pointer transition-all duration-200 relative ${
          isSelected
            ? 'bg-slate-900 border-cyan-400 shadow-lg shadow-cyan-500/20 scale-102'
            : node.mastered
            ? 'bg-slate-900/90 border-emerald-500/60 shadow-sm shadow-emerald-950'
            : node.unlocked
            ? 'bg-slate-900/60 border-slate-700 hover:border-slate-500'
            : 'bg-slate-950/80 border-slate-900 opacity-60'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-slate-400">Tier {node.tier}</span>
          {node.mastered ? (
            <span className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" /> MASTERED
            </span>
          ) : (
            <span className="flex items-center gap-1 text-amber-400 text-[10px] font-bold">
              <Zap className="w-3 h-3" /> {node.cost} SP
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mb-2">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              node.mastered
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Icon className="w-4 h-4" />
          </div>
          <div className="font-bold text-slate-100 text-xs">{node.name}</div>
        </div>

        <p className="text-[11px] text-slate-400 font-sans line-clamp-2">{node.description}</p>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-xl border border-cyan-900/50 bg-gradient-to-r from-[#081827] via-[#05111c] to-[#030911] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
            <GitBranch className="w-4 h-4 text-cyan-400 animate-pulse" />
            CYBER SKILL TREE & MASTERY SPECIALIZATION
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Offensive & Defensive Capability Matrix
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Spend skill points earned from battles and challenges to unlock advanced cybersecurity capabilities and permanently boost your player metrics.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-900 border border-cyan-800/80 px-4 py-2 rounded-lg font-mono text-xs text-right">
          <div>
            <div className="text-[10px] text-slate-400">AVAILABLE SKILL POINTS</div>
            <div className="text-amber-400 font-black text-base">{user.skillPoints} SP</div>
          </div>
        </div>
      </div>

      {message && (
        <div className="p-3 rounded-lg bg-slate-900 border border-cyan-500/80 text-xs font-mono text-cyan-200">
          {message}
        </div>
      )}

      {/* Main Grid: Tree Branches (8 cols) + Node Details (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 cols: Interactive Visual Tree */}
        <div className="lg:col-span-8 space-y-6">
          {/* Branch 1: Core Foundation */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-200 uppercase">
              <Binary className="w-4 h-4 text-cyan-400" />
              Core Cyber Engineering Foundation
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {coreNodes.map((node) => renderNode(node))}
            </div>
          </div>

          {/* Branch 2: Offensive Security Branch (Red Team) */}
          <div className="p-4 rounded-xl bg-red-950/20 border border-red-900/40 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400 uppercase">
              <Flame className="w-4 h-4 text-red-500" />
              Offensive Security & Red Team Specialization
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {offNodes.map((node) => renderNode(node))}
            </div>
          </div>

          {/* Branch 3: Defensive Security Branch (Blue Team) */}
          <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/40 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-400 uppercase">
              <Shield className="w-4 h-4 text-blue-400" />
              Defensive Operations & SOC Specialization
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {defNodes.map((node) => renderNode(node))}
            </div>
          </div>
        </div>

        {/* Right 4 cols: Selected Node Deep Dive */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-200 uppercase">Capability Inspector</span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  selectedNode.branch === 'OFFENSIVE'
                    ? 'bg-red-950 text-red-400 border border-red-800'
                    : selectedNode.branch === 'DEFENSIVE'
                    ? 'bg-blue-950 text-blue-400 border border-blue-800'
                    : 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                }`}
              >
                {selectedNode.branch}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-100">{selectedNode.name}</h3>
              <div className="text-[11px] text-slate-400">
                Tier {selectedNode.tier} // Level Requirement: {selectedNode.level}
              </div>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {selectedNode.description}
            </p>

            {/* Permanent Stat Boosts */}
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-[11px] font-bold text-cyan-400">STAT BOOST REWARDS:</div>
              <div className="space-y-1 text-[11px] text-slate-300">
                {Object.entries(selectedNode.skillsBoost).map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="capitalize">{k}</span>
                    <span className="text-emerald-400 font-bold">+{v}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Unlock Button */}
            {selectedNode.mastered ? (
              <div className="w-full py-2.5 rounded bg-emerald-950/80 border border-emerald-600 text-emerald-400 font-bold text-center flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> MASTERY ACTIVE
              </div>
            ) : (
              <button
                onClick={() => handleUnlock(selectedNode)}
                disabled={user.skillPoints < selectedNode.cost}
                className="w-full py-2.5 rounded bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold transition-all disabled:opacity-40 flex items-center justify-center gap-2 shadow-md shadow-cyan-950"
              >
                <Unlock className="w-4 h-4" />
                UNLOCK CAPABILITY ({selectedNode.cost} SP)
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
