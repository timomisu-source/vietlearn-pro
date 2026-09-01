import { useState } from "react";
import { Flame, Zap, Trophy, BarChart2, CreditCard, Music, HelpCircle, List, MessageCircle, Globe, Coffee, Target, Check } from "lucide-react";
import { UNITS } from "../data/units";
import { getLevelBg, getLevelColor, getWeekColor } from "../utils";

export default function Dashboard({ xp, streak, masteryPct, masteredCount, totalWords, level, xpInLevel, unlockedUnits, setTab }) {
  const tips = [
    "Southern tip: Hỏi and Ngã tones often merge in Saigon — don't stress about distinguishing them early on.",
    "Address people right: 'Anh' for older men, 'Chị' for older women, 'Em' for yourself when speaking to elders.",
    "Cà phê sữa đá — iced coffee with condensed milk — is the morning ritual of HCM City. Order one on day 1.",
    "'Ăn cơm chưa?' (Have you eaten?) is actually a greeting — reply 'Ăn rồi' even if you haven't!",
    "Always confirm price before getting in a taxi: 'Bao nhiêu từ đây đến ___?' (How much from here to ___?)",
    "Learning 1,000 words covers ~85% of everyday Vietnamese conversation. You're building the right foundation!",
    "The particle 'nhé' at the end softens any request — use it constantly to sound friendly and natural.",
    "Vietnamese SVO word order (Subject-Verb-Object) is the same as English — the grammar feels familiar!",
  ];
  const [tipIdx] = useState(() => Math.floor(Math.random() * tips.length));

  const weekStats = [1, 2, 3, 4].map(w => {
    const weekUnits = UNITS.filter(u => u.week === w);
    const weekCards = weekUnits.flatMap(u => u.cards);
    return {
      week: w,
      total: weekCards.length,
      label: ["A0 Survival", "A1 Basics", "A1+ Daily Life", "A2 Conversation"][w - 1],
      level: ["A0", "A1", "A1+", "A2"][w - 1],
    };
  });

  const quickCards = [
    { icon: <CreditCard size={16} />, label: "Vocab Cards", desc: "300 cards across 30 units", color: "from-teal-500 to-teal-600", tab: 1 },
    { icon: <Music size={16} />, label: "Tones Master", desc: "6 Vietnamese tones", color: "from-violet-500 to-violet-600", tab: 2 },
    { icon: <HelpCircle size={16} />, label: "Daily Quiz", desc: "Mixed question types", color: "from-amber-500 to-amber-600", tab: 3 },
    { icon: <List size={16} />, label: "Phrase Sheet", desc: "24 survival phrases", color: "from-blue-500 to-blue-600", tab: 4 },
    { icon: <MessageCircle size={16} />, label: "Conversations", desc: "4 real-life dialogues", color: "from-rose-500 to-rose-600", tab: 5 },
    { icon: <Globe size={16} />, label: "Unit Map", desc: "30-unit learning path", color: "from-slate-600 to-slate-700", tab: 6 },
  ];

  return (
    <div className="space-y-5">
      {/* Hero */}
      <div className="rounded-2xl p-6 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F4C5C 0%, #1a7a8f 60%, #2d9db5 100%)" }}>
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm text-teal-200 mb-1 font-medium">Xin chào! 👋 Southern Vietnamese</div>
            <h1 className="text-2xl font-bold mb-1">Your 30-day journey</h1>
            <p className="text-teal-100 text-sm leading-relaxed max-w-xs">
              30 units · 300 flashcards · 24 phrases · 4 conversation scenarios.
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-4xl font-bold">{masteryPct}%</div>
            <div className="text-teal-200 text-xs">mastered</div>
          </div>
        </div>
        <div className="mt-4 bg-white bg-opacity-10 rounded-xl p-3">
          <div className="flex items-center justify-between text-xs text-teal-200 mb-1.5">
            <span>Vocabulary progress</span>
            <span>{masteredCount} / {totalWords} words</span>
          </div>
          <div className="h-2 bg-white bg-opacity-20 rounded-full overflow-hidden">
            <div className="h-full bg-teal-300 rounded-full transition-all duration-700" style={{ width: `${masteryPct}%` }} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: <Flame size={18} className="text-orange-500 mx-auto mb-1" />, val: streak, label: "Day streak" },
          { icon: <Zap size={18} className="text-violet-500 mx-auto mb-1" />, val: xp, label: "Total XP" },
          { icon: <Trophy size={18} className="text-amber-500 mx-auto mb-1" />, val: `Lv ${level}`, label: "Level" },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-3 text-center shadow-sm">
            {s.icon}
            <div className="text-xl font-bold text-slate-800">{s.val}</div>
            <div className="text-xs text-slate-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* 4-week curriculum */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <BarChart2 size={16} className="text-teal-600" />
          <span className="font-bold text-slate-800 text-sm">4-Week Curriculum</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {weekStats.map(w => (
            <div key={w.week} className="border border-slate-100 rounded-xl p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-slate-600">Week {w.week}</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ backgroundColor: getLevelBg(w.level), color: getLevelColor(w.level) }}>
                  {w.level}
                </span>
              </div>
              <div className="text-xs text-slate-700 font-medium">{w.label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{w.total} cards · {UNITS.filter(u => u.week === w.week).length} units</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick nav */}
      <div className="grid grid-cols-2 gap-3">
        {quickCards.map((c, i) => (
          <button key={i} onClick={() => setTab(c.tab)}
            className={`bg-gradient-to-br ${c.color} text-white rounded-2xl p-4 text-left hover:opacity-95 transition-all shadow-sm`}>
            <div className="mb-1.5 opacity-80">{c.icon}</div>
            <div className="font-bold text-sm">{c.label}</div>
            <div className="text-xs opacity-75 mt-0.5">{c.desc}</div>
          </button>
        ))}
      </div>

      {/* Daily tip */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-1.5">
          <Coffee size={14} className="text-amber-600" />
          <span className="text-xs font-bold text-amber-700">Daily HCM City tip</span>
        </div>
        <p className="text-sm text-amber-800">💡 {tips[tipIdx]}</p>
      </div>
    </div>
  );
}
