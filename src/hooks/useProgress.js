// ─────────────────────────────────────────────────────────────────────────────
// useProgress.js — Global learning progress state
//
// This hook tracks everything: XP, streak, mastered words, bookmarks, and
// which units are unlocked. All state lives in React useState (resets on refresh).
//
// TO ADD PERSISTENCE (save between sessions):
//   Replace useState with a localStorage-backed version, e.g.:
//   const [xp, setXp] = useState(() => Number(localStorage.getItem('xp')) || 120);
//   Then add: useEffect(() => localStorage.setItem('xp', xp), [xp]);
//
// TO UNLOCK MORE UNITS BY DEFAULT:
//   Add their ids to the Set in the unlockedUnits useState below.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback } from "react";
import { ALL_CARDS } from "../data/units";

export function useProgress() {
  const [xp, setXp] = useState(120);
  const [streak, setStreak] = useState(3);

  // Set of Vietnamese words the user has marked as mastered
  const [mastered, setMastered] = useState(
    () => new Set(["Xin chào", "Cảm ơn", "Không", "Được", "Tôi"])
  );

  // Set of Vietnamese words the user has flagged for more practice
  const [needPractice, setNeedPractice] = useState(() => new Set());

  // Set of unit ids the user has unlocked (first 3 open by default)
  const [unlockedUnits, setUnlockedUnits] = useState(
    () => new Set([1, 2, 3])
  );

  // Set of Vietnamese words the user has bookmarked
  const [bookmarked, setBookmarked] = useState(() => new Set());

  // ── Actions ─────────────────────────────────────────────────────────────

  const addXp = useCallback((n) => setXp((x) => x + n), []);

  const markMastered = useCallback(
    (word) => {
      setMastered((prev) => { const s = new Set(prev); s.add(word); return s; });
      setNeedPractice((prev) => { const s = new Set(prev); s.delete(word); return s; });
      addXp(15);
    },
    [addXp]
  );

  const markNeedPractice = useCallback(
    (word) => {
      setNeedPractice((prev) => { const s = new Set(prev); s.add(word); return s; });
      setMastered((prev) => { const s = new Set(prev); s.delete(word); return s; });
      addXp(5);
    },
    [addXp]
  );

  const toggleBookmark = useCallback((word) => {
    setBookmarked((prev) => {
      const s = new Set(prev);
      s.has(word) ? s.delete(word) : s.add(word);
      return s;
    });
  }, []);

  const unlockUnit = useCallback(
    (id) => {
      setUnlockedUnits((prev) => { const s = new Set(prev); s.add(id); return s; });
      addXp(50);
    },
    [addXp]
  );

  // ── Derived stats ────────────────────────────────────────────────────────

  const totalWords = ALL_CARDS.length;
  const masteredCount = mastered.size;
  const masteryPct = Math.round((masteredCount / totalWords) * 100);
  const level = Math.floor(xp / 150) + 1;
  const xpInLevel = xp % 150;

  return {
    // Raw state
    xp,
    streak,
    mastered,
    needPractice,
    unlockedUnits,
    bookmarked,
    // Actions
    addXp,
    markMastered,
    markNeedPractice,
    toggleBookmark,
    unlockUnit,
    // Derived
    totalWords,
    masteredCount,
    masteryPct,
    level,
    xpInLevel,
  };
}
