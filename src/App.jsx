// ─────────────────────────────────────────────────────────────────────────────
// App.jsx — Root component. Wires tabs, header, and progress together.
//
// ADDING A NEW TAB:
//   1. Create your component in src/components/MyTab.jsx
//   2. Import it here
//   3. Add an entry to the TABS array below
//   4. Add a render case in the main content section
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import {
  Home, CreditCard, Music, HelpCircle, List, MessageCircle, Globe,
} from "lucide-react";

import { useProgress } from "./hooks/useProgress";
import XPBar from "./components/XPBar";
import Dashboard from "./components/Dashboard";
import VocabCards from "./components/VocabCards";
import TonesMaster from "./components/TonesMaster";
import QuickQuiz from "./components/QuickQuiz";
import PhrasesSheet from "./components/PhrasesSheet";
import Conversations from "./components/Conversations";
import UnitMap from "./components/UnitMap";

const TABS = [
  { label: "Home",    icon: <Home size={15} />,           component: "dashboard" },
  { label: "Vocab",   icon: <CreditCard size={15} />,     component: "vocab" },
  { label: "Tones",   icon: <Music size={15} />,          component: "tones" },
  { label: "Quiz",    icon: <HelpCircle size={15} />,     component: "quiz" },
  { label: "Phrases", icon: <List size={15} />,           component: "phrases" },
  { label: "Talk",    icon: <MessageCircle size={15} />,  component: "conversations" },
  { label: "Map",     icon: <Globe size={15} />,          component: "map" },
];

export default function App() {
  const [tabIndex, setTabIndex] = useState(0);
  const progress = useProgress();
  const activeTab = TABS[tabIndex].component;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black"
              style={{ background: "linear-gradient(135deg, #0F9B8E, #1a7a8f)" }}
            >
              V
            </div>
            <span className="font-black text-slate-800 text-sm">
              VietLearn<span className="text-slate-400 font-normal"> Pro · Saigon</span>
            </span>
          </div>
          <XPBar {...progress} />
        </div>
      </header>

      {/* ── Tab navigation ─────────────────────────────────────────────── */}
      <nav className="bg-white border-b border-slate-100 sticky top-[61px] z-10">
        <div className="max-w-2xl mx-auto px-2">
          <div className="flex overflow-x-auto">
            {TABS.map((t, i) => (
              <button
                key={i}
                onClick={() => setTabIndex(i)}
                className={`flex items-center gap-1 px-3 py-3 text-xs font-bold whitespace-nowrap border-b-2 transition-all shrink-0 ${
                  tabIndex === i
                    ? "border-teal-500 text-teal-600"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Page content ───────────────────────────────────────────────── */}
      <main className="max-w-2xl mx-auto px-4 py-5 pb-12">
        {activeTab === "dashboard"     && <Dashboard     {...progress} setTab={setTabIndex} />}
        {activeTab === "vocab"         && <VocabCards    {...progress} />}
        {activeTab === "tones"         && <TonesMaster />}
        {activeTab === "quiz"          && <QuickQuiz     addXp={progress.addXp} />}
        {activeTab === "phrases"       && <PhrasesSheet />}
        {activeTab === "conversations" && <Conversations />}
        {activeTab === "map"           && <UnitMap       {...progress} setTab={setTabIndex} />}
      </main>

      <footer className="max-w-2xl mx-auto px-4 py-4 text-center text-xs text-slate-400 border-t border-slate-100">
        Học tiếng Việt mỗi ngày — Learn Vietnamese every day 🌿 · Southern dialect (Saigon)
      </footer>
    </div>
  );
}
