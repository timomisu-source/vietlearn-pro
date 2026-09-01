// ─────────────────────────────────────────────────────────────────────────────
// units.js — All 30 vocabulary units
//
// HOW TO ADD A NEW UNIT:
//   1. Copy any existing unit object below
//   2. Give it the next id (e.g. 31), set week (1-4) and level (A0/A1/A1+/A2)
//   3. Add your cards array — each card needs: viet, eng, example, exampleEng, note
//   4. Add the unit id to the unlockedUnits default set in hooks/useProgress.js
//
// HOW TO ADD CARDS TO AN EXISTING UNIT:
//   Find the unit by id, add a new object to its cards array.
//   Cards: { viet, eng, example, exampleEng, note, type (optional: "word"/"phrase"/"verb"/"adj") }
// ─────────────────────────────────────────────────────────────────────────────

export const UNITS = [

  // ── WEEK 1: A0 SURVIVAL ──────────────────────────────────────────────────
  {
    id: 1, week: 1, level: "A0",
    title: "First Words",
    subtitle: "Survive your first 5 minutes in Vietnam",
    icon: "👋", color: "#0F9B8E", lightColor: "#E6FAF8",
    grammarNote: "Vietnamese has NO verb conjugation — verbs never change form. 'Tôi ăn' (I eat) and 'Bạn ăn' (You eat) use the SAME verb. Tense is shown by particles placed before the verb.",
    conversationGoal: "Introduce yourself and exchange basic greetings",
    cards: [
      { viet: "Xin chào", eng: "Hello", example: "Xin chào! Bạn có khỏe không?", exampleEng: "Hello! Are you well?", note: "Safe with anyone, anytime" },
      { viet: "Tạm biệt", eng: "Goodbye", example: "Tạm biệt! Hẹn gặp lại!", exampleEng: "Goodbye! See you again!", note: "" },
      { viet: "Cảm ơn", eng: "Thank you", example: "Cảm ơn bạn rất nhiều!", exampleEng: "Thank you very much!", note: "Add 'rất nhiều' for emphasis" },
      { viet: "Xin lỗi", eng: "Sorry / Excuse me", example: "Xin lỗi, tôi không hiểu.", exampleEng: "Sorry, I don't understand.", note: "Works for apology AND getting attention" },
      { viet: "Không có gì", eng: "You're welcome", example: "A: Cảm ơn! B: Không có gì.", exampleEng: "A: Thanks! B: No problem.", note: "Classic Southern response" },
      { viet: "Vâng / Dạ", eng: "Yes (polite)", example: "Dạ, tôi hiểu.", exampleEng: "Yes, I understand.", note: "'Dạ' is softer — very Southern" },
      { viet: "Không", eng: "No / Not", example: "Không, cảm ơn.", exampleEng: "No, thank you.", note: "Also negates verbs: không ăn = don't eat" },
      { viet: "Được", eng: "OK / Can / Allowed", example: "Được, tôi đồng ý.", exampleEng: "OK, I agree.", note: "Very versatile — learn this early!" },
      { viet: "Tôi", eng: "I / Me", example: "Tôi là sinh viên.", exampleEng: "I am a student.", note: "Neutral, formal 'I'" },
      { viet: "Bạn", eng: "You / Friend", example: "Bạn tên gì?", exampleEng: "What is your name?", note: "Use with peers your age" },
    ]
  },

  {
    id: 2, week: 1, level: "A0",
    title: "Who Are You?",
    subtitle: "Introductions and names",
    icon: "🙋", color: "#0F9B8E", lightColor: "#E6FAF8",
    grammarNote: "Name questions: 'Tên là gì?' = 'Name is what?' Vietnamese puts question words at the END, not the beginning like English.",
    conversationGoal: "Tell someone your name, nationality, and age",
    cards: [
      { viet: "Tôi tên là ___", eng: "My name is ___", example: "Tôi tên là Minh.", exampleEng: "My name is Minh.", note: "" },
      { viet: "Bạn tên là gì?", eng: "What is your name?", example: "Xin hỏi, bạn tên là gì?", exampleEng: "Excuse me, what is your name?", note: "" },
      { viet: "Rất vui được gặp bạn", eng: "Nice to meet you", example: "Rất vui được gặp bạn!", exampleEng: "Nice to meet you!", note: "" },
      { viet: "Tôi là người ___", eng: "I am from ___", example: "Tôi là người Anh.", exampleEng: "I am from England.", note: "Insert nationality after 'người'" },
      { viet: "Tôi ___ tuổi", eng: "I am ___ years old", example: "Tôi hai mươi lăm tuổi.", exampleEng: "I am 25 years old.", note: "Insert number before 'tuổi'" },
      { viet: "Anh", eng: "Older brother / Mr. (male address)", example: "Anh ơi, cho tôi hỏi!", exampleEng: "Excuse me sir, let me ask!", note: "Use for men slightly older than you" },
      { viet: "Chị", eng: "Older sister / Ms. (female address)", example: "Chị ơi, bao nhiêu tiền?", exampleEng: "Excuse me miss, how much?", note: "Use for women slightly older than you" },
      { viet: "Em", eng: "Younger sibling / I (when speaking to elders)", example: "Em tên là Linh.", exampleEng: "My name is Linh (said by younger person).", note: "Use 'em' when speaking to elders" },
      { viet: "Ông", eng: "Grandfather / Sir (elderly man)", example: "Ông ơi, đây là đường nào?", exampleEng: "Sir, which road is this?", note: "" },
      { viet: "Bà", eng: "Grandmother / Ma'am (elderly woman)", example: "Bà khỏe không?", exampleEng: "Are you well, ma'am?", note: "" },
    ]
  },

  {
    id: 3, week: 1, level: "A0",
    title: "Numbers 1–100",
    subtitle: "Count, pay, and tell time",
    icon: "🔢", color: "#1565C0", lightColor: "#E3F0FF",
    grammarNote: "Numbers are logical! 11 = mười một (ten-one), 21 = hai mươi mốt (two-ten-one). Master 1–10 and you unlock ALL numbers.",
    conversationGoal: "Say prices, quantities, phone numbers, and times confidently",
    cards: [
      { viet: "Một / Hai / Ba", eng: "1 / 2 / 3", example: "Cho tôi ba cái.", exampleEng: "Give me three.", note: "" },
      { viet: "Bốn / Năm / Sáu", eng: "4 / 5 / 6", example: "Bốn giờ chiều.", exampleEng: "4pm.", note: "'Năm' also means 'year'" },
      { viet: "Bảy / Tám / Chín", eng: "7 / 8 / 9", example: "Tám giờ sáng.", exampleEng: "8am.", note: "" },
      { viet: "Mười", eng: "10", example: "Mười phút.", exampleEng: "Ten minutes.", note: "" },
      { viet: "Mười một / Mười hai", eng: "11 / 12", example: "Mười hai giờ trưa.", exampleEng: "12 noon.", note: "ten + number" },
      { viet: "Hai mươi / Hai mươi mốt", eng: "20 / 21", example: "Hai mươi mốt tuổi.", exampleEng: "21 years old.", note: "'Mốt' used for 1 after multiples of 10" },
      { viet: "Ba mươi / Bốn mươi", eng: "30 / 40", example: "Ba mươi nghìn đồng.", exampleEng: "30,000 dong.", note: "" },
      { viet: "Năm mươi / Một trăm", eng: "50 / 100", example: "Năm mươi phần trăm.", exampleEng: "50 percent.", note: "" },
      { viet: "Một nghìn / Một ngàn", eng: "1,000", example: "Mười ngàn đồng.", exampleEng: "10,000 dong.", note: "'Ngàn' is Southern pronunciation" },
      { viet: "Một triệu", eng: "1,000,000", example: "Một triệu đồng.", exampleEng: "One million dong (≈$40).", note: "Prices in VN are big numbers!" },
    ]
  },

  {
    id: 4, week: 1, level: "A0",
    title: "Core Verbs",
    subtitle: "15 verbs that unlock basic sentences",
    icon: "⚡", color: "#6A1B9A", lightColor: "#F3E5F5",
    grammarNote: "Verbs NEVER change in Vietnamese. 'Tôi ăn / Bạn ăn / Họ ăn' — all the same verb. Tense markers (đã/đang/sẽ) go BEFORE the verb.",
    conversationGoal: "Make simple subject-verb sentences about daily actions",
    cards: [
      { viet: "Là", eng: "To be (A equals B)", example: "Tôi là sinh viên.", exampleEng: "I am a student.", note: "Only links nouns — NOT used before adjectives!" },
      { viet: "Có", eng: "To have / There is", example: "Tôi có điện thoại.", exampleEng: "I have a phone.", note: "'Có...không?' = Do you have...?" },
      { viet: "Muốn", eng: "To want", example: "Tôi muốn ăn phở.", exampleEng: "I want to eat pho.", note: "" },
      { viet: "Ăn / Uống", eng: "To eat / To drink", example: "Bạn ăn cơm chưa?", exampleEng: "Have you eaten yet?", note: "Common greeting!" },
      { viet: "Đi", eng: "To go", example: "Tôi đi làm.", exampleEng: "I go to work.", note: "" },
      { viet: "Làm", eng: "To do / make / work", example: "Bạn làm gì?", exampleEng: "What do you do?", note: "'Làm gì?' = What do you do for work?" },
      { viet: "Biết", eng: "To know (a fact/skill)", example: "Tôi không biết.", exampleEng: "I don't know.", note: "" },
      { viet: "Hiểu", eng: "To understand", example: "Tôi không hiểu.", exampleEng: "I don't understand.", note: "Say this freely — people appreciate honesty!" },
      { viet: "Nói", eng: "To speak / say", example: "Bạn nói tiếng Việt được không?", exampleEng: "Can you speak Vietnamese?", note: "" },
      { viet: "Thích / Yêu", eng: "To like / To love", example: "Tôi thích ăn phở.", exampleEng: "I like eating pho.", note: "" },
      { viet: "Sống", eng: "To live", example: "Tôi sống ở Sài Gòn.", exampleEng: "I live in Saigon.", note: "" },
      { viet: "Học", eng: "To study / learn", example: "Tôi đang học tiếng Việt.", exampleEng: "I am learning Vietnamese.", note: "" },
      { viet: "Đến", eng: "To come / arrive / go to", example: "Tôi đến từ Anh.", exampleEng: "I come from England.", note: "" },
      { viet: "Mua / Bán", eng: "To buy / To sell", example: "Bạn bán cái này không?", exampleEng: "Do you sell this?", note: "" },
      { viet: "Cần", eng: "To need", example: "Tôi cần giúp đỡ.", exampleEng: "I need help.", note: "" },
    ]
  },

  {
    id: 5, week: 1, level: "A0",
    title: "Time & Days",
    subtitle: "Talk about when things happen",
    icon: "📅", color: "#00695C", lightColor: "#E0F2F1",
    grammarNote: "Days use numbers: Thứ Hai (Monday) = 'Second Day'. Only Sunday is different: Chủ Nhật. Time: [number] + giờ + [minutes]. E.g. Ba giờ rưỡi = 3:30.",
    conversationGoal: "Say the time, day, and schedule a meeting",
    cards: [
      { viet: "Hôm nay / Ngày mai / Hôm qua", eng: "Today / Tomorrow / Yesterday", example: "Hôm nay là thứ mấy?", exampleEng: "What day is today?", note: "" },
      { viet: "Thứ Hai / Thứ Ba", eng: "Monday / Tuesday", example: "Cuộc họp thứ Hai.", exampleEng: "Meeting on Monday.", note: "2nd day / 3rd day" },
      { viet: "Thứ Tư / Thứ Năm", eng: "Wednesday / Thursday", example: "Thứ Tư họp nhóm.", exampleEng: "Wednesday group meeting.", note: "4th day / 5th day" },
      { viet: "Thứ Sáu / Thứ Bảy", eng: "Friday / Saturday", example: "Thứ Sáu vui nhỉ!", exampleEng: "Friday is fun!", note: "6th day / 7th day" },
      { viet: "Chủ Nhật", eng: "Sunday", example: "Chủ Nhật nghỉ ngơi.", exampleEng: "Sunday rest.", note: "Unique name — 'Lord's Day'" },
      { viet: "Sáng / Trưa / Chiều / Tối", eng: "Morning / Noon / Afternoon / Evening", example: "Buổi sáng uống cà phê.", exampleEng: "Morning coffee.", note: "Buổi + time of day for period" },
      { viet: "Mấy giờ?", eng: "What time is it?", example: "Bây giờ là mấy giờ?", exampleEng: "What time is it now?", note: "" },
      { viet: "Giờ / Phút", eng: "Hour / Minute", example: "Ba giờ mười lăm phút.", exampleEng: "3:15.", note: "[number] giờ = o'clock" },
      { viet: "Tuần này / Tuần sau", eng: "This week / Next week", example: "Tuần sau tôi bận.", exampleEng: "Next week I'm busy.", note: "" },
      { viet: "Tháng / Năm", eng: "Month / Year", example: "Tháng mấy rồi?", exampleEng: "What month is it?", note: "Months = Tháng + number" },
    ]
  },

  {
    id: 6, week: 1, level: "A0",
    title: "Survival Phrases",
    subtitle: "Handle any unexpected situation",
    icon: "🆘", color: "#B71C1C", lightColor: "#FFEBEE",
    grammarNote: "Yes/No questions: add 'không?' at the end of any statement. 'Bạn hiểu không?' = 'Do you understand?' Simple and powerful.",
    conversationGoal: "Ask for help, express confusion, handle emergencies",
    cards: [
      { viet: "Tôi không hiểu", eng: "I don't understand", example: "Xin lỗi, tôi không hiểu. Bạn nói lại chậm hơn được không?", exampleEng: "Sorry, I don't understand. Can you speak slower?", note: "" },
      { viet: "Bạn có nói tiếng Anh không?", eng: "Do you speak English?", example: "Xin lỗi, bạn có nói tiếng Anh không?", exampleEng: "Excuse me, do you speak English?", note: "" },
      { viet: "Giúp tôi với!", eng: "Help me!", example: "Giúp tôi với! Tôi bị lạc!", exampleEng: "Help me! I'm lost!", note: "" },
      { viet: "Tôi bị lạc", eng: "I am lost", example: "Tôi bị lạc. Đây là đường nào?", exampleEng: "I am lost. Which road is this?", note: "" },
      { viet: "Gọi cảnh sát! / Gọi cấp cứu!", eng: "Call police! / Call ambulance!", example: "Có người bị thương! Gọi cấp cứu!", exampleEng: "Someone is hurt! Call an ambulance!", note: "" },
      { viet: "Bệnh viện / Nhà thuốc ở đâu?", eng: "Where is the hospital / pharmacy?", example: "Nhà thuốc gần nhất ở đâu?", exampleEng: "Where is the nearest pharmacy?", note: "" },
      { viet: "Tôi bị ốm / bị thương", eng: "I am sick / injured", example: "Tôi bị ốm. Tôi cần bác sĩ.", exampleEng: "I am sick. I need a doctor.", note: "'Bị' = negatively affected by" },
      { viet: "Không sao", eng: "It's OK / No worries", example: "Không sao, tôi ổn.", exampleEng: "It's OK, I'm fine.", note: "Extremely useful — use often!" },
      { viet: "Chờ một chút", eng: "Wait a moment", example: "Chờ một chút nhé!", exampleEng: "Wait a moment, OK?", note: "" },
      { viet: "Tôi cần ___ ngay", eng: "I need ___ right away", example: "Tôi cần thuốc ngay.", exampleEng: "I need medicine right away.", note: "" },
    ]
  },

  {
    id: 7, week: 1, level: "A0",
    title: "Food & Ordering",
    subtitle: "Order food at any Vietnamese quán",
    icon: "🍜", color: "#E65100", lightColor: "#FFF3E0",
    grammarNote: "'Cho tôi ___' = 'Give me ___' is THE ordering phrase. Classifiers: tô (bowl for soup), đĩa (plate), ly (glass), ổ/cái (unit). Using classifiers sounds local!",
    conversationGoal: "Order a full meal, make dietary requests, ask for the bill",
    cards: [
      { viet: "Cho tôi xem thực đơn", eng: "Let me see the menu", example: "Xin chào! Cho tôi xem thực đơn!", exampleEng: "Hello! Let me see the menu!", note: "" },
      { viet: "Cho tôi một tô phở", eng: "Give me one bowl of pho", example: "Cho tôi một tô phở bò tái.", exampleEng: "Give me a bowl of rare beef pho.", note: "#1 ordering phrase" },
      { viet: "Không cay / Ít cay", eng: "Not spicy / A little spicy", example: "Cho tôi bún bò không cay.", exampleEng: "Give me bún bò, not spicy.", note: "Critical for beginners!" },
      { viet: "Thêm nước đá", eng: "More ice / iced water", example: "Cho tôi thêm nước đá.", exampleEng: "Give me more ice please.", note: "" },
      { viet: "Ngon lắm!", eng: "Very delicious!", example: "Ôi, ngon lắm! Cảm ơn!", exampleEng: "Oh, very delicious! Thank you!", note: "Makes any host beam with pride" },
      { viet: "Tính tiền", eng: "The bill please", example: "Cho tôi tính tiền nhé.", exampleEng: "Can I have the bill please.", note: "" },
      { viet: "Phở / Cơm tấm / Bánh mì", eng: "Pho / Broken rice / Sandwich", example: "Cơm tấm sườn bì chả là đặc sản Sài Gòn.", exampleEng: "Broken rice with pork is Saigon specialty.", note: "The Holy Trinity of HCM food!" },
      { viet: "Cà phê sữa đá", eng: "Iced coffee with condensed milk", example: "Cho tôi một ly cà phê sữa đá.", exampleEng: "Give me one iced coffee with milk.", note: "Essential HCM City order!" },
      { viet: "Ăn chay / Không ăn thịt", eng: "Vegetarian / Don't eat meat", example: "Tôi ăn chay. Có món chay không?", exampleEng: "I'm vegetarian. Do you have vegetarian dishes?", note: "" },
      { viet: "Bao nhiêu tiền?", eng: "How much is it?", example: "Tô này bao nhiêu tiền vậy?", exampleEng: "How much is this bowl?", note: "Essential everywhere" },
    ]
  },

  {
    id: 8, week: 1, level: "A0",
    title: "Getting Around",
    subtitle: "Navigate HCM City by Grab or foot",
    icon: "🛺", color: "#1565C0", lightColor: "#E3F0FF",
    grammarNote: "'___ ở đâu?' = 'Where is ___?' Attach any place before 'ở đâu' for any location question. This template works universally.",
    conversationGoal: "Get a taxi, give an address, ask for directions",
    cards: [
      { viet: "Cho tôi đến ___", eng: "Take me to ___", example: "Cho tôi đến sân bay Tân Sơn Nhất.", exampleEng: "Take me to Tan Son Nhat airport.", note: "For Grab/taxi" },
      { viet: "___ ở đâu?", eng: "Where is ___?", example: "Nhà vệ sinh ở đâu?", exampleEng: "Where is the bathroom?", note: "Universal location question" },
      { viet: "Đi thẳng", eng: "Go straight", example: "Đi thẳng rồi rẽ trái.", exampleEng: "Go straight then turn left.", note: "" },
      { viet: "Rẽ trái / Rẽ phải", eng: "Turn left / Turn right", example: "Rẽ phải ở ngã tư.", exampleEng: "Turn right at the intersection.", note: "" },
      { viet: "Dừng lại ở đây", eng: "Stop here", example: "Anh ơi, dừng lại ở đây nhé!", exampleEng: "Hey, stop here please!", note: "Essential for taxis!" },
      { viet: "Gần / Xa", eng: "Near / Far", example: "Chợ Bến Thành có gần không?", exampleEng: "Is Bến Thành Market nearby?", note: "" },
      { viet: "Bao xa? / Bao lâu?", eng: "How far? / How long?", example: "Đi bao lâu thì đến?", exampleEng: "How long until we arrive?", note: "" },
      { viet: "Địa chỉ", eng: "Address", example: "Địa chỉ của bạn là gì?", exampleEng: "What is your address?", note: "" },
      { viet: "Kẹt xe / Tắc đường", eng: "Traffic jam", example: "Đường đang kẹt xe.", exampleEng: "The road is stuck with traffic.", note: "Very common in HCM City!" },
      { viet: "Bản đồ / Google Maps", eng: "Map / Google Maps", example: "Tôi dùng Google Maps.", exampleEng: "I use Google Maps.", note: "" },
    ]
  },

  // ── WEEK 2: A1 BASICS ─────────────────────────────────────────────────────
  {
    id: 9, week: 2, level: "A1",
    title: "Family & People",
    subtitle: "Talk about people in your life",
    icon: "👨‍👩‍👧", color: "#2E7D32", lightColor: "#E8F5E9",
    grammarNote: "Vietnamese family terms double as pronouns! 'Anh' (older brother) is also 'you/he' for an older male. Matching pronoun to relationship shows respect.",
    conversationGoal: "Describe your family and ask about someone's family",
    cards: [
      { viet: "Gia đình", eng: "Family", example: "Gia đình bạn có mấy người?", exampleEng: "How many people in your family?", note: "" },
      { viet: "Bố / Ba", eng: "Father / Dad", example: "Ba tôi làm bác sĩ.", exampleEng: "My dad is a doctor.", note: "'Ba' is Southern, 'Bố' is Northern" },
      { viet: "Mẹ / Má", eng: "Mother / Mom", example: "Má tôi nấu ăn rất ngon.", exampleEng: "My mom cooks very deliciously.", note: "'Má' is Southern" },
      { viet: "Anh trai / Chị gái", eng: "Older brother / Older sister", example: "Anh trai tôi sống ở Hà Nội.", exampleEng: "My older brother lives in Hanoi.", note: "" },
      { viet: "Em trai / Em gái", eng: "Younger brother / Younger sister", example: "Em gái tôi rất dễ thương.", exampleEng: "My younger sister is very cute.", note: "" },
      { viet: "Con trai / Con gái", eng: "Son / Daughter", example: "Bạn có con trai không?", exampleEng: "Do you have a son?", note: "'Con' = child classifier" },
      { viet: "Vợ / Chồng", eng: "Wife / Husband", example: "Vợ tôi là người Việt.", exampleEng: "My wife is Vietnamese.", note: "" },
      { viet: "Bạn trai / Bạn gái", eng: "Boyfriend / Girlfriend", example: "Bạn trai tôi người Mỹ.", exampleEng: "My boyfriend is American.", note: "" },
      { viet: "Đồng nghiệp", eng: "Colleague", example: "Đây là đồng nghiệp của tôi.", exampleEng: "This is my colleague.", note: "" },
      { viet: "Bạn bè", eng: "Friends", example: "Bạn bè tôi rất vui tính.", exampleEng: "My friends are very cheerful.", note: "" },
    ]
  },

  {
    id: 10, week: 2, level: "A1",
    title: "Adjectives",
    subtitle: "Describe size, color, quality, and feeling",
    icon: "🎨", color: "#6A1B9A", lightColor: "#F3E5F5",
    grammarNote: "Adjectives come AFTER nouns: 'nhà đẹp' = 'house beautiful'. No verb needed — just adjective after noun. Intensify: rất (very, before), quá/lắm (too/very, after).",
    conversationGoal: "Describe objects, places, and people using adjectives",
    cards: [
      { viet: "Đẹp / Xấu", eng: "Beautiful / Ugly", example: "Việt Nam đẹp lắm!", exampleEng: "Vietnam is very beautiful!", note: "" },
      { viet: "Tốt / Kém", eng: "Good / Poor quality", example: "Chất lượng tốt.", exampleEng: "Good quality.", note: "" },
      { viet: "To / Nhỏ", eng: "Big / Small", example: "Phòng này to quá!", exampleEng: "This room is so big!", note: "'Lớn' also = big/great" },
      { viet: "Cao / Thấp", eng: "Tall / Short-Low", example: "Tòa nhà này rất cao.", exampleEng: "This building is very tall.", note: "" },
      { viet: "Đắt / Rẻ", eng: "Expensive / Cheap", example: "Đắt quá! Có rẻ hơn không?", exampleEng: "Too expensive! Is there cheaper?", note: "" },
      { viet: "Nhanh / Chậm", eng: "Fast / Slow", example: "Đi xe máy nhanh hơn.", exampleEng: "Going by motorbike is faster.", note: "'hơn' = more (comparative)" },
      { viet: "Nóng / Lạnh", eng: "Hot / Cold", example: "Trời nóng quá, cho tôi nước đá.", exampleEng: "Too hot, give me ice water.", note: "" },
      { viet: "Đỏ / Xanh / Vàng / Trắng / Đen", eng: "Red / Blue-Green / Yellow / White / Black", example: "Áo đỏ đẹp hơn áo xanh.", exampleEng: "The red shirt is nicer than the blue.", note: "'Xanh' = blue OR green" },
      { viet: "Mới / Cũ", eng: "New / Old (things)", example: "Điện thoại mới của tôi.", exampleEng: "My new phone.", note: "For objects — use trẻ/già for people" },
      { viet: "Sạch / Bẩn", eng: "Clean / Dirty", example: "Phòng này sạch sẽ.", exampleEng: "This room is clean.", note: "" },
    ]
  },

  {
    id: 11, week: 2, level: "A1",
    title: "Question Words",
    subtitle: "Ask anything with these 8 words",
    icon: "❓", color: "#00695C", lightColor: "#E0F2F1",
    grammarNote: "Vietnamese question words go at the END: 'Bạn tên là gì?' = 'You name is what?' This feels backward at first but becomes natural fast.",
    conversationGoal: "Form any question you need in a conversation",
    cards: [
      { viet: "Gì?", eng: "What?", example: "Cái này là gì?", exampleEng: "What is this?", note: "Goes at the END of the sentence" },
      { viet: "Ai?", eng: "Who?", example: "Người đó là ai?", exampleEng: "Who is that person?", note: "" },
      { viet: "Ở đâu?", eng: "Where?", example: "Bạn ở đâu?", exampleEng: "Where do you live?", note: "" },
      { viet: "Khi nào?", eng: "When?", example: "Khi nào bạn đến?", exampleEng: "When are you coming?", note: "" },
      { viet: "Tại sao?", eng: "Why?", example: "Tại sao bạn học tiếng Việt?", exampleEng: "Why are you learning Vietnamese?", note: "" },
      { viet: "Như thế nào?", eng: "How? / What is it like?", example: "Cuộc sống ở đây như thế nào?", exampleEng: "What is life like here?", note: "" },
      { viet: "Bao nhiêu?", eng: "How much / many?", example: "Bao nhiêu tiền?", exampleEng: "How much money?", note: "Essential for shopping!" },
      { viet: "Mấy?", eng: "How many? (small number)", example: "Mấy giờ?", exampleEng: "What time? (how many hours?)", note: "Use for small counts <10" },
      { viet: "Có không?", eng: "Is there? / Do you have?", example: "Có WiFi không?", exampleEng: "Is there WiFi?", note: "Yes/No question frame" },
      { viet: "Nào?", eng: "Which?", example: "Cái nào ngon hơn?", exampleEng: "Which one is more delicious?", note: "" },
    ]
  },

  {
    id: 12, week: 2, level: "A1",
    title: "Shopping & Money",
    subtitle: "Buy anything at markets and shops",
    icon: "🛍️", color: "#E65100", lightColor: "#FFF3E0",
    grammarNote: "Vietnamese dong (VND): 1 USD ≈ 25,000 VND. Locals drop 'nghìn' (thousand) — '50 nghìn' = 50,000 VND. Bargaining is expected at markets!",
    conversationGoal: "Negotiate prices, ask about products, pay correctly",
    cards: [
      { viet: "Cái này bao nhiêu?", eng: "How much is this?", example: "Cái này bao nhiêu tiền vậy?", exampleEng: "How much is this exactly?", note: "" },
      { viet: "Đắt quá!", eng: "Too expensive!", example: "Đắt quá! Bớt cho tôi được không?", exampleEng: "Too expensive! Can you reduce it?", note: "Essential at markets!" },
      { viet: "Bớt giá được không?", eng: "Can you lower the price?", example: "Bớt một chút được không?", exampleEng: "Can you lower it a little?", note: "Bargaining phrase" },
      { viet: "Tôi sẽ mua", eng: "I will buy it", example: "Được rồi, tôi sẽ mua.", exampleEng: "OK, I will buy it.", note: "" },
      { viet: "Có size khác / màu khác không?", eng: "Another size / color?", example: "Áo này có size lớn hơn không?", exampleEng: "Does this shirt have a bigger size?", note: "" },
      { viet: "Trả tiền mặt / Trả bằng thẻ", eng: "Pay cash / Pay by card", example: "Có thể trả bằng thẻ không?", exampleEng: "Can I pay by card?", note: "" },
      { viet: "Biên lai / Hóa đơn", eng: "Receipt / Invoice", example: "Cho tôi biên lai nhé.", exampleEng: "Give me a receipt please.", note: "" },
      { viet: "Hàng thật / Hàng giả", eng: "Genuine / Fake goods", example: "Đây là hàng thật hay hàng giả?", exampleEng: "Is this genuine or fake?", note: "At Ben Thanh market!" },
      { viet: "Siêu thị / Chợ / Cửa hàng", eng: "Supermarket / Market / Shop", example: "Siêu thị gần đây ở đâu?", exampleEng: "Where is the nearest supermarket?", note: "" },
      { viet: "Miễn phí", eng: "Free of charge", example: "Cái này miễn phí không?", exampleEng: "Is this free?", note: "" },
    ]
  },

  {
    id: 13, week: 2, level: "A1",
    title: "Work & Office",
    subtitle: "Communicate at the Vietnamese workplace",
    icon: "💼", color: "#37474F", lightColor: "#ECEFF1",
    grammarNote: "Work Vietnamese mixes lots of English! 'Meeting', 'deadline', 'email', 'report' are used as-is. Code-switching is normal and accepted in Vietnamese offices.",
    conversationGoal: "Introduce yourself at work, discuss tasks, join a meeting",
    cards: [
      { viet: "Tôi làm việc ở ___", eng: "I work at ___", example: "Tôi làm việc ở công ty Grab.", exampleEng: "I work at Grab.", note: "" },
      { viet: "Nghề nghiệp của bạn là gì?", eng: "What is your job?", example: "Anh làm nghề gì vậy?", exampleEng: "What do you do for work?", note: "" },
      { viet: "Cuộc họp / Họp nhóm", eng: "Meeting / Group meeting", example: "Cuộc họp lúc mấy giờ?", exampleEng: "What time is the meeting?", note: "" },
      { viet: "Báo cáo / Dự án", eng: "Report / Project", example: "Báo cáo phải nộp thứ Sáu.", exampleEng: "The report must be submitted Friday.", note: "" },
      { viet: "Bận / Rảnh", eng: "Busy / Free", example: "Hôm nay tôi bận. Ngày mai tôi rảnh.", exampleEng: "Today I'm busy. Tomorrow I'm free.", note: "" },
      { viet: "Văn phòng", eng: "Office", example: "Văn phòng ở tầng mấy?", exampleEng: "Which floor is the office on?", note: "" },
      { viet: "Làm thêm giờ", eng: "Work overtime", example: "Hôm nay tôi phải làm thêm giờ.", exampleEng: "Today I have to work overtime.", note: "" },
      { viet: "Lương / Thưởng", eng: "Salary / Bonus", example: "Lương tháng này khi nào trả?", exampleEng: "When is this month's salary paid?", note: "" },
      { viet: "Nhân viên / Sếp / Giám đốc", eng: "Employee / Boss / Director", example: "Sếp tôi rất tốt bụng.", exampleEng: "My boss is very kind.", note: "'Sếp' casual, 'Giám đốc' formal" },
      { viet: "Bạn có thể giúp tôi không?", eng: "Can you help me?", example: "Bạn có thể giúp tôi với báo cáo này không?", exampleEng: "Can you help me with this report?", note: "" },
    ]
  },

  {
    id: 14, week: 2, level: "A1",
    title: "Health & Body",
    subtitle: "Talk about health and visit the doctor",
    icon: "🏥", color: "#B71C1C", lightColor: "#FFEBEE",
    grammarNote: "'Bị' = to be negatively affected by. 'Tôi bị đau đầu' = I have a headache. Use 'bị' before all illnesses and accidents.",
    conversationGoal: "Describe symptoms, visit a clinic or pharmacy",
    cards: [
      { viet: "Đau đầu / Đau bụng", eng: "Headache / Stomachache", example: "Tôi bị đau đầu.", exampleEng: "I have a headache.", note: "'Bị' before all ailments" },
      { viet: "Sốt / Ho / Cảm", eng: "Fever / Cough / Cold", example: "Tôi bị sốt cao.", exampleEng: "I have a high fever.", note: "" },
      { viet: "Thuốc / Nhà thuốc", eng: "Medicine / Pharmacy", example: "Nhà thuốc gần đây ở đâu?", exampleEng: "Where is the nearest pharmacy?", note: "" },
      { viet: "Bác sĩ / Bệnh viện", eng: "Doctor / Hospital", example: "Tôi cần gặp bác sĩ.", exampleEng: "I need to see a doctor.", note: "" },
      { viet: "Tôi bị dị ứng với ___", eng: "I am allergic to ___", example: "Tôi bị dị ứng với tôm.", exampleEng: "I am allergic to shrimp.", note: "" },
      { viet: "Đầu / Mắt / Tai / Mũi", eng: "Head / Eyes / Ears / Nose", example: "Mắt tôi đau.", exampleEng: "My eyes hurt.", note: "" },
      { viet: "Tay / Chân / Lưng", eng: "Hand / Foot-Leg / Back", example: "Lưng tôi đau.", exampleEng: "My back hurts.", note: "" },
      { viet: "Khỏe / Ốm / Mệt", eng: "Healthy / Sick / Tired", example: "Bạn có khỏe không?", exampleEng: "Are you well?", note: "Standard greeting!" },
      { viet: "Nghỉ ngơi", eng: "To rest", example: "Bạn nên nghỉ ngơi nhiều hơn.", exampleEng: "You should rest more.", note: "" },
      { viet: "Uống thuốc", eng: "Take medicine", example: "Uống thuốc đúng giờ nhé.", exampleEng: "Take medicine on time, OK?", note: "" },
    ]
  },

  {
    id: 15, week: 2, level: "A1",
    title: "Tense Markers",
    subtitle: "Talk about past, present, and future",
    icon: "⏰", color: "#00695C", lightColor: "#E0F2F1",
    grammarNote: "Vietnamese tense: place particles BEFORE the verb. ĐÃ (done/past), ĐANG (doing now), SẼ (will/future), SẮP (about to). No verb changes — ever!",
    conversationGoal: "Tell stories, make plans, and describe ongoing actions",
    cards: [
      { viet: "Đã", eng: "Past marker — completed", example: "Tôi đã ăn rồi.", exampleEng: "I have already eaten.", note: "Place before verb for completed action" },
      { viet: "Đang", eng: "Present progressive — right now", example: "Tôi đang ăn.", exampleEng: "I am eating right now.", note: "Like '-ing' in English" },
      { viet: "Sẽ", eng: "Future marker — will", example: "Tôi sẽ ăn sau.", exampleEng: "I will eat later.", note: "" },
      { viet: "Sắp", eng: "About to — immediate future", example: "Tôi sắp đi.", exampleEng: "I am about to go.", note: "Stronger/more imminent than 'sẽ'" },
      { viet: "Rồi", eng: "Already / Done", example: "Xong rồi!", exampleEng: "Done already!", note: "Often placed at end" },
      { viet: "Chưa", eng: "Not yet", example: "Bạn ăn cơm chưa?", exampleEng: "Have you eaten yet?", note: "'Chưa' = negative of 'rồi'" },
      { viet: "Vừa", eng: "Just (recently completed)", example: "Tôi vừa đến.", exampleEng: "I just arrived.", note: "" },
      { viet: "Luôn / Thường xuyên", eng: "Always / Often", example: "Tôi thường xuyên uống cà phê sáng.", exampleEng: "I often drink coffee in the morning.", note: "" },
      { viet: "Thỉnh thoảng / Đôi khi", eng: "Sometimes / Occasionally", example: "Thỉnh thoảng tôi nấu ăn.", exampleEng: "Sometimes I cook.", note: "" },
      { viet: "Chưa bao giờ", eng: "Never (not yet ever)", example: "Tôi chưa bao giờ ăn sầu riêng.", exampleEng: "I have never eaten durian.", note: "" },
    ]
  },

  {
    id: 16, week: 2, level: "A1",
    title: "Feelings & Emotions",
    subtitle: "Express how you feel in any situation",
    icon: "😊", color: "#AD1457", lightColor: "#FCE4EC",
    grammarNote: "Emotions: 'Tôi cảm thấy ___' (I feel ___) or just the adjective: 'Tôi vui!' (I'm happy!). Vietnamese is direct about feelings.",
    conversationGoal: "Express emotions, react to situations, show empathy",
    cards: [
      { viet: "Vui / Hạnh phúc", eng: "Happy / Joyful", example: "Tôi rất vui khi gặp bạn!", exampleEng: "I'm very happy to meet you!", note: "" },
      { viet: "Buồn", eng: "Sad", example: "Tại sao bạn buồn vậy?", exampleEng: "Why are you sad?", note: "" },
      { viet: "Giận / Tức", eng: "Angry", example: "Tôi đang hơi giận.", exampleEng: "I'm a bit angry.", note: "'Tức' = more intense anger" },
      { viet: "Sợ / Lo lắng", eng: "Scared / Worried", example: "Tôi lo lắng về bài kiểm tra.", exampleEng: "I'm worried about the test.", note: "" },
      { viet: "Mệt / Mệt mỏi", eng: "Tired / Exhausted", example: "Ôi, tôi mệt quá!", exampleEng: "Oh, I'm so tired!", note: "" },
      { viet: "Ngạc nhiên / Bất ngờ", eng: "Surprised / Shocked", example: "Tôi rất ngạc nhiên!", exampleEng: "I am very surprised!", note: "" },
      { viet: "Thích / Yêu thích", eng: "Like / Love (preference)", example: "Tôi rất thích Việt Nam!", exampleEng: "I really like Vietnam!", note: "" },
      { viet: "Nhớ nhà", eng: "Homesick", example: "Đôi khi tôi bị nhớ nhà.", exampleEng: "Sometimes I get homesick.", note: "" },
      { viet: "Thoải mái / Tự tin", eng: "Comfortable / Confident", example: "Tôi cảm thấy thoải mái.", exampleEng: "I feel comfortable.", note: "" },
      { viet: "Thú vị / Chán", eng: "Interesting / Boring", example: "Tiếng Việt thú vị lắm!", exampleEng: "Vietnamese is very interesting!", note: "" },
    ]
  },

  // ── WEEK 3: A1+ DAILY LIFE ────────────────────────────────────────────────
  {
    id: 17, week: 3, level: "A1+",
    title: "Home & Living",
    subtitle: "Talk about your apartment and daily life",
    icon: "🏠", color: "#4527A0", lightColor: "#EDE7F6",
    grammarNote: "Classifiers before nouns: 'một CĂN nhà' (one house), 'một CÁI bàn' (one table). If unsure, 'cái' works for most objects.",
    conversationGoal: "Describe your home, discuss renting, explain your daily routine",
    cards: [
      { viet: "Căn hộ / Nhà trọ", eng: "Apartment / Rented room", example: "Tôi thuê một căn hộ ở quận 1.", exampleEng: "I rent an apartment in District 1.", note: "" },
      { viet: "Thuê nhà / Giá thuê", eng: "Rent a house / Rent price", example: "Giá thuê nhà bao nhiêu một tháng?", exampleEng: "How much is the rent per month?", note: "" },
      { viet: "Phòng ngủ / Phòng khách / Nhà bếp", eng: "Bedroom / Living room / Kitchen", example: "Căn hộ của tôi có hai phòng ngủ.", exampleEng: "My apartment has two bedrooms.", note: "" },
      { viet: "Máy lạnh / Quạt máy", eng: "Air conditioning / Electric fan", example: "Phòng có máy lạnh không?", exampleEng: "Does the room have AC?", note: "Essential in HCM City!" },
      { viet: "Hàng xóm / Chủ nhà", eng: "Neighbor / Landlord", example: "Chủ nhà của tôi rất tốt bụng.", exampleEng: "My landlord is very kind.", note: "" },
      { viet: "Quận / Phường / Hẻm", eng: "District / Ward / Alley", example: "Tôi sống trong hẻm.", exampleEng: "I live in an alley.", note: "Hẻm = narrow alley — very local!" },
      { viet: "Dọn dẹp / Giặt đồ", eng: "Clean up / Do laundry", example: "Cuối tuần tôi dọn dẹp nhà.", exampleEng: "On weekends I clean the house.", note: "" },
      { viet: "Nấu ăn / Ăn ngoài", eng: "Cook at home / Eat out", example: "Bạn hay nấu ăn hay ăn ngoài?", exampleEng: "Do you usually cook or eat out?", note: "" },
      { viet: "Hóa đơn điện nước", eng: "Electricity and water bill", example: "Hóa đơn điện nước bao nhiêu?", exampleEng: "How much is the electricity and water bill?", note: "" },
      { viet: "Internet / WiFi", eng: "Internet / WiFi", example: "WiFi ở đây chậm quá.", exampleEng: "The WiFi here is too slow.", note: "" },
    ]
  },

  {
    id: 18, week: 3, level: "A1+",
    title: "Transport Deep Dive",
    subtitle: "Master HCM City's chaotic streets",
    icon: "🏍️", color: "#1565C0", lightColor: "#E3F0FF",
    grammarNote: "HCM City tip: always negotiate Grab/taxi price before getting in. 'Bao nhiêu từ đây đến ___?' = How much from here to ___?",
    conversationGoal: "Use Grab confidently, navigate public transport, talk about commuting",
    cards: [
      { viet: "Xe máy / Xe đạp điện", eng: "Motorbike / Electric bicycle", example: "Đi xe máy nhanh hơn.", exampleEng: "Going by motorbike is faster.", note: "" },
      { viet: "Xe buýt / Xe buýt nhanh BRT", eng: "Bus / BRT bus", example: "Xe buýt số mấy đi quận 1?", exampleEng: "Which bus goes to District 1?", note: "" },
      { viet: "Xe ôm / Grab bike", eng: "Motorbike taxi / Grab bike", example: "Tôi hay đi Grab bike.", exampleEng: "I often ride Grab bike.", note: "Grab = dominant ride app" },
      { viet: "Sân bay / Bến xe / Bến tàu", eng: "Airport / Bus station / Boat dock", example: "Sân bay cách đây bao xa?", exampleEng: "How far is the airport from here?", note: "" },
      { viet: "Đèn đỏ / Đèn xanh / Đèn vàng", eng: "Red / Green / Yellow light", example: "Dừng lại ở đèn đỏ.", exampleEng: "Stop at the red light.", note: "" },
      { viet: "Ngã tư / Ngã ba / Vòng xuyến", eng: "4-way / T-junction / Roundabout", example: "Rẽ trái ở ngã tư.", exampleEng: "Turn left at the intersection.", note: "" },
      { viet: "Bên trái / Bên phải / Phía trước", eng: "Left side / Right side / Ahead", example: "Quán ăn ở bên phải.", exampleEng: "The restaurant is on the right.", note: "" },
      { viet: "Gần đây / Cách đây", eng: "Nearby / Away from here", example: "Cách đây khoảng 500 mét.", exampleEng: "About 500 meters from here.", note: "" },
      { viet: "Mũ bảo hiểm", eng: "Helmet", example: "Nhớ đội mũ bảo hiểm!", exampleEng: "Remember to wear a helmet!", note: "Required by law in VN!" },
      { viet: "Đổ xăng", eng: "Fill up petrol", example: "Cho tôi đổ xăng đầy bình.", exampleEng: "Fill up the tank for me.", note: "" },
    ]
  },

  {
    id: 19, week: 3, level: "A1+",
    title: "Vietnamese Food Deep Dive",
    subtitle: "Order like a local at any quán",
    icon: "🍛", color: "#BF360C", lightColor: "#FBE9E7",
    grammarNote: "Food classifiers: 'tô' (bowl for soup), 'đĩa' (plate), 'ly/cốc' (glass), 'ổ/cái' (unit for bánh mì). Using the right classifier instantly sounds more local.",
    conversationGoal: "Order a full meal, make dietary requests, compliment the food",
    cards: [
      { viet: "Phở bò / Phở gà / Phở tái", eng: "Beef pho / Chicken pho / Rare beef pho", example: "Tôi muốn một tô phở bò tái.", exampleEng: "I want a bowl of rare beef pho.", note: "Tái=rare, chín=well done" },
      { viet: "Bún bò Huế / Bún riêu", eng: "Hue beef noodle / Crab noodle soup", example: "Bún bò Huế cay hơn phở.", exampleEng: "Bún bò Huế is spicier than pho.", note: "Very popular in HCM City" },
      { viet: "Cơm tấm / Cơm chiên", eng: "Broken rice / Fried rice", example: "Cơm tấm sườn bì chả.", exampleEng: "Broken rice with grilled pork.", note: "Classic Southern breakfast" },
      { viet: "Bánh xèo / Gỏi cuốn", eng: "Sizzling crepe / Fresh spring rolls", example: "Bánh xèo ăn với rau sống.", exampleEng: "Sizzling crepe with fresh herbs.", note: "" },
      { viet: "Rau sống / Giá đỗ", eng: "Fresh herbs / Bean sprouts", example: "Cho thêm rau sống.", exampleEng: "Give me more fresh herbs.", note: "" },
      { viet: "Nước chấm / Tương hoisin", eng: "Fish sauce dip / Hoisin sauce", example: "Nước chấm để ở đâu?", exampleEng: "Where is the dipping sauce?", note: "" },
      { viet: "Ít đường / Nhiều đường", eng: "Less sugar / More sugar", example: "Cà phê ít đường nhé.", exampleEng: "Coffee with less sugar please.", note: "" },
      { viet: "Ăn chay / Không ăn thịt heo", eng: "Vegetarian / No pork", example: "Có món không có thịt không?", exampleEng: "Is there a dish without meat?", note: "" },
      { viet: "Trà đá", eng: "Free iced tea", example: "Trà đá miễn phí không?", exampleEng: "Is iced tea free?", note: "Usually free in South VN!" },
      { viet: "Sầu riêng / Chôm chôm / Xoài", eng: "Durian / Rambutan / Mango", example: "Bạn có dám ăn sầu riêng không?", exampleEng: "Do you dare to eat durian?", note: "Divisive but iconic fruit!" },
    ]
  },

  {
    id: 20, week: 3, level: "A1+",
    title: "Socializing & Small Talk",
    subtitle: "Make real connections with Vietnamese people",
    icon: "☕", color: "#00695C", lightColor: "#E0F2F1",
    grammarNote: "Vietnamese people love personal questions! 'Kết hôn chưa?', 'Lương bao nhiêu?' aren't rude — they show care. Answer 'chưa' (not yet) if needed.",
    conversationGoal: "Have a genuine 5-minute conversation with a Vietnamese colleague",
    cards: [
      { viet: "Bạn quê ở đâu?", eng: "Where are you from (hometown)?", example: "Bạn quê ở đâu vậy?", exampleEng: "Where is your hometown?", note: "Very common opener" },
      { viet: "Bạn ở đây lâu chưa?", eng: "Have you been here long?", example: "Bạn ở Sài Gòn lâu chưa?", exampleEng: "Have you been in Saigon long?", note: "" },
      { viet: "Tôi mới đến / Tôi ở đây được ___", eng: "I just arrived / I've been here for ___", example: "Tôi ở đây được 6 tháng rồi.", exampleEng: "I've been here 6 months already.", note: "" },
      { viet: "Cuối tuần bạn làm gì?", eng: "What do you do on weekends?", example: "Cuối tuần bạn thường làm gì?", exampleEng: "What do you usually do on weekends?", note: "" },
      { viet: "Sở thích của bạn là gì?", eng: "What are your hobbies?", example: "Sở thích của bạn là gì?", exampleEng: "What are your hobbies?", note: "" },
      { viet: "Bạn đã kết hôn chưa?", eng: "Are you married yet?", example: "Bạn đã kết hôn chưa?", exampleEng: "Are you married yet?", note: "Normal question in VN!" },
      { viet: "Chưa, còn độc thân", eng: "Not yet, still single", example: "Chưa, tôi còn độc thân.", exampleEng: "Not yet, I'm still single.", note: "" },
      { viet: "Hay lắm! / Thật không?", eng: "That's great! / Really?", example: "Thật không? Tôi không tin!", exampleEng: "Really? I can't believe it!", note: "" },
      { viet: "Chúng ta đi uống cà phê nhé?", eng: "Shall we go for coffee?", example: "Chiều nay chúng ta đi uống cà phê nhé?", exampleEng: "Shall we go for coffee this afternoon?", note: "Classic VN social invite" },
      { viet: "Lần sau nhé!", eng: "Next time!", example: "Tôi bận rồi. Lần sau nhé!", exampleEng: "I'm busy. Next time!", note: "Polite way to decline" },
    ]
  },

  {
    id: 21, week: 3, level: "A1+",
    title: "Sentence Particles",
    subtitle: "Sound natural with Vietnamese particles",
    icon: "🎯", color: "#4527A0", lightColor: "#EDE7F6",
    grammarNote: "Sentence-ending particles add tone and nuance — they're like emoji for speech! 'Nhé' softens requests, 'ạ' shows respect, 'đó/đấy' emphasizes. Using them = sounding fluent.",
    conversationGoal: "Use particles to make sentences sound natural and truly Vietnamese",
    cards: [
      { viet: "Nhé", eng: "OK? / Right? (softens request)", example: "Chúng ta đi ăn nhé?", exampleEng: "Let's go eat, OK?", note: "Very common — softens suggestions" },
      { viet: "Ạ", eng: "Respectful particle", example: "Dạ, tôi hiểu rồi ạ.", exampleEng: "Yes, I understand (respectfully).", note: "Always use with elders/bosses" },
      { viet: "Đó / Đấy", eng: "Emphasis particle (that's it!)", example: "Ngon đó!", exampleEng: "That's delicious!", note: "'Đó' = Southern, 'đấy' = Northern" },
      { viet: "Nè / Này", eng: "Hey look / Here (showing)", example: "Nè, nhìn cái này!", exampleEng: "Hey look, look at this!", note: "'Nè' is very Southern" },
      { viet: "Ơi", eng: "Hey! (calling attention)", example: "Anh ơi! Tính tiền!", exampleEng: "Excuse me! The bill!", note: "Anh ơi/Chị ơi for staff" },
      { viet: "Thôi", eng: "OK enough / Let's just", example: "Thôi, đừng lo.", exampleEng: "OK, don't worry about it.", note: "" },
      { viet: "Mà", eng: "But / I already said! (protest)", example: "Tôi nói rồi mà!", exampleEng: "But I already told you!", note: "" },
      { viet: "Chứ", eng: "Of course / right? (confirmation)", example: "Bạn biết điều đó chứ?", exampleEng: "You know that, right?", note: "" },
      { viet: "Vậy", eng: "So / Thus / Like that", example: "Vậy thì được rồi.", exampleEng: "So that's fine then.", note: "" },
      { viet: "Luôn", eng: "Right away / As well (Southern)", example: "Cho tôi thêm một tô luôn.", exampleEng: "Give me another bowl while you're at it.", note: "'Luôn' at end = 'while you're at it'" },
    ]
  },

  {
    id: 22, week: 3, level: "A1+",
    title: "Weather & Environment",
    subtitle: "Talk about HCM City's extreme climate",
    icon: "⛅", color: "#0277BD", lightColor: "#E1F5FE",
    grammarNote: "Weather: 'Trời + adjective' = 'The weather is ___'. 'Trời nóng' = hot, 'Trời mưa' = raining. Simple pattern for all weather.",
    conversationGoal: "Discuss weather, seasons, and make weather-based plans",
    cards: [
      { viet: "Thời tiết / Khí hậu", eng: "Weather / Climate", example: "Thời tiết hôm nay thế nào?", exampleEng: "How is the weather today?", note: "" },
      { viet: "Nóng bức / Nóng ẩm", eng: "Sweltering / Hot and humid", example: "Ở Sài Gòn nóng quanh năm.", exampleEng: "In Saigon it's hot year-round.", note: "" },
      { viet: "Mưa / Đổ mưa / Mưa lớn", eng: "Rain / Pouring / Heavy rain", example: "Trời đang đổ mưa lớn.", exampleEng: "It's pouring heavily.", note: "" },
      { viet: "Mùa mưa / Mùa khô", eng: "Rainy season / Dry season", example: "Mùa mưa từ tháng 5 đến tháng 11.", exampleEng: "Rainy season is May to November.", note: "HCM City only has 2 seasons!" },
      { viet: "Nắng / Có nắng", eng: "Sunny / It's sunny", example: "Trời nắng to, nhớ bôi kem chống nắng!", exampleEng: "Very sunny, remember sunscreen!", note: "" },
      { viet: "Gió / Mát mẻ", eng: "Wind / Cool breeze", example: "Buổi tối mát mẻ hơn ban ngày.", exampleEng: "Evenings are cooler than daytime.", note: "" },
      { viet: "Ngập lụt / Ngập nước", eng: "Flood / Waterlogged road", example: "Sau mưa lớn, đường bị ngập.", exampleEng: "After heavy rain, the road floods.", note: "Very common in HCM City!" },
      { viet: "Mang ô / Áo mưa", eng: "Bring umbrella / Raincoat", example: "Nhớ mang ô, sắp mưa rồi.", exampleEng: "Remember your umbrella, it's about to rain.", note: "" },
      { viet: "Ô nhiễm không khí", eng: "Air pollution", example: "Hôm nay ô nhiễm không khí nặng.", exampleEng: "Today air pollution is heavy.", note: "Common in HCM City" },
      { viet: "Nhiệt độ", eng: "Temperature", example: "Nhiệt độ hôm nay là bao nhiêu?", exampleEng: "What is today's temperature?", note: "" },
    ]
  },

  {
    id: 23, week: 3, level: "A1+",
    title: "Hobbies & Leisure",
    subtitle: "Talk about what you enjoy doing",
    icon: "🎮", color: "#AD1457", lightColor: "#FCE4EC",
    grammarNote: "'Tôi hay ___' = I often ___. 'Tôi thích ___' = I like ___. 'Tôi giỏi ___' = I'm good at ___. Three patterns unlock almost any hobby conversation.",
    conversationGoal: "Discuss hobbies, invite someone out, decline politely",
    cards: [
      { viet: "Đọc sách / Nghe nhạc", eng: "Read books / Listen to music", example: "Tôi thích đọc sách trước khi ngủ.", exampleEng: "I like reading before sleeping.", note: "" },
      { viet: "Xem phim / Xem Netflix", eng: "Watch movies / Watch Netflix", example: "Cuối tuần tôi hay xem phim.", exampleEng: "On weekends I often watch movies.", note: "" },
      { viet: "Chơi thể thao / Tập gym", eng: "Play sports / Go to gym", example: "Bạn có chơi thể thao không?", exampleEng: "Do you play sports?", note: "" },
      { viet: "Đi du lịch / Khám phá", eng: "Travel / Explore", example: "Tôi rất thích đi du lịch.", exampleEng: "I really like to travel.", note: "" },
      { viet: "Chụp ảnh / Quay video", eng: "Take photos / Record video", example: "Bạn chụp ảnh đẹp lắm!", exampleEng: "You take beautiful photos!", note: "" },
      { viet: "Nấu ăn / Học nấu ăn", eng: "Cook / Learn to cook", example: "Tôi đang học nấu ăn Việt Nam.", exampleEng: "I'm learning to cook Vietnamese food.", note: "" },
      { viet: "Cà phê / Nhậu", eng: "Go for coffee / Drink socially", example: "Tối nay đi nhậu không?", exampleEng: "Going for drinks tonight?", note: "'Nhậu' = social drinking — very Vietnamese!" },
      { viet: "Chơi game / Xem YouTube", eng: "Play games / Watch YouTube", example: "Bạn hay chơi game gì?", exampleEng: "What games do you usually play?", note: "" },
      { viet: "Yoga / Thiền định", eng: "Yoga / Meditation", example: "Buổi sáng tôi tập yoga.", exampleEng: "I do yoga in the morning.", note: "" },
      { viet: "Xin lỗi, tôi bận rồi", eng: "Sorry, I'm already busy", example: "Xin lỗi, tôi bận rồi. Lần khác nhé!", exampleEng: "Sorry, I'm busy. Another time!", note: "" },
    ]
  },

  {
    id: 24, week: 3, level: "A1+",
    title: "Grammar: Connectors",
    subtitle: "Link ideas into natural sentences",
    icon: "🔗", color: "#2E7D32", lightColor: "#E8F5E9",
    grammarNote: "These 'glue words' make up ~40% of all Vietnamese text. Mastering them means you understand the skeleton of every sentence even without knowing all the vocabulary.",
    conversationGoal: "Build longer, more natural sentences using linking words",
    cards: [
      { viet: "Và", eng: "And", example: "Tôi ăn cơm và uống nước.", exampleEng: "I eat rice and drink water.", note: "Most common word in Vietnamese!" },
      { viet: "Nhưng / Tuy nhiên", eng: "But / However", example: "Đắt nhưng ngon.", exampleEng: "Expensive but delicious.", note: "" },
      { viet: "Vì / Bởi vì", eng: "Because", example: "Tôi đến muộn vì kẹt xe.", exampleEng: "I arrived late because of traffic.", note: "" },
      { viet: "Nếu ... thì", eng: "If ... then", example: "Nếu trời mưa thì tôi không đi.", exampleEng: "If it rains then I won't go.", note: "" },
      { viet: "Hoặc / Hay", eng: "Or", example: "Bạn muốn trà hay cà phê?", exampleEng: "Do you want tea or coffee?", note: "" },
      { viet: "Vì vậy / Do đó", eng: "Therefore / So", example: "Tôi mệt, vì vậy tôi không đi.", exampleEng: "I'm tired, so I won't go.", note: "" },
      { viet: "Mặc dù ... nhưng", eng: "Although ... but", example: "Mặc dù đắt nhưng tôi vẫn mua.", exampleEng: "Although expensive, I still bought it.", note: "" },
      { viet: "Rất / Quá / Lắm", eng: "Very / Too / Very (colloquial)", example: "Vui lắm! Đắt quá! Rất ngon!", exampleEng: "Very fun! Too expensive! Very delicious!", note: "'Rất' before, 'quá/lắm' after adj" },
      { viet: "Cũng / Cũng vậy", eng: "Also / Same (me too)", example: "Tôi cũng thích phở.", exampleEng: "I also like pho.", note: "" },
      { viet: "Chỉ ... thôi", eng: "Only ... (that's all)", example: "Tôi chỉ nói một ít tiếng Việt thôi.", exampleEng: "I only speak a little Vietnamese.", note: "'Chỉ...thôi' wraps the limit" },
    ]
  },

  // ── WEEK 4: A2 CONVERSATION ───────────────────────────────────────────────
  {
    id: 25, week: 4, level: "A2",
    title: "Business Vietnamese",
    subtitle: "Handle professional situations confidently",
    icon: "🤝", color: "#37474F", lightColor: "#ECEFF1",
    grammarNote: "Formal Vietnamese: use 'Kính thưa' (Dear/Respected) in letters, 'Trân trọng' (Respectfully) to close emails. Always use 'anh/chị' + 'ạ' in business.",
    conversationGoal: "Conduct a basic meeting, make proposals, discuss work professionally",
    cards: [
      { viet: "Hợp đồng / Ký hợp đồng", eng: "Contract / Sign a contract", example: "Chúng ta ký hợp đồng ngày mai.", exampleEng: "We'll sign the contract tomorrow.", note: "" },
      { viet: "Đề xuất / Đề nghị", eng: "Proposal / Suggestion", example: "Tôi có một đề xuất mới.", exampleEng: "I have a new proposal.", note: "" },
      { viet: "Ngân sách / Doanh thu", eng: "Budget / Revenue", example: "Ngân sách dự án là bao nhiêu?", exampleEng: "What is the project budget?", note: "" },
      { viet: "Khách hàng / Đối tác", eng: "Customer / Partner", example: "Khách hàng rất hài lòng.", exampleEng: "The client is very satisfied.", note: "" },
      { viet: "Kế hoạch / Chiến lược", eng: "Plan / Strategy", example: "Kế hoạch của chúng ta là gì?", exampleEng: "What is our plan?", note: "" },
      { viet: "Đồng ý / Không đồng ý", eng: "Agree / Disagree", example: "Tôi đồng ý với bạn.", exampleEng: "I agree with you.", note: "" },
      { viet: "Theo tôi...", eng: "In my opinion...", example: "Theo tôi, chúng ta nên thử.", exampleEng: "In my opinion, we should try.", note: "" },
      { viet: "Chuyên nghiệp / Hiệu quả", eng: "Professional / Efficient", example: "Nhóm này làm việc rất chuyên nghiệp.", exampleEng: "This team works very professionally.", note: "" },
      { viet: "Trân trọng", eng: "Respectfully (email closing)", example: "Trân trọng, Nguyễn Văn Nam.", exampleEng: "Respectfully, Nguyen Van Nam.", note: "Standard email sign-off" },
      { viet: "Cần xác nhận lại", eng: "Need to confirm again", example: "Tôi cần xác nhận lại với sếp.", exampleEng: "I need to confirm again with my boss.", note: "" },
    ]
  },

  {
    id: 26, week: 4, level: "A2",
    title: "Storytelling & Past",
    subtitle: "Tell stories about your experiences",
    icon: "📖", color: "#4527A0", lightColor: "#EDE7F6",
    grammarNote: "Story structure: 'Hôm qua/Tuần trước + đã'. Sequence with: đầu tiên (first), sau đó (then), cuối cùng (finally).",
    conversationGoal: "Narrate a past event, share an anecdote, react to others' stories",
    cards: [
      { viet: "Hôm qua / Tuần trước / Tháng trước", eng: "Yesterday / Last week / Last month", example: "Tuần trước tôi đã đi Đà Lạt.", exampleEng: "Last week I went to Da Lat.", note: "" },
      { viet: "Đầu tiên", eng: "First / Firstly", example: "Đầu tiên, chúng tôi đến sân bay.", exampleEng: "First, we arrived at the airport.", note: "" },
      { viet: "Sau đó / Tiếp theo", eng: "After that / Next", example: "Sau đó, chúng tôi ăn tối.", exampleEng: "After that, we had dinner.", note: "" },
      { viet: "Cuối cùng / Kết quả là", eng: "Finally / As a result", example: "Cuối cùng, chúng tôi về nhà.", exampleEng: "Finally, we went home.", note: "" },
      { viet: "Lúc đó / Vào thời điểm đó", eng: "At that time / At that moment", example: "Lúc đó tôi không biết phải làm gì.", exampleEng: "At that time I didn't know what to do.", note: "" },
      { viet: "Bất ngờ / Thình lình", eng: "Suddenly / Unexpectedly", example: "Bất ngờ, trời đổ mưa.", exampleEng: "Suddenly, the sky poured rain.", note: "" },
      { viet: "May mắn / Không may", eng: "Luckily / Unfortunately", example: "May mắn, tôi mang ô.", exampleEng: "Luckily, I brought an umbrella.", note: "" },
      { viet: "Thật ra / Thực ra", eng: "Actually / In fact", example: "Thật ra, tôi đã biết rồi.", exampleEng: "Actually, I already knew.", note: "" },
      { viet: "Cuối cùng thì", eng: "In the end...", example: "Cuối cùng thì chúng tôi thắng!", exampleEng: "In the end we won!", note: "" },
      { viet: "Thú vị thật!", eng: "That's really interesting!", example: "Thú vị thật! Kể tiếp đi!", exampleEng: "How interesting! Keep telling the story!", note: "" },
    ]
  },

  {
    id: 27, week: 4, level: "A2",
    title: "Opinions & Discussion",
    subtitle: "Share your views and discuss topics",
    icon: "💬", color: "#00695C", lightColor: "#E0F2F1",
    grammarNote: "'Tôi nghĩ (rằng)' = I think (that). Vietnamese discussions are typically polite — disagreement is expressed softly with hedges like 'có lẽ', 'tôi không chắc'.",
    conversationGoal: "Express opinions, agree/disagree politely, discuss topics at length",
    cards: [
      { viet: "Tôi nghĩ rằng...", eng: "I think that...", example: "Tôi nghĩ rằng việc học tiếng Việt rất quan trọng.", exampleEng: "I think learning Vietnamese is very important.", note: "" },
      { viet: "Theo tôi / Theo quan điểm của tôi", eng: "In my opinion / From my perspective", example: "Theo tôi, đây là lựa chọn tốt nhất.", exampleEng: "In my opinion, this is the best choice.", note: "" },
      { viet: "Tôi đồng ý / Tôi không đồng ý", eng: "I agree / I disagree", example: "Tôi hoàn toàn đồng ý với bạn.", exampleEng: "I completely agree with you.", note: "" },
      { viet: "Tôi không chắc / Có lẽ", eng: "I'm not sure / Perhaps", example: "Có lẽ chúng ta nên hỏi lại.", exampleEng: "Maybe we should ask again.", note: "" },
      { viet: "Tốt hơn nếu...", eng: "It would be better if...", example: "Tốt hơn nếu chúng ta chuẩn bị trước.", exampleEng: "It would be better if we prepare in advance.", note: "" },
      { viet: "Mặt khác / Ngược lại", eng: "On the other hand / Conversely", example: "Mặt khác, chi phí rất cao.", exampleEng: "On the other hand, the cost is very high.", note: "" },
      { viet: "Tóm lại / Nói tóm lại", eng: "In summary / To sum up", example: "Tóm lại, tôi ủng hộ kế hoạch này.", exampleEng: "In summary, I support this plan.", note: "" },
      { viet: "Điều quan trọng nhất là...", eng: "The most important thing is...", example: "Điều quan trọng nhất là kiên nhẫn.", exampleEng: "The most important thing is patience.", note: "" },
      { viet: "Tôi muốn bổ sung rằng...", eng: "I want to add that...", example: "Tôi muốn bổ sung rằng chi phí cũng quan trọng.", exampleEng: "I want to add that cost is also important.", note: "" },
      { viet: "Bạn nghĩ sao?", eng: "What do you think?", example: "Tôi đã nói xong. Bạn nghĩ sao?", exampleEng: "I've finished. What do you think?", note: "" },
    ]
  },

  {
    id: 28, week: 4, level: "A2",
    title: "Culture & Society",
    subtitle: "Understand the context behind the language",
    icon: "🏛️", color: "#BF360C", lightColor: "#FBE9E7",
    grammarNote: "Cultural vocabulary is compound: 'văn hóa' (culture), 'phong tục' (customs), 'lễ hội' (festival). Understanding these lets you participate in Vietnamese life.",
    conversationGoal: "Discuss Vietnamese culture, traditions, and participate in cultural conversations",
    cards: [
      { viet: "Tết Nguyên Đán", eng: "Vietnamese Lunar New Year", example: "Tết là ngày lễ quan trọng nhất.", exampleEng: "Tet is the most important holiday.", note: "" },
      { viet: "Lì xì", eng: "Lucky money (red envelope)", example: "Ngày Tết, ông bà cho cháu lì xì.", exampleEng: "On Tet, grandparents give lucky money.", note: "" },
      { viet: "Phong tục / Truyền thống", eng: "Custom / Tradition", example: "Phong tục Việt Nam rất đặc sắc.", exampleEng: "Vietnamese customs are very unique.", note: "" },
      { viet: "Áo dài", eng: "Traditional Vietnamese dress", example: "Áo dài rất đẹp và thanh lịch.", exampleEng: "Áo dài is very beautiful and elegant.", note: "" },
      { viet: "Chùa / Đền / Đình", eng: "Buddhist pagoda / Temple / Communal house", example: "Chùa này rất cổ kính.", exampleEng: "This pagoda is very ancient.", note: "" },
      { viet: "Tôn trọng người lớn tuổi", eng: "Respect for elders", example: "Người Việt rất tôn trọng người lớn tuổi.", exampleEng: "Vietnamese people greatly respect elders.", note: "Core value in VN culture" },
      { viet: "Mặt mũi / Thể diện", eng: "Face (reputation/honor)", example: "Giữ thể diện rất quan trọng.", exampleEng: "Maintaining face is very important.", note: "Key concept in VN society" },
      { viet: "Người Sài Gòn / Dân Sài Gòn", eng: "Saigonese person / Saigon locals", example: "Người Sài Gòn rất thân thiện và năng động.", exampleEng: "Saigonese are very friendly and energetic.", note: "" },
      { viet: "Văn hóa ẩm thực", eng: "Food culture", example: "Văn hóa ẩm thực Việt Nam rất phong phú.", exampleEng: "Vietnamese food culture is very rich.", note: "" },
      { viet: "Cà phê cóc / Quán cóc", eng: "Street coffee stall / Street stall", example: "Cà phê cóc rẻ hơn cà phê trong tiệm.", exampleEng: "Street coffee is cheaper than café coffee.", note: "Quintessentially Vietnamese!" },
    ]
  },

  {
    id: 29, week: 4, level: "A2",
    title: "Banking & Admin",
    subtitle: "Handle bureaucracy and financial tasks",
    icon: "🏦", color: "#1565C0", lightColor: "#E3F0FF",
    grammarNote: "'Tôi cần ___' (I need) + 'Tôi muốn ___' (I want) = your two most important admin phrases. State what you need clearly and staff will guide you.",
    conversationGoal: "Open a bank account, handle admin tasks, understand official Vietnamese",
    cards: [
      { viet: "Ngân hàng / Tài khoản", eng: "Bank / Account", example: "Tôi muốn mở tài khoản ngân hàng.", exampleEng: "I want to open a bank account.", note: "" },
      { viet: "Rút tiền / Gửi tiền / Chuyển tiền", eng: "Withdraw / Deposit / Transfer money", example: "Tôi muốn chuyển tiền đến tài khoản này.", exampleEng: "I want to transfer money to this account.", note: "" },
      { viet: "Hộ chiếu / Căn cước công dân", eng: "Passport / National ID card", example: "Bạn cần xuất trình hộ chiếu.", exampleEng: "You need to present your passport.", note: "" },
      { viet: "Điền vào mẫu đơn / Ký tên", eng: "Fill in the form / Sign your name", example: "Vui lòng ký tên ở đây.", exampleEng: "Please sign your name here.", note: "" },
      { viet: "Thuế / Phí dịch vụ", eng: "Tax / Service fee", example: "Phí dịch vụ là bao nhiêu?", exampleEng: "What is the service fee?", note: "" },
      { viet: "Hóa đơn / Biên nhận", eng: "Invoice / Receipt", example: "Bạn có thể xuất hóa đơn không?", exampleEng: "Can you issue an invoice?", note: "" },
      { viet: "Bảo hiểm sức khỏe", eng: "Health insurance", example: "Tôi cần mua bảo hiểm sức khỏe.", exampleEng: "I need to buy health insurance.", note: "" },
      { viet: "Visa / Giấy phép lao động", eng: "Visa / Work permit", example: "Tôi cần gia hạn visa.", exampleEng: "I need to renew my visa.", note: "Critical for expats!" },
      { viet: "Đại sứ quán / Lãnh sự quán", eng: "Embassy / Consulate", example: "Đại sứ quán Anh ở đâu?", exampleEng: "Where is the British embassy?", note: "" },
      { viet: "Thanh toán trực tuyến", eng: "Online payment", example: "Tôi muốn thanh toán trực tuyến.", exampleEng: "I want to pay online.", note: "" },
    ]
  },

  {
    id: 30, week: 4, level: "A2",
    title: "Fluency Breakthrough",
    subtitle: "Hold a 10-minute conversation with confidence",
    icon: "🌟", color: "#4527A0", lightColor: "#EDE7F6",
    grammarNote: "At A2, the best skill is paraphrasing: when you don't know a word, describe it! 'Cái dùng để ___ đó' = 'The thing used for ___'. This keeps conversations flowing.",
    conversationGoal: "Hold a 10-minute conversation on any familiar topic in Vietnamese",
    cards: [
      { viet: "Xin lỗi, tôi chưa biết từ này", eng: "Sorry, I don't know this word yet", example: "Xin lỗi, tôi chưa biết từ này. Tiếng Anh là gì?", exampleEng: "Sorry, I don't know this word. What is it in English?", note: "" },
      { viet: "Ý tôi muốn nói là...", eng: "What I mean is...", example: "Ý tôi muốn nói là cái máy làm lạnh.", exampleEng: "What I mean is the machine that makes things cold.", note: "Paraphrasing strategy!" },
      { viet: "Bạn có thể giải thích không?", eng: "Can you explain?", example: "Tôi không hiểu. Bạn có thể giải thích không?", exampleEng: "I don't understand. Can you explain?", note: "" },
      { viet: "Nói lại chậm hơn được không?", eng: "Can you say it more slowly?", example: "Xin lỗi, nói lại chậm hơn được không?", exampleEng: "Sorry, can you say it more slowly?", note: "" },
      { viet: "Tiếng Việt của tôi còn yếu", eng: "My Vietnamese is still weak", example: "Tiếng Việt của tôi còn yếu nhưng tôi đang cố gắng.", exampleEng: "My Vietnamese is still weak but I'm trying.", note: "Humble + keeps conversation going" },
      { viet: "Cảm ơn vì đã kiên nhẫn", eng: "Thank you for your patience", example: "Cảm ơn vì đã kiên nhẫn với tôi!", exampleEng: "Thank you for your patience with me!", note: "" },
      { viet: "Điều tôi thích nhất về Việt Nam là...", eng: "What I like most about Vietnam is...", example: "Điều tôi thích nhất về Việt Nam là ẩm thực.", exampleEng: "What I like most about Vietnam is the cuisine.", note: "" },
      { viet: "Khó nhất là...", eng: "The hardest thing is...", example: "Khó nhất là học phát âm đúng.", exampleEng: "The hardest thing is learning correct pronunciation.", note: "" },
      { viet: "Cố lên! / Bạn làm tốt lắm!", eng: "Keep going! / You're doing great!", example: "Cố lên! Bạn làm tốt lắm!", exampleEng: "Keep going! You're doing great!", note: "" },
      { viet: "Tôi yêu tiếng Việt!", eng: "I love the Vietnamese language!", example: "Sau một tháng học, tôi yêu tiếng Việt!", exampleEng: "After one month of study, I love Vietnamese!", note: "🎓 Your graduation phrase!" },
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ADD NEW UNITS BELOW THIS LINE
  // Copy the template above, give the next id (31, 32...), set week & level.
  // ─────────────────────────────────────────────────────────────────────────

];

// Derived: flat list of all cards with their unit metadata attached
export const ALL_CARDS = UNITS.flatMap(u =>
  u.cards.map(c => ({ ...c, unitId: u.id, unitTitle: u.title, level: u.level, week: u.week }))
);
