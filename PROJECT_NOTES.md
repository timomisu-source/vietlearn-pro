# VietLearn Pro: Project Notes

The single source of truth for the rebuild. Update it after every milestone (see [Working rules](#10-working-rules-and-handoff)).

| | |
|---|---|
| **Current phase** | Phase 2 (Foundation & Design System): **complete**. Next is Phase 3 |
| **Last updated** | 2026-12-23 |
| **Audited commit** | `f8ef413` |

**Contents:** [1 Audit](#1-audit-of-the-existing-app) · [2 Decisions](#2-architecture-decisions) · [3 Design](#3-design-system) · [4 Curriculum](#4-curriculum-map-a0-to-c2) · [5 Culture](#5-explore-vietnam-culture-map) · [6 Agent blueprints](#6-blueprint-from-the-8-agents) · [7 Cross-review](#7-cross-review-conflicts-and-resolutions) · [7b Top 10s](#7b-each-agents-top-10) · [8 Requirements checklist](#8-requirements-checklist) · [9 Risks and open questions](#9-risks-and-open-questions) · [10 Handoff](#10-working-rules-and-handoff)

---

## 1. Audit of the existing app

### 1.1 What is there

Create React App 5, React 19, Tailwind 3, plain JavaScript. About 300 KB of source, two-thirds of it content. Ten tabs on one page, no router.

| Content | Count |
|---|---|
| Vocabulary units / cards | 52 / 527 (A0 85, A1 80, A1+ 80, A2 60, B1 122, B2 100) |
| Quiz questions | 43 (A0 to A2 only) |
| Grammar drills | 20 (all multiple choice) |
| Phrases | 24 |
| Scripted dialogues | 4 (A0 to A1, read-only) |
| Reading passages | 5 (B1 to B2) |
| "Listening" tracks | 8 (no sound) |
| C1, C2, history, games, true SRS | None |

### 1.2 Verified problems

Each was checked by running the code or reading the named file.

**Build and deployment**

| # | Finding | Evidence |
|---|---|---|
| B1 | `npm ci` fails: the lockfile is out of sync (`Missing: yaml@2.9.1`) | Ran it on Node 22 / npm 10 |
| B2 | With `CI=true`, the build fails: unused imports and variables are treated as errors in `Dashboard.jsx`, `GrammarDrills.jsx`, `useProgress.js` | Ran it. It passes without `CI=true` (130.5 KB JS gzipped, one bundle) |
| B3 | The latest production deployment of the Vercel project `vietlearn-pro` is marked **failed**. A second project, `vietlearn-pro-3z55`, deploys the same commit **successfully** | GitHub deployment statuses. The build log was not read; B2 is the likely cause, not a confirmed one |
| B4 | No tests exist | `npm test` exits 1, "No tests found" |
| B5 | `npm audit` reports 56 advisories (4 critical, 30 high). Mostly build tooling pulled in by `react-scripts`, so not automatically exploitable in the shipped site | Ran it |
| B6 | Page title is "React App"; manifest is the "Create React App Sample" | `public/index.html`, `public/manifest.json` |

**Behaviour**

| # | Finding | Where |
|---|---|---|
| F1 | **The app has no audio at all.** The tone "Play" buttons animate a line, and the Listening Simulator highlights words on a timer | `TonesMaster.jsx`, `ListeningSimulator.jsx` |
| F2 | **The streak can never change.** `setStreak` is never called | `useProgress.js:40` |
| F3 | New users start with fake progress: 120 XP, a 3-day streak and 5 "mastered" words | `useProgress.js:39-43` |
| F4 | XP can be farmed: "Got it" pays 15 XP on every tap of the same card, and unlocking a unit *pays* 50 XP | `useProgress.js`, `VocabCards.jsx` |
| F5 | No spaced repetition. "Practice" sets a flag that never brings the card back | `useProgress.js` |
| F6 | Progress is keyed by the Vietnamese text, so correcting a typo would erase that word's progress | `useProgress.js` |
| F7 | "Sentence Builder" only displays a sentence; drill types `reorder`, `transform` and `build` are documented but unused | `VocabCards.jsx`, `grammar_drills.js` |
| F8 | Wrong quiz answers do not come back, and drills advance after 1.5 s, too quick to read the explanation | `GrammarDrills.jsx` |
| F9 | Week filter shows weeks 1 to 4 only; the dashboard and map still say "30 units" | `VocabCards.jsx`, `Dashboard.jsx`, `UnitMap.jsx` |
| F10 | No ARIA attributes. Flashcards, tone cards and phrase rows are clickable `div`s that a keyboard cannot reach | all components |
| F11 | No error boundary, no dark mode, no URLs for individual screens | `App.jsx`, `index.js` |

**Good news on security:** no secrets, no network calls and no raw HTML injection in the source.

### 1.3 Linguistic and factual errors in existing content

All Vietnamese text is correctly encoded (Unicode NFC), and no quiz or drill has an answer missing from its options. The language itself needs work. **None of the old content moves across without passing the linguist audit.**

*Clear errors*

| # | Existing | Problem | Fix |
|---|---|---|---|
| L1 | Quiz: "Tôi ___ là Minh" → "là" | Produces "Tôi **là là** Minh" | "Tôi tên ___ Minh" → "là" |
| L2 | "WiFi mật khẩu là gì?" | English word order | "Mật khẩu WiFi là gì?" |
| L3 | "Mày ăn cơm chưa tao?" | Ungrammatical | "Mày ăn cơm chưa?" |
| L4 | Nặng: "Same in both dialects" | Southern nặng is a low dip and rise; Hanoi's is short and glottalised | Separate contour per dialect |
| L5 | mật khẩu: "khẩu = word" | khẩu = mouth | Correct gloss |
| L6 | Listening gloss "Xin = Please/Excuse, lỗi = me" | lỗi = fault | Correct gloss |
| L7 | Vendor: "Ơi anh/chị, vào xem hàng đi!" then "Hai trăm nghìn **em** ơi!" | Unnatural call, and the pronoun changes mid-scene | "Anh ơi, vô coi hàng đi!", one pronoun pair per scene |
| L8 | "Miệng nam mô lòng dao kiếm" | Not the established proverb | "Miệng nam mô, bụng một bồ dao găm" |
| L9 | "Phá vỡ hợp đồng" (breach) | Wrong collocation | "Vi phạm hợp đồng" |
| L10 | "nhiều phê bình tích cực" | phê bình leans negative | "nhiều đánh giá tích cực" |
| L11 | "Hành động tiếp theo" (next steps) | Literal translation | "Các bước tiếp theo" |
| L12 | "Hãy viết ngôn ngữ hàm súc" | Ungrammatical | "Hãy viết súc tích" |
| L13 | "được viết bởi Nguyễn Du" taught as the model | Translated-sounding passive | "do Nguyễn Du sáng tác" |
| L14 | "'Con' = child classifier" | Here it is a kinship noun; as a classifier it is mainly for animals | Correct note |

*Dialect: the app says "Saigon", but much of it is Northern*

| Used in the app | Expected in Saigon |
|---|---|
| nhé (15 uses against 4 of nha) | nha / nghen |
| nghìn | ngàn |
| rẽ | quẹo |
| đắt | mắc |
| ô | dù |
| ốm (sick; in the South usually "thin") | bệnh |
| bẩn | dơ |
| chụp ảnh | chụp hình |

Also: "chém gió" and "xịn sò" are listed as Southern slang but are used nationwide, and the learner says "tôi" to people who call them "em", which sounds distant.

*Unsupported or dated claims to drop or source*

- "1,000 words covers ~85%", "Và is the most common word", "E-commerce grew 30% last year", "Grab is the largest digital platform", "VinFast" as an example of an HCMC startup.
- "Quận 1" is taught as current administration. [Vietnam abolished the district level on 1 July 2025](https://en.wikipedia.org/wiki/2025_Vietnamese_administrative_reforms) and now has 34 provincial units. People still say "Quận 1", so teach it as everyday usage with a note.
- The BRT bus is taught as Saigon transport. Verify before reuse.

### 1.4 Keep, refactor, replace

| Verdict | Items |
|---|---|
| **Keep** | Theme ideas and conversational goals of the 52 units; the example-sentence habit; word-by-word breakdowns; Southern focus; the offline, no-account start |
| **Refactor** | All vocabulary, phrases, drills, readings and dialogues: re-typed, given stable IDs, split up, corrected. **217 of 527 cards pack several words into one** ("Một / Hai / Ba"), which cannot be scheduled or quizzed properly |
| **Replace** | Build tooling, navigation, progress store, tones screen, listening, quiz, conversations, dashboard, all visual design, README, manifest |

---

## 2. Architecture decisions

| ID | Decision | Why |
|---|---|---|
| D1 | **Vite + React + TypeScript**, single-page app | CRA was [deprecated in February 2025](https://react.dev/blog/2025/02/14/sunsetting-create-react-app). React's docs suggest a framework such as Next.js first, but this app has static content, must work offline and keeps progress on the device, so server rendering adds cost without benefit. **Trade-off:** weaker SEO for lesson pages; revisit if organic search becomes a goal |
| D2 | **TypeScript 6.0**, not 7 | `typescript-eslint` 8.77 accepts `<6.1`, and [it does not yet support TypeScript 7](https://github.com/typescript-eslint/typescript-eslint/issues/12518) |
| D3 | React Router for URLs, one lazy-loaded chunk per area and level | Links to any lesson; small first load |
| D4 | Tailwind 4 with CSS-variable tokens | Dark mode and theme live in one file |
| D5 | Content is typed data in `src/content`, validated by Zod in tests, not at runtime | Bad content fails the build instead of reaching a learner |
| D6 | **Local-first storage**: IndexedDB (Dexie) for SRS cards and history, a small Zustand store for settings, plus file export/import | Works with no account. A `ProgressRepository` interface leaves room for cloud sync |
| D7 | Own SM-2 scheduler as a pure function | The brief asks for SM-2 style; it is small and easy to test |
| D8 | Audio goes through one `AudioService` with a fallback chain (below) | Browser voices for Vietnamese are unreliable |
| D9 | AI is optional and reached only through a server function, `/api/chat` | The key never reaches the browser |
| D10 | Self-hosted fonts and no third-party scripts | Offline support and a strict Content Security Policy |
| D12 | Recorded clips made with an open-source voice, shipped as files | Same sound on every device, a known accent, works offline. See 6.9 |
| D13 | Clips are fetched whole, then played from memory | Safari asks for parts of a file, which an offline cache can't answer |
| D14 | Background movement has its own off switch, on the homepage and in Settings | WCAG 2.2.2, and lanterns shouldn't distract anyone who is studying |
| D11 | Vitest, Testing Library, Playwright and axe | Unit, component, end-to-end and accessibility coverage |

Versions on npm on 2026-12-23: vite 8.4, react 19.3, typescript 6.0.3 (pinned), tailwindcss 4.3, react-router 8.5, vitest 5.1, dexie 4.4, zustand 5.1, zod 4.6, vite-plugin-pwa 2.0.

### 2.1 Audio fallback chain

1. **Recorded or pre-generated clip**, if one exists for the item and dialect.
2. **Browser voice**, only if a `vi` voice is installed. Never read Vietnamese with an English voice.
3. **Synthesised tone contour** (Web Audio hum that follows the pitch curve). Works on every device and carries the tone, though not the word.
4. **Visual only**, with a clear message and steps for installing a Vietnamese voice.

Why it matters: some devices have no Vietnamese voice, and [one project reports this for iPhone Safari and for English-only Windows and macOS](https://github.com/longurara/otonariNoTenshi/pull/8). The browser API also does not say which regional accent a voice has. So the app must label browser audio "device voice, accent may differ" and must not claim to play a Saigon accent it cannot verify.

### 2.2 AI conversation security

- Key held in a Vercel environment variable without the `VITE_` prefix, because [`VITE_` values are exposed to the browser](https://vercel.com/docs/frameworks/frontend/vite).
- The site is public, so an open endpoint would let strangers spend the owner's credit. The endpoint is **off unless both a key and an access code are set**, with rate, length and turn limits. Set a spend cap at the provider too.
- Input is length-capped and normalised; replies are schema-checked and rendered as plain text.
- Any failure drops back to the scripted conversation without losing the scene.

### 2.3 Folder structure

```
api/chat.ts                 optional AI proxy
src/
  app/                      router, shell, providers, error boundaries
  design/                   tokens, fonts, shared UI components
  content/
    schema/                 Zod schemas and types
    lessons/{a0..c2}/       lessons, lexemes, grammar
    conversations/  culture/  trivia/
  engine/                   pure logic: srs, xp, streak, quests, quiz, tones
  services/                 audio, storage, ai
  features/                 home, learn, talk, play, review, explore, profile
tests/                      content audit, end-to-end, accessibility
```

### 2.4 Core data models

```ts
type Level = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
type Tone = 'ngang' | 'sac' | 'huyen' | 'hoi' | 'nga' | 'nang';
interface DialectForm { text: string; ipa?: string; note?: string; audio?: string }

interface Lexeme {            // exactly one word or fixed phrase per card
  id: string;                 // stable; never derived from the text
  level: Level;
  north: DialectForm; south: DialectForm;
  en: string; literal?: string;
  tones: Tone[]; tags: string[];
  example: { north: string; south: string; en: string };
  review: 'draft' | 'linguist-pass' | 'native-verified';
}
interface Lesson { id: string; level: Level; order: number; minutes: number;
  canDo: string; steps: LessonStep[]; lexemeIds: string[]; cultureId?: string }
interface Scenario { id: string; level: Level; roles: PronounPair; start: string;
  nodes: Record<string, DialogueNode> }   // branching; each reply has feedback
interface CultureStory { id: string; topic: 'food' | 'history' | 'life'; level: Level;
  body: Block[]; perspectives?: Perspective[]; sources: Source[]; lexemeIds: string[] }
interface SrsCard { lexemeId: string; ease: number; intervalDays: number;
  reps: number; lapses: number; dueAt: number }
```

### 2.5 Moving existing progress across

On first launch, read the old `vl_*` keys, map mastered words to new IDs, subtract the 120 seeded XP, reset the fake streak, and show a short "progress brought over" message. The old keys stay untouched for one release. Browser storage belongs to a web address, so this works only if the new app is served from **the same domain**.

---

## 3. Design system

**Idea: *sơn mài* (lacquer) and the shape of six tones.** Lacquer is built in layers and polished back to reveal what is underneath, which is also how the learning path should feel. The recurring motif is the tone contour: the six pitch lines appear in the logo, progress paths, dividers and celebrations. That belongs to this language and cannot be mistaken for a template.

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#FAF4E6` | `#17120F` | Background (*giấy dó* / black lacquer) |
| `card` | `#FFFDF7` | `#241C17` | Raised surface |
| `ink` | `#221C18` | `#F3E9D6` | Text |
| `muted` | `#6B5D50` | `#B5A48F` | Secondary text |
| `lacquer` | `#A3212B` | `#F0787A` | Primary action |
| `jade` | `#1F6B57` | `#6CC3A6` | Correct, progress |
| `gold` | `#80590F` | `#E3B65A` | XP, rewards |
| `lotus` | `#B0436A` | `#EE9DB8` | Culture |

Every pair was calculated against its page background and passes WCAG AA for body text (lowest: lotus on paper, 4.96:1). Decorative gold `#C8962E` is only 2.44:1 on paper, so it is never used for text.

- **Type:** Playfair Display for headings, Be Vietnam Pro for everything else. Both ship Vietnamese subsets. Minimum line height 1.5 on Vietnamese text so stacked marks (ế, ộ, ữ) never clip.
- **Hội An at dusk (Phase 2 redesign, on the owner's request):** the homepage menu is a string of silk lanterns, one per way to learn, over tile-roofed houses and a river. Behind them turns a Đông Sơn drum face with the Ngọc Lũ drum's fourteen rays. Page headers carry a strip of *gạch bông* cement tile. All of it is drawn in code, with no stock images.
- **Tone colours:** always paired with a shape and a name, never colour alone.
- **Motion:** springy card flips, tiles that settle into place, a gold-leaf reveal on level-up. All of it respects `prefers-reduced-motion`.
- **Layout:** five destinations (Home, Learn, Talk, Play, Explore). Bottom bar on phones, side rail on desktop. Touch targets at least 44 px.
- **Voice:** warm and specific. "Close: that was *huyền*, listen for the fall", never just "Wrong".

---

## 4. Curriculum map (A0 to C2)

Levels follow Vietnam's own [six-level framework for foreign learners (Circular 17/2015)](https://thuvienphapluat.vn/van-ban/Giao-duc/Thong-tu-17-2015-TT-BGDDT-ban-hanh-Khung-nang-luc-tieng-Viet-dung-cho-nguoi-nuoc-ngoai-289134.aspx), which corresponds to A1 to C2. A0 is our own pre-level.

| Level | Lessons in V1 | Learner can… | Core content | Culture woven in |
|---|---|---|---|---|
| **A0** | 12 | Hear and name the tones, read a syllable aloud, greet, order, and choose a pronoun | Alphabet and vowels, tones two at a time, syllable building, *anh/chị/em/tôi/bạn*, numbers to 10, survival phrases | Coffee, greeting elders |
| **A1** | 12 | Handle simple everyday exchanges | Numbers and money, time, family, food orders, classifiers, *có…không*, *đã/đang/sẽ* | Phở, family terms |
| **A2** | 12 | Shop, travel and describe | Bargaining, directions, comparisons, health, *rồi/chưa*, particles | Bánh mì, markets, Tết |
| **B1** | 10 | Tell a story, give reasons | Sequencing, *được/bị*, conditionals, work, reported speech | Street food, Mid-Autumn, imperial Huế |
| **B2** | 10 | Follow media, argue a view | *Thành ngữ*, news register, meetings, *càng…càng*, *không những…mà còn* | Đổi Mới, áo dài, colonial era |
| **C1** | 8 | Debate with nuance, shift register | Sino-Vietnamese vocabulary, hedging, essays, regional speech | War and memory, modern society |
| **C2** | 6 | Read literature, catch subtext | *Truyện Kiều* extracts, *ca dao*, irony, formal and ceremonial language | Court culture, poetry |

**70 lessons, about 900 single-item cards, 20 scenarios.** This is a complete path through each level's key skills, **not** the full vocabulary a certified C2 speaker has, and the app will say so. The content format is built to keep growing.

**Lesson shape (5 to 7 minutes):** hook → 3 to 5 new items with audio → notice the pattern → guided practice → produce it → one-line recap → items enter SRS.

**A0 sequence:** 1 How Vietnamese sounds · 2 *ngang* and *huyền* · 3 *sắc* and *nặng* · 4 *hỏi* and *ngã* (and why Saigon merges them) · 5 Vowels · 6 Consonants and *đ/d* · 7 Building a syllable · 8 Hello and thank you · 9 *Anh, chị, em* · 10 *Tôi, bạn* and introducing yourself · 11 Numbers 0 to 10 · 12 Order a coffee (first roleplay)

### 4.1 Tones by dialect

Chao pitch numbers, 1 low to 5 high, from the [Vietnamese phonology summary](https://en.wikipedia.org/wiki/Saigon_dialect). Check against a primary phonetics source in Phase 3.

| Tone | Hanoi | Saigon |
|---|---|---|
| ngang | 33 | 44 |
| huyền | 21 | 31 |
| sắc | 35 | 35 |
| hỏi | 313 | 214 |
| ngã | 3ˀ5 (glottal break) | 214, same as hỏi |
| nặng | 21, cut short | 212 |

In Southern mode the ear trainer accepts hỏi or ngã for that shared sound and teaches the difference as **spelling**. Other notes to cover: *d/gi/r* are /z/ in Hanoi while *d/gi* are /j/ in Saigon; *v* is often /j/ in the South; final *-n/-ng* and *-t/-c* partly merge in the South.

---

## 5. Explore Vietnam: culture map

| Topic | V1 modules |
|---|---|
| **Food** | Phở (North and South) · Bánh mì · Bún chả · Cà phê sữa đá · Gỏi cuốn · Regional map: North, Central, South · Dining etiquette. Each links to an ordering roleplay |
| **History** | Lý, Trần and Lê · **Nguyễn dynasty: founding and Gia Long** · **Huế Imperial City** · **Court culture and cuisine** · **Bảo Đại and the abdication** · French colonial era and independence movements · **The war: how it began** · **The war: key events and perspectives** · **Reunification and legacy** · Đổi Mới and today |
| **Life** | Tết · Mid-Autumn · Áo dài · *Ca dao, tục ngữ* · Geography · Social etiquette |

That is 23 modules. Every module has a level, at least two cited sources, 5 to 8 words that go into SRS, and a short quiz.

**Editorial rules for the war modules**
- Present northern, southern, American and civilian perspectives, each attributed. Include the names people use: *Kháng chiến chống Mỹ*, Vietnam War, Second Indochina War.
- Give ranges, not one number. [Published estimates differ widely](https://en.wikipedia.org/wiki/Vietnam_War_casualties): Hirschman et al. (1995) give 791,000 to 1,141,000 Vietnamese war deaths for 1965 to 1975, while the Vietnamese government's 1995 figures total roughly 3 million or more for 1955 to 1975.
- Cover hard subjects plainly (Agent Orange, re-education camps, boat people, Huế 1968, Mỹ Lai) without graphic detail. No timed, competitive or celebratory game mechanics on these pages.

**Dates to verify against two sources in Phase 3 (currently from general knowledge):** Lý 1009–1225, Trần 1225–1400, Later Lê from 1428, Nguyễn 1802–1945 with 13 emperors, abdication August 1945, Geneva 1954, Paris 1973, 30 April 1975, formal reunification 1976, Đổi Mới December 1986, Huế monuments on the UNESCO list 1993.

---

## 6. Blueprint from the agents

The work is done as nine labelled passes (the owner added an Audio Engineer in Phase 2) in one session, not separate processes. "Sign-off" means that pass's checks on this blueprint are complete. It does not mean a human expert has reviewed it.

### 6.1 Business Consultant

- **Promise:** "Your first real Vietnamese conversation in 10 minutes, and a reason to come back tomorrow."
- **Onboarding (under 90 seconds, no account):** why are you learning → North or South → starting level (or a short placement check) → daily goal of 5, 10 or 20 minutes → straight into a tone win.
- **Hook loop:** *trigger* (daily quest, reviews due) → *action* (one five-minute session) → *variable reward* (a proverb, story or badge) → *investment* (your deck and map grow).
- **Pacing:** Quick Win (5 min: reviews and one game) or Deep Dive (30 min: lesson, roleplay, story, reviews).
- **Measures for a private V1:** days active per week, review accuracy, lessons finished. Computed on the device, no tracking.

| V1 (this build) | V2 |
|---|---|
| Everything in section 8 | Accounts and cloud sync, native-speaker audio library, speaking assessment, push reminders, social leagues, more C1/C2 depth |

**Sign-off: ✅**

### 6.2 Marketing & Brand Aesthetic

Owns section 3. The home screen opens on *one* clear action with today's streak and a living map of Vietnam that fills from Hà Nội to Cà Mau. Celebrations are brief and tied to culture. No stock flags, conical-hat clip art or gradient hero cards. **Sign-off: ✅** (contrast calculated; font subsets confirmed)

### 6.3 Vietnamese Translator & Linguist

Owns sections 1.3 and 4.1. Every string passes automated checks (NFC, legal syllables, tone tags match the spelling), then a full line-by-line read, then a dialect check. Each scene has one fixed pronoun pair. IPA is given per dialect. **Sign-off: ✅ on the blueprint, with one condition:** an AI audit cannot honestly *guarantee* zero errors. Items stay marked `linguist-pass` until a native speaker upgrades them to `native-verified`.

### 6.4 Educator (Pedagogy Lead)

- Never more than 5 new items per lesson at A0/A1, and new material is always met in context first.
- Tones are taught in contrasting pairs before all six are mixed.
- Recognise → recall → produce. Mistakes return later in the same session, then through SRS.
- Feedback names the confusion ("you heard *sắc*; this one stays flat") and the learner controls when to move on.
- English support fades: full at A0/A1, on tap at A2/B1, hidden by default from B2.
- **Mnemonics:** *ngang* is a calm lake, *huyền* a sigh, *sắc* a surprised "what?", *hỏi* a doubtful "reeally?", *ngã* a voice that trips, *nặng* a dropped stone.

**Sign-off: ✅**

### 6.5 Cultural Historian & Curator

Owns section 5. Nothing ships without sources shown on the page. Legends such as Lạc Long Quân and Âu Cơ are labelled as legend, and contested origin stories (phở, for example) are presented as contested. **Sign-off: ✅ on scope; facts are signed off module by module in Phase 3.**

### 6.6 Gamification Designer

| System | Rule |
|---|---|
| XP | Lesson 20, review 2 (once per due card), roleplay 25, game up to 15, culture story 15. No XP for repeating the same card |
| Streak | Counts a day with one lesson *or* 10 reviews, by local date |
| Streak freeze | Earn one every 7 days, hold up to 2, applied automatically |
| Daily quests | Three a day: one review, one skill, one culture |
| Ranks | Tân Binh → Học Trò → Tú Tài → Cử Nhân → Học Giả → Tiến Sĩ → Trạng Nguyên |
| Games | Tone Sniper · Flashcard Sprint · Sentence Builder · Cloze · Trivia |
| Difficulty | Adapts to hold about 80% correct |

Rank names borrow from the imperial examinations as a playful ladder, not a historically exact order, and the app will say so. No paid boosts, guilt messages or punishing lives. **Sign-off: ✅**

### 6.7 Principal Architect

Owns section 2. Engine code is pure and has no React in it, so it can be tested directly. Target: first load under 150 KB of JavaScript gzipped, with content loaded per level. **Sign-off: ✅**

### 6.8 Security, Reliability & QA

- **Gates before every merge:** typecheck, lint with zero warnings, unit tests, content audit, production build, end-to-end smoke and axe checks.
- **Headers in `vercel.json`:** strict Content Security Policy, `nosniff`, referrer and permissions policies.
- **SPA routes** are rewritten to `index.html` with `/api` excluded.
- **Resilience:** an error boundary per area; storage failure falls back to memory with a visible warning; imported files are schema-checked.
- **Accessibility target:** WCAG 2.2 AA. Every drag interaction also works by tap and keyboard, and `lang="vi"` is set on Vietnamese text.

**Sign-off: ✅**

### 6.9 Audio Engineer

Added on the owner's request, because the old app had no real sound.

- **Voice:** [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) v3 Turbo, Apache 2.0, run offline by `tools/audio/generate.py`. Speakers labelled Southern: Thùy Dung, Minh Triết. Labelled Northern: Mai Anh, Hải Đăng. The clips are plain files, so learners need no key, account or installed voice.
- **Check for single words:** 10 takes each. The pitch of every take is measured, compared with the tone's textbook shape in that accent, and the closest take wins. If none passes, the word has no clip from that speaker.
- **Check for phrases:** speech recognition (Whisper small) writes down what it hears. At least 80% of the characters must match, best of 4 takes.
- **Finish:** silence trimmed, loudness evened out, short fades, mono MP3 at 64 kbps.
- **Limits:** these checks catch a wrong tone or a garbled phrase. They don't judge how natural a voice sounds, and phrase tones are not measured one by one. **Nobody has listened to the clips yet; a native speaker should.**

| Set | Passed |
|---|---|
| Southern, woman | 42 of 42 words |
| Southern, man | 42 of 42 words |
| Southern phrases, proverbs and story words | 28 of 36 |
| Northern, woman | 41 of 42 words |
| Northern, man | 42 of 42 words |
| Northern phrases, proverbs and story words | 31 of 36 |

226 clips ship. A line with no clip falls back to the other speaker, then to the device's Vietnamese voice. Full scores are in `tools/audio/reports`.

**Sign-off: ✅ on the pipeline, pending a native listener**

---

## 7. Cross-review: conflicts and resolutions

| Raised by | Conflict | Resolution |
|---|---|---|
| Linguist → Gamification | A six-tone game is unfair in Southern mode, where two tones sound alike | Southern mode has five sounds; hỏi/ngã is tested by spelling |
| Educator → Gamification | Timers hurt beginners | Timers off by default at A0/A1 |
| Historian → Gamification | Points and confetti do not belong on war history | Quiet completion state; those topics are kept out of timed trivia |
| QA → Architect | Browser voices are unreliable, but the tone trainer depends on sound | Synthesised contour fallback (2.1) |
| Security → Business | An open AI endpoint could run up costs | Access code, limits and a spend cap (2.2) |
| Linguist → Business | "100% accurate" cannot be promised by an AI audit | Visible review status and an in-app "report an error" link |
| Educator → Business | "A0 to C2" could overpromise | The app states what each level covers |
| Brand → QA | Lacquer gold fails contrast as text | Separate decorative and text golds |

---

## 7b. Each agent's top 10

On the owner's instruction, each agent scanned the finished foundation, picked ten improvements and built them without waiting for approval. All 90 are in this build.

**Business Consultant**

1. Homepage menu that offers every way to learn at once
2. “Today, in five minutes”: three small steps that tick off
3. The day's story is always one you haven't read
4. Your reason for learning picks the first phrase set
5. Hear both accents before choosing one in setup
6. A new proverb every day
7. Countdown to Tết, leading into a story
8. Every result screen offers a next step
9. Unfinished areas say so, on the menu and on the page
10. Tells you when today is done, instead of pushing for more

**Marketing & Brand**

1. Lantern menu as the front door
2. Đông Sơn drum motif
3. Riverside at night, with lit windows and floating lanterns
4. Cement-tile strip on page headers
5. A drawing for each story
6. Falling *hoa mai* petals for a good result
7. Soft fades between pages
8. Lanterns brighten under the pointer or keyboard focus
9. Modern numerals: “0 XP” used to read as “o XP”
10. Journey map labels no longer collide

**Translator & Linguist**

1. 17 phrases written separately for each accent, not converted
2. Real vocabulary splits: *lạc / đậu phộng*, *đắt / mắc*, *rẽ / quẹo*
3. Notes on *ạ, dạ, nhé, nha, vậy*
4. Who says *em, anh, chị* to whom, on the phrases that need it
5. 42 single words spread over the six tones
6. *Hỏi* and *ngã* count as one sound in the South
7. Word-by-word gloss for every phrase
8. Seven proverbs with a literal and a natural translation
9. Automated spelling check on every phrase, proverb and word
10. Greeting changes in the morning and evening

**Educator**

1. Listen first; the text appears with the answer
2. Three stages, starting with the easiest contrast
3. Next stage suggested after 8 out of 10
4. Two speakers in the game, because varied voices train the ear better
5. Feedback about the tone you picked, not only the right one
6. Names the pair of tones you mix up most
7. Slow playback for phrases and proverbs
8. Details stay folded until you ask for them
9. Study, then test, on the same page
10. Example words under every tone

**Historian & Curator**

1. Story: Tết in the North and the South
2. Story: Hội An's lanterns
3. Story: the Đông Sơn drum
4. Story: where the alphabet came from
5. At least two linked sources per story, enforced by a test
6. Says where accounts disagree (when lanterns arrived, what drums were for)
7. Tết dates are Vietnam's own
8. Three words per story
9. One question per story that checks the main idea
10. The homepage drum has a story that explains it

**Gamification Designer**

1. Tone Sniper is playable
2. No stage is locked
3. XP counts the best result of the day, so repeats can't farm it
4. Last seven days shown as lamps
5. Bar to the next rank
6. Daily three
7. Keys 1 to 6 answer
8. Petals only for 80% or better
9. A miss costs nothing: no lives, no timer
10. Rounds never repeat a word while a fresh one is left

**Principal Architect**

1. One quiz component runs the game, phrases and stories
2. The app and the audio tool read the same content files
3. A generated list tells the app which clips exist
4. Practice rules are pure functions with tests
5. Every page loads only when opened
6. Clips load ahead, so taps answer at once
7. Clips play from memory, for Safari offline
8. One `award` function for all XP
9. Settings from older versions still load
10. README rewritten for this app

**Security, Reliability & QA**

1. Zero known vulnerabilities in `npm audit` (was 4 moderate, build tools only)
2. Switch to stop background movement
3. Focus moves to the question, the feedback and the result
4. Accessibility checks on the new pages, light and dark
5. Browser test that a clip really plays to the end, in both accents
6. Browser test of a full game by keyboard
7. Offline test covers sound
8. No recording? Device voice, then hum
9. Content tests: unique ids, sources, enough words per tone
10. Security policy unchanged: no outside scripts, styles or requests

**Audio Engineer**

1. Recorded voices for both accents
2. A woman's and a man's voice for single words
3. Ten takes per word, best one kept by measured pitch
4. Phrases checked by speech recognition
5. Even loudness across clips
6. Trimmed silence, no clicks
7. Slow playback that keeps the pitch
8. Loaded ahead for instant response
9. All clips work offline
10. Settings page says the voices are computer-made and unreviewed

---

## 8. Requirements checklist

`[x]` done · `[~]` designed or partly built (what exists is noted) · `[ ]` not started

### 8.1 Notes and process
- [x] R1 `PROJECT_NOTES.md` in the root before any application code
- [x] R2 Full audit: keep, refactor, replace
- [x] R3 Every requirement as a trackable checklist
- [x] R4 Architecture, design tokens, curriculum map and handoff notes
- [x] R5 Notes updated after every major milestone (ongoing)
- [x] R6 Blueprint from all 8 agents, with cross-reviews
- [x] R7 Owner confirms the blueprint before coding

### 8.2 Learning path
- [~] R8 A0: alphabet
- [x] R9 A0: 6 tones with visual pitch contours and audio
- [~] R10 A0: pronunciation drills
- [~] R11 A0: survival phrases (**17 phrases with audio**)
- [~] R12 A0: pronouns *anh, chị, em, tôi, bạn* (**pronoun notes inside the phrases**)
- [~] R13 A1–A2: everyday survival, ordering food, travel, family, numbers, time, shopping
- [~] R14 B1–B2: storytelling, work, opinions, *thành ngữ*, media comprehension
- [~] R15 C1–C2: debate, historical and literary Vietnamese, formal registers, regional slang, subtext
- [x] R16 Dialect toggle, Hanoi / Saigon, with pronunciation and vocabulary notes

### 8.3 Conversations
- [~] R17 Interactive roleplay studio, A0 to C2
- [~] R18 A0 greeting a café owner
- [~] R19 A2 bargaining at Bến Thành Market
- [~] R20 B1 street food in Hanoi
- [~] R21 C1 debating history or economics
- [~] R22 Tap-to-translate words
- [~] R23 Tone and pronunciation breakdowns
- [~] R24 Optional English hints
- [~] R25 Gentle real-time grammar and tone corrections
- [~] R26 Audio playback (Web Speech or configurable AI voice) (**clips and device voice ready; no roleplays yet**)
- [~] R27 Offline scripted mode that needs no API key
- [~] R28 Secure optional AI integration

### 8.4 Games and engagement
- [x] R29 Tone Sniper / ear trainer, by hearing and by reading
- [~] R30 Flashcard Sprint and SM-2 SRS: flip cards, audio, mastery tracking
- [~] R31 Sentence Builder: drag or tap, with instant grammar explanations
- [~] R32 Cloze quizzes
- [~] R33 Timed trivia mixing vocabulary, food and history
- [x] R34 XP
- [~] R35 Daily streaks and streak freezes (**streaks done; freezes in Phase 4**)
- [x] R36 Level badges, *Tân Binh → Học Giả → Trạng Nguyên*
- [~] R37 Daily quests (**daily three done; rotating quests in Phase 4**)
- [x] R38 Visual progress map

### 8.5 Culture and history
- [~] R39 Culture micro-lessons inside the learning path
- [~] R40 Dedicated Explore Vietnam hub (**hub open with 4 stories**)
- [~] R41 Phở, bánh mì, bún chả, cà phê sữa đá, gỏi cuốn
- [~] R42 Regional cuisine: North, Central, South
- [~] R43 Dining etiquette
- [~] R44 Food vocabulary tied to ordering roleplays
- [~] R45 Interactive history timeline
- [~] R46 Lý, Trần, Lê dynasties
- [~] R47 Nguyễn dynasty: Huế Imperial City, Gia Long to Bảo Đại, court culture and cuisine
- [~] R48 French colonial era and independence movement
- [~] R49 Vietnam War: context, perspectives, key events, reunification, cultural and linguistic impact
- [~] R50 Modern Vietnam and Đổi Mới
- [~] R51 Tết, Mid-Autumn Festival, áo dài (**Tết done**)
- [~] R52 *Ca dao / tục ngữ*, geography, social etiquette (**7 proverbs**)
- [~] R53 Story vocabulary feeds the SRS deck

### 8.6 Strategy and brand
- [x] R54 Product strategy, Hook model, session pacing, V1 → V2 roadmap
- [x] R55 Onboarding flow
- [x] R56 Heritage aesthetic: lacquer, jade/lotus, rice paper, ink
- [x] R57 Be Vietnam Pro + Playfair Display with full diacritics
- [x] R58 No generic template look
- [x] R59 Tactile micro-interactions and celebrations
- [x] R60 Light and dark mode
- [x] R61 Landing / dashboard worth opening daily

### 8.7 Language and pedagogy quality
- [~] R62 Linguist audit of 100% of Vietnamese text (**automated check and one AI pass on current text; needs a native speaker**)
- [ ] R63 No missing or wrong diacritics, natural phrasing
- [~] R64 IPA / phonetic guides
- [ ] R65 Culturally accurate pronoun use throughout
- [~] R66 Evidence-based sequence: comprehensible input, scaffolding, recall, spacing, load (**used in Tone Sniper and phrases**)
- [~] R67 A0 never overwhelmed: small steps, mnemonics, examples (**used in tones and phrases**)
- [~] R68 Supportive, diagnostic feedback (**used in Tone Sniper and stories**)
- [~] R69 Culture and history modules fact-checked (**4 stories, each with sources**)

### 8.8 Engineering, security and QA
- [x] R70 Migrate off CRA, choice explained (D1)
- [~] R71 Seamless Vercel deployment (**configured; not deployed yet**)
- [x] R72 Modular, type-safe components
- [x] R73 Persistent progress storage, local / cloud (cloud depends on Q1)
- [x] R74 Responsive mobile and desktop layouts
- [~] R75 No hardcoded secrets, safe AI key handling
- [x] R76 Input sanitisation
- [x] R77 Content Security Policy
- [x] R78 React error boundaries
- [x] R79 Offline and audio fallbacks
- [x] R80 Accessibility: ARIA and keyboard navigation
- [x] R81 Unit and integration tests, written and passing (repeat every phase)
- [x] R82 Clean `npm run build`: zero TypeScript, ESLint or runtime errors (repeat every phase)

### 8.9 Added by the owner during Phase 2
- [x] R83 Audio Engineer agent, and real audio in place of the old app's silence
- [x] R84 Each agent's top 10 improvements, built straight away (7b)
- [x] R85 More Vietnamese look and more animation
- [x] R86 Engaging homepage menu to choose between ways to learn

### 8.9b Added by the owner during the build
- [x] R87 At least 15 topics in Explore Vietnam (21)
- [x] R88 At least 15 to 20 games, including mind, classic Vietnamese, board and arcade sports games (30)
- [x] R89 Spaced repetition, and a quiz with chosen length and difficulty
- [x] R90 Reading tab with passages
- [x] R91 An original Vietnamese mascot bird (Lạc)
- [x] R92 Works on a phone
- [x] R93 Mistakes review, listening and speaking tests, badges, short audio episodes
- [x] R94 A dedicated security check before publishing (nothing critical or high found)
- [x] R95 At least 30 conversations across varied themes (30)
- [x] R96 At least 30 lesson parts in every level A0 to C2. **all 210 written** (replaces the 70-lesson plan)
- [x] R97 15 simulated learners tried the app (one agent, not real people); urgent findings fixed
- [x] R98 Use Sonnet 5.6 for all work unless the owner asks for another model

Second round, 20 simulated learners (one agent, not real people): level-aware games and quizzes, plausible wrong replies in B1 to C2 tests, single-order build tiles, six travel phrases, start at B2 to C2, and fixes to five lines of content. Still open: longest answer is still right more often than chance in B2+ Talk replies, lesson checks and story checks; content needs a native-speaker review.

- [x] R99 Ten Explore sections on modern Vietnam, dated (31 stories)
- [x] R100 A test with a conversation after every five lessons
- [x] R101 Sound and interaction across tabs, with an off switch
- [ ] R102 Recorded voices for every lesson part (recording in batches)

### 8.10 Phases
- [x] Phase 1: Audit & Blueprint
- [x] Phase 2: Foundation & Design System (R55–R61, R70–R80 foundations)
- [ ] Phase 3: Core Learning, Conversations & Culture (R8–R28, R39–R53)
- [ ] Phase 4: Games, Quizzes & Gamification (R29–R38)
- [ ] Phase 5: Linguistic, Pedagogical & Security QA (R62–R69, R81–R82)

---

## 9. Risks and open questions

**For the owner**

- **Q1. Answered 2026-12-23: progress stays on the device, accounts wait for V2.** The original question: The brief says "local/cloud". Recommended: V1 stores progress on the device with export/import; accounts come in V2. Accounts now would mean choosing a database and login provider, and handling personal data.
- **Q2. Which Vercel project is the real one?** Two are connected to this repository, and the one named `vietlearn-pro` is failing (B3). Keep the project whose domain you use, so saved progress survives (2.5), then disconnect the other. **Needed before the first deploy.** Don't merge to `main` until Phase 3 adds lessons: the old app still has more lesson content than this one.

**Risks**

| Risk | Mitigation |
|---|---|
| No trustworthy Southern audio from browser voices | Label it, use the contour fallback, plan recorded clips |
| Undetected errors in AI-written Vietnamese | Automated checks, full audit pass, native review before wider launch |
| Content volume crowds out quality | Ship levels in order; no level appears until it is audited |
| History inaccuracies | Two sources per module, shown to the reader |

---

## 10. Working rules and handoff

1. Read sections 2, 7 and 8 before starting any work.
2. After each milestone, update the checklist, the log below and "Last updated".
3. New decisions get the next D number. Never silently reverse one.
4. No Vietnamese string merges without a `review` status, and no history module without sources.

**Preview inside Claude:** `npm run build:artifact` writes a copy to `dist-artifact` that runs in Claude's sandboxed frame. Saving a progress file and offline use don't work there.

**Next step:** finish recording (`tools/audio/generate.py --dialect south|north --only phrases --missing`, safe to restart), then write A1's 30 parts in `src/content/data/lessons-a1.json` in the shape of `lessons-a0.json`, and add the file to `content/lessons.ts` and `spoken_lines`. Two old commits carry a work email as author; tell the owner before the repository is made public. The old app stays in Git history at `f8ef413`.

| Date | Milestone | By |
|---|---|---|
| 2026-12-23 | Phase 1 audit and blueprint written | All 8 agent passes |
| 2026-12-23 | Owner approved the blueprint, with progress on the device | Owner |
| 2026-12-23 | Phase 2 foundation: Vite, TypeScript, storage, design system, tests | Architect, Brand, QA |
| 2026-12-23 | Recorded audio, lantern homepage, Tone Sniper, phrases, 4 stories, 9 top 10s | All 9 agent passes |
| 2026-12-23 | 21 stories, 30 games, 30 conversations, flashcards, quizzes, reading, episodes, badges, mascot | Content and game passes |
| 2026-12-23 | Security check and simulated-learner pass, with fixes | Security agent, learner agent |
| 2026-12-23 | A0: 30 lesson parts and the lesson player | Educator, Linguist, Architect |

## Round 3: 15 more simulated learners (desktop and phone)

Fixed: answers hidden behind the bottom bar on short phones; listening questions with no sound now show the word; natural alternative word orders are accepted; the reading word pop-up closes on tap or Escape; off-topic wrong replies in B1 to C2 tests rewritten; higher levels get harder sentence games; capital letters no longer give away the first word; 320px overflow; keyboard focus in sentence building; shuttlecock has a winning score; numbers and dice now have recordings queued.

Lạc is now the teacher in every lesson and test, with Vietnamese sayings, and shows the chosen wrong answer beside the right one with the reason.

Still open: some games have sound effects but no spoken Vietnamese; small tap targets on a few links; a few trivia questions assume you read the story; many voice lines fail the quality check; a native speaker should review the Vietnamese.

## Overnight round: voices and small fixes

- 4,342 recordings are in the app. Silent lines: 842 of 2,743 Southern and 469 of 2,743 Northern failed the speech check and are left out (device voice is used if it has one).
- The check used to fail lines containing numbers, because the recogniser wrote figures. It now reads figures back as words.
- Clock, market price, phở chef, fill the gap, who's who and North or South now speak Vietnamese; trivia names its story; small links enlarged.



### Silent lines: other voices (Dec 24)

- Lines the usual speaker failed were offered to other speakers, and for Northern female lines to a second model, Piper VAIS-1000 (CC BY 4.0, credited in Settings). The check is unchanged.
- No openly licensed second model with a Southern voice was found, so Southern uses other VieNeu speakers.
- Silent lines now: 437 of 2,743 Southern and 330 of 2,743 Northern.
- Some lines are in a different voice from their neighbours. A native speaker should review them.
