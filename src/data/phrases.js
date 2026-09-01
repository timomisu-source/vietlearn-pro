// ─────────────────────────────────────────────────────────────────────────────
// phrases.js — Survival phrases with word-by-word breakdowns
//
// HOW TO ADD A PHRASE:
//   Copy any object below and add it to the array.
//   Fields:
//     viet       — Vietnamese phrase
//     eng        — English translation
//     breakdown  — Word-by-word explanation (very important for learners!)
//     category   — One of: Shopping, Communication, Directions, Emergency,
//                  Food, Daily Life, Health, Work, Greetings
//     difficulty — One of: A0, A1, A2
// ─────────────────────────────────────────────────────────────────────────────

export const PHRASES = [
  {
    viet: "Bao nhiêu tiền?",
    eng: "How much is it?",
    breakdown: "Bao nhiêu (how much) + tiền (money/price)",
    category: "Shopping",
    difficulty: "A0",
  },
  {
    viet: "Cho tôi một ly cà phê sữa đá",
    eng: "One iced coffee with milk please",
    breakdown: "Cho tôi (give me) + một ly (one glass) + cà phê (coffee) + sữa (milk) + đá (ice)",
    category: "Food",
    difficulty: "A0",
  },
  {
    viet: "Tôi không nói được tiếng Việt",
    eng: "I can't speak Vietnamese",
    breakdown: "Tôi (I) + không (not) + nói được (able to speak) + tiếng Việt (Vietnamese language)",
    category: "Communication",
    difficulty: "A0",
  },
  {
    viet: "Bạn có nói tiếng Anh không?",
    eng: "Do you speak English?",
    breakdown: "Bạn (you) + có...không (question frame) + nói (speak) + tiếng Anh (English language)",
    category: "Communication",
    difficulty: "A0",
  },
  {
    viet: "Phòng vệ sinh ở đâu?",
    eng: "Where is the bathroom?",
    breakdown: "Phòng vệ sinh (bathroom: phòng=room, vệ sinh=hygiene) + ở đâu (where is)",
    category: "Directions",
    difficulty: "A0",
  },
  {
    viet: "Không sao",
    eng: "No worries / It's OK",
    breakdown: "Không (not) + sao (matter/what) = 'no matter at all'",
    category: "Daily Life",
    difficulty: "A0",
  },
  {
    viet: "WiFi mật khẩu là gì?",
    eng: "What is the WiFi password?",
    breakdown: "WiFi + mật khẩu (password: mật=secret, khẩu=word) + là (is) + gì (what)",
    category: "Daily Life",
    difficulty: "A0",
  },
  {
    viet: "Tôi đang học tiếng Việt",
    eng: "I am learning Vietnamese",
    breakdown: "Tôi (I) + đang (progressive marker) + học (study/learn) + tiếng Việt (Vietnamese language)",
    category: "Communication",
    difficulty: "A0",
  },
  {
    viet: "Nhanh lên!",
    eng: "Hurry up!",
    breakdown: "Nhanh (fast) + lên (up/more) → 'more fast' = hurry!",
    category: "Daily Life",
    difficulty: "A0",
  },
  {
    viet: "Cho tôi đến địa chỉ này",
    eng: "Take me to this address",
    breakdown: "Cho tôi (let me/take me) + đến (go to/arrive) + địa chỉ này (this address)",
    category: "Directions",
    difficulty: "A0",
  },
  {
    viet: "Tôi muốn đặt bàn",
    eng: "I'd like to make a reservation",
    breakdown: "Tôi (I) + muốn (want) + đặt (place/book) + bàn (table)",
    category: "Food",
    difficulty: "A1",
  },
  {
    viet: "Đắt quá! Bớt giá được không?",
    eng: "Too expensive! Can you lower the price?",
    breakdown: "Đắt (expensive) + quá (too) | bớt giá (reduce price: bớt=reduce, giá=price) + được không (is it possible?)",
    category: "Shopping",
    difficulty: "A1",
  },
  {
    viet: "Tôi sẽ đến lúc ba giờ chiều",
    eng: "I will arrive at 3pm",
    breakdown: "Tôi (I) + sẽ (will/future marker) + đến (arrive) + lúc (at the time of) + ba giờ chiều (3pm)",
    category: "Work",
    difficulty: "A1",
  },
  {
    viet: "Bạn có thể giúp tôi không?",
    eng: "Can you help me?",
    breakdown: "Bạn (you) + có thể (can/able to) + giúp (help) + tôi (me) + không (question particle)",
    category: "Daily Life",
    difficulty: "A1",
  },
  {
    viet: "Tôi bị dị ứng với tôm",
    eng: "I am allergic to shrimp",
    breakdown: "Tôi (I) + bị (negatively affected by) + dị ứng (allergy: dị=different, ứng=response) + với (with/to) + tôm (shrimp)",
    category: "Health",
    difficulty: "A1",
  },
  {
    viet: "Cuộc họp lúc mấy giờ?",
    eng: "What time is the meeting?",
    breakdown: "Cuộc họp (meeting: cuộc=event classifier, họp=gather/meet) + lúc (at) + mấy giờ (what time: mấy=how many, giờ=hour)",
    category: "Work",
    difficulty: "A1",
  },
  {
    viet: "Hôm nay trời nóng quá!",
    eng: "Today the weather is too hot!",
    breakdown: "Hôm nay (today) + trời (sky/weather) + nóng (hot) + quá (too/excessively)",
    category: "Daily Life",
    difficulty: "A1",
  },
  {
    viet: "Tôi vừa mới đến Việt Nam",
    eng: "I just recently arrived in Vietnam",
    breakdown: "Tôi (I) + vừa mới (just recently) + đến (arrive/come to) + Việt Nam (Vietnam)",
    category: "Communication",
    difficulty: "A1",
  },
  {
    viet: "Cuối tuần này bạn có rảnh không?",
    eng: "Are you free this weekend?",
    breakdown: "Cuối tuần này (this weekend: cuối=end, tuần=week) + bạn (you) + có rảnh (have free time) + không (question marker)",
    category: "Daily Life",
    difficulty: "A1",
  },
  {
    viet: "Đây là lần đầu tiên tôi ăn món này",
    eng: "This is the first time I've eaten this dish",
    breakdown: "Đây là (this is) + lần đầu tiên (the first time: lần=time/instance) + tôi ăn (I eat) + món này (this dish: món=dish classifier)",
    category: "Food",
    difficulty: "A1",
  },
  {
    viet: "Theo tôi, đây là lựa chọn tốt nhất",
    eng: "In my opinion, this is the best choice",
    breakdown: "Theo tôi (according to me/my opinion) + đây (this) + là (is) + lựa chọn (choice) + tốt nhất (best: tốt=good, nhất=most)",
    category: "Work",
    difficulty: "A2",
  },
  {
    viet: "Tôi đã làm việc ở đây được hai năm",
    eng: "I have worked here for two years",
    breakdown: "Tôi (I) + đã (past marker) + làm việc (work: làm=do, việc=work) + ở đây (here) + được (for/resultative) + hai năm (two years)",
    category: "Work",
    difficulty: "A2",
  },
  {
    viet: "Nếu trời mưa thì chúng ta đừng đi",
    eng: "If it rains then we shouldn't go",
    breakdown: "Nếu (if) + trời mưa (it rains) + thì (then) + chúng ta (we) + đừng (don't/shouldn't) + đi (go)",
    category: "Daily Life",
    difficulty: "A2",
  },
  {
    viet: "Tôi không chắc nhưng tôi nghĩ là đúng",
    eng: "I'm not sure but I think it's correct",
    breakdown: "Tôi (I) + không chắc (not sure: chắc=certain) + nhưng (but) + tôi nghĩ (I think) + là (that/is) + đúng (correct)",
    category: "Communication",
    difficulty: "A2",
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ADD NEW PHRASES BELOW THIS LINE
  // ─────────────────────────────────────────────────────────────────────────
];
