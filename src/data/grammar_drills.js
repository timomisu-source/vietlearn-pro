// ─────────────────────────────────────────────────────────────────────────────
// grammar_drills.js — Pattern-based grammar exercises
//
// HOW TO ADD A DRILL:
//   type: "reorder" — drag words into correct order
//   type: "transform" — change a sentence using a given structure
//   type: "fill" — fill in the correct particle/word
//   type: "build" — build a sentence from components
// ─────────────────────────────────────────────────────────────────────────────

export const GRAMMAR_DRILLS = [

  // ── TENSE MARKERS ────────────────────────────────────────────────────────
  {
    id: 1, level: "A1", category: "Tense Markers",
    type: "fill",
    instruction: "Choose the correct tense marker",
    sentence: "Tôi ___ ăn phở rồi. (I have already eaten pho.)",
    options: ["sẽ", "đã", "đang", "sắp"],
    answer: "đã",
    explanation: "'Đã' marks a completed past action. 'Rồi' at the end reinforces it's done.",
  },
  {
    id: 2, level: "A1", category: "Tense Markers",
    type: "fill",
    instruction: "Choose the correct tense marker",
    sentence: "Cô ấy ___ nấu ăn trong bếp. (She is currently cooking in the kitchen.)",
    options: ["đã", "sẽ", "đang", "vừa"],
    answer: "đang",
    explanation: "'Đang' marks an action happening right now — like '-ing' in English.",
  },
  {
    id: 3, level: "A1", category: "Tense Markers",
    type: "fill",
    instruction: "Choose the correct tense marker",
    sentence: "Chúng tôi ___ đến Đà Lạt vào tuần sau. (We will go to Da Lat next week.)",
    options: ["đang", "đã", "sẽ", "vừa"],
    answer: "sẽ",
    explanation: "'Sẽ' marks future actions.",
  },
  {
    id: 4, level: "A1", category: "Tense Markers",
    type: "fill",
    instruction: "Choose the correct tense marker",
    sentence: "Anh ấy ___ về đến nhà. Gọi điện đi! (He just got home. Call him!)",
    options: ["sắp", "vừa", "đang", "sẽ"],
    answer: "vừa",
    explanation: "'Vừa' means 'just' — recently completed action.",
  },
  {
    id: 5, level: "A1", category: "Tense Markers",
    type: "fill",
    instruction: "Choose the correct tense marker",
    sentence: "Trời ___ mưa rồi, mang ô đi! (It's about to rain, bring an umbrella!)",
    options: ["đã", "đang", "sắp", "vừa"],
    answer: "sắp",
    explanation: "'Sắp' means 'about to' — imminent future action.",
  },

  // ── PASSIVE VOICE ─────────────────────────────────────────────────────────
  {
    id: 6, level: "B1", category: "Được / Bị (Passive)",
    type: "fill",
    instruction: "Choose 'được' (positive) or 'bị' (negative)",
    sentence: "Anh ấy ___ thăng chức lên giám đốc. (He was promoted to director.)",
    options: ["được", "bị", "làm", "cho"],
    answer: "được",
    explanation: "Promotion is a positive outcome → 'được'. Rule: positive result = được, negative = bị.",
  },
  {
    id: 7, level: "B1", category: "Được / Bị (Passive)",
    type: "fill",
    instruction: "Choose 'được' (positive) or 'bị' (negative)",
    sentence: "Chiếc điện thoại của tôi ___ mất ở chợ. (My phone was lost at the market.)",
    options: ["được", "bị", "làm", "khiến"],
    answer: "bị",
    explanation: "Losing a phone is negative → 'bị'. This is the most common passive error for English speakers.",
  },
  {
    id: 8, level: "B1", category: "Được / Bị (Passive)",
    type: "fill",
    instruction: "Choose 'được' (positive) or 'bị' (negative)",
    sentence: "Bài thơ này ___ viết bởi Nguyễn Du. (This poem was written by Nguyen Du.)",
    options: ["bị", "được", "làm cho", "khiến"],
    answer: "được",
    explanation: "Being authored by a great poet is neutral-to-positive → 'được'. For historical/neutral facts, 'được' is usually preferred.",
  },
  {
    id: 9, level: "B1", category: "Được / Bị (Passive)",
    type: "fill",
    instruction: "Choose 'được' (positive) or 'bị' (negative)",
    sentence: "Dự án ___ trì hoãn vì thời tiết xấu. (The project was delayed due to bad weather.)",
    options: ["được", "bị", "làm", "cho"],
    answer: "bị",
    explanation: "Delay is a negative outcome → 'bị trì hoãn'.",
  },

  // ── CONDITIONALS ──────────────────────────────────────────────────────────
  {
    id: 10, level: "B1", category: "Conditionals",
    type: "fill",
    instruction: "Choose the correct conditional word",
    sentence: "___ trời không mưa, chúng ta sẽ đi picnic. (If it doesn't rain, we'll go for a picnic.)",
    options: ["Giả sử", "Nếu", "Giá mà", "Trừ khi"],
    answer: "Nếu",
    explanation: "'Nếu' = basic real conditional (if). 'Giả sử' = hypothetical, 'Giá mà' = regret.",
  },
  {
    id: 11, level: "B1", category: "Conditionals",
    type: "fill",
    instruction: "Choose the correct conditional word",
    sentence: "___ tôi giàu hơn, tôi sẽ mua ngôi nhà đó. (If only I were richer, I would buy that house.)",
    options: ["Nếu", "Giả sử", "Giá mà", "Miễn là"],
    answer: "Giá mà",
    explanation: "'Giá mà' expresses a wish or regret — implying the condition is currently not true.",
  },
  {
    id: 12, level: "B1", category: "Conditionals",
    type: "fill",
    instruction: "Choose the correct conditional word",
    sentence: "Tôi sẽ đồng ý ___ bạn đảm bảo chất lượng. (I'll agree as long as you guarantee quality.)",
    options: ["nếu", "miễn là", "giá mà", "trừ khi"],
    answer: "miễn là",
    explanation: "'Miễn là' = 'as long as' — sets the condition for agreement.",
  },

  // ── CORRELATIVE CONJUNCTIONS ──────────────────────────────────────────────
  {
    id: 13, level: "B2", category: "Advanced Grammar",
    type: "fill",
    instruction: "Choose the correct structure",
    sentence: "___ học nhiều, ___ thấy mình còn ít biết. (The more I study, the more I realize how little I know.)",
    options: ["Nếu / thì", "Càng / càng", "Vừa / vừa", "Dù / vẫn"],
    answer: "Càng / càng",
    explanation: "'Càng... càng...' = 'the more... the more...' — a key B2 structure showing proportional relationship.",
  },
  {
    id: 14, level: "B2", category: "Advanced Grammar",
    type: "fill",
    instruction: "Choose the correct structure",
    sentence: "Anh ấy ___ thông minh ___ chăm chỉ. (He is both smart and hardworking.)",
    options: ["không / mà", "vừa / vừa", "càng / càng", "nếu / thì"],
    answer: "vừa / vừa",
    explanation: "'Vừa... vừa...' = 'both... and...' or 'simultaneously...' — expresses two simultaneous qualities.",
  },
  {
    id: 15, level: "B2", category: "Advanced Grammar",
    type: "fill",
    instruction: "Choose the correct structure",
    sentence: "Anh ấy ___ giỏi ___ còn rất khiêm tốn. (He is not only talented but also very humble.)",
    options: ["vừa / vừa", "càng / càng", "không những / mà còn", "dù / vẫn"],
    answer: "không những / mà còn",
    explanation: "'Không những... mà còn...' = 'not only... but also...' — adds emphasis and contrast.",
  },
  {
    id: 16, level: "B2", category: "Advanced Grammar",
    type: "fill",
    instruction: "Choose the correct structure",
    sentence: "___ khó khăn đến đâu, tôi ___ không bỏ cuộc. (No matter how difficult, I still won't give up.)",
    options: ["Nếu / sẽ", "Dù / vẫn", "Càng / càng", "Vừa / vừa"],
    answer: "Dù / vẫn",
    explanation: "'Dù... vẫn...' = 'even though / no matter... still...' — shows persistence despite obstacles.",
  },

  // ── REPORTED SPEECH ────────────────────────────────────────────────────────
  {
    id: 17, level: "B1", category: "Reported Speech",
    type: "fill",
    instruction: "Choose the correct reporting verb phrase",
    sentence: "Sếp ___ chúng tôi nộp báo cáo trước thứ Sáu. (The boss told us to submit the report before Friday.)",
    options: ["hỏi rằng", "nói với", "yêu cầu", "cho biết"],
    answer: "yêu cầu",
    explanation: "'Yêu cầu' = to request/require — used for instructions or demands from authority.",
  },
  {
    id: 18, level: "B1", category: "Reported Speech",
    type: "fill",
    instruction: "Choose the correct reporting verb phrase",
    sentence: "Bà ấy ___ tôi nên nghỉ ngơi nhiều hơn. (She advised me to rest more.)",
    options: ["yêu cầu", "hỏi", "khuyên", "bảo rằng"],
    answer: "khuyên",
    explanation: "'Khuyên' = to advise — softer than 'yêu cầu', implies suggestion not command.",
  },

  // ── WORD ORDER ─────────────────────────────────────────────────────────────
  {
    id: 19, level: "A1", category: "Word Order",
    type: "fill",
    instruction: "Where does the adjective go in Vietnamese?",
    sentence: "I want to say 'a beautiful house'. In Vietnamese, the adjective goes:",
    options: ["Before the noun: đẹp nhà", "After the noun: nhà đẹp", "Before the verb: đẹp có nhà", "At the start: Đẹp, tôi muốn nhà"],
    answer: "After the noun: nhà đẹp",
    explanation: "Vietnamese adjectives always follow nouns: 'nhà đẹp' (house beautiful = beautiful house).",
  },
  {
    id: 20, level: "A1", category: "Word Order",
    type: "fill",
    instruction: "Where does 'rất' (very) go relative to the adjective?",
    sentence: "To say 'very delicious', you say:",
    options: ["ngon rất", "rất ngon", "ngon lắm rất", "rất lắm ngon"],
    answer: "rất ngon",
    explanation: "'Rất' goes BEFORE the adjective. 'Lắm' and 'quá' go AFTER: 'ngon lắm', 'ngon quá'.",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ADD NEW DRILLS BELOW THIS LINE
  // ─────────────────────────────────────────────────────────────────────────
];
