import type { ComponentType } from 'react';
import type { GameProps } from './games/shared';

export interface Game {
  id: string;
  title: string;
  vi: string;
  group: 'words' | 'mind' | 'classic' | 'arcade';
  how: string;
  load: () => Promise<ComponentType<GameProps>>;
}

export const GAME_GROUPS = [
  { id: 'classic', title: 'Vietnamese classics' },
  { id: 'arcade', title: 'Arcade and sports' },
  { id: 'mind', title: 'Mind games' },
  { id: 'words', title: 'Language games' },
] as const;

const quiz = () => import('./games/quizGames');
const boards = () => import('./games/boards');
const classics = () => import('./games/classics');
const arcade = () => import('./games/arcade');

export const GAMES: readonly Game[] = [
  { id: 'o-an-quan', group: 'classic', title: 'Mandarin squares', vi: 'Ô ăn quan', how: 'The pebble game of Vietnamese childhoods. Count and capture.', load: async () => (await classics()).OAnQuan },
  { id: 'co-caro', group: 'classic', title: 'Five in a row', vi: 'Cờ caro', how: 'Get five marks in a line before the computer does.', load: async () => (await classics()).Caro },
  { id: 'co-tuong', group: 'classic', title: 'Vietnamese chess', vi: 'Cờ tướng', how: 'Trap the other general. Tap a piece to see where it can go.', load: async () => (await classics()).Xiangqi },
  { id: 'bau-cua', group: 'classic', title: 'Gourd, crab, prawn, fish', vi: 'Bầu cua', how: 'The Tết dice game, for paper points only. Listen to what comes up.', load: async () => (await classics()).BauCua },
  { id: 'da-cau', group: 'arcade', title: 'Shuttlecock kick', vi: 'Đá cầu', how: 'Keep the shuttle in the air by choosing the meaning before it lands.', load: async () => (await arcade()).DaCau },
  { id: 'dragon-boat', group: 'arcade', title: 'Dragon boat race', vi: 'Đua thuyền', how: 'Each right answer is a stroke. Ten strokes to the line.', load: async () => (await arcade()).DragonBoat },
  { id: 'penalty', group: 'arcade', title: 'Penalty shootout', vi: 'Đá phạt', how: 'Five shots. Aim at the right meaning.', load: async () => (await arcade()).Penalty },
  { id: 'word-rain', group: 'arcade', title: 'Word rain', vi: 'Mưa chữ', how: 'Catch fifteen falling words by their meaning.', load: async () => (await arcade()).WordRain },
  { id: 'true-false', group: 'arcade', title: 'True or false sprint', vi: 'Đúng hay sai', how: 'Judge as many as you can before time runs out.', load: async () => (await arcade()).TrueFalse },
  { id: 'memory', group: 'mind', title: 'Memory pairs', vi: 'Lật thẻ', how: 'Turn two cards. Match each word with its meaning.', load: async () => (await boards()).Memory },
  { id: 'drum-echo', group: 'mind', title: 'Number echo', vi: 'Nhớ số', how: 'Watch the numbers, then tap them back in order.', load: async () => (await boards()).DrumEcho },
  { id: 'sudoku', group: 'mind', title: 'Number sudoku', vi: 'Sudoku chữ', how: 'One of each number in every row, column and box. Tap to change.', load: async () => (await boards()).NumberSudoku },
  { id: 'lantern-guess', group: 'mind', title: 'Lantern guess', vi: 'Đoán chữ', how: 'Find the word before six lanterns go out. Letters cover every tone.', load: async () => (await boards()).LanternGuess },
  { id: 'timeline', group: 'mind', title: 'Time traveller', vi: 'Dòng thời gian', how: 'Put moments from the stories in order.', load: async () => (await boards()).Timeline },
  { id: 'odd-one', group: 'mind', title: 'Odd one out', vi: 'Từ lạc loài', how: 'Spot the word that doesn’t belong.', load: async () => (await quiz()).OddOneOut },
  { id: 'match', group: 'words', title: 'Match up', vi: 'Nối từ', how: 'Tap a word, then its meaning.', load: async () => (await boards()).MatchLines },
  { id: 'builder', group: 'words', title: 'Sentence builder', vi: 'Ghép câu', how: 'Put the pieces in order to say the English.', load: async () => (await boards()).Builder },
  { id: 'fill-gap', group: 'words', title: 'Fill the gap', vi: 'Điền từ', how: 'Choose the missing word.', load: async () => (await quiz()).FillGap },
  { id: 'tone-painter', group: 'words', title: 'Tone painter', vi: 'Tô thanh', how: 'Add the tone mark that gives the meaning.', load: async () => (await quiz()).TonePainter },
  { id: 'dictation', group: 'words', title: 'Dictation', vi: 'Chính tả', how: 'Hear a word and spell it with every mark.', load: async () => (await boards()).Dictation },
  { id: 'scramble', group: 'words', title: 'Letter scramble', vi: 'Xếp chữ', how: 'Rebuild the word from its jumbled letters.', load: async () => (await boards()).Scramble },
  { id: 'ear-pick', group: 'words', title: 'Ear pick', vi: 'Nghe đoán', how: 'Hear a word and choose what it means.', load: async () => (await quiz()).EarPick },
  { id: 'north-south', group: 'words', title: 'North or South?', vi: 'Bắc hay Nam', how: 'Sort words by where people say them.', load: async () => (await boards()).NorthSouth },
  { id: 'market-price', group: 'words', title: 'Market prices', vi: 'Trả giá', how: 'Read the price in Vietnamese and key it in.', load: async () => (await boards()).MarketPrice },
  { id: 'number-ear', group: 'words', title: 'Big numbers', vi: 'Số đếm', how: 'Match the Vietnamese number to the figures.', load: async () => (await quiz()).NumberEar },
  { id: 'clock', group: 'words', title: 'What time is it?', vi: 'Mấy giờ', how: 'Read the time in Vietnamese.', load: async () => (await quiz()).Clock },
  { id: 'pronouns', group: 'words', title: 'Who’s who', vi: 'Xưng hô', how: 'Pick the right word for “you”.', load: async () => (await quiz()).Pronouns },
  { id: 'pho-chef', group: 'words', title: 'Phở chef', vi: 'Bếp phở', how: 'Read each order and make it exactly.', load: async () => (await boards()).PhoChef },
  { id: 'trivia', group: 'words', title: 'Culture trivia', vi: 'Đố vui', how: 'Food, history and life, from the stories.', load: async () => (await quiz()).Trivia },
];
