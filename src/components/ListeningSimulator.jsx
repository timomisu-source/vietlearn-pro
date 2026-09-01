import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, ChevronRight, Volume2 } from "lucide-react";
import { getLevelColor, getLevelBg } from "../utils";

const LISTENING_TRACKS = [
  {
    id: 1, level: "A0", title: "Ordering coffee", icon: "☕",
    context: "At a cà phê cóc in District 1, morning",
    words: [
      { viet: "Cho", eng: "Give me" },
      { viet: "tôi", eng: "I / me" },
      { viet: "một", eng: "one" },
      { viet: "ly", eng: "glass" },
      { viet: "cà phê", eng: "coffee" },
      { viet: "sữa", eng: "milk" },
      { viet: "đá", eng: "ice" },
      { viet: "nhé.", eng: "please / OK?" },
    ],
    tips: ["'Cho tôi' = give me — the universal ordering starter", "'Nhé' at the end softens the request", "Full sentence: Cho tôi một ly cà phê sữa đá nhé"],
  },
  {
    id: 2, level: "A0", title: "Taking a Grab", icon: "🚗",
    context: "Calling your Grab driver who's looking for you",
    words: [
      { viet: "Dạ,", eng: "Yes (respectfully)" },
      { viet: "tôi", eng: "I" },
      { viet: "đứng", eng: "am standing" },
      { viet: "trước", eng: "in front of" },
      { viet: "cổng", eng: "gate" },
      { viet: "màu", eng: "color" },
      { viet: "xanh.", eng: "blue / green" },
    ],
    tips: ["'Dạ' shows respect to the driver who's older", "'Trước' = in front of — key direction word", "Pointing or sending a pin on Grab works too!"],
  },
  {
    id: 3, level: "A1", title: "Asking for directions", icon: "🗺️",
    context: "You're lost near Bến Thành market",
    words: [
      { viet: "Xin", eng: "Please / Excuse" },
      { viet: "lỗi,", eng: "me (sorry)" },
      { viet: "chợ", eng: "market" },
      { viet: "Bến Thành", eng: "Bến Thành (name)" },
      { viet: "ở", eng: "is located" },
      { viet: "đâu", eng: "where" },
      { viet: "vậy?", eng: "exactly?" },
    ],
    tips: ["'Xin lỗi' = excuse me / sorry — perfect opener", "'Ở đâu?' = where is it? — universal location question", "'Vậy' at end = softener, shows genuine curiosity"],
  },
  {
    id: 4, level: "A1", title: "Meeting a colleague", icon: "💼",
    context: "First day at a Vietnamese company",
    words: [
      { viet: "Rất", eng: "Very" },
      { viet: "vui", eng: "happy / pleased" },
      { viet: "được", eng: "to be able to" },
      { viet: "gặp", eng: "meet" },
      { viet: "anh / chị.", eng: "you (older male / female)" },
    ],
    tips: ["'Rất vui được gặp' = very pleased to meet", "Use 'anh' for older men, 'chị' for older women", "Bow slightly when shaking hands in formal settings"],
  },
  {
    id: 5, level: "B1", title: "Discussing the weather", icon: "⛅",
    context: "Chatting with a colleague before a meeting",
    words: [
      { viet: "Hôm nay", eng: "Today" },
      { viet: "trời", eng: "sky / weather" },
      { viet: "nóng", eng: "hot" },
      { viet: "quá trời,", eng: "extremely (Southern)" },
      { viet: "mình", eng: "we / I (informal)" },
      { viet: "ra ngoài", eng: "go outside" },
      { viet: "là", eng: "and / then" },
      { viet: "đổ mồ hôi", eng: "sweat profusely" },
      { viet: "liền!", eng: "immediately!" },
    ],
    tips: ["'Quá trời' = Southern intensifier (extremely)", "'Mình' = informal we/I used between friends", "'Liền' at end = right away / immediately"],
  },
  {
    id: 6, level: "B1", title: "Giving an opinion at work", icon: "📊",
    context: "Team meeting about a new project proposal",
    words: [
      { viet: "Theo", eng: "According to" },
      { viet: "quan điểm", eng: "viewpoint / perspective" },
      { viet: "của tôi,", eng: "of mine" },
      { viet: "chúng ta", eng: "we (inclusive)" },
      { viet: "nên", eng: "should" },
      { viet: "thử", eng: "try" },
      { viet: "phương án", eng: "option / approach" },
      { viet: "này", eng: "this" },
      { viet: "trước.", eng: "first." },
    ],
    tips: ["'Theo quan điểm của tôi' = In my opinion (formal)", "'Chúng ta' includes the listener — builds rapport", "This is B1 register — confident and professional"],
  },
  {
    id: 7, level: "B2", title: "Making a proposal", icon: "🤝",
    context: "Business negotiation meeting with a Vietnamese partner",
    words: [
      { viet: "Tôi", eng: "I" },
      { viet: "đề nghị", eng: "propose / suggest" },
      { viet: "chúng ta", eng: "we" },
      { viet: "tìm", eng: "find" },
      { viet: "giải pháp", eng: "solution" },
      { viet: "hai bên", eng: "both sides" },
      { viet: "cùng", eng: "together / mutually" },
      { viet: "có lợi.", eng: "beneficial." },
    ],
    tips: ["'Đề nghị' = formal proposal — shows leadership", "'Hai bên cùng có lợi' = win-win — magic phrase in VN business", "Always soften with a smile and 'nhỉ?' at the end"],
  },
  {
    id: 8, level: "B2", title: "Discussing a social issue", icon: "🏙️",
    context: "Conversation with a Vietnamese friend about city life",
    words: [
      { viet: "Đô thị hóa", eng: "Urbanisation" },
      { viet: "đang", eng: "is currently" },
      { viet: "tạo ra", eng: "creating" },
      { viet: "cả", eng: "both" },
      { viet: "thách thức", eng: "challenges" },
      { viet: "lẫn", eng: "and also" },
      { viet: "cơ hội", eng: "opportunities" },
      { viet: "cho", eng: "for" },
      { viet: "thành phố.", eng: "the city." },
    ],
    tips: ["'Cả... lẫn...' = both... and... (academic register)", "'Tạo ra' = to create / generate", "This B2 sentence works in formal conversations or writing"],
  },
];

export default function ListeningSimulator() {
  const [selected, setSelected] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentWord, setCurrentWord] = useState(-1);
  const [speed, setSpeed] = useState(700);
  const [filterLevel, setFilterLevel] = useState("All");
  const intervalRef = useRef(null);

  const filtered = filterLevel === "All" ? LISTENING_TRACKS : LISTENING_TRACKS.filter(t => t.level === filterLevel);

  const track = selected !== null ? LISTENING_TRACKS[selected] : null;

  const stopPlayback = () => {
    clearInterval(intervalRef.current);
    setIsPlaying(false);
  };

  const startPlayback = () => {
    setCurrentWord(0);
    setIsPlaying(true);
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx++;
      if (idx >= track.words.length) {
        clearInterval(intervalRef.current);
        setIsPlaying(false);
        setCurrentWord(-1);
      } else {
        setCurrentWord(idx);
      }
    }, speed);
  };

  const resetPlayback = () => {
    stopPlayback();
    setCurrentWord(-1);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  if (selected !== null && track) {
    return (
      <div className="space-y-5">
        <button onClick={() => { resetPlayback(); setSelected(null); }} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700">
          <ChevronRight size={16} className="rotate-180" /> Back to tracks
        </button>

        <div className="rounded-2xl p-4 text-white" style={{ backgroundColor: getLevelColor(track.level) }}>
          <div className="text-2xl mb-1">{track.icon}</div>
          <div className="font-bold text-lg">{track.title}</div>
          <div className="text-sm opacity-80 mt-1">📍 {track.context}</div>
          <span className="inline-block mt-2 text-xs font-bold px-2 py-0.5 rounded-full bg-white bg-opacity-20">{track.level}</span>
        </div>

        {/* Word display */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm min-h-32">
          <div className="text-xs text-slate-400 mb-4 font-medium text-center">Word-by-word playback</div>
          <div className="flex flex-wrap gap-2 justify-center">
            {track.words.map((w, i) => (
              <div key={i} className={`transition-all duration-200 rounded-xl px-3 py-2 text-center ${
                i === currentWord
                  ? "bg-teal-500 text-white scale-110 shadow-md"
                  : i < currentWord
                  ? "bg-teal-100 text-teal-700"
                  : "bg-slate-100 text-slate-500"
              }`}>
                <div className={`font-bold text-sm ${i === currentWord ? "text-white" : ""}`}>{w.viet}</div>
                <div className={`text-xs mt-0.5 ${i === currentWord ? "text-teal-100" : "text-slate-400"}`}>{w.eng}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-4">
          <div className="flex items-center justify-center gap-3">
            <button onClick={resetPlayback} className="p-3 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors">
              <RotateCcw size={16} className="text-slate-600" />
            </button>
            <button
              onClick={isPlaying ? stopPlayback : startPlayback}
              className="px-8 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors flex items-center gap-2">
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              {isPlaying ? "Pause" : currentWord >= 0 ? "Resume" : "Play"}
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Speed</span>
              <span>{speed >= 900 ? "Slow" : speed >= 600 ? "Normal" : "Fast"}</span>
            </div>
            <input type="range" min="300" max="1100" step="200" value={speed}
              onChange={e => { setSpeed(Number(e.target.value)); if (isPlaying) { stopPlayback(); } }}
              className="w-full accent-teal-600" />
            <div className="flex justify-between text-xs text-slate-400">
              <span>Fast</span><span>Slow</span>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 space-y-2">
          <div className="text-xs font-bold text-amber-700 mb-2">💡 Language notes</div>
          {track.tips.map((tip, i) => (
            <div key={i} className="text-sm text-amber-800 flex items-start gap-2">
              <span className="shrink-0">•</span><span>{tip}</span>
            </div>
          ))}
        </div>

        {/* Full sentence */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
          <div className="text-xs font-bold text-slate-500 mb-2">Full sentence</div>
          <div className="font-bold text-slate-800 text-base">{track.words.map(w => w.viet).join(" ")}</div>
          <div className="text-slate-500 text-sm mt-1 italic">{track.words.map(w => w.eng).join(" ")}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-4 text-white">
        <h2 className="font-bold text-lg mb-1">🔊 Listening Simulator</h2>
        <p className="text-slate-300 text-sm">Watch sentences play out word by word. Train your ear to process Vietnamese at speed.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {["All", "A0", "A1", "B1", "B2"].map(l => (
          <button key={l} onClick={() => setFilterLevel(l)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterLevel === l ? "text-white" : "bg-white border border-slate-200 text-slate-600"}`}
            style={filterLevel === l ? { backgroundColor: l === "All" ? "#37474F" : getLevelColor(l) } : {}}>
            {l}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((track, i) => (
          <button key={track.id} onClick={() => { setSelected(LISTENING_TRACKS.indexOf(track)); resetPlayback(); }}
            className="w-full bg-white border border-slate-100 rounded-2xl p-4 text-left hover:border-slate-200 hover:shadow-sm transition-all">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                style={{ backgroundColor: getLevelBg(track.level) }}>{track.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-slate-800 text-sm">{track.title}</div>
                <div className="text-slate-500 text-xs mt-0.5 truncate">📍 {track.context}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ backgroundColor: getLevelBg(track.level), color: getLevelColor(track.level) }}>{track.level}</span>
                  <span className="text-xs text-slate-400 flex items-center gap-1"><Volume2 size={10} /> {track.words.length} words</span>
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
