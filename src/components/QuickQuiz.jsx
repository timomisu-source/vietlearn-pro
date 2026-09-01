import { useState } from "react";
import { Check, X, RefreshCw } from "lucide-react";
import { QUIZ_BANK } from "../data/quiz";
import { getLevelColor, shuffle } from "../utils";

export default function QuickQuiz({ addXp }) {
  const [levelFilter, setLevelFilter] = useState("A0");
  const [questions, setQuestions] = useState(() => shuffle(QUIZ_BANK.filter(q => q.level === "A0")).slice(0, 5));
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const startQuiz = (lvl) => {
    setLevelFilter(lvl);
    setQuestions(shuffle(QUIZ_BANK.filter(q => q.level === lvl)).slice(0, 5));
    setCurrentQ(0); setSelected(null); setAnswers([]); setDone(false);
  };

  const q = questions[currentQ];
  const score = answers.filter(Boolean).length;
  const typeLabel = { mc: "Multiple Choice", fill: "Fill in the Blank", match: "Match Meaning" };

  const handleSelect = opt => {
    if (selected !== null) return;
    setSelected(opt);
    const correct = opt === q.answer;
    const newA = [...answers, correct];
    setAnswers(newA);
    if (correct) addXp(20);
    setTimeout(() => {
      if (currentQ + 1 < questions.length) { setCurrentQ(c => c + 1); setSelected(null); }
      else setDone(true);
    }, 1300);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="space-y-5">
        <div className="flex gap-2">
          {["A0", "A1", "A2"].map(l => (
            <button key={l} onClick={() => startQuiz(l)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${levelFilter === l ? "text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600"}`}
              style={levelFilter === l ? { backgroundColor: getLevelColor(l) } : {}}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex flex-col items-center py-8 space-y-4">
          <div className="text-5xl">{pct === 100 ? "🏆" : pct >= 60 ? "⭐" : "📚"}</div>
          <div className="text-3xl font-bold text-slate-800">{score}/{questions.length}</div>
          <div className="text-slate-500">
            {pct === 100 ? "Perfect! Tuyệt vời!" : pct >= 80 ? "Really solid! 💪" : pct >= 60 ? "Good effort — keep going! 🌱" : "Vietnamese is hard — keep at it! 🔥"}
          </div>
          {score > 0 && <div className="text-violet-600 font-bold">+{score * 20} XP earned!</div>}
          <div className="flex gap-2">
            {answers.map((a, i) => (
              <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${a ? "bg-teal-500" : "bg-red-400"}`}>
                {a ? "✓" : "✗"}
              </div>
            ))}
          </div>
          <button onClick={() => startQuiz(levelFilter)} className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700">
            <RefreshCw size={14} /> New set
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Level selector */}
      <div className="flex gap-2">
        {["A0", "A1", "A2"].map(l => (
          <button key={l} onClick={() => startQuiz(l)}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${levelFilter === l ? "text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600"}`}
            style={levelFilter === l ? { backgroundColor: getLevelColor(l) } : {}}>
            {l} {l === "A0" ? "Survival" : l === "A1" ? "Basics" : "Conversation"}
          </button>
        ))}
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div key={i} className={`h-2 rounded-full transition-all ${i < currentQ ? "bg-teal-500 w-5" : i === currentQ ? "bg-amber-400 w-5" : "bg-slate-200 w-3"}`} />
          ))}
        </div>
        <span className="text-xs text-slate-500 font-medium">{currentQ + 1}/{questions.length}</span>
      </div>

      {/* Question */}
      <div className="rounded-2xl p-5 text-white" style={{ backgroundColor: getLevelColor(levelFilter) }}>
        <div className="text-xs opacity-70 mb-2 font-medium">{typeLabel[q.type]}</div>
        <div className="text-lg font-bold leading-snug">{q.q}</div>
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {q.options.map((opt, i) => {
          const isSel = selected === opt;
          const isCorrect = opt === q.answer;
          let cls = "w-full text-left px-4 py-3.5 rounded-xl border-2 font-semibold text-sm transition-all duration-200 flex items-center justify-between ";
          if (!selected) cls += "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50";
          else if (isCorrect) cls += "border-teal-400 bg-teal-50 text-teal-800";
          else if (isSel && !isCorrect) cls += "border-red-400 bg-red-50 text-red-800";
          else cls += "border-slate-100 bg-slate-50 text-slate-400";
          return (
            <button key={i} onClick={() => handleSelect(opt)} className={cls}>
              <span>{opt}</span>
              {selected && isCorrect && <Check size={15} className="text-teal-600" />}
              {selected && isSel && !isCorrect && <X size={15} className="text-red-500" />}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className={`rounded-xl p-3.5 text-sm font-semibold ${selected === q.answer ? "bg-teal-50 text-teal-700 border border-teal-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
          {selected === q.answer ? `✅ Chính xác! (Correct!) +20 XP` : `❌ Answer: "${q.answer}" — review this one!`}
        </div>
      )}
    </div>
  );
}
