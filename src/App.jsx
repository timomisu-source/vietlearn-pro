import { useState } from "react";
import {
  Home, CreditCard, Music, HelpCircle, List, MessageCircle, Globe,
  BookOpen, Volume2, Zap,
} from "lucide-react";

import { useProgress } from "./hooks/useProgress";
import { UNITS } from "./data/units";
import { UNITS_B1B2 } from "./data/units_b1b2";

import XPBar from "./components/XPBar";
import Dashboard from "./components/Dashboard";
import VocabCards from "./components/VocabCards";
import TonesMaster from "./components/TonesMaster";
import QuickQuiz from "./components/QuickQuiz";
import PhrasesSheet from "./components/PhrasesSheet";
import Conversations from "./components/Conversations";
import UnitMap from "./components/UnitMap";
import ReadingLab from "./components/ReadingLab";
import GrammarDrills from "./components/GrammarDrills";
import ListeningSimulator from "./components/ListeningSimulator";

export const ALL_UNITS = [...UNITS, ...UNITS_B1B2];

const TABS = [
  { label: "Home",      icon: <Home size={14} />,          component: "dashboard" },
  { label: "Vocab",     icon: <CreditCard size={14} />,    component: "vocab" },
  { label: "Tones",     icon: <Music size={14} />,         component: "tones" },
  { label: "Quiz",      icon: <HelpCircle size={14} />,    component: "quiz" },
  { label: "Phrases",   icon: <List size={14} />,          component: "phrases" },
  { label: "Talk",      icon: <MessageCircle size={14} />, component: "conversations" },
  { label: "Map",       icon: <Globe size={14} />,         component: "map" },
  { label: "Reading",   icon: <BookOpen size={14} />,      component: "reading" },
  { label: "Grammar",   icon: <Zap size={14} />,           component: "grammar" },
  { label: "Listening", icon: <Volume2 size={14} />,       component: "listening" },
];

export default function App() {
  const [tabIndex, setTabIndex] = useState(0);
  const progress = useProgress();
  const activeTab = TABS[tabIndex].component;

  return (
    <div className="min-h-screen bg-slate-50">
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

      <main className="max-w-2xl mx-auto px-4 py-5 pb-12">
        {activeTab === "dashboard"     && <Dashboard     {...progress} setTab={setTabIndex} />}
        {activeTab === "vocab"         && <VocabCards    {...progress} allUnits={ALL_UNITS} />}
        {activeTab === "tones"         && <TonesMaster />}
        {activeTab === "quiz"          && <QuickQuiz     addXp={progress.addXp} />}
        {activeTab === "phrases"       && <PhrasesSheet />}
        {activeTab === "conversations" && <Conversations />}
        {activeTab === "map"           && <UnitMap       {...progress} allUnits={ALL_UNITS} setTab={setTabIndex} />}
        {activeTab === "reading"       && <ReadingLab />}
        {activeTab === "grammar"       && <GrammarDrills addXp={progress.addXp} />}
        {activeTab === "listening"     && <ListeningSimulator />}
      </main>

      <footer className="max-w-2xl mx-auto px-4 py-4 text-center text-xs text-slate-400 border-t border-slate-100">
        Học tiếng Việt mỗi ngày — Learn Vietnamese every day 🌿 · A0 → B2 · Southern dialect (Saigon)
      </footer>
    </div>
  );
}
