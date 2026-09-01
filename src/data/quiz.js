// ─────────────────────────────────────────────────────────────────────────────
// quiz.js — All quiz questions
//
// HOW TO ADD A QUESTION:
//   Copy any object below and add it to the array.
//   Fields:
//     level   — "A0", "A1", or "A2"
//     type    — "mc" (multiple choice), "fill" (fill in blank), "match" (match meaning)
//     q       — The question text
//     options — Array of exactly 4 answer strings
//     answer  — Must exactly match one of the options strings
//
// TIPS:
//   - Keep options short (under ~40 chars each) so they fit on mobile
//   - Make wrong answers plausible (common mistakes), not obviously wrong
//   - "fill" questions work best for grammar particles and verb tenses
//   - "match" questions work best for idioms and set phrases
// ─────────────────────────────────────────────────────────────────────────────

export const QUIZ_BANK = [

  // ── A0: SURVIVAL ──────────────────────────────────────────────────────────
  {
    level: "A0", type: "mc",
    q: "What does 'Xin chào' mean?",
    options: ["Goodbye", "Thank you", "Hello", "Sorry"],
    answer: "Hello",
  },
  {
    level: "A0", type: "mc",
    q: "How do you say 'thank you' in Vietnamese?",
    options: ["Xin lỗi", "Không có gì", "Cảm ơn", "Được"],
    answer: "Cảm ơn",
  },
  {
    level: "A0", type: "fill",
    q: "Complete: 'Tôi ___ là Minh.' (My name is Minh)",
    options: ["có", "là", "ở", "đi"],
    answer: "là",
  },
  {
    level: "A0", type: "mc",
    q: "Which phrase means 'How much is it?'",
    options: ["Ở đâu?", "Bao nhiêu tiền?", "Cái gì?", "Khi nào?"],
    answer: "Bao nhiêu tiền?",
  },
  {
    level: "A0", type: "mc",
    q: "'Không sao' means:",
    options: ["I don't know", "No worries", "Not correct", "No water"],
    answer: "No worries",
  },
  {
    level: "A0", type: "match",
    q: "'Đi thẳng' means:",
    options: ["Turn left", "Stop here", "Go straight", "Turn right"],
    answer: "Go straight",
  },
  {
    level: "A0", type: "mc",
    q: "'Dừng lại ở đây' is used to:",
    options: ["Order food", "Ask directions", "Tell driver to stop", "Greet someone"],
    answer: "Tell driver to stop",
  },
  {
    level: "A0", type: "mc",
    q: "'Tôi bị lạc' means:",
    options: ["I am hungry", "I am lost", "I am tired", "I am sick"],
    answer: "I am lost",
  },
  {
    level: "A0", type: "fill",
    q: "The tone 'á' (with rising accent) is called:",
    options: ["Ngang (flat)", "Sắc (rising)", "Huyền (falling)", "Nặng (heavy)"],
    answer: "Sắc (rising)",
  },
  {
    level: "A0", type: "mc",
    q: "'Cho tôi ___' is primarily used to:",
    options: ["Ask a question", "Order something", "Say goodbye", "Count numbers"],
    answer: "Order something",
  },
  {
    level: "A0", type: "mc",
    q: "How do you say 'I am from England'?",
    options: ["Tôi ở Anh", "Tôi là người Anh", "Tôi từ Anh", "Tôi có Anh"],
    answer: "Tôi là người Anh",
  },
  {
    level: "A0", type: "fill",
    q: "Complete: 'Cà phê ___ đá' (iced coffee with milk)",
    options: ["sữa", "đường", "nước", "trà"],
    answer: "sữa",
  },
  {
    level: "A0", type: "mc",
    q: "What does 'Ngon lắm!' mean?",
    options: ["Too expensive!", "Very delicious!", "Not spicy!", "More please!"],
    answer: "Very delicious!",
  },
  {
    level: "A0", type: "match",
    q: "'Kẹt xe' means:",
    options: ["Run out of petrol", "Traffic jam", "Wrong turn", "Car park"],
    answer: "Traffic jam",
  },
  {
    level: "A0", type: "mc",
    q: "Which is the correct way to say 'Monday'?",
    options: ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Sáu"],
    answer: "Thứ Hai",
  },

  // ── A1: BASICS ────────────────────────────────────────────────────────────
  {
    level: "A1", type: "mc",
    q: "Which particle means an action is happening RIGHT NOW?",
    options: ["Đã", "Sẽ", "Đang", "Sắp"],
    answer: "Đang",
  },
  {
    level: "A1", type: "fill",
    q: "Complete: 'Nếu ___ mưa, tôi không đi.' (If it rains...)",
    options: ["trời", "tôi", "bạn", "hôm"],
    answer: "trời",
  },
  {
    level: "A1", type: "mc",
    q: "'Bận' means:",
    options: ["Bored", "Busy", "Beautiful", "Broken"],
    answer: "Busy",
  },
  {
    level: "A1", type: "match",
    q: "'Vừa' is used to say:",
    options: ["Will do something", "Just did something", "Doing right now", "Always do"],
    answer: "Just did something",
  },
  {
    level: "A1", type: "mc",
    q: "In Vietnamese, adjectives go:",
    options: ["Before the noun", "After the noun", "Start of sentence", "After the verb always"],
    answer: "After the noun",
  },
  {
    level: "A1", type: "fill",
    q: "Complete: 'Tôi ___ ăn phở.' (I want to eat pho)",
    options: ["muốn", "đang", "sẽ", "đã"],
    answer: "muốn",
  },
  {
    level: "A1", type: "mc",
    q: "How do you say 'yesterday' in Vietnamese?",
    options: ["Hôm nay", "Ngày mai", "Hôm qua", "Tuần trước"],
    answer: "Hôm qua",
  },
  {
    level: "A1", type: "mc",
    q: "'Anh ơi' is used to:",
    options: ["Greet a close friend", "Call an older man's attention", "Say goodbye formally", "Order food politely"],
    answer: "Call an older man's attention",
  },
  {
    level: "A1", type: "match",
    q: "'Chưa' means:",
    options: ["Already done", "Not yet", "Just now", "Never"],
    answer: "Not yet",
  },
  {
    level: "A1", type: "fill",
    q: "Complete: 'Buổi ___ uống cà phê.' (Morning coffee)",
    options: ["sáng", "chiều", "tối", "đêm"],
    answer: "sáng",
  },
  {
    level: "A1", type: "mc",
    q: "What does 'Bạn có khỏe không?' mean?",
    options: ["Do you eat?", "Are you well?", "Do you work?", "Are you busy?"],
    answer: "Are you well?",
  },
  {
    level: "A1", type: "mc",
    q: "Which particle adds respect when speaking to elders?",
    options: ["Nhé", "Ạ", "Đó", "Nè"],
    answer: "Ạ",
  },
  {
    level: "A1", type: "fill",
    q: "Complete: 'Tôi ___ đến rồi.' (I have already arrived.)",
    options: ["đã", "đang", "sẽ", "chưa"],
    answer: "đã",
  },
  {
    level: "A1", type: "mc",
    q: "'Ba' in Southern Vietnamese means:",
    options: ["Three", "Father", "Both Three AND Father", "Neither"],
    answer: "Both Three AND Father",
  },
  {
    level: "A1", type: "match",
    q: "The Southern particle 'nè' is used to:",
    options: ["End a request politely", "Show something / get attention", "Express sadness", "Confirm a plan"],
    answer: "Show something / get attention",
  },
  {
    level: "A1", type: "mc",
    q: "'Rẽ trái' means:",
    options: ["Go straight", "Stop here", "Turn left", "Turn right"],
    answer: "Turn left",
  },

  // ── A2: CONVERSATION ──────────────────────────────────────────────────────
  {
    level: "A2", type: "mc",
    q: "'Theo tôi' is used to express:",
    options: ["A command", "My opinion", "A question", "A greeting"],
    answer: "My opinion",
  },
  {
    level: "A2", type: "fill",
    q: "Complete: 'Tôi ___ đến VN được 6 tháng.' (I have been in VN 6 months)",
    options: ["đã", "đang", "sẽ", "vừa"],
    answer: "đã",
  },
  {
    level: "A2", type: "mc",
    q: "'Tóm lại' means:",
    options: ["In summary", "On the other hand", "As a result", "First of all"],
    answer: "In summary",
  },
  {
    level: "A2", type: "mc",
    q: "'Chuyên nghiệp' means:",
    options: ["Specialized field", "Professional", "Expert advice", "Company policy"],
    answer: "Professional",
  },
  {
    level: "A2", type: "fill",
    q: "Complete: 'Hợp ___ sẽ ký ngày mai.' (The contract will be signed tomorrow)",
    options: ["đồng", "lý", "tác", "nhất"],
    answer: "đồng",
  },
  {
    level: "A2", type: "mc",
    q: "'Lì xì' is associated with:",
    options: ["Mid-Autumn Festival", "Tết Nguyên Đán", "National Day", "Women's Day"],
    answer: "Tết Nguyên Đán",
  },
  {
    level: "A2", type: "mc",
    q: "'Mặt khác' means:",
    options: ["On the other hand", "Most importantly", "In addition", "Therefore"],
    answer: "On the other hand",
  },
  {
    level: "A2", type: "fill",
    q: "Complete: '___ tôi, đây là ý kiến tốt.' (In my opinion this is a good idea)",
    options: ["Theo", "Vì", "Nhưng", "Nếu"],
    answer: "Theo",
  },
  {
    level: "A2", type: "mc",
    q: "'Visa / Giấy phép lao động' means:",
    options: ["Passport / ID card", "Visa / Work permit", "Insurance / Contract", "Bank / Account"],
    answer: "Visa / Work permit",
  },
  {
    level: "A2", type: "match",
    q: "'Trân trọng' at the end of a Vietnamese email means:",
    options: ["Best wishes", "Sincerely / Respectfully", "Looking forward", "Thank you very much"],
    answer: "Sincerely / Respectfully",
  },
  {
    level: "A2", type: "mc",
    q: "To paraphrase a word you don't know, use:",
    options: ["Tôi không biết", "Cái dùng để ___ đó", "Xin lỗi bạn", "Thôi được rồi"],
    answer: "Cái dùng để ___ đó",
  },
  {
    level: "A2", type: "fill",
    q: "Complete: 'Mặc ___ đắt nhưng tôi vẫn mua.' (Although expensive I still bought it)",
    options: ["dù", "khi", "vì", "nếu"],
    answer: "dù",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ADD NEW QUESTIONS BELOW THIS LINE
  // ─────────────────────────────────────────────────────────────────────────
];
