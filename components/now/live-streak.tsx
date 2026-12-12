"use client";

import { useEffect, useState, type ReactNode } from "react";

// Streak was 304 days on 12 Dec 2026 (IST). It adds one each day from there.
const ANCHOR_STREAK = 304;
const ANCHOR_DATE_IST = "2026-12-12";

function daysSinceAnchor(): number {
  const todayIst = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date()); // YYYY-MM-DD
  const ms = Date.parse(todayIst) - Date.parse(ANCHOR_DATE_IST);
  return Math.max(0, Math.round(ms / 86_400_000));
}

export function LiveStreak(): ReactNode {
  const [value, setValue] = useState(ANCHOR_STREAK);
  useEffect(() => {
    setValue(ANCHOR_STREAK + daysSinceAnchor());
  }, []);
  return <span className="tabular-nums">{value.toLocaleString("en-IN")}</span>;
}
