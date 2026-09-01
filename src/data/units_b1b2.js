// ─────────────────────────────────────────────────────────────────────────────
// units_b1b2.js — Units 31-62, Weeks 5-8 (B1 and B2 levels)
//
// HOW TO ADD: same as units.js — copy any unit object, give next id, add cards.
// Import this in App.jsx alongside units.js and spread into UNITS array.
// ─────────────────────────────────────────────────────────────────────────────

export const UNITS_B1B2 = [

  // ── WEEK 5: B1 GRAMMAR & STRUCTURE ───────────────────────────────────────
  {
    id: 31, week: 5, level: "B1",
    title: "Conditionals",
    subtitle: "Express hypotheticals and consequences",
    icon: "🔀", color: "#1B5E20", lightColor: "#E8F5E9",
    grammarNote: "Vietnamese conditionals: 'Nếu... thì...' (If... then...). For unreal/hypothetical: 'Giả sử... thì...' (Suppose... then...). For past regret: 'Giá mà... thì...' (If only... then...).",
    conversationGoal: "Express conditions, hypotheticals, and consequences in natural conversation",
    cards: [
      { viet: "Nếu... thì...", eng: "If... then...", example: "Nếu tôi có thời gian, thì tôi sẽ học thêm.", exampleEng: "If I have time, then I will study more.", note: "Basic conditional — most common form" },
      { viet: "Giả sử... thì...", eng: "Suppose/Assuming... then...", example: "Giả sử bạn là sếp, thì bạn sẽ làm gì?", exampleEng: "Suppose you were the boss, what would you do?", note: "Hypothetical — not necessarily real" },
      { viet: "Giá mà... thì...", eng: "If only... then... (regret)", example: "Giá mà tôi học tiếng Việt sớm hơn, thì tôi đã giỏi hơn rồi.", exampleEng: "If only I had learned Vietnamese earlier, I would be better by now.", note: "Expresses regret about past" },
      { viet: "Miễn là", eng: "As long as", example: "Miễn là bạn cố gắng, mọi chuyện sẽ ổn.", exampleEng: "As long as you try, everything will be fine.", note: "" },
      { viet: "Trừ khi", eng: "Unless", example: "Trừ khi trời mưa, chúng ta sẽ đi picnic.", exampleEng: "Unless it rains, we will go for a picnic.", note: "" },
      { viet: "Trong trường hợp", eng: "In case / In the event that", example: "Trong trường hợp có vấn đề, hãy gọi cho tôi.", exampleEng: "In case there's a problem, call me.", note: "" },
      { viet: "Dù... vẫn...", eng: "Even if... still...", example: "Dù khó khăn, tôi vẫn sẽ cố gắng.", exampleEng: "Even if it's difficult, I will still try.", note: "" },
      { viet: "Hễ... là...", eng: "Whenever... then... (habitual)", example: "Hễ tôi buồn là tôi ăn phở.", exampleEng: "Whenever I'm sad, I eat pho.", note: "Habitual conditional — very colloquial" },
      { viet: "Chỉ cần... là...", eng: "All you need is... then...", example: "Chỉ cần chăm chỉ là bạn sẽ thành công.", exampleEng: "All you need is diligence and you will succeed.", note: "" },
      { viet: "Phòng khi", eng: "Just in case", example: "Mang ô đi phòng khi trời mưa.", exampleEng: "Bring an umbrella just in case it rains.", note: "" },
    ]
  },

  {
    id: 32, week: 5, level: "B1",
    title: "Reported Speech",
    subtitle: "Quote and paraphrase what others said",
    icon: "💬", color: "#1B5E20", lightColor: "#E8F5E9",
    grammarNote: "Reported speech in Vietnamese uses 'nói rằng/là' (said that) or 'hỏi rằng' (asked that). Unlike English, verb tenses do NOT shift in Vietnamese reported speech — just add 'rằng/là' after the reporting verb.",
    conversationGoal: "Report conversations, relay messages, and paraphrase information accurately",
    cards: [
      { viet: "Anh ấy nói rằng...", eng: "He said that...", example: "Anh ấy nói rằng anh ấy sẽ đến muộn.", exampleEng: "He said that he would be late.", note: "'Rằng' or 'là' both work here" },
      { viet: "Cô ấy hỏi rằng...", eng: "She asked whether...", example: "Cô ấy hỏi rằng tôi có khỏe không.", exampleEng: "She asked whether I was well.", note: "" },
      { viet: "Họ cho biết...", eng: "They informed/let it be known that...", example: "Họ cho biết dự án sẽ bị trì hoãn.", exampleEng: "They informed us that the project would be delayed.", note: "Formal/professional" },
      { viet: "Theo như tôi nghe...", eng: "From what I heard...", example: "Theo như tôi nghe, công ty sẽ mở rộng.", exampleEng: "From what I heard, the company will expand.", note: "" },
      { viet: "Người ta nói...", eng: "People say / They say...", example: "Người ta nói rằng quán này ngon lắm.", exampleEng: "People say that this restaurant is very delicious.", note: "Rumour or general belief" },
      { viet: "Tôi được biết rằng...", eng: "I was told that / I understand that...", example: "Tôi được biết rằng cuộc họp bị hủy.", exampleEng: "I was told that the meeting was cancelled.", note: "" },
      { viet: "Anh ta yêu cầu...", eng: "He requested / demanded that...", example: "Anh ta yêu cầu chúng tôi nộp báo cáo sớm hơn.", exampleEng: "He requested that we submit the report earlier.", note: "" },
      { viet: "Bà ấy khuyên tôi...", eng: "She advised me to...", example: "Bà ấy khuyên tôi nên nghỉ ngơi nhiều hơn.", exampleEng: "She advised me to rest more.", note: "" },
      { viet: "Tin tức cho thấy...", eng: "The news shows / reports that...", example: "Tin tức cho thấy tình hình đang cải thiện.", exampleEng: "The news reports that the situation is improving.", note: "" },
      { viet: "Nghe nói là...", eng: "I heard that / Reportedly...", example: "Nghe nói là nhà hàng đó sắp đóng cửa.", exampleEng: "I heard that restaurant is about to close.", note: "Very colloquial — used constantly" },
    ]
  },

  {
    id: 33, week: 5, level: "B1",
    title: "Passive & Causative",
    subtitle: "Say what was done and what was made to happen",
    icon: "⚙️", color: "#1B5E20", lightColor: "#E8F5E9",
    grammarNote: "'Được' = passive with positive result. 'Bị' = passive with negative result. 'Cho' or 'làm cho' = causative (make/cause something to happen). This is one of the most important B1 grammar distinctions.",
    conversationGoal: "Describe situations where things happen to people or are caused by others",
    cards: [
      { viet: "Được + verb", eng: "To be [verb]-ed (positive passive)", example: "Tôi được thăng chức.", exampleEng: "I was promoted.", note: "Positive outcome — use 'được'" },
      { viet: "Bị + verb", eng: "To be [verb]-ed (negative passive)", example: "Tôi bị sa thải.", exampleEng: "I was fired.", note: "Negative outcome — use 'bị'" },
      { viet: "Được khen / Bị chê", eng: "To be praised / To be criticized", example: "Dự án của chúng tôi được khen ngợi.", exampleEng: "Our project was praised.", note: "Classic được vs bị contrast" },
      { viet: "Làm cho", eng: "To cause / To make (something happen)", example: "Tiếng ồn làm cho tôi không ngủ được.", exampleEng: "The noise caused me not to be able to sleep.", note: "Causative structure" },
      { viet: "Khiến cho", eng: "To cause / To make (more formal)", example: "Việc này khiến cho tôi rất lo lắng.", exampleEng: "This matter caused me a lot of worry.", note: "More formal than 'làm cho'" },
      { viet: "Bị ảnh hưởng bởi", eng: "To be affected by", example: "Công ty bị ảnh hưởng bởi dịch bệnh.", exampleEng: "The company was affected by the pandemic.", note: "" },
      { viet: "Được xây dựng vào năm", eng: "Was built in [year]", example: "Tòa nhà này được xây dựng vào năm 1975.", exampleEng: "This building was built in 1975.", note: "Common for historical facts" },
      { viet: "Bị trì hoãn", eng: "To be delayed", example: "Chuyến bay bị trì hoãn hai tiếng.", exampleEng: "The flight was delayed two hours.", note: "" },
      { viet: "Được cho phép", eng: "To be allowed / permitted", example: "Bạn được cho phép vào.", exampleEng: "You are allowed to enter.", note: "" },
      { viet: "Bị cấm", eng: "To be forbidden / banned", example: "Hút thuốc bị cấm ở đây.", exampleEng: "Smoking is forbidden here.", note: "" },
    ]
  },

  {
    id: 34, week: 5, level: "B1",
    title: "Southern Slang",
    subtitle: "Sound like a true Saigonese local",
    icon: "😎", color: "#E65100", lightColor: "#FFF3E0",
    grammarNote: "Southern Vietnamese slang is fast, casual, and drops many syllables. Locals will be delighted if you use these naturally. Many are uniquely Saigon expressions you won't find in textbooks.",
    conversationGoal: "Use authentic Saigon slang in casual conversations with locals",
    cards: [
      { viet: "Bảnh / Ngầu", eng: "Cool / Awesome (person)", example: "Bạn mặc áo này trông bảnh lắm!", exampleEng: "You look really cool in this shirt!", note: "Southern compliment — use freely" },
      { viet: "Xịn / Xịn sò", eng: "High quality / Impressive", example: "Điện thoại mới của mày xịn thật!", exampleEng: "Your new phone is really impressive!", note: "'Sò' adds emphasis — very Saigon" },
      { viet: "Chém gió", eng: "To talk nonsense / boast / BS", example: "Thôi đừng chém gió nữa!", exampleEng: "Stop talking nonsense!", note: "Lit: 'chop the wind' — very common" },
      { viet: "Mày / Tao", eng: "You / I (very casual between close friends)", example: "Mày ăn cơm chưa tao?", exampleEng: "Have you eaten yet (buddy)?", note: "Only with very close same-age friends!" },
      { viet: "Dzui / Vui dzẻ", eng: "Fun / Happy (Southern pronunciation)", example: "Tối qua dzui lắm!", exampleEng: "Last night was so fun!", note: "'V' often becomes 'Dz' in Southern dialect" },
      { viet: "Thôi kệ", eng: "Whatever / Forget it / Never mind", example: "Thôi kệ, không cần lo đâu.", exampleEng: "Whatever, no need to worry.", note: "Very casual dismissal" },
      { viet: "Hên / Xui", eng: "Lucky / Unlucky", example: "Hôm nay xui quá, bị kẹt xe cả tiếng.", exampleEng: "Today is so unlucky, stuck in traffic for an hour.", note: "Southern alternatives to 'may mắn/không may'" },
      { viet: "Ăn gian", eng: "To cheat / cut corners", example: "Đừng có ăn gian nha!", exampleEng: "Don't cheat!", note: "" },
      { viet: "Nhậu", eng: "To drink socially / go drinking", example: "Tối nay mấy anh đi nhậu không?", exampleEng: "Are you guys going out for drinks tonight?", note: "Core Saigon social activity" },
      { viet: "Quá trời / Quá xá", eng: "Extremely / Way too much (Southern intensifier)", example: "Nóng quá trời hôm nay!", exampleEng: "It's extremely hot today!", note: "Uniquely Southern — replaces 'quá lắm'" },
      { viet: "Ổng / Bả", eng: "He (older man) / She (older woman) — casual", example: "Ổng nói sao?", exampleEng: "What did he say?", note: "Very Southern — 'ông ấy' → 'ổng'" },
      { viet: "Hổng / Hông", eng: "Don't / Not (Southern 'không')", example: "Tôi hổng biết.", exampleEng: "I don't know.", note: "'Không' → 'hổng/hông' in casual Southern speech" },
    ]
  },

  {
    id: 35, week: 5, level: "B1",
    title: "News & Media Vocab",
    subtitle: "Read and discuss Vietnamese news",
    icon: "📰", color: "#1565C0", lightColor: "#E3F0FF",
    grammarNote: "Vietnamese news language is formal and uses many Sino-Vietnamese words (from Chinese roots). These often sound similar to Chinese or Japanese: 'kinh tế' (economy), 'chính phủ' (government). Recognising these unlocks huge amounts of text.",
    conversationGoal: "Read a Vietnamese news headline and discuss current events",
    cards: [
      { viet: "Kinh tế", eng: "Economy / Economic", example: "Kinh tế Việt Nam đang tăng trưởng nhanh.", exampleEng: "Vietnam's economy is growing rapidly.", note: "" },
      { viet: "Chính phủ / Chính sách", eng: "Government / Policy", example: "Chính phủ ban hành chính sách mới.", exampleEng: "The government issued a new policy.", note: "" },
      { viet: "Thị trường", eng: "Market", example: "Thị trường chứng khoán tăng mạnh.", exampleEng: "The stock market rose strongly.", note: "" },
      { viet: "Đầu tư / Nhà đầu tư", eng: "Investment / Investor", example: "Nhà đầu tư nước ngoài đang đổ tiền vào Việt Nam.", exampleEng: "Foreign investors are pouring money into Vietnam.", note: "" },
      { viet: "Tăng trưởng / Suy thoái", eng: "Growth / Recession", example: "GDP tăng trưởng 6% trong quý này.", exampleEng: "GDP grew 6% this quarter.", note: "" },
      { viet: "Môi trường / Biến đổi khí hậu", eng: "Environment / Climate change", example: "Biến đổi khí hậu ảnh hưởng nghiêm trọng đến Việt Nam.", exampleEng: "Climate change seriously affects Vietnam.", note: "" },
      { viet: "Xã hội / Cộng đồng", eng: "Society / Community", example: "Cộng đồng địa phương đang phản đối dự án.", exampleEng: "The local community is opposing the project.", note: "" },
      { viet: "Sự kiện / Vụ việc", eng: "Event / Incident", example: "Vụ việc này đang được điều tra.", exampleEng: "This incident is being investigated.", note: "" },
      { viet: "Theo báo cáo", eng: "According to the report", example: "Theo báo cáo, lạm phát đang giảm.", exampleEng: "According to the report, inflation is decreasing.", note: "Key phrase for news comprehension" },
      { viet: "Trong bối cảnh", eng: "In the context of / Against the backdrop of", example: "Trong bối cảnh kinh tế khó khăn, nhiều doanh nghiệp phải đóng cửa.", exampleEng: "Against the backdrop of economic difficulty, many businesses had to close.", note: "" },
    ]
  },

  {
    id: 36, week: 5, level: "B1",
    title: "Expressing Opinions",
    subtitle: "Argue, persuade, and discuss like a local",
    icon: "🗣️", color: "#6A1B9A", lightColor: "#F3E5F5",
    grammarNote: "B1 opinion language uses hedges and discourse markers: 'Theo quan điểm của tôi' (In my view), 'Điều đáng chú ý là' (What's notable is), 'Tuy nhiên' (However). These make arguments sound structured and native.",
    conversationGoal: "Present a structured argument and respond to counterpoints in Vietnamese",
    cards: [
      { viet: "Theo quan điểm của tôi", eng: "In my view / From my perspective", example: "Theo quan điểm của tôi, đây là cơ hội tốt.", exampleEng: "In my view, this is a good opportunity.", note: "More formal than 'theo tôi'" },
      { viet: "Điều đáng chú ý là", eng: "What's notable / worth noting is", example: "Điều đáng chú ý là chi phí đang tăng.", exampleEng: "What's worth noting is that costs are increasing.", note: "" },
      { viet: "Không thể phủ nhận rằng", eng: "It cannot be denied that", example: "Không thể phủ nhận rằng Việt Nam đang phát triển nhanh.", exampleEng: "It cannot be denied that Vietnam is developing rapidly.", note: "" },
      { viet: "Một mặt... mặt khác...", eng: "On one hand... on the other hand...", example: "Một mặt, giá rẻ hơn. Mặt khác, chất lượng kém hơn.", exampleEng: "On one hand, the price is cheaper. On the other, the quality is lower.", note: "" },
      { viet: "Nhìn chung", eng: "Generally speaking / Overall", example: "Nhìn chung, tình hình đang cải thiện.", exampleEng: "Overall, the situation is improving.", note: "" },
      { viet: "Cụ thể hơn là", eng: "More specifically", example: "Cụ thể hơn là, doanh thu tăng 20%.", exampleEng: "More specifically, revenue increased by 20%.", note: "" },
      { viet: "Bằng chứng cho thấy", eng: "Evidence shows that", example: "Bằng chứng cho thấy chiến lược này hiệu quả.", exampleEng: "Evidence shows that this strategy is effective.", note: "" },
      { viet: "Tôi phải thừa nhận rằng", eng: "I have to admit / concede that", example: "Tôi phải thừa nhận rằng bạn có lý.", exampleEng: "I have to admit that you have a point.", note: "Graceful concession in debate" },
      { viet: "Điều tôi muốn nhấn mạnh là", eng: "What I want to emphasize is", example: "Điều tôi muốn nhấn mạnh là sự an toàn là ưu tiên hàng đầu.", exampleEng: "What I want to emphasize is that safety is the top priority.", note: "" },
      { viet: "Xét về lâu dài", eng: "In the long run / Looking at the long term", example: "Xét về lâu dài, đầu tư này sẽ có lợi.", exampleEng: "In the long run, this investment will be beneficial.", note: "" },
    ]
  },

  {
    id: 37, week: 5, level: "B1",
    title: "Advanced Verbs",
    subtitle: "Expand your verb repertoire significantly",
    icon: "⚡", color: "#1B5E20", lightColor: "#E8F5E9",
    grammarNote: "At B1, Vietnamese verb compounds become important: verb + complement pairs that together express a complete action result. E.g. 'hiểu được' (manage to understand), 'làm xong' (finish doing), 'nói chuyện được' (able to hold a conversation).",
    conversationGoal: "Use precise verbs to describe complex actions and their outcomes",
    cards: [
      { viet: "Đạt được", eng: "To achieve / attain", example: "Tôi đã đạt được mục tiêu của mình.", exampleEng: "I achieved my goal.", note: "" },
      { viet: "Cải thiện", eng: "To improve", example: "Tiếng Việt của tôi đang cải thiện.", exampleEng: "My Vietnamese is improving.", note: "" },
      { viet: "Đóng góp", eng: "To contribute", example: "Mọi người đều đóng góp vào thành công này.", exampleEng: "Everyone contributed to this success.", note: "" },
      { viet: "Giải quyết", eng: "To resolve / solve", example: "Chúng ta cần giải quyết vấn đề này ngay.", exampleEng: "We need to resolve this problem immediately.", note: "" },
      { viet: "Tận dụng", eng: "To take advantage of / utilize", example: "Hãy tận dụng cơ hội này.", exampleEng: "Let's take advantage of this opportunity.", note: "" },
      { viet: "Duy trì", eng: "To maintain / sustain", example: "Chúng ta phải duy trì chất lượng.", exampleEng: "We must maintain quality.", note: "" },
      { viet: "Phát triển", eng: "To develop / grow", example: "Công ty đang phát triển mạnh.", exampleEng: "The company is developing strongly.", note: "" },
      { viet: "Thực hiện", eng: "To implement / carry out", example: "Chúng tôi sẽ thực hiện kế hoạch vào tuần tới.", exampleEng: "We will implement the plan next week.", note: "" },
      { viet: "Nhận ra", eng: "To realize / recognize", example: "Tôi nhận ra mình đã sai.", exampleEng: "I realized I was wrong.", note: "" },
      { viet: "Vượt qua", eng: "To overcome / surpass", example: "Bạn có thể vượt qua thử thách này.", exampleEng: "You can overcome this challenge.", note: "" },
    ]
  },

  {
    id: 38, week: 5, level: "B1",
    title: "Reading Vietnamese Signs",
    subtitle: "Decode signs, menus, and public text",
    icon: "🪧", color: "#BF360C", lightColor: "#FBE9E7",
    grammarNote: "Vietnamese signs use abbreviated, formal, or archaic vocabulary. 'Cấm' (forbidden), 'Chú ý' (attention/caution), 'Lối ra/vào' (exit/entrance). Recognising these patterns unlocks navigating Vietnam independently.",
    conversationGoal: "Read and understand common Vietnamese signs, notices, and public text",
    cards: [
      { viet: "Cấm vào / Cấm ra", eng: "No entry / No exit", example: "Cấm vào — khu vực nguy hiểm.", exampleEng: "No entry — dangerous area.", note: "'Cấm' = forbidden/prohibited" },
      { viet: "Lối vào / Lối ra", eng: "Entrance / Exit", example: "Lối ra khẩn cấp ở phía bên phải.", exampleEng: "Emergency exit is on the right side.", note: "" },
      { viet: "Chú ý / Lưu ý", eng: "Attention / Please note", example: "Chú ý: khu vực này có camera giám sát.", exampleEng: "Attention: this area has surveillance cameras.", note: "" },
      { viet: "Miễn phí / Có phí", eng: "Free of charge / Paid", example: "Wifi miễn phí cho khách hàng.", exampleEng: "Free WiFi for customers.", note: "" },
      { viet: "Giờ mở cửa / Đóng cửa", eng: "Opening hours / Closed", example: "Giờ mở cửa: 8:00 - 22:00.", exampleEng: "Opening hours: 8am - 10pm.", note: "" },
      { viet: "Tầng / Lầu", eng: "Floor / Level", example: "Căn tin ở tầng 3.", exampleEng: "The canteen is on the 3rd floor.", note: "'Lầu' is Southern for upper floors" },
      { viet: "Phòng / Khu vực", eng: "Room / Area / Zone", example: "Khu vực hút thuốc ở ngoài.", exampleEng: "The smoking area is outside.", note: "" },
      { viet: "Dành cho / Chỉ dành cho", eng: "For / Only for", example: "Chỗ này chỉ dành cho nhân viên.", exampleEng: "This place is only for staff.", note: "" },
      { viet: "Vui lòng / Xin", eng: "Please (on signs)", example: "Vui lòng giữ yên lặng.", exampleEng: "Please keep quiet.", note: "Formal 'please' on notices" },
      { viet: "Nguy hiểm / Cẩn thận", eng: "Danger / Be careful", example: "Cẩn thận! Sàn trơn.", exampleEng: "Careful! Slippery floor.", note: "" },
    ]
  },

  // ── WEEK 6: B1 DAILY ADVANCED ─────────────────────────────────────────────
  {
    id: 39, week: 6, level: "B1",
    title: "Complex Emotions",
    subtitle: "Express nuanced feelings and states of mind",
    icon: "🧠", color: "#AD1457", lightColor: "#FCE4EC",
    grammarNote: "B1 emotion vocabulary moves beyond simple happy/sad into nuanced states. Vietnamese often uses metaphorical expressions for emotions: 'nặng lòng' (heavy-hearted), 'nhẹ nhõm' (relieved — lit: light and comfortable).",
    conversationGoal: "Describe complex emotional states and respond empathetically to others",
    cards: [
      { viet: "Nặng lòng", eng: "Heavy-hearted / Burdened", example: "Tôi cảm thấy nặng lòng khi nghĩ đến việc đó.", exampleEng: "I feel heavy-hearted when I think about that.", note: "Lit: heavy heart" },
      { viet: "Nhẹ nhõm", eng: "Relieved", example: "Tôi cảm thấy nhẹ nhõm khi nghe tin đó.", exampleEng: "I felt relieved when I heard that news.", note: "Lit: light and comfortable" },
      { viet: "Bồi hồi", eng: "Nostalgic / Emotionally stirred", example: "Nghe bài hát này tôi cảm thấy bồi hồi.", exampleEng: "Hearing this song makes me feel nostalgic.", note: "Uniquely Vietnamese feeling word" },
      { viet: "Trăn trở", eng: "To be troubled / preoccupied", example: "Tôi đang trăn trở về quyết định này.", exampleEng: "I'm troubled by this decision.", note: "" },
      { viet: "Thất vọng", eng: "Disappointed", example: "Tôi rất thất vọng với kết quả.", exampleEng: "I'm very disappointed with the result.", note: "" },
      { viet: "Phấn khích", eng: "Excited / Enthusiastic", example: "Tôi rất phấn khích về chuyến đi này.", exampleEng: "I'm very excited about this trip.", note: "" },
      { viet: "Áy náy", eng: "Guilty / Uneasy (mild guilt)", example: "Tôi cảm thấy áy náy vì đến muộn.", exampleEng: "I feel guilty for being late.", note: "Lighter than 'xấu hổ' (ashamed)" },
      { viet: "Xúc động", eng: "Moved / Touched (emotionally)", example: "Tôi rất xúc động khi xem bộ phim đó.", exampleEng: "I was very moved watching that film.", note: "" },
      { viet: "Chán nản", eng: "Discouraged / Fed up", example: "Tôi bắt đầu chán nản với công việc này.", exampleEng: "I'm starting to get fed up with this job.", note: "" },
      { viet: "Hào hứng", eng: "Enthusiastic / Eager", example: "Cả nhóm rất hào hứng với dự án mới.", exampleEng: "The whole team is very enthusiastic about the new project.", note: "" },
    ]
  },

  {
    id: 40, week: 6, level: "B1",
    title: "Work Meetings B1",
    subtitle: "Lead and participate in Vietnamese meetings",
    icon: "📊", color: "#37474F", lightColor: "#ECEFF1",
    grammarNote: "Meeting Vietnamese requires specific discourse markers: 'Bắt đầu với' (starting with), 'Chuyển sang' (moving on to), 'Tóm tắt lại' (to summarize). These signal structure and show professional competence.",
    conversationGoal: "Lead a meeting agenda, present data, and manage discussion in Vietnamese",
    cards: [
      { viet: "Bắt đầu cuộc họp", eng: "To start the meeting", example: "Được rồi, chúng ta bắt đầu cuộc họp nhé.", exampleEng: "OK, let's start the meeting.", note: "" },
      { viet: "Nội dung cuộc họp hôm nay", eng: "Today's meeting agenda", example: "Nội dung cuộc họp hôm nay gồm ba điểm.", exampleEng: "Today's meeting agenda has three points.", note: "" },
      { viet: "Chuyển sang vấn đề tiếp theo", eng: "Moving on to the next issue", example: "Chuyển sang vấn đề tiếp theo — ngân sách.", exampleEng: "Moving on to the next issue — the budget.", note: "" },
      { viet: "Theo số liệu / Theo thống kê", eng: "According to the figures / statistics", example: "Theo số liệu, doanh thu tăng 15%.", exampleEng: "According to the figures, revenue increased 15%.", note: "" },
      { viet: "Tôi xin phép trình bày", eng: "I'd like to present / With your permission I'll present", example: "Tôi xin phép trình bày kết quả quý này.", exampleEng: "I'd like to present this quarter's results.", note: "Formal presentation opener" },
      { viet: "Có ai có ý kiến gì không?", eng: "Does anyone have any comments?", example: "Có ai có ý kiến gì về đề xuất này không?", exampleEng: "Does anyone have any comments on this proposal?", note: "" },
      { viet: "Tôi đề nghị chúng ta", eng: "I propose that we", example: "Tôi đề nghị chúng ta dời cuộc họp sang tuần sau.", exampleEng: "I propose that we postpone the meeting to next week.", note: "" },
      { viet: "Biên bản cuộc họp", eng: "Meeting minutes", example: "Ai sẽ ghi biên bản cuộc họp hôm nay?", exampleEng: "Who will take the meeting minutes today?", note: "" },
      { viet: "Kết luận / Tóm tắt lại", eng: "Conclusion / To summarize", example: "Tóm tắt lại, chúng ta đã đồng ý ba điểm.", exampleEng: "To summarize, we have agreed on three points.", note: "" },
      { viet: "Hành động tiếp theo", eng: "Next steps / Action items", example: "Hành động tiếp theo là gì?", exampleEng: "What are the next steps?", note: "" },
    ]
  },

  {
    id: 41, week: 6, level: "B1",
    title: "Vietnamese Idioms",
    subtitle: "Master common Vietnamese expressions and proverbs",
    icon: "🎭", color: "#E65100", lightColor: "#FFF3E0",
    grammarNote: "Vietnamese idioms (thành ngữ) and proverbs (tục ngữ) are used constantly in conversation. Many reference farming, nature, and family — reflecting Vietnam's agricultural roots. Using even one correctly will impress any Vietnamese person.",
    conversationGoal: "Use Vietnamese idioms naturally in conversation and understand them when heard",
    cards: [
      { viet: "Nước đổ lá khoai", eng: "Water off a duck's back (lit: water poured on taro leaf)", example: "Nói với anh ta như nước đổ lá khoai, không vào được đâu.", exampleEng: "Talking to him is like water off a duck's back, nothing gets through.", note: "About someone who doesn't listen" },
      { viet: "Ăn cháo đá bát", eng: "To bite the hand that feeds you (lit: eat porridge then kick the bowl)", example: "Sau khi được giúp đỡ, anh ta ăn cháo đá bát.", exampleEng: "After being helped, he bit the hand that fed him.", note: "" },
      { viet: "Đánh trống bỏ dùi", eng: "To leave things half done (lit: beat drum then drop the stick)", example: "Đừng đánh trống bỏ dùi, làm gì thì làm cho xong.", exampleEng: "Don't leave things half done — if you do something, finish it.", note: "" },
      { viet: "Nhất cử lưỡng tiện", eng: "Kill two birds with one stone (lit: one action, two conveniences)", example: "Vừa học vừa đi làm — nhất cử lưỡng tiện.", exampleEng: "Studying while working — killing two birds with one stone.", note: "" },
      { viet: "Có công mài sắt có ngày nên kim", eng: "Persistence pays off (lit: keep grinding iron and one day it becomes a needle)", example: "Cứ kiên nhẫn học đi, có công mài sắt có ngày nên kim.", exampleEng: "Keep studying patiently, persistence always pays off.", note: "Famous Vietnamese proverb" },
      { viet: "Tốt gỗ hơn tốt nước sơn", eng: "Substance over appearance (lit: good wood is better than good paint)", example: "Đừng chỉ nhìn vẻ ngoài, tốt gỗ hơn tốt nước sơn.", exampleEng: "Don't just look at appearances — substance matters more.", note: "" },
      { viet: "Học thầy không tày học bạn", eng: "Learning from friends is as good as learning from teachers", example: "Luyện tập với người bản ngữ rất quan trọng — học thầy không tày học bạn.", exampleEng: "Practicing with native speakers is very important.", note: "" },
      { viet: "Đi một ngày đàng học một sàng khôn", eng: "Travel broadens the mind (lit: travel one day's road, learn a basketful of wisdom)", example: "Đi du lịch nhiều đi, đi một ngày đàng học một sàng khôn.", exampleEng: "Travel more — travel broadens the mind.", note: "" },
      { viet: "Miệng nam mô lòng dao kiếm", eng: "Two-faced person (lit: mouth says prayers, heart holds swords)", example: "Đừng tin anh ta — miệng nam mô lòng dao kiếm.", exampleEng: "Don't trust him — he's two-faced.", note: "" },
      { viet: "Chín người mười ý", eng: "Too many cooks spoil the broth (lit: nine people, ten opinions)", example: "Họp mãi không ra kết quả vì chín người mười ý.", exampleEng: "The meeting produced no results because of too many opinions.", note: "" },
    ]
  },

  {
    id: 42, week: 6, level: "B1",
    title: "Health & Wellness Advanced",
    subtitle: "Discuss health, lifestyle, and wellbeing in depth",
    icon: "🏃", color: "#2E7D32", lightColor: "#E8F5E9",
    grammarNote: "Health vocabulary at B1 moves into discussing lifestyle choices, medical history, and wellness habits. Key pattern: 'có lợi cho / có hại cho' (beneficial for / harmful for) + noun.",
    conversationGoal: "Discuss health habits, give health advice, and understand medical information",
    cards: [
      { viet: "Có lợi cho sức khỏe", eng: "Beneficial / Good for health", example: "Tập thể dục mỗi ngày có lợi cho sức khỏe.", exampleEng: "Exercising every day is beneficial for health.", note: "" },
      { viet: "Có hại cho sức khỏe", eng: "Harmful / Bad for health", example: "Hút thuốc có hại cho sức khỏe.", exampleEng: "Smoking is harmful for health.", note: "" },
      { viet: "Chế độ ăn uống", eng: "Diet / Eating regimen", example: "Chế độ ăn uống lành mạnh rất quan trọng.", exampleEng: "A healthy diet is very important.", note: "" },
      { viet: "Căng thẳng / Stress", eng: "Stress", example: "Công việc này gây ra nhiều căng thẳng.", exampleEng: "This work causes a lot of stress.", note: "'Stress' used directly in Southern VN" },
      { viet: "Cân bằng cuộc sống", eng: "Work-life balance", example: "Tôi đang cố gắng cân bằng cuộc sống và công việc.", exampleEng: "I'm trying to balance life and work.", note: "" },
      { viet: "Tiền sử bệnh", eng: "Medical history", example: "Bạn có tiền sử bệnh gì không?", exampleEng: "Do you have any medical history?", note: "" },
      { viet: "Dị ứng / Phản ứng phụ", eng: "Allergy / Side effect", example: "Thuốc này có phản ứng phụ gì không?", exampleEng: "Does this medicine have any side effects?", note: "" },
      { viet: "Phòng bệnh hơn chữa bệnh", eng: "Prevention is better than cure", example: "Hãy khám sức khỏe định kỳ — phòng bệnh hơn chữa bệnh.", exampleEng: "Get regular health checkups — prevention is better than cure.", note: "Common Vietnamese saying" },
      { viet: "Tình trạng sức khỏe", eng: "Health condition / state of health", example: "Tình trạng sức khỏe của ông ấy đang cải thiện.", exampleEng: "His health condition is improving.", note: "" },
      { viet: "Khám sức khỏe định kỳ", eng: "Regular health checkup", example: "Tôi đi khám sức khỏe định kỳ mỗi năm.", exampleEng: "I go for a regular health checkup every year.", note: "" },
    ]
  },

  // ── WEEK 7: B2 ADVANCED ───────────────────────────────────────────────────
  {
    id: 43, week: 7, level: "B2",
    title: "Business Negotiation",
    subtitle: "Negotiate deals and contracts in Vietnamese",
    icon: "🤝", color: "#4A148C", lightColor: "#EDE7F6",
    grammarNote: "Business negotiation Vietnamese is highly face-saving. Never say a direct 'no' — use 'Để tôi xem xét lại' (Let me reconsider) or 'Điều này hơi khó' (This is a bit difficult). Relationships (quan hệ) matter more than contracts.",
    conversationGoal: "Negotiate a business deal, make counteroffers, and close agreements professionally",
    cards: [
      { viet: "Chúng ta có thể thương lượng không?", eng: "Can we negotiate?", example: "Về giá cả, chúng ta có thể thương lượng không?", exampleEng: "Regarding the price, can we negotiate?", note: "" },
      { viet: "Để tôi xem xét lại", eng: "Let me reconsider (polite no)", example: "Để tôi xem xét lại và trả lời bạn sau.", exampleEng: "Let me reconsider and get back to you.", note: "Polite way to buy time or decline" },
      { viet: "Điều kiện của chúng tôi là", eng: "Our terms/conditions are", example: "Điều kiện của chúng tôi là thanh toán trong 30 ngày.", exampleEng: "Our terms are payment within 30 days.", note: "" },
      { viet: "Chúng tôi có thể linh hoạt về", eng: "We can be flexible on", example: "Chúng tôi có thể linh hoạt về thời gian giao hàng.", exampleEng: "We can be flexible on the delivery time.", note: "" },
      { viet: "Đây là đề nghị cuối cùng của chúng tôi", eng: "This is our final offer", example: "Đây là đề nghị cuối cùng của chúng tôi.", exampleEng: "This is our final offer.", note: "" },
      { viet: "Hai bên cùng có lợi", eng: "Mutually beneficial / Win-win", example: "Tôi muốn tìm giải pháp hai bên cùng có lợi.", exampleEng: "I want to find a mutually beneficial solution.", note: "" },
      { viet: "Xây dựng mối quan hệ lâu dài", eng: "Build a long-term relationship", example: "Chúng tôi muốn xây dựng mối quan hệ lâu dài với quý công ty.", exampleEng: "We want to build a long-term relationship with your company.", note: "Key phrase in VN business culture" },
      { viet: "Đặt cọc / Thanh toán trước", eng: "Deposit / Advance payment", example: "Chúng tôi yêu cầu đặt cọc 30%.", exampleEng: "We require a 30% deposit.", note: "" },
      { viet: "Phá vỡ hợp đồng", eng: "To breach a contract", example: "Nếu phá vỡ hợp đồng sẽ có phạt vi phạm.", exampleEng: "If the contract is breached there will be penalties.", note: "" },
      { viet: "Chúng ta đã đồng thuận", eng: "We have reached an agreement", example: "Tuyệt vời, chúng ta đã đồng thuận rồi.", exampleEng: "Excellent, we have reached an agreement.", note: "" },
    ]
  },

  {
    id: 44, week: 7, level: "B2",
    title: "Abstract & Academic",
    subtitle: "Discuss complex ideas and concepts",
    icon: "🎓", color: "#4A148C", lightColor: "#EDE7F6",
    grammarNote: "Academic Vietnamese uses nominalisation heavily — turning verbs into nouns: 'phát triển' (to develop) → 'sự phát triển' (development). Adding 'sự/việc/cuộc' before a verb creates the noun form.",
    conversationGoal: "Discuss abstract concepts, theories, and complex ideas in Vietnamese",
    cards: [
      { viet: "Sự phát triển bền vững", eng: "Sustainable development", example: "Sự phát triển bền vững là ưu tiên của chính phủ.", exampleEng: "Sustainable development is the government's priority.", note: "'Sự' nominalises 'phát triển'" },
      { viet: "Toàn cầu hóa", eng: "Globalization", example: "Toàn cầu hóa có cả mặt tích cực lẫn tiêu cực.", exampleEng: "Globalization has both positive and negative aspects.", note: "" },
      { viet: "Bất bình đẳng", eng: "Inequality", example: "Bất bình đẳng thu nhập đang là vấn đề lớn.", exampleEng: "Income inequality is a major issue.", note: "" },
      { viet: "Đổi mới sáng tạo", eng: "Innovation", example: "Đổi mới sáng tạo là chìa khóa để cạnh tranh.", exampleEng: "Innovation is the key to competitiveness.", note: "" },
      { viet: "Tư duy phản biện", eng: "Critical thinking", example: "Tư duy phản biện rất quan trọng trong học thuật.", exampleEng: "Critical thinking is very important in academia.", note: "" },
      { viet: "Quan điểm / Góc nhìn", eng: "Viewpoint / Perspective", example: "Từ góc nhìn của tôi, vấn đề này phức tạp hơn.", exampleEng: "From my perspective, this issue is more complex.", note: "" },
      { viet: "Hệ quả / Tác động", eng: "Consequence / Impact", example: "Hệ quả của quyết định này rất nghiêm trọng.", exampleEng: "The consequences of this decision are very serious.", note: "" },
      { viet: "Xu hướng / Trào lưu", eng: "Trend", example: "Xu hướng làm việc từ xa đang tăng mạnh.", exampleEng: "The remote work trend is increasing strongly.", note: "" },
      { viet: "Tranh luận / Bàn luận", eng: "To debate / discuss", example: "Chúng ta cần tranh luận về vấn đề này.", exampleEng: "We need to debate this issue.", note: "" },
      { viet: "Luận điểm / Lập luận", eng: "Argument / Line of reasoning", example: "Luận điểm của bạn rất thuyết phục.", exampleEng: "Your argument is very convincing.", note: "" },
    ]
  },

  {
    id: 45, week: 7, level: "B2",
    title: "Vietnamese Media & Culture",
    subtitle: "Navigate Vietnamese TV, film, and pop culture",
    icon: "🎬", color: "#BF360C", lightColor: "#FBE9E7",
    grammarNote: "Media Vietnamese often uses rhetorical questions, parallel structures, and emotional appeals. TV hosts use 'thưa quý vị' (Dear audience) — recognising these patterns helps comprehension enormously.",
    conversationGoal: "Discuss Vietnamese films, music, and media; understand TV and online content",
    cards: [
      { viet: "Thưa quý vị / Kính thưa", eng: "Dear audience / Ladies and gentlemen (formal TV address)", example: "Thưa quý vị, chương trình hôm nay bắt đầu.", exampleEng: "Dear audience, today's program begins.", note: "Standard TV/formal opener" },
      { viet: "Phim truyền hình / Phim điện ảnh", eng: "TV drama / Cinema film", example: "Phim truyền hình Việt Nam rất được yêu thích.", exampleEng: "Vietnamese TV dramas are very popular.", note: "" },
      { viet: "Nhạc Việt / V-pop", eng: "Vietnamese music / V-pop", example: "V-pop đang ngày càng phổ biến ở Đông Nam Á.", exampleEng: "V-pop is becoming increasingly popular in Southeast Asia.", note: "" },
      { viet: "Cảnh quay / Bối cảnh", eng: "Scene / Setting/Backdrop", example: "Bối cảnh phim được quay ở Hội An.", exampleEng: "The film's setting was shot in Hoi An.", note: "" },
      { viet: "Diễn xuất / Diễn viên", eng: "Acting / Actor-Actress", example: "Diễn xuất của cô ấy rất ấn tượng.", exampleEng: "Her acting is very impressive.", note: "" },
      { viet: "Nội dung / Cốt truyện", eng: "Content / Plot", example: "Cốt truyện rất hấp dẫn và khó đoán.", exampleEng: "The plot is very engaging and hard to predict.", note: "" },
      { viet: "Gây tranh cãi", eng: "Controversial", example: "Bộ phim này gây tranh cãi nhiều.", exampleEng: "This film has caused a lot of controversy.", note: "" },
      { viet: "Hiện tượng mạng", eng: "Viral / Internet phenomenon", example: "Bài hát này trở thành hiện tượng mạng.", exampleEng: "This song became a viral phenomenon.", note: "" },
      { viet: "Phê bình / Đánh giá", eng: "Critique / Review", example: "Bộ phim nhận được nhiều phê bình tích cực.", exampleEng: "The film received many positive reviews.", note: "" },
      { viet: "Truyền thống và hiện đại", eng: "Traditional and modern", example: "Phim này kết hợp giữa truyền thống và hiện đại rất tốt.", exampleEng: "This film combines traditional and modern elements very well.", note: "" },
    ]
  },

  {
    id: 46, week: 7, level: "B2",
    title: "Advanced Grammar: Nuance",
    subtitle: "Master subtle grammar for natural fluency",
    icon: "⚗️", color: "#1B5E20", lightColor: "#E8F5E9",
    grammarNote: "At B2, the difference between near-synonyms becomes important. 'Nhưng' vs 'Tuy nhiên' (but vs however — formality), 'Cũng' vs 'Đều' (also vs all — distribution). These nuances separate B1 from B2 speakers.",
    conversationGoal: "Use precise grammatical structures to convey exact meaning and register",
    cards: [
      { viet: "Đều", eng: "All / Both (distributive)", example: "Tất cả mọi người đều đồng ý.", exampleEng: "Everyone agrees (all of them).", note: "'Đều' distributes across all subjects" },
      { viet: "Mới... đã...", eng: "Just [did X] and already [did Y]", example: "Mới đến đã muốn về rồi!", exampleEng: "Just arrived and already want to leave!", note: "Expresses surprise at quick sequence" },
      { viet: "Vừa... vừa...", eng: "At the same time... and...", example: "Anh ấy vừa thông minh vừa chăm chỉ.", exampleEng: "He is both smart and hardworking.", note: "Simultaneous qualities/actions" },
      { viet: "Càng... càng...", eng: "The more... the more...", example: "Càng học càng thấy thú vị.", exampleEng: "The more you study, the more interesting it becomes.", note: "Key B2 structure" },
      { viet: "Dù... hay...", eng: "Whether... or...", example: "Dù thắng hay thua, quan trọng là cố gắng.", exampleEng: "Whether you win or lose, what's important is trying.", note: "" },
      { viet: "Thà... còn hơn...", eng: "I'd rather... than...", example: "Thà nói thật còn hơn nói dối.", exampleEng: "I'd rather tell the truth than lie.", note: "" },
      { viet: "Không những... mà còn...", eng: "Not only... but also...", example: "Anh ấy không những giỏi mà còn rất khiêm tốn.", exampleEng: "He is not only talented but also very humble.", note: "" },
      { viet: "Chẳng những... mà...", eng: "Not only... but... (emphatic)", example: "Chẳng những anh ấy không xin lỗi mà còn đổ lỗi cho người khác.", exampleEng: "Not only did he not apologize but he blamed others.", note: "More emphatic than 'không những'" },
      { viet: "Cho dù / Cho dầu", eng: "Even though / Regardless", example: "Cho dù khó khăn đến đâu, tôi sẽ không bỏ cuộc.", exampleEng: "No matter how difficult it gets, I won't give up.", note: "'Cho dầu' is Southern variant" },
      { viet: "Hơn nữa / Thêm vào đó", eng: "Furthermore / Additionally", example: "Hơn nữa, chúng ta cần xem xét chi phí.", exampleEng: "Furthermore, we need to consider the costs.", note: "" },
    ]
  },

  {
    id: 47, week: 7, level: "B2",
    title: "Vietnamese Society & Politics",
    subtitle: "Discuss social issues and current affairs",
    icon: "🏛️", color: "#37474F", lightColor: "#ECEFF1",
    grammarNote: "Discussing politics and society in Vietnam requires tact. Criticising government policy directly is sensitive — frame things as 'challenges' (thách thức) or 'issues to improve' (vấn đề cần cải thiện) rather than direct criticism.",
    conversationGoal: "Discuss Vietnamese social issues, urbanisation, and current affairs tactfully",
    cards: [
      { viet: "Đô thị hóa", eng: "Urbanisation", example: "Đô thị hóa nhanh chóng tạo ra nhiều thách thức.", exampleEng: "Rapid urbanisation creates many challenges.", note: "" },
      { viet: "Khoảng cách giàu nghèo", eng: "Wealth gap / Income disparity", example: "Khoảng cách giàu nghèo đang ngày càng tăng.", exampleEng: "The wealth gap is increasing.", note: "" },
      { viet: "Tham nhũng", eng: "Corruption", example: "Chống tham nhũng là ưu tiên quốc gia.", exampleEng: "Anti-corruption is a national priority.", note: "Sensitive but discussable topic" },
      { viet: "Cơ sở hạ tầng", eng: "Infrastructure", example: "Cơ sở hạ tầng giao thông cần được nâng cấp.", exampleEng: "Transport infrastructure needs to be upgraded.", note: "" },
      { viet: "Giáo dục / Hệ thống giáo dục", eng: "Education / Education system", example: "Hệ thống giáo dục đang được cải cách.", exampleEng: "The education system is being reformed.", note: "" },
      { viet: "Di dân / Di cư", eng: "Migration / Immigration", example: "Nhiều người di cư từ nông thôn lên thành phố.", exampleEng: "Many people migrate from rural areas to cities.", note: "" },
      { viet: "Phúc lợi xã hội", eng: "Social welfare", example: "Phúc lợi xã hội cần được cải thiện cho người nghèo.", exampleEng: "Social welfare needs to be improved for the poor.", note: "" },
      { viet: "Cải cách / Đổi mới", eng: "Reform / Innovation (Doi Moi)", example: "Công cuộc Đổi Mới năm 1986 thay đổi Việt Nam.", exampleEng: "The 1986 Doi Moi reforms transformed Vietnam.", note: "'Đổi Mới' = Vietnam's historic economic reform" },
      { viet: "Hội nhập quốc tế", eng: "International integration", example: "Việt Nam đang hội nhập quốc tế ngày càng sâu rộng.", exampleEng: "Vietnam is integrating more deeply into the international community.", note: "" },
      { viet: "Thách thức và cơ hội", eng: "Challenges and opportunities", example: "Toàn cầu hóa mang lại cả thách thức lẫn cơ hội.", exampleEng: "Globalization brings both challenges and opportunities.", note: "" },
    ]
  },

  // ── WEEK 8: B2 MASTERY ────────────────────────────────────────────────────
  {
    id: 48, week: 8, level: "B2",
    title: "Advanced Presentations",
    subtitle: "Present like a professional in Vietnamese",
    icon: "📢", color: "#4A148C", lightColor: "#EDE7F6",
    grammarNote: "Professional presentations use 'xin trân trọng giới thiệu' (honoured to introduce), structured discourse markers, and formal closings. Vietnamese audiences expect respect, humility, and clear structure.",
    conversationGoal: "Deliver a structured 5-minute presentation in Vietnamese on a professional topic",
    cards: [
      { viet: "Kính thưa quý vị", eng: "Dear respected audience", example: "Kính thưa quý vị, tôi xin phép trình bày về...", exampleEng: "Dear respected audience, I would like to present on...", note: "Formal presentation opener" },
      { viet: "Bài trình bày của tôi gồm", eng: "My presentation consists of", example: "Bài trình bày của tôi gồm ba phần chính.", exampleEng: "My presentation consists of three main parts.", note: "" },
      { viet: "Như biểu đồ cho thấy", eng: "As the chart shows", example: "Như biểu đồ cho thấy, doanh thu tăng đều đặn.", exampleEng: "As the chart shows, revenue has been steadily increasing.", note: "" },
      { viet: "Tôi xin nhấn mạnh rằng", eng: "I want to emphasize that", example: "Tôi xin nhấn mạnh rằng điều này rất quan trọng.", exampleEng: "I want to emphasize that this is very important.", note: "" },
      { viet: "Quay lại vấn đề chính", eng: "Returning to the main point", example: "Quay lại vấn đề chính, chúng ta cần tập trung vào...", exampleEng: "Returning to the main point, we need to focus on...", note: "" },
      { viet: "Để minh họa điều này", eng: "To illustrate this", example: "Để minh họa điều này, tôi xin đưa ra một ví dụ.", exampleEng: "To illustrate this, I would like to give an example.", note: "" },
      { viet: "Khuyến nghị của chúng tôi là", eng: "Our recommendation is", example: "Khuyến nghị của chúng tôi là tăng ngân sách marketing.", exampleEng: "Our recommendation is to increase the marketing budget.", note: "" },
      { viet: "Xin hỏi có câu hỏi nào không?", eng: "Are there any questions?", example: "Cảm ơn quý vị đã lắng nghe. Xin hỏi có câu hỏi nào không?", exampleEng: "Thank you for listening. Are there any questions?", note: "" },
      { viet: "Xin cảm ơn sự chú ý của quý vị", eng: "Thank you for your attention", example: "Xin cảm ơn sự chú ý của quý vị.", exampleEng: "Thank you for your attention.", note: "Standard formal closing" },
      { viet: "Tài liệu tham khảo", eng: "References / Supporting materials", example: "Tài liệu tham khảo được đính kèm theo email.", exampleEng: "References are attached in the email.", note: "" },
    ]
  },

  {
    id: 49, week: 8, level: "B2",
    title: "Debate & Persuasion",
    subtitle: "Win arguments and persuade effectively",
    icon: "⚔️", color: "#B71C1C", lightColor: "#FFEBEE",
    grammarNote: "Vietnamese debate uses rhetorical questions heavily: 'Há chẳng phải là...?' (Is it not the case that...?). Also: building to a climax with 'Hơn thế nữa' (Moreover), 'Đặc biệt là' (Especially), 'Quan trọng hơn cả là' (Most importantly).",
    conversationGoal: "Construct and deliver a persuasive argument; counter opposing views gracefully",
    cards: [
      { viet: "Há chẳng phải là...?", eng: "Is it not the case that...? (rhetorical)", example: "Há chẳng phải là chúng ta đều muốn kết quả tốt hơn?", exampleEng: "Is it not the case that we all want better results?", note: "Formal rhetorical question" },
      { viet: "Phản bác lại ý kiến đó", eng: "To counter/refute that argument", example: "Tôi xin phản bác lại ý kiến đó.", exampleEng: "I would like to counter that argument.", note: "" },
      { viet: "Bằng chứng rõ ràng cho thấy", eng: "Clear evidence shows", example: "Bằng chứng rõ ràng cho thấy chiến lược này không hiệu quả.", exampleEng: "Clear evidence shows this strategy is not effective.", note: "" },
      { viet: "Quan trọng hơn cả là", eng: "Most importantly of all", example: "Quan trọng hơn cả là chúng ta phải hành động ngay.", exampleEng: "Most importantly of all, we must act immediately.", note: "" },
      { viet: "Hơn thế nữa", eng: "Moreover / What's more", example: "Hơn thế nữa, chi phí sẽ tăng đáng kể.", exampleEng: "Moreover, costs will increase significantly.", note: "" },
      { viet: "Lập trường của tôi là", eng: "My position/stance is", example: "Lập trường của tôi là chúng ta nên đầu tư nhiều hơn.", exampleEng: "My position is that we should invest more.", note: "" },
      { viet: "Thuyết phục / Không thuyết phục", eng: "Convincing / Unconvincing", example: "Lập luận của bạn không đủ thuyết phục.", exampleEng: "Your argument is not convincing enough.", note: "" },
      { viet: "Tôi đồng ý một phần, nhưng...", eng: "I partially agree, but...", example: "Tôi đồng ý một phần, nhưng cần xem xét thêm.", exampleEng: "I partially agree, but further consideration is needed.", note: "Graceful partial agreement" },
      { viet: "Điều này dẫn đến kết luận rằng", eng: "This leads to the conclusion that", example: "Điều này dẫn đến kết luận rằng chúng ta cần thay đổi.", exampleEng: "This leads to the conclusion that we need to change.", note: "" },
      { viet: "Tóm lại, lập luận của tôi là", eng: "In summary, my argument is", example: "Tóm lại, lập luận của tôi là đầu tư sẽ mang lại lợi nhuận.", exampleEng: "In summary, my argument is that investment will bring returns.", note: "" },
    ]
  },

  {
    id: 50, week: 8, level: "B2",
    title: "Vietnamese Literature & Writing",
    subtitle: "Appreciate and discuss Vietnamese written culture",
    icon: "📚", color: "#1B5E20", lightColor: "#E8F5E9",
    grammarNote: "Literary Vietnamese uses classical structures and poetic language. 'Truyện Kiều' (The Tale of Kieu) by Nguyễn Du is the national epic — referencing it shows deep cultural appreciation. Modern Vietnamese writing mixes colloquial and formal registers.",
    conversationGoal: "Discuss Vietnamese literature, write formal Vietnamese, and appreciate written culture",
    cards: [
      { viet: "Văn học Việt Nam", eng: "Vietnamese literature", example: "Văn học Việt Nam có lịch sử hàng nghìn năm.", exampleEng: "Vietnamese literature has a history of thousands of years.", note: "" },
      { viet: "Truyện Kiều", eng: "The Tale of Kieu (national epic)", example: "Truyện Kiều là tác phẩm vĩ đại nhất của văn học Việt Nam.", exampleEng: "The Tale of Kieu is the greatest work of Vietnamese literature.", note: "Referencing this = deep cultural knowledge" },
      { viet: "Thơ / Thơ lục bát", eng: "Poetry / Lục bát poetry (6-8 syllable verse)", example: "Thơ lục bát là thể thơ đặc trưng của Việt Nam.", exampleEng: "Lục bát is the distinctive Vietnamese poetic form.", note: "" },
      { viet: "Tác giả / Nhà văn / Nhà thơ", eng: "Author / Writer / Poet", example: "Nhà thơ Hồ Xuân Hương nổi tiếng với thơ châm biếm.", exampleEng: "Poet Ho Xuan Huong is famous for satirical poetry.", note: "" },
      { viet: "Viết văn / Văn phong", eng: "To write / Writing style", example: "Văn phong của anh ấy rất rõ ràng và súc tích.", exampleEng: "His writing style is very clear and concise.", note: "" },
      { viet: "Ý nghĩa / Hàm ý", eng: "Meaning / Implication", example: "Bài thơ này có nhiều tầng ý nghĩa.", exampleEng: "This poem has many layers of meaning.", note: "" },
      { viet: "Biểu tượng / Ẩn dụ", eng: "Symbol / Metaphor", example: "Hoa sen là biểu tượng của sự thuần khiết.", exampleEng: "The lotus flower is a symbol of purity.", note: "" },
      { viet: "Ngôn ngữ hàm súc", eng: "Concise / Precise language", example: "Hãy viết ngôn ngữ hàm súc, không dài dòng.", exampleEng: "Write concisely, don't be verbose.", note: "" },
      { viet: "Phong trào văn học", eng: "Literary movement", example: "Phong trào Thơ Mới đầu thế kỷ 20 rất quan trọng.", exampleEng: "The New Poetry movement of the early 20th century was very important.", note: "" },
      { viet: "Di sản văn hóa", eng: "Cultural heritage", example: "Chúng ta cần bảo tồn di sản văn hóa Việt Nam.", exampleEng: "We need to preserve Vietnamese cultural heritage.", note: "" },
    ]
  },

  {
    id: 51, week: 8, level: "B2",
    title: "Tech & Innovation Vocab",
    subtitle: "Discuss technology and startups in Vietnamese",
    icon: "💻", color: "#1565C0", lightColor: "#E3F0FF",
    grammarNote: "Tech Vietnamese borrows heavily from English — 'startup', 'app', 'AI', 'cloud', 'blockchain' are used directly. However, formal contexts use Vietnamese equivalents. Knowing both is essential for HCM City's booming tech scene.",
    conversationGoal: "Discuss technology, startups, and digital transformation in professional Vietnamese",
    cards: [
      { viet: "Chuyển đổi số", eng: "Digital transformation", example: "Chuyển đổi số đang thay đổi mọi ngành công nghiệp.", exampleEng: "Digital transformation is changing every industry.", note: "Key buzzword in VN business" },
      { viet: "Trí tuệ nhân tạo (AI)", eng: "Artificial intelligence (AI)", example: "Trí tuệ nhân tạo đang tạo ra cuộc cách mạng công nghiệp.", exampleEng: "AI is creating an industrial revolution.", note: "AI used directly in casual speech" },
      { viet: "Khởi nghiệp / Startup", eng: "Startup", example: "Hệ sinh thái khởi nghiệp ở HCM City đang bùng nổ.", exampleEng: "The startup ecosystem in HCM City is booming.", note: "'Startup' used directly too" },
      { viet: "Nền tảng số", eng: "Digital platform", example: "Grab là nền tảng số lớn nhất Đông Nam Á.", exampleEng: "Grab is the largest digital platform in Southeast Asia.", note: "" },
      { viet: "Dữ liệu / Phân tích dữ liệu", eng: "Data / Data analytics", example: "Phân tích dữ liệu giúp ra quyết định tốt hơn.", exampleEng: "Data analytics helps make better decisions.", note: "" },
      { viet: "Bảo mật thông tin", eng: "Information security / Cybersecurity", example: "Bảo mật thông tin là ưu tiên hàng đầu.", exampleEng: "Information security is the top priority.", note: "" },
      { viet: "Thương mại điện tử", eng: "E-commerce", example: "Thương mại điện tử tăng trưởng 30% năm ngoái.", exampleEng: "E-commerce grew 30% last year.", note: "" },
      { viet: "Ứng dụng di động", eng: "Mobile application", example: "Ứng dụng di động này có hơn 10 triệu người dùng.", exampleEng: "This mobile application has over 10 million users.", note: "'App' also used directly" },
      { viet: "Hệ sinh thái công nghệ", eng: "Tech ecosystem", example: "Hệ sinh thái công nghệ Việt Nam đang phát triển mạnh.", exampleEng: "Vietnam's tech ecosystem is developing strongly.", note: "" },
      { viet: "Đổi mới / Sáng tạo", eng: "Innovation / Creativity", example: "Văn hóa đổi mới và sáng tạo rất quan trọng.", exampleEng: "A culture of innovation and creativity is very important.", note: "" },
    ]
  },

  {
    id: 52, week: 8, level: "B2",
    title: "Mastery Conversation",
    subtitle: "Demonstrate full B2 conversational fluency",
    icon: "🏆", color: "#4A148C", lightColor: "#EDE7F6",
    grammarNote: "At B2, you should be able to spontaneously produce complex sentences, recover from mistakes gracefully, and adapt your register (formal/informal) to the situation. The key is fluency over perfection.",
    conversationGoal: "Hold a 20-minute conversation on any topic with a native Vietnamese speaker",
    cards: [
      { viet: "Nói một cách thẳng thắn", eng: "Speaking frankly / To be straightforward", example: "Nói một cách thẳng thắn, tôi không đồng ý với quyết định này.", exampleEng: "Speaking frankly, I don't agree with this decision.", note: "" },
      { viet: "Nếu tôi không nhầm", eng: "If I'm not mistaken", example: "Nếu tôi không nhầm, cuộc họp là vào thứ Ba.", exampleEng: "If I'm not mistaken, the meeting is on Tuesday.", note: "Useful hedge for uncertainty" },
      { viet: "Thú thật mà nói", eng: "To be honest / Truthfully speaking", example: "Thú thật mà nói, tôi thấy vấn đề này khá phức tạp.", exampleEng: "To be honest, I find this issue quite complex.", note: "" },
      { viet: "Điều đó nhắc tôi nhớ đến", eng: "That reminds me of", example: "Điều đó nhắc tôi nhớ đến một câu chuyện thú vị.", exampleEng: "That reminds me of an interesting story.", note: "Great for extending conversations" },
      { viet: "Nói đến đây thì...", eng: "Speaking of which... / On that note...", example: "Nói đến đây thì, bạn đã thử món đó chưa?", exampleEng: "Speaking of which, have you tried that dish?", note: "Natural conversation pivot" },
      { viet: "Theo kinh nghiệm của tôi", eng: "In my experience", example: "Theo kinh nghiệm của tôi, sự kiên nhẫn là chìa khóa.", exampleEng: "In my experience, patience is the key.", note: "" },
      { viet: "Khó mà nói được", eng: "It's hard to say", example: "Khó mà nói được liệu điều đó có đúng không.", exampleEng: "It's hard to say whether that's correct.", note: "" },
      { viet: "Tôi hiểu ý bạn muốn nói", eng: "I understand what you mean", example: "Tôi hiểu ý bạn muốn nói, nhưng tôi có góc nhìn khác.", exampleEng: "I understand what you mean, but I have a different perspective.", note: "" },
      { viet: "Cảm ơn vì đã chia sẻ", eng: "Thank you for sharing", example: "Cảm ơn vì đã chia sẻ quan điểm của bạn.", exampleEng: "Thank you for sharing your perspective.", note: "" },
      { viet: "Tôi đã học được rất nhiều từ cuộc trò chuyện này", eng: "I've learned a lot from this conversation", example: "Tôi đã học được rất nhiều từ cuộc trò chuyện này. Cảm ơn!", exampleEng: "I've learned a lot from this conversation. Thank you!", note: "🏆 B2 graduation phrase!" },
    ]
  },
];
