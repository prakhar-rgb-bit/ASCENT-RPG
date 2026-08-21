import React, { useState, useEffect } from 'react';
import {
  Sliders,
  Activity,
  Cpu,
  ShieldAlert,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  BarChart2,
} from 'lucide-react';

export const AnomalyLab: React.FC = () => {
  const [connectionCount, setConnectionCount] = useState<number>(450);
  const [requestFrequency, setRequestFrequency] = useState<number>(180);
  const [packetSize, setPacketSize] = useState<number>(3200);
  const [failedLogins, setFailedLogins] = useState<number>(14);
  const [portVariance, setPortVariance] = useState<number>(28);

  const [mlModel, setMlModel] = useState<'ISOLATION_FOREST' | 'AUTOENCODER'>('ISOLATION_FOREST');
  const [isCalculating, setIsCalculating] = useState(false);
  const [anomalyResult, setAnomalyResult] = useState<any>({
    anomalyScore: 0.74,
    risk: 'HIGH',
    explanation: 'Elevated anomaly: deviation in request frequency and connection pattern exceeds 3-sigma baseline.',
    isolationForestDepth: 3,
    autoencoderReconstructionLoss: 0.1362,
  });

  const calculateScore = async () => {
    setIsCalculating(true);
    try {
      const res = await fetch('/api/ml/anomaly-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          connectionCount,
          requestFrequency,
          packetSize,
          failedLogins,
          portVariance,
        }),
      });
      const data = await res.json();
      setAnomalyResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsCalculating(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      calculateScore();
    }, 250);
    return () => clearTimeout(timer);
  }, [connectionCount, requestFrequency, packetSize, failedLogins, portVariance]);

  const presetAttackPatterns = [
    {
      name: 'Baseline Benign User',
      values: { conn: 120, freq: 30, pkt: 1200, fail: 1, port: 4 },
      desc: 'Normal web application browsing behavior.',
    },
    {
      name: 'Credential Stuffing Burst',
      values: { conn: 780, freq: 420, pkt: 800, fail: 48, port: 2 },
      desc: 'Rapid authentication attempts against /login endpoint.',
    },
    {
      name: 'DDoS SYN Flood',
      values: { conn: 950, freq: 490, pkt: 60, fail: 0, port: 85 },
      desc: 'High packet volume with randomized source ports and tiny packet size.',
    },
    {
      name: 'Data Exfiltration Spike',
      values: { conn: 300, freq: 240, pkt: 9800, fail: 2, port: 1 },
      desc: 'Single HTTPS pipe transferring massive payloads over continuous stream.',
    },
  ];

  const applyPreset = (preset: any) => {
    setConnectionCount(preset.values.conn);
    setRequestFrequency(preset.values.freq);
    setPacketSize(preset.values.pkt);
    setFailedLogins(preset.values.fail);
    setPortVariance(preset.values.port);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-xl border border-cyan-900/50 bg-gradient-to-r from-[#081b29] via-[#04111c] to-[#020810] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
            <Sliders className="w-4 h-4 text-cyan-400 animate-pulse" />
            MACHINE LEARNING CYBER THREAT DETECTOR LAB
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Isolation Forest & Autoencoder Anomaly Scoring
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Tune multi-dimensional telemetry features in real time to understand how unsupervised machine learning algorithms detect cyber intrusions.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 p-1 rounded-lg font-mono text-xs">
          <button
            onClick={() => setMlModel('ISOLATION_FOREST')}
            className={`px-3 py-1.5 rounded transition-all ${
              mlModel === 'ISOLATION_FOREST' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400'
            }`}
          >
            Isolation Forest
          </button>
          <button
            onClick={() => setMlModel('AUTOENCODER')}
            className={`px-3 py-1.5 rounded transition-all ${
              mlModel === 'AUTOENCODER' ? 'bg-purple-600 text-white font-bold' : 'text-slate-400'
            }`}
          >
            Autoencoder Loss
          </button>
        </div>
      </div>

      {/* Main Grid: Left = Sliders & Presets, Right = Live Telemetry & Result Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Feature Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Attack Presets */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="text-xs font-mono font-bold text-slate-300 uppercase">
              Quick Synthetic Attack Scenarios
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {presetAttackPatterns.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => applyPreset(p)}
                  className="p-2.5 rounded-lg bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800/80 hover:border-cyan-800 text-left font-mono text-xs transition-all space-y-1"
                >
                  <div className="font-bold text-cyan-300 flex items-center justify-between">
                    <span>{p.name}</span>
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                  </div>
                  <p className="text-[10px] text-slate-400 font-sans">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-200 uppercase flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Network & Auth Feature Sliders
              </span>
              <span className="text-[10px] text-slate-400">Live Feature Vector X</span>
            </div>

            {/* Slider 1: Connection Count */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Active Connection Count (concurrent sessions)</span>
                <span className="text-cyan-400 font-bold">{connectionCount} conns</span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                value={connectionCount}
                onChange={(e) => setConnectionCount(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>

            {/* Slider 2: Request Frequency */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Request Frequency (req / sec)</span>
                <span className="text-cyan-400 font-bold">{requestFrequency} req/s</span>
              </div>
              <input
                type="range"
                min="5"
                max="500"
                value={requestFrequency}
                onChange={(e) => setRequestFrequency(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>

            {/* Slider 3: Packet Size */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Mean Packet Payload Size (bytes)</span>
                <span className="text-cyan-400 font-bold">{packetSize} B</span>
              </div>
              <input
                type="range"
                min="40"
                max="10000"
                step="50"
                value={packetSize}
                onChange={(e) => setPacketSize(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>

            {/* Slider 4: Failed Logins */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Failed Authentication Bursts (failures / min)</span>
                <span className="text-red-400 font-bold">{failedLogins} fails</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={failedLogins}
                onChange={(e) => setFailedLogins(Number(e.target.value))}
                className="w-full accent-red-500 cursor-pointer"
              />
            </div>

            {/* Slider 5: Port Variance */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Target Port Variance (scan entropy)</span>
                <span className="text-purple-400 font-bold">{portVariance} ports</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={portVariance}
                onChange={(e) => setPortVariance(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Model Output & Anomaly Gauge (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-200 uppercase flex items-center gap-2">
                <Activity className="w-4 h-4 text-amber-400" />
                Live Inference Result
              </span>
              <span className="text-[10px] text-emerald-400">STATUS: REAL-TIME</span>
            </div>

            {/* Anomaly Gauge Box */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-2">
              <span className="text-[11px] text-slate-400 uppercase tracking-widest">
                Computed Anomaly Score (s)
              </span>
              <div
                className={`text-4xl font-black font-mono tracking-tight ${
                  anomalyResult.anomalyScore >= 0.8
                    ? 'text-red-400 animate-pulse'
                    : anomalyResult.anomalyScore >= 0.5
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {anomalyResult.anomalyScore}
              </div>

              <div className="flex justify-center">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    anomalyResult.risk === 'CRITICAL'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/50'
                      : anomalyResult.risk === 'HIGH'
                      ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50'
                      : anomalyResult.risk === 'MEDIUM'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                  }`}
                >
                  Risk Level: {anomalyResult.risk}
                </span>
              </div>
            </div>

            {/* Model Mathematical Indicators */}
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400">Tree Isolation Depth</span>
                <div className="text-cyan-300 font-bold text-sm">
                  {anomalyResult.isolationForestDepth || 3} splits
                </div>
                <p className="text-[9px] text-slate-500">Shorter depth = faster anomaly isolation</p>
              </div>

              <div className="p-2.5 rounded bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400">Autoencoder Loss (MSE)</span>
                <div className="text-purple-300 font-bold text-sm">
                  {anomalyResult.autoencoderReconstructionLoss}
                </div>
                <p className="text-[9px] text-slate-500">Higher loss = abnormal representation</p>
              </div>
            </div>

            {/* Explanation Breakdown */}
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
              <span className="font-bold text-cyan-400 text-[11px]">CLASSIFIER DIAGNOSTIC:</span>
              <p className="text-slate-300 font-sans text-xs leading-relaxed">
                {anomalyResult.explanation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
