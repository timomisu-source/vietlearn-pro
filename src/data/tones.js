// ─────────────────────────────────────────────────────────────────────────────
// tones.js — The 6 Vietnamese tones
//
// HOW TO EDIT:
//   - path: SVG path string for the pitch curve (viewBox 0 0 300 150)
//   - tip: memory aid / pronunciation hint
//   - southernNote: dialect-specific note for Southern Vietnamese learners
// ─────────────────────────────────────────────────────────────────────────────

export const TONES = [
  {
    name: "Ngang",
    diacritic: "a",
    number: "1",
    description: "Flat, mid-level tone. Calm and steady like a resting heartbeat.",
    color: "#4F7942",
    lightColor: "#E8F5E4",
    path: "M 30 80 L 270 80",
    tip: "Say 'ah' at the doctor's — hold it perfectly flat and steady.",
    southernNote: "Same in both Northern and Southern dialects.",
  },
  {
    name: "Sắc",
    diacritic: "á",
    number: "2",
    description: "Rising tone. Sharply goes up — like surprise or a rising question.",
    color: "#E8A838",
    lightColor: "#FEF3DC",
    path: "M 30 115 Q 150 65 270 20",
    tip: "Like saying 'what?' going up — pitch rises fast and sharp.",
    southernNote: "Same in both dialects.",
  },
  {
    name: "Huyền",
    diacritic: "à",
    number: "3",
    description: "Low falling tone. Drops down slowly and heavily.",
    color: "#5B8DB8",
    lightColor: "#E3EEF7",
    path: "M 30 45 Q 150 90 270 125",
    tip: "Like a disappointed 'oh…' — let the pitch fall and trail away.",
    southernNote: "Same in both dialects.",
  },
  {
    name: "Hỏi",
    diacritic: "ả",
    number: "4",
    description: "Dipping tone. Falls then rises, like a skeptical question.",
    color: "#9B59B6",
    lightColor: "#F5EEF8",
    path: "M 30 55 Q 100 120 175 105 Q 230 90 270 55",
    tip: "Like 'reeeally?' — dips in the middle then comes back up.",
    southernNote: "⚠️ In Southern VN, Hỏi and Ngã often merge — both sound like a low dip. Don't stress about distinguishing them!",
  },
  {
    name: "Ngã",
    diacritic: "ã",
    number: "5",
    description: "Rising broken tone. Goes up with a glottal creak mid-way.",
    color: "#E74C3C",
    lightColor: "#FDEDEC",
    path: "M 30 90 Q 100 55 150 48 L 155 62 Q 200 45 270 18",
    tip: "Rising but voice cracks mid-way — like a voice break when excited.",
    southernNote: "⚠️ In Southern VN, Ngã sounds like Hỏi — both are a low dip. One less distinction to worry about!",
  },
  {
    name: "Nặng",
    diacritic: "ạ",
    number: "6",
    description: "Low, heavy falling tone. Short, abrupt, cut off at the end.",
    color: "#7F8C8D",
    lightColor: "#F2F3F4",
    path: "M 30 38 Q 120 95 205 128 L 208 140",
    tip: "Heavy drop then abruptly cut — like a door slamming shut.",
    southernNote: "Same in both dialects — heavy and low.",
  },
];
