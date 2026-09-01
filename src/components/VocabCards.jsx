import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle, RefreshCw, MessageCircle, Lightbulb, Bookmark, BookmarkCheck, Star } from "lucide-react";

import { getLevelBg, getLevelColor, getWeekColor } from "../utils";

export default function VocabCards({ mastered, needPractice, markMastered, markNeedPractice, bookmarked, toggleBookmark, unlockedUnits, unlockUnit, allUnits }) {
  const [selectedUnit, setSelectedUnit] = useState(1);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [actionDone, setActionDone] = useState(null);
  const [filterWeek, setFilterWeek] = useState("all");
  const [showGrammar, setShowGrammar] = useState(false);

  const UNITS = allUnits || [];
  const filteredUnits = filterWeek === "all" ? UNITS : UNITS.filter(u => u.week === parseInt(filterWeek));
  const unit = UNITS.find(u => u.id === selectedUnit) || UNITS[0];
  const cards = unit.cards;
  const card = cards[cardIndex] || cards[0];
  const isUnlocked = unlockedUnits.has(unit.id);
  const unitMastered = cards.filter(c => mastered.has(c.viet)).length;
  const unitPct = Math.round((unitMastered / cards.length) * 100);

  const handleNext = () => { setFlipped(false); setActionDone(null); setTimeout(() => setCardIndex(i => (i + 1) % cards.length), 120); };
  const handlePrev = () => { setFlipped(false); setActionDone(null); setTimeout(() => setCardIndex(i => (i - 1 + cards.length) % cards.length), 120); };
  const handleUnit = (u) => { setSelectedUnit(u.id); setCardIndex(0); setFlipped(false); setActionDone(null); };

  return (
    <div className="space-y-4">
      {/* Week filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {["all", 1, 2, 3, 4].map(w => (
          <button key={w} onClick={() => setFilterWeek(String(w))}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterWeek === String(w) ? "bg-slate-800 text-white" : "bg-white border border-slate-200 text-slate-600"}`}>
            {w === "all" ? "All Weeks" : `Week ${w} · ${["A0", "A1", "A1+", "A2"][w - 1]}`}
          </button>
        ))}
      </div>

      {/* Unit grid */}
      <div className="grid grid-cols-3 gap-2">
        {filteredUnits.map(u => {
          const locked = !unlockedUnits.has(u.id);
          const uMastered = u.cards.filter(c => mastered.has(c.viet)).length;
          const pct = Math.round((uMastered / u.cards.length) * 100);
          return (
            <button key={u.id} onClick={() => { if (!locked) handleUnit(u); }}
              className={`relative p-2.5 rounded-xl border-2 text-left transition-all ${selectedUnit === u.id ? "shadow-md" : "border-slate-100"} ${locked ? "opacity-50" : "hover:border-slate-200"}`}
              style={{ borderColor: selectedUnit === u.id ? getWeekColor(u.week) : undefined, backgroundColor: selectedUnit === u.id ? u.lightColor : "white" }}>
              <div className="text-lg mb-0.5">{locked ? "🔒" : u.icon}</div>
              <div className="text-xs font-bold text-slate-700 leading-tight">{u.title}</div>
              <div className="text-xs mt-0.5" style={{ color: getWeekColor(u.week) }}>{u.level}</div>
              {!locked && (
                <div className="mt-1 h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: getWeekColor(u.week) }} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Unlock banner */}
      {!isUnlocked && (
        <div className="bg-slate-800 text-white rounded-2xl p-4 flex items-center justify-between">
          <div>
            <div className="font-bold text-sm">🔒 {unit.title}</div>
            <div className="text-slate-300 text-xs mt-0.5">Unlock to access these {unit.cards.length} cards</div>
          </div>
          <button onClick={() => unlockUnit(unit.id)} className="bg-teal-500 text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-teal-400 transition-colors">
            Unlock +50 XP
          </button>
        </div>
      )}

      {isUnlocked && (
        <>
          {/* Unit info */}
          <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{unit.icon}</span>
                  <span className="font-bold text-slate-800">{unit.title}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ backgroundColor: getLevelBg(unit.level), color: getLevelColor(unit.level) }}>{unit.level}</span>
                </div>
                <p className="text-xs text-slate-500">{unit.subtitle}</p>
                <p className="text-xs text-teal-600 mt-1 font-medium">🎯 {unit.conversationGoal}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-lg font-bold" style={{ color: getWeekColor(unit.week) }}>{unitPct}%</div>
                <div className="text-xs text-slate-400">{unitMastered}/{cards.length}</div>
              </div>
            </div>
            <button onClick={() => setShowGrammar(g => !g)} className="mt-3 flex items-center gap-1.5 text-xs text-violet-600 font-semibold">
              <Lightbulb size={12} /> Grammar note {showGrammar ? "▲" : "▼"}
            </button>
            {showGrammar && (
              <div className="mt-2 bg-violet-50 border border-violet-100 rounded-xl p-3 text-xs text-violet-800 leading-relaxed">
                {unit.grammarNote}
              </div>
            )}
          </div>

          {/* Progress dots */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">Card {cardIndex + 1} of {cards.length}</span>
            <div className="flex gap-1 flex-wrap justify-end max-w-xs">
              {cards.map((c, i) => (
                <button key={i} onClick={() => { setCardIndex(i); setFlipped(false); setActionDone(null); }}
                  className={`transition-all rounded-full ${i === cardIndex ? "w-4 h-2 bg-teal-500" : mastered.has(c.viet) ? "w-2 h-2 bg-teal-300" : needPractice.has(c.viet) ? "w-2 h-2 bg-amber-300" : "w-2 h-2 bg-slate-200"}`} />
              ))}
            </div>
          </div>

          {/* Flashcard */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-lg cursor-pointer" style={{ perspective: "1200px", height: "260px" }}
              onClick={() => setFlipped(f => !f)}>
              <div className="relative w-full h-full transition-transform duration-500"
                style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>
                {/* Front */}
                <div className="absolute inset-0 rounded-2xl shadow-lg flex flex-col items-center justify-center p-8 select-none"
                  style={{ backfaceVisibility: "hidden", background: `linear-gradient(135deg, ${unit.color}dd 0%, ${unit.color}99 100%)` }}>
                  {mastered.has(card.viet) && (
                    <div className="absolute top-3 right-3 bg-teal-400 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Star size={9} /> Mastered
                    </div>
                  )}
                  {needPractice.has(card.viet) && !mastered.has(card.viet) && (
                    <div className="absolute top-3 right-3 bg-amber-400 text-white text-xs font-bold px-2 py-0.5 rounded-full">Practice</div>
                  )}
                  <button className="absolute top-3 left-3" onClick={e => { e.stopPropagation(); toggleBookmark(card.viet); }}>
                    {bookmarked.has(card.viet) ? <BookmarkCheck size={16} className="text-white" /> : <Bookmark size={16} className="text-white opacity-60" />}
                  </button>
                  <div className="text-xs text-white opacity-70 mb-2 uppercase tracking-wide">{card.type || "phrase"}</div>
                  <div className="text-5xl font-light text-white mb-2 tracking-tight text-center">{card.viet}</div>
                  {card.note && <div className="text-white text-xs italic mt-1 text-center opacity-80">💡 {card.note}</div>}
                  <div className="absolute bottom-3 text-white text-xs opacity-50 flex items-center gap-1"><RotateCcw size={9} /> Tap to reveal</div>
                </div>
                {/* Back */}
                <div className="absolute inset-0 rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 select-none"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", background: "linear-gradient(135deg, #fdf6e8 0%, #fff9f0 100%)", border: "2px solid #f0e4c8" }}>
                  <div className="text-2xl font-bold text-slate-800 mb-1">{card.eng}</div>
                  <div className="w-10 h-px bg-amber-300 mb-3" />
                  <div className="text-center">
                    <div className="text-slate-700 font-medium text-sm mb-1">{card.example}</div>
                    <div className="text-slate-500 text-sm italic">"{card.exampleEng}"</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 max-w-lg mx-auto">
            <button onClick={handlePrev} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">
              <ChevronLeft size={16} className="text-slate-600" />
            </button>
            <button onClick={() => { markNeedPractice(card.viet); setActionDone("practice"); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-bold transition-all ${actionDone === "practice" ? "bg-amber-500 text-white" : "bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100"}`}>
              <RefreshCw size={13} /> Practice
            </button>
            <button onClick={() => { markMastered(card.viet); setActionDone("mastered"); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-bold transition-all ${actionDone === "mastered" ? "bg-teal-500 text-white" : "bg-teal-50 border border-teal-200 text-teal-700 hover:bg-teal-100"}`}>
              <CheckCircle size={13} /> Got it +15XP
            </button>
            <button onClick={handleNext} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">
              <ChevronRight size={16} className="text-slate-600" />
            </button>
          </div>

          {/* Sentence builder */}
          <div className="bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-100 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <MessageCircle size={14} className="text-violet-600" />
              <span className="text-sm font-bold text-violet-700">Sentence Builder</span>
            </div>
            <div className="text-slate-700 text-sm">
              Practice: <span className="font-bold text-violet-700">{card.example}</span>
            </div>
            <div className="text-slate-500 text-xs mt-1 italic">"{card.exampleEng}"</div>
            <div className="mt-2 text-xs text-slate-500 bg-white rounded-lg px-3 py-2 border border-violet-100">
              🗣️ Southern tip: Speak confidently — locals appreciate effort far more than perfect tones!
            </div>
          </div>
        </>
      )}
    </div>
  );
}
