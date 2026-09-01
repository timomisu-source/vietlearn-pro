// ─────────────────────────────────────────────────────────────────────────────
// conversations.js — Real-life dialogue scenarios
//
// HOW TO ADD A SCENARIO:
//   Copy any object below and add it to the array.
//   Fields:
//     id       — Next integer (5, 6, 7...)
//     title    — Short scene title
//     level    — "A0", "A1", or "A2"
//     icon     — An emoji that represents the scene
//     context  — 1-2 sentences describing the situation
//     exchanges — Array of dialogue turns (see below)
//
// EXCHANGE FIELDS:
//     speaker  — Either "You" or the other person's role (e.g. "Owner", "Colleague")
//     viet     — Vietnamese line
//     eng      — English translation
//     note     — (optional) Cultural note, grammar tip, or strategy hint
//
// TIPS FOR GOOD SCENARIOS:
//   - Keep exchanges to 5-8 turns so it's digestible
//   - The "You" lines are the most important — make them practical and reusable
//   - Add notes to explain cultural context, not just grammar
//   - Use real HCM City situations that the learner will actually encounter
// ─────────────────────────────────────────────────────────────────────────────

export const CONVERSATION_SCENARIOS = [
  {
    id: 1,
    title: "At a Phở Restaurant",
    level: "A0",
    icon: "🍜",
    context: "You just sat down at a local quán phở in HCM City. The owner approaches.",
    exchanges: [
      {
        speaker: "Owner",
        viet: "Ăn gì không em?",
        eng: "What would you like to eat?",
        note: "'Em' = owner is older, treating you as the younger person",
      },
      {
        speaker: "You",
        viet: "Cho tôi một tô phở bò tái.",
        eng: "Give me one bowl of rare beef pho.",
        note: "Point at menu if needed — 'cái này' (this one) also works perfectly",
      },
      {
        speaker: "Owner",
        viet: "Có uống gì không?",
        eng: "Anything to drink?",
        note: "",
      },
      {
        speaker: "You",
        viet: "Dạ, cho tôi một ly trà đá.",
        eng: "Yes, give me one iced tea.",
        note: "'Dạ' shows respect to older owner — use it consistently here",
      },
      {
        speaker: "Owner",
        viet: "Một chút nha!",
        eng: "Just a moment!",
        note: "'Nha' = casual softener, like 'OK?' — very Southern",
      },
      {
        speaker: "You",
        viet: "Chị ơi, tính tiền giúp tôi!",
        eng: "Excuse me, could you get my bill!",
        note: "Use 'chị ơi' for female staff. 'Anh ơi' for male staff.",
      },
    ],
  },

  {
    id: 2,
    title: "In a Grab Taxi",
    level: "A0",
    icon: "🚗",
    context: "Your Grab driver calls you to confirm the pickup location.",
    exchanges: [
      {
        speaker: "Driver",
        viet: "Em ơi, anh đang ở đâu vậy?",
        eng: "Hey, where are you right now?",
        note: "Driver calls you 'em' (younger) — respond with 'dạ' to be polite",
      },
      {
        speaker: "You",
        viet: "Dạ, tôi đứng trước cổng màu xanh.",
        eng: "I'm standing in front of the blue gate.",
        note: "Or just say your landmark — landmark navigation is common in VN",
      },
      {
        speaker: "Driver",
        viet: "Ok em, anh đến ngay!",
        eng: "OK, I'll be there right away!",
        note: "",
      },
      {
        speaker: "You",
        viet: "Anh ơi, cho tôi đến địa chỉ này.",
        eng: "Please take me to this address.",
        note: "Show your phone with the address — works every time",
      },
      {
        speaker: "Driver",
        viet: "Được, mình đi thôi!",
        eng: "Sure, let's go!",
        note: "'Mình' = informal we/I in Southern Vietnamese",
      },
      {
        speaker: "You",
        viet: "Anh ơi, dừng lại ở đây được không?",
        eng: "Can you stop here please?",
        note: "Adding 'được không?' makes any request more polite",
      },
    ],
  },

  {
    id: 3,
    title: "First Day at the Office",
    level: "A1",
    icon: "💼",
    context: "You're meeting your Vietnamese colleagues for the first time at work.",
    exchanges: [
      {
        speaker: "Colleague",
        viet: "Chào anh/chị! Anh/chị là người mới phải không?",
        eng: "Hello! You're the new person, right?",
        note: "Use anh for male speaker, chị for female speaker",
      },
      {
        speaker: "You",
        viet: "Dạ đúng! Tôi tên là ___, rất vui được gặp bạn.",
        eng: "Yes! My name is ___, very happy to meet you.",
        note: "Fill in your name — keep it simple and warm",
      },
      {
        speaker: "Colleague",
        viet: "Anh/Chị người nước nào vậy?",
        eng: "Which country are you from?",
        note: "",
      },
      {
        speaker: "You",
        viet: "Tôi là người Anh, nhưng tôi đã sống ở Việt Nam một năm rồi.",
        eng: "I'm British, but I've lived in Vietnam for a year.",
        note: "Mentioning how long you've been here shows commitment — people warm up to this",
      },
      {
        speaker: "Colleague",
        viet: "Tiếng Việt của anh/chị giỏi quá!",
        eng: "Your Vietnamese is so good!",
        note: "This compliment is automatic — Vietnamese people are very encouraging",
      },
      {
        speaker: "You",
        viet: "Dạ, cảm ơn! Tôi vẫn đang học, còn nhiều thiếu sót lắm.",
        eng: "Thank you! I'm still learning, there are many shortcomings.",
        note: "Humility is key — deflecting the compliment makes a great impression in VN culture",
      },
    ],
  },

  {
    id: 4,
    title: "At Bến Thành Market",
    level: "A1",
    icon: "🛍️",
    context: "You're browsing a fabric stall at the famous HCM City market.",
    exchanges: [
      {
        speaker: "Vendor",
        viet: "Ơi anh/chị, vào xem hàng đi!",
        eng: "Hey, come in and look at the goods!",
        note: "Classic market greeting — feel free to look without buying",
      },
      {
        speaker: "You",
        viet: "Cái áo này bao nhiêu tiền?",
        eng: "How much is this shirt?",
        note: "",
      },
      {
        speaker: "Vendor",
        viet: "Hai trăm nghìn em ơi!",
        eng: "200,000 dong!",
        note: "This is the opening price — bargaining is expected and fun",
      },
      {
        speaker: "You",
        viet: "Đắt quá! Bớt còn một trăm năm mươi được không?",
        eng: "Too expensive! Can you lower to 150,000?",
        note: "Start 25-30% below asking price — it's part of the game",
      },
      {
        speaker: "Vendor",
        viet: "Thôi được, một trăm tám cho anh/chị nha!",
        eng: "OK fine, 180,000 for you!",
        note: "'Thôi được' = OK fine — sign that they'll accept around this price",
      },
      {
        speaker: "You",
        viet: "Được rồi. Tôi lấy hai cái.",
        eng: "OK. I'll take two.",
        note: "Buying multiple items often gets a better deal — try it!",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ADD NEW SCENARIOS BELOW THIS LINE
  // ─────────────────────────────────────────────────────────────────────────

  // TEMPLATE — copy and fill in:
  // {
  //   id: 5,
  //   title: "Your Scene Title",
  //   level: "A0",   // A0, A1, or A2
  //   icon: "🏪",
  //   context: "Describe the situation in 1-2 sentences.",
  //   exchanges: [
  //     {
  //       speaker: "Other Person Role",
  //       viet: "Vietnamese line",
  //       eng: "English translation",
  //       note: "Optional tip or cultural note",
  //     },
  //     {
  //       speaker: "You",
  //       viet: "Your Vietnamese response",
  //       eng: "English translation",
  //       note: "Optional tip",
  //     },
  //   ],
  // },
];
