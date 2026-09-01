import { useState, useCallback, useEffect } from "react";
import { UNITS } from "../data/units";
import { UNITS_B1B2 } from "../data/units_b1b2";

const ALL_CARDS = [...UNITS, ...UNITS_B1B2].flatMap(u =>
  u.cards.map(c => ({ ...c, unitId: u.id }))
);

// ── Helpers ────────────────────────────────────────────────────────────────
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or private mode — fail silently
  }
}

// Sets are not JSON-serialisable, so we store them as arrays
function loadSet(key, fallback = []) {
  return new Set(load(key, fallback));
}

function saveSet(key, set) {
  save(key, [...set]);
}

// ── Hook ───────────────────────────────────────────────────────────────────
export function useProgress() {
  const [xp, setXp] = useState(() => load("vl_xp", 120));
  const [streak, setStreak] = useState(() => load("vl_streak", 3));
  const [mastered, setMastered] = useState(() =>
    loadSet("vl_mastered", ["Xin chào", "Cảm ơn", "Không", "Được", "Tôi"])
  );
  const [needPractice, setNeedPractice] = useState(() =>
    loadSet("vl_needPractice", [])
  );
  const [unlockedUnits, setUnlockedUnits] = useState(() =>
    loadSet("vl_unlockedUnits", [1, 2, 3])
  );
  const [bookmarked, setBookmarked] = useState(() =>
    loadSet("vl_bookmarked", [])
  );

  // ── Persist on every change ──────────────────────────────────────────────
  useEffect(() => { save("vl_xp", xp); }, [xp]);
  useEffect(() => { save("vl_streak", streak); }, [streak]);
  useEffect(() => { saveSet("vl_mastered", mastered); }, [mastered]);
  useEffect(() => { saveSet("vl_needPractice", needPractice); }, [needPractice]);
  useEffect(() => { saveSet("vl_unlockedUnits", unlockedUnits); }, [unlockedUnits]);
  useEffect(() => { saveSet("vl_bookmarked", bookmarked); }, [bookmarked]);

  // ── Actions ──────────────────────────────────────────────────────────────
  const addXp = useCallback((n) => setXp((x) => x + n), []);

  const markMastered = useCallback((word) => {
    setMastered((prev) => { const s = new Set(prev); s.add(word); return s; });
    setNeedPractice((prev) => { const s = new Set(prev); s.delete(word); return s; });
    addXp(15);
  }, [addXp]);

  const markNeedPractice = useCallback((word) => {
    setNeedPractice((prev) => { const s = new Set(prev); s.add(word); return s; });
    setMastered((prev) => { const s = new Set(prev); s.delete(word); return s; });
    addXp(5);
  }, [addXp]);

  const toggleBookmark = useCallback((word) => {
    setBookmarked((prev) => {
      const s = new Set(prev);
      s.has(word) ? s.delete(word) : s.add(word);
      return s;
    });
  }, []);

  const unlockUnit = useCallback((id) => {
    setUnlockedUnits((prev) => { const s = new Set(prev); s.add(id); return s; });
    addXp(50);
  }, [addXp]);

  // ── Reset (handy for testing) ────────────────────────────────────────────
  const resetProgress = useCallback(() => {
    localStorage.removeItem("vl_xp");
    localStorage.removeItem("vl_streak");
    localStorage.removeItem("vl_mastered");
    localStorage.removeItem("vl_needPractice");
    localStorage.removeItem("vl_unlockedUnits");
    localStorage.removeItem("vl_bookmarked");
    window.location.reload();
  }, []);

  // ── Derived stats ────────────────────────────────────────────────────────
  const totalWords = ALL_CARDS.length;
  const masteredCount = mastered.size;
  const masteryPct = Math.round((masteredCount / totalWords) * 100);
  const level = Math.floor(xp / 150) + 1;
  const xpInLevel = xp % 150;

  return {
    xp, streak, mastered, needPractice, unlockedUnits, bookmarked,
    addXp, markMastered, markNeedPractice, toggleBookmark, unlockUnit, resetProgress,
    totalWords, masteredCount, masteryPct, level, xpInLevel,
  };
}
