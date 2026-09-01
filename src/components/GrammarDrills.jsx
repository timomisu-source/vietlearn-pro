import { useState } from "react";
import { Check, X, RefreshCw, ChevronRight } from "lucide-react";
import { GRAMMAR_DRILLS } from "../data/grammar_drills";
import { getLevelColor, getLevelBg, shuffle } from "../utils";

export default function GrammarDrills({ addXp }) {
  const categories = ["All", ...new Set(GRAMMAR_DRILLS.map(d => d.category))];
  const levels = ["All", "A1", "B1", "B2"];

  const [filterCat, setFilterCat] = useState("All");
  const [filterLevel, setFilterLevel] = useState("All");
  const [drillIndex, setDrillIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [sessionDrills, setSessionDrills] = useState(() => shuffle(GRAMMAR_DRILLS).slice(0, 8));
  const [done, setDone] = useState(false);

  const drill = sessionDrills[drillIndex];

  const startSession = () => {
    const pool = GRAMMAR_DRILLS.filter(d =>
      (filterCat === "All" || d.category === filterCat) &&
      (filterLevel === "All" || d.level === filterLevel)
    );
    setSessionDrills(shuffle(pool).slice(0, Math.min(8, pool.length)));
    setDrillIndex(0);
    setSelected(null);
    setScore(0);
    setTotal(0);
    setDone(false);
  };

  const handleSelect = (opt) => {
    if (selected !== null) return;
    setSelected(opt);
    const correct = opt === drill.answer;
    if (correct) { setScore(s => s + 1); addXp(10); }
    setTotal(t => t + 1);
    setTimeout(() => {
      if (drillIndex + 1 < sessionDrills.length) {
        setDrillIndex(i => i + 1);
        setSelected(null);
      } else {
        setDone(true);
      }
    }, 1500);
  };

  if (done) {
    const pct = Math.round((score / sessionDrills.length) * 100);
    return (
      <div className="space-y-5">
        <div className="flex flex-col items-center py-8 space-y-4">
          <div className="text-5xl">{pct === 100 ? "🏆" : pct >= 70 ? "⭐" : "📚"}</div>
          <div className="text-3xl font-bold text-slate-800">{score}/{sessionDrills.length}</div>
          <div className="text-slate-500 text-center">
            {pct === 100 ? "Perfect! Grammar master!" : pct >= 70 ? "Great work! Keep drilling! 💪" : "Good effort — patterns take time!"}
          </div>
          {score > 0 && <div className="text-violet-600 font-bold">+{score * 10} XP earned!</div>}
          <button onClick={startSession} className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700">
            <RefreshCw size={14} /> New session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-4 text-white">
        <h2 className="font-bold text-lg mb-1">⚙️ Grammar Drills</h2>
        <p className="text-slate-300 text-sm">Pattern-based exercises to lock in Vietnamese grammar instincts.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {levels.map(l => (
          <button key={l} onClick={() => setFilterLevel(l)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterLevel === l ? "text-white" : "bg-white border border-slate-200 text-slate-600"}`}
            style={filterLevel === l ? { backgroundColor: l === "All" ? "#37474F" : getLevelColor(l) } : {}}>
            {l}
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map(c => (
          <button key={c} onClick={() => setFilterCat(c)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${filterCat === c ? "bg-slate-800 text-white" : "bg-white border border-slate-200 text-slate-600"}`}>
            {c}
          </button>
        ))}
      </div>

      <button onClick={startSession} className="w-full py-2.5 bg-violet-600 text-white rounded-xl text-sm font-bold hover:bg-violet-700 transition-colors flex items-center justify-center gap-2">
        <RefreshCw size={14} /> Start new session
      </button>

      {/* Progress */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {sessionDrills.map((_, i) => (
            <div key={i} className={`h-2 rounded-full transition-all ${i < drillIndex ? "bg-teal-500 w-5" : i === drillIndex ? "bg-violet-400 w-5" : "bg-slate-200 w-3"}`} />
          ))}
        </div>
        <span className="text-xs text-slate-500">{drillIndex + 1}/{sessionDrills.length}</span>
      </div>

      {/* Drill card */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs px-2 py-0.5 rounded-full font-bold"
            style={{ backgroundColor: getLevelBg(drill.level), color: getLevelColor(drill.level) }}>{drill.level}</span>
          <span className="text-xs font-semibold text-slate-500">{drill.category}</span>
        </div>
        <div className="text-xs text-slate-400 mb-1 font-medium uppercase tracking-wide">{drill.instruction}</div>
        <div className="text-slate-800 font-medium text-sm leading-relaxed bg-slate-50 rounded-xl p-3 border border-slate-100">
          {drill.sentence}
        </div>
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {drill.options.map((opt, i) => {
          const isSel = selected === opt;
          const isCorrect = opt === drill.answer;
          let cls = "w-full text-left px-4 py-3 rounded-xl border-2 font-semibold text-sm transition-all flex items-center justify-between ";
          if (!selected) cls += "border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:bg-violet-50";
          else if (isCorrect) cls += "border-teal-400 bg-teal-50 text-teal-800";
          else if (isSel && !isCorrect) cls += "border-red-400 bg-red-50 text-red-800";
          else cls += "border-slate-100 bg-slate-50 text-slate-400";
          return (
            <button key={i} onClick={() => handleSelect(opt)} className={cls}>
              <span>{opt}</span>
              {selected && isCorrect && <Check size={14} className="text-teal-600" />}
              {selected && isSel && !isCorrect && <X size={14} className="text-red-500" />}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className={`rounded-xl p-4 text-sm ${selected === drill.answer ? "bg-teal-50 border border-teal-200 text-teal-700" : "bg-red-50 border border-red-200 text-red-700"}`}>
          <div className="font-bold mb-1">{selected === drill.answer ? "✅ Correct! +10 XP" : `❌ Answer: "${drill.answer}"`}</div>
          <div className="text-xs opacity-90">{drill.explanation}</div>
        </div>
      )}
    </div>
  );
}
