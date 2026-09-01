import { useState } from "react";
import { ChevronLeft, ChevronRight, Eye, EyeOff, Check, X, BookOpen } from "lucide-react";
import { READINGS } from "../data/readings";
import { getLevelColor, getLevelBg } from "../utils";

export default function ReadingLab() {
  const [selected, setSelected] = useState(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [filterLevel, setFilterLevel] = useState("All");

  const filtered = filterLevel === "All" ? READINGS : READINGS.filter(r => r.level === filterLevel);

  const handleAnswer = (qIdx, opt) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: opt }));
  };

  const handleSubmit = () => setSubmitted(true);

  const reset = () => {
    setSelected(null);
    setShowTranslation(false);
    setAnswers({});
    setSubmitted(false);
  };

  if (selected !== null) {
    const reading = READINGS[selected];
    const score = submitted
      ? reading.questions.filter((q, i) => answers[i] === q.answer).length
      : 0;

    return (
      <div className="space-y-5">
        <button onClick={reset} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700">
          <ChevronLeft size={16} /> Back to passages
        </button>

        {/* Header */}
        <div className="rounded-2xl p-4 text-white" style={{ backgroundColor: getLevelColor(reading.level) }}>
          <div className="text-2xl mb-1">{reading.icon}</div>
          <div className="font-bold text-lg">{reading.title}</div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white bg-opacity-20">{reading.level}</span>
            <span className="text-xs opacity-80">{reading.topic}</span>
          </div>
        </div>

        {/* Passage */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-slate-700 flex items-center gap-2"><BookOpen size={14} /> Vietnamese passage</span>
            <button onClick={() => setShowTranslation(t => !t)}
              className="flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700">
              {showTranslation ? <EyeOff size={13} /> : <Eye size={13} />}
              {showTranslation ? "Hide" : "Show"} translation
            </button>
          </div>
          <p className="text-slate-800 leading-relaxed text-sm whitespace-pre-line">{reading.text}</p>
          {showTranslation && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-400 mb-2">English translation</div>
              <p className="text-slate-600 leading-relaxed text-sm italic whitespace-pre-line">{reading.translation}</p>
            </div>
          )}
        </div>

        {/* Key vocab */}
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
          <div className="text-xs font-bold text-amber-700 mb-3">📖 Key vocabulary</div>
          <div className="grid grid-cols-2 gap-2">
            {reading.vocab.map((v, i) => (
              <div key={i} className="bg-white rounded-xl px-3 py-2 border border-amber-100">
                <div className="font-semibold text-slate-800 text-sm">{v.viet}</div>
                <div className="text-slate-500 text-xs">{v.eng}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Comprehension questions */}
        <div className="space-y-4">
          <div className="text-sm font-bold text-slate-700">Comprehension questions</div>
          {reading.questions.map((q, qIdx) => (
            <div key={qIdx} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <div className="text-sm font-semibold text-slate-800 mb-3">{qIdx + 1}. {q.q}</div>
              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = answers[qIdx] === opt;
                  const isCorrect = opt === q.answer;
                  let cls = "w-full text-left px-3 py-2.5 rounded-xl border text-sm transition-all ";
                  if (!submitted) {
                    cls += isSelected ? "border-teal-400 bg-teal-50 text-teal-800" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300";
                  } else if (isCorrect) {
                    cls += "border-teal-400 bg-teal-50 text-teal-800";
                  } else if (isSelected && !isCorrect) {
                    cls += "border-red-300 bg-red-50 text-red-700";
                  } else {
                    cls += "border-slate-100 bg-slate-50 text-slate-400";
                  }
                  return (
                    <button key={oIdx} onClick={() => handleAnswer(qIdx, opt)} className={cls}>
                      <div className="flex items-center justify-between">
                        <span>{opt}</span>
                        {submitted && isCorrect && <Check size={13} className="text-teal-600 shrink-0" />}
                        {submitted && isSelected && !isCorrect && <X size={13} className="text-red-500 shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {!submitted ? (
          <button onClick={handleSubmit}
            disabled={Object.keys(answers).length < reading.questions.length}
            className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            Submit answers
          </button>
        ) : (
          <div className={`rounded-2xl p-4 text-center ${score === reading.questions.length ? "bg-teal-50 border border-teal-200" : "bg-amber-50 border border-amber-200"}`}>
            <div className="text-2xl mb-2">{score === reading.questions.length ? "🏆" : "📚"}</div>
            <div className="font-bold text-slate-800">{score}/{reading.questions.length} correct</div>
            <div className="text-sm text-slate-500 mt-1">{score === reading.questions.length ? "Perfect comprehension!" : "Review the passage and try another!"}</div>
            <button onClick={reset} className="mt-3 px-5 py-2 bg-slate-800 text-white rounded-xl text-sm font-bold hover:bg-slate-700">
              Back to passages
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-4 text-white">
        <h2 className="font-bold text-lg mb-1">📖 Reading Lab</h2>
        <p className="text-slate-300 text-sm">Real Vietnamese texts with vocabulary support and comprehension questions.</p>
      </div>

      <div className="flex gap-2">
        {["All", "B1", "B2"].map(l => (
          <button key={l} onClick={() => setFilterLevel(l)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${filterLevel === l ? "text-white" : "bg-white border border-slate-200 text-slate-600"}`}
            style={filterLevel === l ? { backgroundColor: l === "All" ? "#37474F" : getLevelColor(l) } : {}}>
            {l}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((r, i) => (
          <button key={r.id} onClick={() => { setSelected(READINGS.indexOf(r)); setAnswers({}); setSubmitted(false); setShowTranslation(false); }}
            className="w-full bg-white border border-slate-100 rounded-2xl p-4 text-left hover:border-slate-200 hover:shadow-sm transition-all">
            <div className="flex items-center gap-3">
              <span className="text-3xl shrink-0">{r.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-slate-800 text-sm">{r.title}</div>
                <div className="text-slate-500 text-xs mt-0.5">{r.topic}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ backgroundColor: getLevelBg(r.level), color: getLevelColor(r.level) }}>{r.level}</span>
                  <span className="text-xs text-slate-400">{r.questions.length} questions</span>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-400 shrink-0" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
