import { Flame, Zap, Target } from "lucide-react";

export default function XPBar({ xp, streak, masteryPct, masteredCount, totalWords, level, xpInLevel }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1.5">
        <Flame size={14} className="text-orange-500" />
        <span className="text-xs font-bold text-orange-600">{streak}🔥</span>
      </div>
      <div className="flex items-center gap-1.5 bg-violet-50 border border-violet-200 rounded-xl px-2.5 py-1.5">
        <Zap size={14} className="text-violet-500" />
        <span className="text-xs font-bold text-violet-600">{xp} XP</span>
        <span className="text-xs text-violet-400">Lv{level}</span>
        <div className="w-14 h-1.5 bg-violet-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-violet-500 rounded-full transition-all duration-500"
            style={{ width: `${(xpInLevel / 150) * 100}%` }}
          />
        </div>
      </div>
      <div className="flex items-center gap-1.5 bg-teal-50 border border-teal-200 rounded-xl px-2.5 py-1.5">
        <Target size={14} className="text-teal-600" />
        <span className="text-xs font-bold text-teal-700">{masteredCount}/{totalWords}</span>
        <div className="w-12 h-1.5 bg-teal-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-teal-500 rounded-full transition-all duration-500"
            style={{ width: `${masteryPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
