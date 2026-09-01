import { useState } from "react";
import { Volume2 } from "lucide-react";
import { TONES } from "../data/tones";

export default function TonesMaster() {
  const [active, setActive] = useState(null);
  const [animating, setAnimating] = useState(null);

  const playTone = (idx, e) => {
    e.stopPropagation();
    setAnimating(idx);
    setTimeout(() => setAnimating(null), 1800);
  };

  const maWords = [
    { word: "ma", meaning: "ghost", idx: 0 },
    { word: "má", meaning: "cheek / mom", idx: 1 },
    { word: "mà", meaning: "but", idx: 2 },
    { word: "mả", meaning: "tomb", idx: 3 },
    { word: "mã", meaning: "horse / code", idx: 4 },
    { word: "mạ", meaning: "rice seedling", idx: 5 },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-5 text-white">
        <h2 className="text-lg font-bold mb-1">The 6 Vietnamese Tones</h2>
        <p className="text-slate-300 text-sm leading-relaxed">
          Same syllable, 6 completely different meanings.{" "}
          <strong className="text-amber-300">Southern shortcut:</strong> Hỏi (ả) and Ngã (ã) sound
          identical in Saigon — both are a low dip. That's only 5 tones to master!
        </p>
      </div>

      {/* The "ma" example */}
      <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
        <div className="text-sm font-bold text-slate-700 mb-3">One syllable, 6 meanings:</div>
        <div className="grid grid-cols-3 gap-2">
          {maWords.map((w, i) => (
            <div key={i} className="text-center p-2 rounded-xl border border-slate-100"
              style={{ backgroundColor: TONES[w.idx].lightColor }}>
              <div className="text-2xl font-light" style={{ color: TONES[w.idx].color }}>{w.word}</div>
              <div className="text-xs text-slate-600 mt-0.5">{TONES[w.idx].name}</div>
              <div className="text-xs text-slate-500 italic">{w.meaning}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tone cards */}
      <div className="grid grid-cols-1 gap-4">
        {TONES.map((tone, idx) => (
          <div key={idx}
            className="rounded-2xl border-2 p-4 cursor-pointer transition-all duration-200"
            style={{ borderColor: active === idx ? tone.color : "#f1f5f9", backgroundColor: tone.lightColor }}
            onClick={() => setActive(active === idx ? null : idx)}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-5xl font-light" style={{ color: tone.color }}>{tone.diacritic}</span>
                <div>
                  <div className="font-bold text-slate-800">{tone.name}</div>
                  <div className="text-xs text-slate-500">Tone {tone.number} of 6</div>
                  <div className="text-xs text-slate-600 mt-0.5">{tone.description}</div>
                </div>
              </div>
              <button onClick={e => playTone(idx, e)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white shrink-0"
                style={{ backgroundColor: tone.color }}>
                <Volume2 size={11} />{animating === idx ? "▶" : "Play"}
              </button>
            </div>

            {/* Pitch curve */}
            <div className="mb-2">
              <svg width="100%" height="110" viewBox="0 0 300 130" className="w-full">
                <line x1="25" y1="25" x2="280" y2="25" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="25" y1="75" x2="280" y2="75" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="25" y1="125" x2="280" y2="125" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
                <text x="5" y="28" fontSize="8" fill="#94a3b8">Hi</text>
                <text x="5" y="78" fontSize="8" fill="#94a3b8">Mid</text>
                <text x="5" y="128" fontSize="8" fill="#94a3b8">Lo</text>
                <path d={tone.path} fill="none" stroke={tone.color} strokeWidth="3.5" strokeLinecap="round"
                  style={{
                    strokeDasharray: animating === idx ? "400" : "none",
                    strokeDashoffset: animating === idx ? "400" : "0",
                    animation: animating === idx ? "drawTone 1.5s ease forwards" : "none",
                  }} />
                {animating !== idx && (
                  <path d={tone.path} fill="none" stroke={tone.color} strokeWidth="3.5" strokeLinecap="round" />
                )}
              </svg>
            </div>

            {active === idx && (
              <div className="border-t border-slate-200 pt-3 space-y-2">
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <span>💬</span><p className="italic">{tone.tip}</p>
                </div>
                <div className="flex items-start gap-2 text-xs rounded-lg p-2"
                  style={{ backgroundColor: tone.color + "18" }}>
                  <span>🇻🇳</span><p style={{ color: tone.color }}>{tone.southernNote}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`@keyframes drawTone { from { stroke-dashoffset: 400; } to { stroke-dashoffset: 0; } }`}</style>
    </div>
  );
}
