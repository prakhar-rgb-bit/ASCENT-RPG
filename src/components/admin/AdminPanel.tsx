import React, { useState } from 'react';
import {
  Settings,
  PlusCircle,
  ShieldAlert,
  Server,
  Activity,
  Cpu,
  Database,
  CheckCircle2,
  Sliders,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';

export const AdminPanel: React.FC = () => {
  const { challenges, completeChallenge } = useCyber();
  const [createdTitle, setCreatedTitle] = useState('');
  const [createdCategory, setCreatedCategory] = useState('Web Security');
  const [createdXp, setCreatedXp] = useState(500);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!createdTitle.trim()) return;

    setStatusMsg(`✅ Challenge "${createdTitle}" published to Cyber Gym Range!`);
    setCreatedTitle('');
    setTimeout(() => setStatusMsg(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="rounded-xl border border-cyan-900/50 bg-gradient-to-r from-[#0d1627] via-[#08101e] to-[#040811] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
            <Settings className="w-4 h-4 text-cyan-400 animate-pulse" />
            ADMIN CYBER COMMAND & RANGE ORCHESTRATION
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Security Range Operations & Curriculum Control
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Provision synthetic attack scenarios, deploy sandboxed coding missions, and oversee machine learning anomaly baselines.
          </p>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3 rounded-lg bg-emerald-950/80 border border-emerald-600 font-mono text-xs text-emerald-300">
          {statusMsg}
        </div>
      )}

      {/* Grid: Challenge Creator (6 cols) + System Telemetry (6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Challenge Provisioning Form */}
        <div className="lg:col-span-6 space-y-4">
          <form
            onSubmit={handleCreateChallenge}
            className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-200 uppercase flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-cyan-400" />
                Author New Cyber Range Challenge
              </span>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400">Challenge Title</label>
              <input
                type="text"
                placeholder="e.g., SSRF in Cloud Metadata API"
                value={createdTitle}
                onChange={(e) => setCreatedTitle(e.target.value)}
                className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-slate-400">Category</label>
                <select
                  value={createdCategory}
                  onChange={(e) => setCreatedCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none"
                >
                  <option value="Web Security">Web Security</option>
                  <option value="Network Security">Network Security</option>
                  <option value="Log Analysis">Log Analysis</option>
                  <option value="Threat Detection">Threat Detection</option>
                  <option value="Incident Response">Incident Response</option>
                  <option value="Secure Coding">Secure Coding</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400">XP Reward</label>
                <input
                  type="number"
                  value={createdXp}
                  onChange={(e) => setCreatedXp(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold transition-all shadow-md shadow-cyan-950"
            >
              DEPLOY TO LIVE RANGE
            </button>
          </form>
        </div>

        {/* Right Column: Range Telemetry Health */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-200 uppercase flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                Cluster Health & Sandboxes
              </span>
              <span className="text-[10px] text-emerald-400">HEALTH: 100% NOMINAL</span>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span>Isolated Python Sandboxes Active</span>
                <span className="text-cyan-400 font-bold">12 Instances (Safe AST)</span>
              </div>
              <div className="p-3 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span>Gemini 3.7 AI Coach Backend</span>
                <span className="text-emerald-400 font-bold">Online & Responsive</span>
              </div>
              <div className="p-3 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span>Isolation Forest Feature Stream</span>
                <span className="text-purple-400 font-bold">5 Vector Dimensionality</span>
              </div>
              <div className="p-3 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span>Network Node Simulation Engine</span>
                <span className="text-amber-400 font-bold">5 Enclaves Synchronized</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
