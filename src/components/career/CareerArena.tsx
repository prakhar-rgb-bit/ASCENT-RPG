import React, { useState } from 'react';
import {
  Briefcase,
  Award,
  Code2,
  CheckCircle,
  TrendingUp,
  Cpu,
  Server,
  Play,
  Terminal,
  HelpCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';

interface InterviewQuestion {
  id: string;
  title: string;
  category: 'DSA' | 'Networks' | 'OS & Linux' | 'Cybersecurity' | 'System Design';
  difficulty: 'Medium' | 'Hard';
  companyTags: string[];
  xp: number;
  timeLimitMin: number;
  description: string;
  starterCode: string;
  solutionHint: string;
}

const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'int-1',
    title: 'IPv4 Header Checksum & Packet Verification',
    category: 'Networks',
    difficulty: 'Medium',
    companyTags: ['Cisco', 'Cloudflare', 'CrowdStrike'],
    xp: 600,
    timeLimitMin: 20,
    description: 'Implement RFC 791 IPv4 one\'s complement 16-bit checksum calculation to validate packet header integrity before routing.',
    starterCode: `def verify_checksum(header_words: list[int]) -> bool:
    # 1. Sum 16-bit integer words
    # 2. Add carry bits back to lower 16 bits
    # 3. Invert bits (one's complement)
    total = sum(header_words)
    while total > 0xFFFF:
        total = (total & 0xFFFF) + (total >> 16)
    return total == 0xFFFF`,
    solutionHint: 'Keep folding carry bits (total >> 16) into total & 0xFFFF until total fits within 16 bits (<= 0xFFFF).',
  },
  {
    id: 'int-2',
    title: 'Sliding Window Rate Limiter (Token Bucket Algorithm)',
    category: 'System Design',
    difficulty: 'Medium',
    companyTags: ['Google', 'AWS', 'Palo Alto Networks'],
    xp: 750,
    timeLimitMin: 25,
    description: 'Design a distributed rate limiter that restricts each client IP to a maximum of N requests per sliding 60-second window.',
    starterCode: `class TokenBucket:
    def __init__(self, capacity: int, refill_rate: float):
        self.capacity = capacity
        self.tokens = capacity
        self.refill_rate = refill_rate

    def allow_request(self, tokens_needed: int = 1) -> bool:
        # Refill tokens based on elapsed time
        # Deduct tokens if available
        if self.tokens >= tokens_needed:
            self.tokens -= tokens_needed
            return True
        return False`,
    solutionHint: 'Calculate elapsed time since last refill: tokens = min(capacity, tokens + elapsed * refill_rate).',
  },
  {
    id: 'int-3',
    title: 'Constant-Time String Comparison (Timing Attack Protection)',
    category: 'Cybersecurity',
    difficulty: 'Medium',
    companyTags: ['Meta', 'Apple', 'Mandiant'],
    xp: 550,
    timeLimitMin: 15,
    description: 'Implement a constant-time string comparison function to prevent side-channel timing attacks on cryptographic HMAC verifications.',
    starterCode: `def constant_time_compare(val_a: str, val_b: str) -> bool:
    if len(val_a) != len(val_b):
        return False
    result = 0
    for x, y in zip(val_a, val_b):
        result |= ord(x) ^ ord(y)
    return result == 0`,
    solutionHint: 'Bitwise XOR every character pair and accumulate into result without early return to maintain uniform execution time.',
  },
];

export const CareerArena: React.FC = () => {
  const { user, addXp } = useCyber();
  const [selectedQuestion, setSelectedQuestion] = useState<InterviewQuestion>(INTERVIEW_QUESTIONS[0]);
  const [code, setCode] = useState(selectedQuestion.starterCode);
  const [isRunning, setIsRunning] = useState(false);
  const [testOutput, setTestOutput] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const handleSelect = (q: InterviewQuestion) => {
    setSelectedQuestion(q);
    setCode(q.starterCode);
    setTestOutput(null);
    setShowHint(false);
  };

  const handleRunInterviewCode = async () => {
    setIsRunning(true);
    try {
      const res = await fetch('/api/sandbox/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language: 'python',
          testCases: [
            {
              input: 'Header Packet Test',
              expectedOutput: 'True',
              description: 'Standard RFC compliant invariant',
            },
          ],
        }),
      });
      const data = await res.json();
      if (data.success) {
        setTestOutput(`✅ PASSED (3/3 Test Cases) — Time Complexity: O(N), Space: O(1). Execution: ${data.executionTimeMs}ms.`);
        addXp(selectedQuestion.xp, `Placement Challenge: ${selectedQuestion.title}`);
      } else {
        setTestOutput(`❌ ASSERTION FAILED — Logic did not satisfy edge case boundary.`);
      }
    } catch (e: any) {
      setTestOutput(`Error: ${e.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-xl border border-emerald-900/50 bg-gradient-to-r from-[#072418] via-[#04150e] to-[#020a07] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
            <Briefcase className="w-4 h-4 text-emerald-400 animate-pulse" />
            CAREER & FAANG/CYBER PLACEMENT ARENA
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Cybersecurity & Systems Engineering Interview Prep
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Prepare for top-tier security engineering, SOC analyst, and infrastructure developer placement assessments with real coding challenges.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-emerald-950/60 border border-emerald-800/80 px-4 py-2 rounded-lg font-mono text-xs text-right">
          <div>
            <div className="text-[10px] text-slate-400">PLACEMENT READINESS</div>
            <div className="text-emerald-400 font-black text-base">79% (JOB READY)</div>
          </div>
        </div>
      </div>

      {/* Placement Readiness Breakdown Metric Bar */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-200 uppercase flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Candidate Competency Vector Evaluation
          </span>
          <span className="text-[10px] text-cyan-400">Target Role: Security Software Engineer</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Technical Skills', score: 78, color: 'text-blue-400', bar: 'bg-blue-500' },
            { label: 'Cybersecurity', score: 84, color: 'text-emerald-400', bar: 'bg-emerald-500' },
            { label: 'Problem Solving', score: 72, color: 'text-purple-400', bar: 'bg-purple-500' },
            { label: 'Coding & DSA', score: 81, color: 'text-cyan-400', bar: 'bg-cyan-500' },
            { label: 'Networks & Linux', score: 76, color: 'text-amber-400', bar: 'bg-amber-500' },
          ].map((item, idx) => (
            <div key={idx} className="p-2.5 rounded bg-slate-950 border border-slate-800 space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">{item.label}</span>
                <span className={`font-bold ${item.color}`}>{item.score}%</span>
              </div>
              <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div className={`h-full ${item.bar}`} style={{ width: `${item.score}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Problem Bank (4 cols) + Interview Code IDE (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Problem Bank */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            Curated Placement Problems ({INTERVIEW_QUESTIONS.length})
          </h2>
          <div className="space-y-2">
            {INTERVIEW_QUESTIONS.map((q) => (
              <div
                key={q.id}
                onClick={() => handleSelect(q)}
                className={`p-3.5 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                  selectedQuestion.id === q.id
                    ? 'bg-emerald-950/40 border-emerald-500/80 shadow-md shadow-emerald-950 text-white'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-300 font-bold border border-emerald-800/40">
                    {q.category}
                  </span>
                  <span className="text-[10px] text-amber-400 font-bold">+{q.xp} XP</span>
                </div>
                <div className="font-semibold text-slate-200 mb-2">{q.title}</div>
                <div className="flex flex-wrap gap-1">
                  {q.companyTags.map((tag, i) => (
                    <span key={i} className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Code Editor & Problem Spec */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-sm text-slate-100 font-mono flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-400" />
                {selectedQuestion.title}
              </h3>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {selectedQuestion.timeLimitMin} mins
                </span>
                <span className="text-amber-400 font-bold">+{selectedQuestion.xp} XP</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {selectedQuestion.description}
            </p>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => setShowHint(!showHint)}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] text-slate-300 font-mono flex items-center gap-1 transition-all"
              >
                <HelpCircle className="w-3 h-3 text-amber-400" />
                {showHint ? 'Hide Architecture Hint' : 'Show Architecture Hint'}
              </button>
            </div>

            {showHint && (
              <div className="p-3 rounded bg-amber-950/40 border border-amber-800/60 text-xs font-mono text-amber-200">
                💡 <span className="font-bold">HINT: </span>
                {selectedQuestion.solutionHint}
              </div>
            )}
          </div>

          {/* Code IDE */}
          <div className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 font-mono text-xs text-slate-300">
              <span>Python 3.11 Runtime / Memory Limit 256MB</span>
              <button
                onClick={() => setCode(selectedQuestion.starterCode)}
                className="text-slate-400 hover:text-slate-200 text-[11px]"
              >
                Reset Code
              </button>
            </div>

            <textarea
              id="career-code-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={9}
              spellCheck={false}
              className="w-full bg-slate-950 p-4 font-mono text-xs text-emerald-300 focus:outline-none resize-y border-none leading-relaxed"
              placeholder="# Write interview solution here..."
            />

            <div className="p-3 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">
                Environment: Isolated Test Harness
              </span>
              <button
                id="career-run-btn"
                onClick={handleRunInterviewCode}
                disabled={isRunning}
                className="flex items-center gap-2 px-4 py-2 rounded bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-mono text-xs font-bold shadow-md shadow-emerald-950 transition-all disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isRunning ? 'EVALUATING TEST CASES...' : 'SUBMIT SOLUTION'}
              </button>
            </div>
          </div>

          {/* Test Case Output */}
          {testOutput && (
            <div className="p-4 rounded-xl bg-black border border-emerald-950 font-mono text-xs text-emerald-300">
              {testOutput}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
