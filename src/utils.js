export const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

export const getLevelColor = (level) =>
  ({ A0: "#0F9B8E", A1: "#1565C0", "A1+": "#6A1B9A", A2: "#BF360C", B1: "#1B5E20", B2: "#4A148C" }[level] || "#37474F");

export const getLevelBg = (level) =>
  ({ A0: "#E6FAF8", A1: "#E3F0FF", "A1+": "#F3E5F5", A2: "#FBE9E7", B1: "#E8F5E9", B2: "#EDE7F6" }[level] || "#ECEFF1");

export const getWeekColor = (week) =>
  ({ 1: "#0F9B8E", 2: "#1565C0", 3: "#6A1B9A", 4: "#BF360C", 5: "#1B5E20", 6: "#2E7D32", 7: "#4A148C", 8: "#6A1B9A" }[week] || "#37474F");

export const getWeekLabel = (week) =>
  ({
    1: "Week 1 — A0 Survival",
    2: "Week 2 — A1 Basics",
    3: "Week 3 — A1+ Daily Life",
    4: "Week 4 — A2 Conversation",
    5: "Week 5 — B1 Grammar & Slang",
    6: "Week 6 — B1 Advanced Daily",
    7: "Week 7 — B2 Professional",
    8: "Week 8 — B2 Mastery",
  }[week] || `Week ${week}`);
