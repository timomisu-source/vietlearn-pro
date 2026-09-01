import { useState } from "react";
import { Search, ChevronRight, TrendingUp } from "lucide-react";
import { PHRASES } from "../data/phrases";
import { getLevelBg, getLevelColor } from "../utils";

export default function PhrasesSheet() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [diff, setDiff] = useState("All");
  const [expanded, setExpanded] = useState(null);

  const cats = ["All", ...new Set(PHRASES.map(p => p.category))];
  const filtered = PHRASES.filter(p => {
    const s = search.toLowerCase();
    return (!s || p.viet.toLowerCase().includes(s) || p.eng.toLowerCase().includes(s))
      && (cat === "All" || p.category === cat)
      && (diff === "All" || p.difficulty === diff);
  });

  const catColors = {
    Shopping: "bg-amber-100 text-amber-700",
    Communication: "bg-blue-100 text-blue-700",
    Directions: "bg-teal-100 text-teal-700",
    Emergency: "bg-red-100 text-red-700",
    Food: "bg-orange-100 text-orange-700",
    "Daily Life": "bg-violet-100 text-violet-700",
    Health: "bg-pink-100 text-pink-700",
    Work: "bg-slate-100 text-slate-700",
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search in Vietnamese or English…"
          className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-400" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {["All", "A0", "A1", "A2"].map(d => (
          <button key={d} onClick={() => setDiff(d)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${diff === d ? "bg-slate-800 text-white" : "bg-white border border-slate-200 text-slate-600"}`}>
            {d === "All" ? "All levels" : d}
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${cat === c ? "bg-slate-700 text-white" : "bg-white border border-slate-200 text-slate-600"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="text-xs text-slate-400">{filtered.length} phrases</div>

      <div className="space-y-2">
        {filtered.map((p, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-xl overflow-hidden hover:border-slate-200 transition-all cursor-pointer shadow-sm"
            onClick={() => setExpanded(expanded === i ? null : i)}>
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md shrink-0 ${catColors[p.category] || "bg-slate-100 text-slate-600"}`}>{p.category}</span>
                <span className="text-xs px-1.5 py-0.5 rounded font-bold shrink-0"
                  style={{ backgroundColor: getLevelBg(p.difficulty), color: getLevelColor(p.difficulty) }}>{p.difficulty}</span>
                <div className="min-w-0">
                  <div className="font-bold text-slate-800 text-sm truncate">{p.viet}</div>
                  <div className="text-slate-500 text-xs truncate">{p.eng}</div>
                </div>
              </div>
              <ChevronRight size={13} className={`text-slate-400 shrink-0 transition-transform ${expanded === i ? "rotate-90" : ""}`} />
            </div>
            {expanded === i && (
              <div className="border-t border-slate-100 px-4 py-3 bg-slate-50 space-y-2">
                <div className="text-xs font-bold text-slate-500">Word-by-word breakdown</div>
                <div className="text-sm text-slate-700 font-mono bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs">{p.breakdown}</div>
                <div className="flex items-start gap-2 text-xs text-teal-700 bg-teal-50 border border-teal-100 rounded-lg px-3 py-2">
                  <TrendingUp size={11} className="mt-0.5 shrink-0" />
                  <span>Vietnamese is Subject + Verb + Object — same as English! The breakdown shows how each word maps directly.</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
