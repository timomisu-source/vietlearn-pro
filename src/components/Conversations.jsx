import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CONVERSATION_SCENARIOS } from "../data/conversations";
import { getLevelColor, getLevelBg } from "../utils";

export default function Conversations() {
  const [activeScenario, setActiveScenario] = useState(null);

  if (activeScenario !== null) {
    const s = CONVERSATION_SCENARIOS[activeScenario];
    return (
      <div className="space-y-4">
        <button onClick={() => setActiveScenario(null)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700">
          <ChevronLeft size={16} /> Back to scenarios
        </button>
        <div className="rounded-2xl p-4 text-white" style={{ backgroundColor: getLevelColor(s.level) }}>
          <div className="text-2xl mb-1">{s.icon}</div>
          <div className="font-bold text-lg">{s.title}</div>
          <div className="text-sm opacity-80 mt-1">{s.context}</div>
          <span className="inline-block mt-2 text-xs font-bold px-2 py-0.5 rounded-full bg-white bg-opacity-20">{s.level}</span>
        </div>
        <div className="space-y-3">
          {s.exchanges.map((ex, i) => (
            <div key={i} className={`flex ${ex.speaker === "You" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-xs rounded-2xl p-3.5 ${ex.speaker === "You" ? "bg-teal-600 text-white rounded-br-sm" : "bg-white border border-slate-100 rounded-bl-sm shadow-sm"}`}>
                <div className={`text-xs font-bold mb-1 ${ex.speaker === "You" ? "text-teal-200" : "text-slate-400"}`}>{ex.speaker}</div>
                <div className={`font-semibold text-sm ${ex.speaker === "You" ? "text-white" : "text-slate-800"}`}>{ex.viet}</div>
                <div className={`text-xs mt-1 ${ex.speaker === "You" ? "text-teal-200" : "text-slate-500"}`}>{ex.eng}</div>
                {ex.note && <div className={`text-xs mt-1.5 italic ${ex.speaker === "You" ? "text-teal-300" : "text-amber-600"}`}>💡 {ex.note}</div>}
              </div>
            </div>
          ))}
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <div className="font-semibold text-amber-800 text-sm mb-1">Practice tip</div>
          <p className="text-amber-700 text-sm">Read through this dialogue aloud 3 times. Focus on the 'You' lines. Don't worry about perfect tones — focus on being understood!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-4 text-white">
        <h2 className="font-bold text-lg mb-1">Real-Life Conversations</h2>
        <p className="text-slate-300 text-sm">Authentic dialogues for situations you'll face in HCM City.</p>
      </div>
      <div className="grid gap-3">
        {CONVERSATION_SCENARIOS.map((s, i) => (
          <button key={i} onClick={() => setActiveScenario(i)}
            className="bg-white border border-slate-100 rounded-2xl p-4 text-left hover:border-slate-200 hover:shadow-sm transition-all flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{s.icon}</span>
              <div>
                <div className="font-bold text-slate-800 text-sm">{s.title}</div>
                <div className="text-slate-500 text-xs mt-0.5">{s.context.substring(0, 60)}…</div>
                <div className="mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ backgroundColor: getLevelBg(s.level), color: getLevelColor(s.level) }}>{s.level}</span>
                  <span className="text-xs text-slate-400 ml-2">{s.exchanges.length} exchanges</span>
                </div>
              </div>
            </div>
            <ChevronRight size={16} className="text-slate-400 shrink-0" />
          </button>
        ))}
      </div>
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4">
        <div className="font-semibold text-teal-800 text-sm mb-1">🎯 How to use these</div>
        <p className="text-teal-700 text-sm">1. Read the full dialogue first. 2. Cover the Vietnamese and try to produce it from English. 3. Practice the 'You' lines aloud until automatic. 4. Role-play both sides with a friend!</p>
      </div>
    </div>
  );
}
