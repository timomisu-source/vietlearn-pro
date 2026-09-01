// ─────────────────────────────────────────────────────────────────────────────
// utils.js — Shared helpers and constants
// ─────────────────────────────────────────────────────────────────────────────

/** Randomly shuffle an array (returns new array, doesn't mutate) */
export const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

/** CEFR level → accent color */
export const getLevelColor = (level) =>
  ({ A0: "#0F9B8E", A1: "#1565C0", "A1+": "#6A1B9A", A2: "#BF360C" }[level] || "#37474F");

/** CEFR level → light background color */
export const getLevelBg = (level) =>
  ({ A0: "#E6FAF8", A1: "#E3F0FF", "A1+": "#F3E5F5", A2: "#FBE9E7" }[level] || "#ECEFF1");

/** Week number → brand color */
export const getWeekColor = (week) =>
  ({ 1: "#0F9B8E", 2: "#1565C0", 3: "#6A1B9A", 4: "#BF360C" }[week] || "#37474F");

/** Week number → label string */
export const getWeekLabel = (week) =>
  ({
    1: "Week 1 — A0 Survival",
    2: "Week 2 — A1 Basics",
    3: "Week 3 — A1+ Daily Life",
    4: "Week 4 — A2 Conversation",
  }[week] || `Week ${week}`);
