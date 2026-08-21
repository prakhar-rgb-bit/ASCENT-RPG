import React, { useState } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  Lightbulb,
  BookOpen,
  Code2,
  ListOrdered,
  HelpCircle,
  Copy,
  Check,
  Shield,
  Flame,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';

interface ChatMessage {
  id: string;
  sender: 'USER' | 'COACH';
  text: string;
  mode?: string;
  timestamp: string;
}

export const AiCyberCoach: React.FC = () => {
  const { user } = useCyber();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'COACH',
      text: `Greetings, Agent **${user.username}**! I am **Cyber Coach**, your AI Cybersecurity Mentor.

My mission is to help you master offensive analysis and defensive engineering. I won't just dump raw answers—I guide you through targeted hints, concept deep dives, synthetic code examples, and structured solutions.

Select a pedagogical coaching mode below or ask me any question about vulnerabilities, log triage, Python security, or networking!`,
      mode: 'CONCEPT',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [selectedMode, setSelectedMode] = useState<'HINT' | 'CONCEPT' | 'EXAMPLE' | 'GUIDED' | 'EXPLANATION'>('GUIDED');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const quickPrompts = [
    { title: 'Explain Blind SQL Injection', prompt: 'Explain the mechanics of Blind SQL injection and how boolean payloads work.' },
    { title: 'Why is this Log Suspicious?', prompt: 'Why is a sudden burst of 300+ 401 HTTP codes from a single IP flaggable as credential stuffing?' },
    { title: 'Python Anomaly Detection', prompt: 'How can I write a Python function with collections.Counter to flag brute force IPs?' },
    { title: 'JWT None Algorithm Flaw', prompt: 'How does the JWT "none" algorithm vulnerability work and how should servers mitigate it?' },
    { title: 'Defense-in-Depth for Microservices', prompt: 'What are the top 3 network defense layers to protect a database cluster from an infected web node?' },
  ];

  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'USER',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          mode: selectedMode,
          context: {
            team: user.team,
            topic: 'Cybersecurity Range & Code Analysis',
            level: user.level,
          },
        }),
      });

      const data = await res.json();
      const coachMsg: ChatMessage = {
        id: `coach-${Date.now()}`,
        sender: 'COACH',
        text: data.reply || 'Analysis completed.',
        mode: data.mode || selectedMode,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, coachMsg]);
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `coach-${Date.now()}`,
          sender: 'COACH',
          text: `⚠️ Mentor communication error: ${e.message}`,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="rounded-xl border border-cyan-900/50 bg-gradient-to-r from-[#071927] via-[#04101b] to-[#020911] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
            <Bot className="w-4 h-4 text-cyan-400 animate-pulse" />
            AI CYBER COACH // SOCRATIC MENTOR ENGINE
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Interactive AI Cybersecurity Tutor
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Learn with intelligent multi-tiered pedagogical guidance: hint, concept, code example, guided solution, or remediation deep-dive.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">Team Alignment:</span>
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
            user.team === 'BLUE' ? 'bg-blue-900/60 border border-blue-500 text-blue-300' : 'bg-red-900/60 border border-red-500 text-red-300'
          }`}>
            {user.team}
          </span>
        </div>
      </div>

      {/* Mode Selector Toolbar */}
      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-mono text-slate-400 uppercase font-semibold">
          Pedagogical Teaching Mode:
        </span>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          {[
            { id: 'HINT', label: '1. Hint Only', icon: Lightbulb, color: 'text-amber-400' },
            { id: 'CONCEPT', label: '2. Concept', icon: BookOpen, color: 'text-blue-400' },
            { id: 'EXAMPLE', label: '3. Example', icon: Code2, color: 'text-purple-400' },
            { id: 'GUIDED', label: '4. Guided Steps', icon: ListOrdered, color: 'text-cyan-400' },
            { id: 'EXPLANATION', label: '5. Deep Dive', icon: Sparkles, color: 'text-emerald-400' },
          ].map((m) => {
            const Icon = m.icon;
            const isSelected = selectedMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setSelectedMode(m.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                  isSelected
                    ? 'bg-cyan-950 border border-cyan-500 text-cyan-300 font-bold shadow-sm shadow-cyan-500/20'
                    : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${m.color}`} />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Area & Quick Prompts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Quick Questions Bank (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            Quick Cybersecurity Prompts
          </h2>
          <div className="space-y-2">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(qp.prompt)}
                className="w-full p-3 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-cyan-800/60 text-left transition-all font-mono text-xs space-y-1 group"
              >
                <div className="font-bold text-slate-200 group-hover:text-cyan-300 flex items-center justify-between">
                  <span>{qp.title}</span>
                  <Sparkles className="w-3 h-3 text-cyan-400 opacity-0 group-hover:opacity-100 transition-all" />
                </div>
                <p className="text-[11px] text-slate-400 font-sans line-clamp-2">
                  {qp.prompt}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Active Interactive Chat Stream (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Messages Scroll Area */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 min-h-[440px] max-h-[560px] overflow-y-auto space-y-4 font-mono text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 rounded-xl border space-y-2 transition-all ${
                  msg.sender === 'USER'
                    ? 'bg-blue-950/40 border-blue-800/60 ml-8 text-blue-100'
                    : 'bg-slate-900/90 border-cyan-900/40 mr-4 text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5 text-[10px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    {msg.sender === 'USER' ? (
                      <span className="font-bold text-blue-400">AGENT {user.username}</span>
                    ) : (
                      <span className="font-bold text-cyan-400 flex items-center gap-1">
                        <Bot className="w-3.5 h-3.5" /> CYBER COACH ({msg.mode || 'GUIDED'})
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span>{msg.timestamp}</span>
                    {msg.sender === 'COACH' && (
                      <button
                        onClick={() => copyToClipboard(msg.text, msg.id)}
                        className="hover:text-cyan-300 transition-colors"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div className="text-xs leading-relaxed whitespace-pre-wrap font-sans">
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-900/40 mr-4 text-slate-400 flex items-center gap-2 font-mono text-xs">
                <Bot className="w-4 h-4 text-cyan-400 animate-spin" />
                <span>Cyber Coach is analyzing threat vector & generating structured explanation...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 p-2 rounded-xl">
            <input
              id="coach-input"
              type="text"
              placeholder={`Ask Cyber Coach in [${selectedMode}] mode (e.g., 'How to detect SYN flood in Python?')...`}
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-transparent px-3 py-2 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              id="coach-send-btn"
              onClick={() => handleSend()}
              disabled={isLoading || !inputQuery.trim()}
              className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-md shadow-cyan-900/40 transition-all disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" />
              ASK COACH
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
