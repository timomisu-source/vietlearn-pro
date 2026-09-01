// ─────────────────────────────────────────────────────────────────────────────
// readings.js — Reading Lab passages with comprehension questions
//
// HOW TO ADD A PASSAGE:
//   Copy any object below and add it to the array.
//   Fields:
//     id         — next integer
//     title      — short title in English
//     level      — "B1" or "B2"
//     topic      — category label
//     icon       — emoji
//     text       — Vietnamese passage (keep under ~150 words)
//     translation — full English translation
//     vocab      — array of key words: { viet, eng }
//     questions  — 3 comprehension questions, each with options + answer
// ─────────────────────────────────────────────────────────────────────────────

export const READINGS = [
  {
    id: 1,
    title: "Morning Coffee Culture in Saigon",
    level: "B1",
    topic: "Culture",
    icon: "☕",
    text: `Sài Gòn thức dậy cùng với tiếng cà phê. Mỗi buổi sáng, hàng triệu người dân thành phố Hồ Chí Minh bắt đầu ngày mới bằng một ly cà phê sữa đá hoặc cà phê đen. Khác với nhiều nơi trên thế giới, văn hóa cà phê ở Sài Gòn không chỉ là về đồ uống — đó là về không gian, thời gian, và kết nối.

Quán cà phê cóc — những quán nhỏ bày bán trên vỉa hè — là linh hồn của thành phố. Người ta ngồi trên những chiếc ghế nhựa thấp, nhâm nhi cà phê và trò chuyện hàng giờ. Không ai vội vã.

Cà phê ở đây được pha theo phong cách truyền thống: cà phê nhỏ giọt qua phin vào ly đá, kết hợp với sữa đặc tạo nên hương vị độc đáo mà không nơi nào khác có được.`,
    translation: `Saigon wakes up with the sound of coffee. Every morning, millions of Ho Chi Minh City residents begin their day with an iced coffee with milk or black coffee. Unlike many places in the world, coffee culture in Saigon is not just about the drink — it's about space, time, and connection.

The street coffee stall — small stalls set up on the pavement — is the soul of the city. People sit on low plastic chairs, sip coffee and chat for hours. No one is in a hurry.

Coffee here is brewed in the traditional style: dripping through a phin filter into a glass of ice, combined with condensed milk to create a unique flavour found nowhere else.`,
    vocab: [
      { viet: "thức dậy", eng: "to wake up" },
      { viet: "nhâm nhi", eng: "to sip slowly / savour" },
      { viet: "vỉa hè", eng: "pavement / sidewalk" },
      { viet: "sữa đặc", eng: "condensed milk" },
      { viet: "phin", eng: "Vietnamese coffee filter" },
      { viet: "linh hồn", eng: "soul / spirit" },
    ],
    questions: [
      {
        q: "According to the passage, what is coffee culture in Saigon really about?",
        options: ["Just the quality of the drink", "Space, time, and connection", "Speed and efficiency", "International coffee trends"],
        answer: "Space, time, and connection",
      },
      {
        q: "What is a 'quán cà phê cóc'?",
        options: ["A luxury coffee chain", "A frog-themed café", "A small street-side coffee stall", "A coffee museum"],
        answer: "A small street-side coffee stall",
      },
      {
        q: "What makes Vietnamese iced coffee unique according to the text?",
        options: ["It uses imported beans", "It is very expensive", "It is brewed through a phin with condensed milk", "It is served in a special glass"],
        answer: "It is brewed through a phin with condensed milk",
      },
    ],
  },

  {
    id: 2,
    title: "Vietnam's Economic Rise",
    level: "B1",
    topic: "Business",
    icon: "📈",
    text: `Trong ba thập kỷ qua, Việt Nam đã trải qua một trong những sự chuyển đổi kinh tế ấn tượng nhất châu Á. Từ một quốc gia nghèo sau chiến tranh, Việt Nam đã vươn lên trở thành một trong những nền kinh tế phát triển nhanh nhất khu vực.

Chính sách Đổi Mới năm 1986 là bước ngoặt lịch sử. Chính phủ chuyển từ kinh tế kế hoạch hóa tập trung sang kinh tế thị trường định hướng xã hội chủ nghĩa. Kết quả là thu hút được hàng tỷ đô la đầu tư nước ngoài.

Ngày nay, Việt Nam là trung tâm sản xuất lớn của thế giới, với các tập đoàn như Samsung, Intel, và Nike đặt nhà máy tại đây. Tầng lớp trung lưu ngày càng tăng trưởng, và thành phố Hồ Chí Minh đang khẳng định vị thế là trung tâm kinh tế của khu vực.`,
    translation: `Over the past three decades, Vietnam has undergone one of Asia's most impressive economic transformations. From a poor post-war country, Vietnam has risen to become one of the fastest-growing economies in the region.

The 1986 Doi Moi policy was a historic turning point. The government shifted from a centrally planned economy to a socialist-oriented market economy. The result was attracting billions of dollars in foreign investment.

Today, Vietnam is a major global manufacturing hub, with corporations like Samsung, Intel, and Nike setting up factories here. The middle class is growing increasingly, and Ho Chi Minh City is establishing itself as the economic centre of the region.`,
    vocab: [
      { viet: "chuyển đổi", eng: "transformation" },
      { viet: "bước ngoặt", eng: "turning point" },
      { viet: "kinh tế kế hoạch hóa", eng: "planned economy" },
      { viet: "đầu tư nước ngoài", eng: "foreign investment" },
      { viet: "tầng lớp trung lưu", eng: "middle class" },
      { viet: "trung tâm sản xuất", eng: "manufacturing hub" },
    ],
    questions: [
      {
        q: "What was the significance of the 1986 Doi Moi policy?",
        options: ["It ended the Vietnam War", "It shifted Vietnam to a market-oriented economy", "It banned foreign investment", "It started Vietnam's space program"],
        answer: "It shifted Vietnam to a market-oriented economy",
      },
      {
        q: "Which companies are mentioned as having factories in Vietnam?",
        options: ["Apple, Google, Microsoft", "Toyota, Honda, Yamaha", "Samsung, Intel, Nike", "Grab, Shopee, Lazada"],
        answer: "Samsung, Intel, Nike",
      },
      {
        q: "What role is Ho Chi Minh City establishing for itself?",
        options: ["Vietnam's cultural capital", "The region's economic centre", "A major tourist destination", "Vietnam's political capital"],
        answer: "The region's economic centre",
      },
    ],
  },

  {
    id: 3,
    title: "Traffic in Ho Chi Minh City",
    level: "B1",
    topic: "Daily Life",
    icon: "🏍️",
    text: `Ai đã từng sống ở thành phố Hồ Chí Minh đều biết rằng giao thông ở đây là một "nghệ thuật sống." Hàng triệu xe máy đổ ra đường mỗi ngày, tạo nên những dòng xe hỗn độn nhưng kỳ lạ thay lại có trật tự riêng của nó.

Đối với người mới đến, việc qua đường có thể là thử thách lớn. Bí quyết là đi từ từ, đều đặn, và để xe tránh bạn. Đừng dừng lại đột ngột — điều đó mới thực sự nguy hiểm.

Giờ cao điểm ở đây là từ 7-8 giờ sáng và 5-7 giờ tối. Kẹt xe trở thành một phần của cuộc sống. Nhiều người tận dụng thời gian này để nghe podcast, gọi điện, hoặc thậm chí ăn sáng trên xe.

Dù vậy, người Sài Gòn vẫn giữ tinh thần lạc quan. "Kẹt xe thì kẹt xe" — đó là triết lý sống đơn giản mà hiệu quả.`,
    translation: `Anyone who has lived in Ho Chi Minh City knows that traffic here is a "life art." Millions of motorbikes pour onto the roads every day, creating a chaotic flow that strangely has its own order.

For newcomers, crossing the road can be a major challenge. The secret is to walk slowly, steadily, and let the vehicles avoid you. Don't stop suddenly — that's what's actually dangerous.

Rush hour here is from 7-8am and 5-7pm. Traffic jams have become part of life. Many people use this time to listen to podcasts, make calls, or even eat breakfast on their bike.

Despite this, Saigonese people maintain an optimistic spirit. "If there's a jam, then there's a jam" — that's a simple but effective life philosophy.`,
    vocab: [
      { viet: "hỗn độn", eng: "chaotic / disorderly" },
      { viet: "trật tự", eng: "order / discipline" },
      { viet: "giờ cao điểm", eng: "rush hour / peak hour" },
      { viet: "tận dụng", eng: "to take advantage of / make use of" },
      { viet: "triết lý", eng: "philosophy" },
      { viet: "lạc quan", eng: "optimistic" },
    ],
    questions: [
      {
        q: "What does the author say is the secret to crossing the road safely in HCMC?",
        options: ["Run quickly across", "Wait for a gap", "Walk slowly and steadily", "Use a pedestrian crossing"],
        answer: "Walk slowly and steadily",
      },
      {
        q: "When is rush hour in Ho Chi Minh City?",
        options: ["6-7am and 4-5pm", "7-8am and 5-7pm", "8-9am and 6-8pm", "All day"],
        answer: "7-8am and 5-7pm",
      },
      {
        q: "How do Saigonese people respond to traffic jams according to the text?",
        options: ["They get very angry", "They stay optimistic", "They avoid going out", "They use taxis instead"],
        answer: "They stay optimistic",
      },
    ],
  },

  {
    id: 4,
    title: "The Role of Family in Vietnamese Society",
    level: "B2",
    topic: "Culture",
    icon: "👨‍👩‍👧‍👦",
    text: `Trong xã hội Việt Nam, gia đình không chỉ là đơn vị cơ bản — đó là nền tảng của mọi mối quan hệ xã hội và là la bàn đạo đức cho cá nhân. Khái niệm "gia đình" ở đây mang nghĩa rộng hơn nhiều so với phương Tây: nó bao gồm ông bà, cô chú, họ hàng xa, và đôi khi cả hàng xóm thân thiết.

Giá trị "hiếu thảo" — sự tôn kính và phụng dưỡng cha mẹ — được coi là đức tính cao quý nhất. Con cái, dù đã trưởng thành và có gia đình riêng, vẫn có trách nhiệm chăm sóc cha mẹ khi về già. Viện dưỡng lão vẫn còn bị coi là không phù hợp với văn hóa trong nhiều gia đình.

Tuy nhiên, đô thị hóa và toàn cầu hóa đang thay đổi cấu trúc gia đình truyền thống. Thế hệ trẻ ngày nay có xu hướng đề cao sự độc lập cá nhân hơn. Sự va chạm giữa giá trị truyền thống và hiện đại tạo ra những căng thẳng thế hệ — nhưng cũng là động lực để xã hội Việt Nam tự tái định hình.`,
    translation: `In Vietnamese society, family is not just the basic unit — it is the foundation of all social relationships and the moral compass for individuals. The concept of "family" here carries a much broader meaning than in the West: it includes grandparents, aunts and uncles, distant relatives, and sometimes even close neighbours.

The value of "filial piety" — respect and care for parents — is considered the highest virtue. Children, even when grown with their own families, still have a responsibility to care for parents in old age. Nursing homes are still considered culturally inappropriate in many families.

However, urbanisation and globalisation are changing the traditional family structure. Younger generations today tend to prioritise individual independence more. The clash between traditional and modern values creates generational tensions — but also serves as a driving force for Vietnamese society to redefine itself.`,
    vocab: [
      { viet: "nền tảng", eng: "foundation" },
      { viet: "la bàn đạo đức", eng: "moral compass" },
      { viet: "hiếu thảo", eng: "filial piety" },
      { viet: "phụng dưỡng", eng: "to care for / support (parents)" },
      { viet: "viện dưỡng lão", eng: "nursing home" },
      { viet: "tái định hình", eng: "to redefine / reshape" },
    ],
    questions: [
      {
        q: "How does the concept of 'family' in Vietnam differ from Western concepts?",
        options: ["It is smaller and more nuclear", "It is broader, including extended relatives and neighbours", "It focuses only on the immediate household", "It doesn't include grandparents"],
        answer: "It is broader, including extended relatives and neighbours",
      },
      {
        q: "What is 'hiếu thảo' and why is it significant?",
        options: ["A type of Vietnamese food", "Respect and care for parents — considered the highest virtue", "A traditional festival", "A form of ancestor worship"],
        answer: "Respect and care for parents — considered the highest virtue",
      },
      {
        q: "What effect are urbanisation and globalisation having on Vietnamese family structure?",
        options: ["Strengthening traditional values", "Having no effect at all", "Causing younger generations to prioritise individual independence more", "Eliminating the extended family concept"],
        answer: "Causing younger generations to prioritise individual independence more",
      },
    ],
  },

  {
    id: 5,
    title: "Vietnam's Startup Ecosystem",
    level: "B2",
    topic: "Business",
    icon: "🚀",
    text: `Thành phố Hồ Chí Minh đang nổi lên như một trong những trung tâm khởi nghiệp sôi động nhất Đông Nam Á. Trong vòng một thập kỷ qua, hệ sinh thái startup Việt Nam đã sản sinh ra nhiều "kỳ lân" — doanh nghiệp được định giá trên một tỷ đô la — như VNG, VinFast, và VNPAY.

Sự bùng nổ này được thúc đẩy bởi nhiều yếu tố: dân số trẻ với trình độ công nghệ cao, chi phí hoạt động thấp hơn Singapore hay Thái Lan, và làn sóng người Việt hải ngoại trở về với vốn và kinh nghiệm quốc tế.

Tuy nhiên, thách thức vẫn còn nhiều. Hệ thống pháp lý chưa theo kịp tốc độ đổi mới. Tiếp cận vốn đầu tư mạo hiểm vẫn còn hạn chế so với các nước láng giềng. Và văn hóa chấp nhận thất bại — điều kiện tiên quyết cho sự đổi mới sáng tạo — vẫn chưa được thiết lập vững chắc trong tư duy doanh nhân Việt Nam.

Nhưng xu hướng đang thay đổi. Thế hệ doanh nhân mới đang viết lại câu chuyện về Việt Nam — không phải là công xưởng của thế giới, mà là trung tâm sáng tạo công nghệ của châu Á.`,
    translation: `Ho Chi Minh City is emerging as one of Southeast Asia's most vibrant startup hubs. Over the past decade, Vietnam's startup ecosystem has produced several "unicorns" — companies valued at over one billion dollars — such as VNG, VinFast, and VNPAY.

This boom is driven by multiple factors: a young population with high technological literacy, operating costs lower than Singapore or Thailand, and a wave of overseas Vietnamese returning with international capital and experience.

However, challenges remain significant. The legal system has not kept pace with the speed of innovation. Access to venture capital remains limited compared to neighbouring countries. And a culture of accepting failure — a prerequisite for creative innovation — has not yet been firmly established in the Vietnamese entrepreneurial mindset.

But trends are changing. A new generation of entrepreneurs is rewriting Vietnam's story — not as the world's factory, but as Asia's technology innovation hub.`,
    vocab: [
      { viet: "kỳ lân", eng: "unicorn (billion-dollar startup)" },
      { viet: "hệ sinh thái", eng: "ecosystem" },
      { viet: "vốn đầu tư mạo hiểm", eng: "venture capital" },
      { viet: "người Việt hải ngoại", eng: "overseas Vietnamese" },
      { viet: "điều kiện tiên quyết", eng: "prerequisite" },
      { viet: "công xưởng của thế giới", eng: "the world's factory" },
    ],
    questions: [
      {
        q: "What is a 'kỳ lân' in the context of the Vietnamese startup scene?",
        options: ["A mythical creature", "A company valued at over $1 billion", "A government-backed fund", "A type of tech accelerator"],
        answer: "A company valued at over $1 billion",
      },
      {
        q: "Which factor is NOT mentioned as driving Vietnam's startup boom?",
        options: ["A young tech-savvy population", "Low operating costs", "Government subsidies for tech", "Overseas Vietnamese returning with capital"],
        answer: "Government subsidies for tech",
      },
      {
        q: "What cultural challenge does the article identify as a barrier to innovation?",
        options: ["Lack of English proficiency", "Not accepting failure as part of the entrepreneurial process", "Too much government interference", "Lack of internet access"],
        answer: "Not accepting failure as part of the entrepreneurial process",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // ADD NEW READING PASSAGES BELOW THIS LINE
  // ─────────────────────────────────────────────────────────────────────────
];
