import React from "react";

export default function ProgressBar({ progress = 0, height = 2, color = "primary" }) {
  const colorMap = {
    primary: "bg-primary shadow-[0_0_10px_rgba(37,99,235,0.4)]",
    secondary: "bg-secondary shadow-[0_0_10px_rgba(124,58,237,0.4)]",
    accent: "bg-accent shadow-[0_0_10px_rgba(6,182,212,0.4)]",
  };

  const barHeight = {
    1: "h-1",
    2: "h-2",
    3: "h-3",
    4: "h-4",
  }[height] || "h-2";

  return (
    <div className={`w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden ${barHeight}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${colorMap[color]}`}
        style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
      />
    </div>
  );
}
