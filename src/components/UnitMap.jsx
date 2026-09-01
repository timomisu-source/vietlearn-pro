import { ChevronRight } from "lucide-react";
import { UNITS } from "../data/units";
import { getLevelBg, getLevelColor, getWeekColor, getWeekLabel } from "../utils";

export default function UnitMap({ mastered, unlockedUnits, unlockUnit, setTab }) {
  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-4 text-white">
        <h2 className="font-bold text-lg mb-1">30-Unit Learning Path</h2>
        <p className="text-slate-300 text-sm">Your complete month-long curriculum from zero to conversational A2 Vietnamese.</p>
      </div>

      {[1, 2, 3, 4].map(week => (
        <div key={week}>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-bold px-3 py-1 rounded-full text-white"
              style={{ backgroundColor: getWeekColor(week) }}>{getWeekLabel(week)}</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <div className="space-y-2">
            {UNITS.filter(u => u.week === week).map(u => {
              const locked = !unlockedUnits.has(u.id);
              const uMastered = u.cards.filter(c => mastered.has(c.viet)).length;
              const pct = Math.round((uMastered / u.cards.length) * 100);
              return (
                <div key={u.id} className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                  <div className="flex items-center gap-3 p-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center text-lg shrink-0"
                      style={{ backgroundColor: u.lightColor }}>
                      {locked ? "🔒" : u.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-800">{u.title}</span>
                        <span className="text-xs px-1.5 py-0.5 rounded font-bold shrink-0"
                          style={{ backgroundColor: getLevelBg(u.level), color: getLevelColor(u.level) }}>{u.level}</span>
                      </div>
                      <div className="text-xs text-slate-500 truncate">{u.subtitle}</div>
                      {!locked && (
                        <div className="mt-1 flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full rounded-full transition-all"
                              style={{ width: `${pct}%`, backgroundColor: getWeekColor(week) }} />
                          </div>
                          <span className="text-xs text-slate-400 shrink-0">{uMastered}/{u.cards.length}</span>
                        </div>
                      )}
                    </div>
                    {locked ? (
                      <button onClick={() => unlockUnit(u.id)}
                        className="text-xs font-bold px-2 py-1.5 rounded-lg text-white shrink-0"
                        style={{ backgroundColor: getWeekColor(week) }}>
                        +50XP
                      </button>
                    ) : (
                      <button onClick={() => setTab(1)} className="p-2 rounded-lg hover:bg-slate-100 shrink-0">
                        <ChevronRight size={14} className="text-slate-400" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 text-center">
        <div className="text-2xl mb-2">🎓</div>
        <div className="font-bold text-teal-800">Complete all 30 units to reach A2</div>
        <div className="text-teal-600 text-sm mt-1">Conversational fluency for everyday HCM City life!</div>
      </div>
    </div>
  );
}
