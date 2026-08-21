import React from 'react';
import {
  Zap,
  CheckCircle2,
  Calendar,
  Flame,
  Award,
  ArrowRight,
  Shield,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useCyber } from '../../context/CyberContext';

export const DailyWorkout: React.FC = () => {
  const { user, dailyTasks, completeDailyTask, setActiveTab } = useCyber();
  const completedCount = dailyTasks.filter((t) => t.completed).length;
  const allCompleted = completedCount === dailyTasks.length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-xl border border-amber-900/50 bg-gradient-to-r from-[#201505] via-[#140d03] to-[#0a0601] p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold">
            <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
            TODAY'S 5-POINT CYBER TRAINING CIRCUIT
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Daily Workout & Skill Conditioning
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Keep your defensive instincts and offensive problem-solving razor sharp. Complete the daily circuit to maintain your active streak and gain bonus skill points.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-amber-950/60 border border-amber-800/80 px-4 py-2 rounded-lg font-mono text-xs text-right">
          <div>
            <div className="text-[10px] text-slate-400">ACTIVE STREAK</div>
            <div className="text-amber-400 font-black text-base flex items-center gap-1">
              <Flame className="w-4 h-4 text-orange-500 fill-current" />
              {user.streakDays} DAYS
            </div>
          </div>
        </div>
      </div>

      {/* Progress Metric Bar */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-950 border border-amber-500 flex items-center justify-center font-bold text-amber-300">
            {completedCount}/{dailyTasks.length}
          </div>
          <div>
            <div className="font-bold text-slate-200">Circuit Progress</div>
            <div className="text-[11px] text-slate-400">
              {allCompleted ? 'All exercises complete! Streak bonus unlocked.' : `${dailyTasks.length - completedCount} exercises remaining`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-400">Daily Bonus:</span>
          <span className="text-amber-400 font-bold bg-amber-950/80 px-2.5 py-1 rounded border border-amber-800">
            +500 XP & 2 Skill Points
          </span>
        </div>
      </div>

      {/* Daily Exercises List */}
      <div className="space-y-3">
        {dailyTasks.map((task, idx) => (
          <div
            key={task.id}
            onClick={() => completeDailyTask(task.id)}
            className={`p-4 rounded-xl border font-mono text-xs cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              task.completed
                ? 'bg-emerald-950/20 border-emerald-800/40 text-slate-300'
                : 'bg-slate-900/90 border-slate-800 hover:border-amber-500/50 text-slate-100'
            }`}
          >
            <div className="flex items-start sm:items-center gap-3">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  task.completed
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-600'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {task.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-cyan-300 font-bold">
                    {task.category}
                  </span>
                  <span className="text-amber-400 font-bold">+{task.xp} XP</span>
                </div>
                <div className={`font-semibold text-sm ${task.completed ? 'line-through text-slate-400' : ''}`}>
                  {task.title}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              {task.completed ? (
                <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> COMPLETED
                </span>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    completeDailyTask(task.id);
                  }}
                  className="px-3 py-1.5 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold flex items-center gap-1 transition-all"
                >
                  Mark Complete <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
