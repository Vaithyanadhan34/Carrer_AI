import React from "react";
import { FiCheck, FiX, FiAlertCircle } from "react-icons/fi";

export default function SkillCard({ skill, type = "matched", level, priority }) {
  const typeConfigs = {
    matched: {
      border: "border-emerald-500/20 bg-emerald-500/5",
      badge: "text-emerald-500 bg-emerald-500/10",
      icon: FiCheck,
    },
    missing: {
      border: "border-rose-500/20 bg-rose-500/5",
      badge: "text-rose-500 bg-rose-500/10",
      icon: FiX,
    },
    priority: {
      border: "border-amber-500/20 bg-amber-500/5",
      badge: "text-amber-500 bg-amber-500/10",
      icon: FiAlertCircle,
    }
  }[type];

  const Icon = typeConfigs.icon;

  return (
    <div className={`p-4 rounded-xl border flex items-center justify-between transition-all duration-300 ${typeConfigs.border}`}>
      <div className="flex items-center gap-3">
        <span className={`w-6 h-6 rounded-full flex items-center justify-center ${typeConfigs.badge}`}>
          <Icon className="w-3.5 h-3.5" />
        </span>
        <div>
          <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
            {skill}
          </span>
          {priority && (
            <span className="text-[10px] ml-2 px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-950/30 text-rose-500 dark:text-rose-400 font-bold uppercase tracking-wider">
              {priority}
            </span>
          )}
        </div>
      </div>
      
      {level && (
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200/20">
          {level}
        </span>
      )}
    </div>
  );
}
