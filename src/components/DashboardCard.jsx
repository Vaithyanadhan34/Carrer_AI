import React from "react";
import { motion } from "framer-motion";

export default function DashboardCard({ title, value, icon: Icon, trend, trendType = "positive", glowColor = "primary" }) {
  const glowClasses = {
    primary: "hover:shadow-[0_0_25px_rgba(37,99,235,0.18)] border-l-4 border-l-primary",
    secondary: "hover:shadow-[0_0_25px_rgba(124,58,237,0.18)] border-l-4 border-l-secondary",
    accent: "hover:shadow-[0_0_25px_rgba(6,182,212,0.18)] border-l-4 border-l-accent",
  };

  const trendColor = {
    positive: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20",
    negative: "text-rose-500 bg-rose-50 dark:bg-rose-950/20",
    neutral: "text-slate-500 bg-slate-50 dark:bg-slate-950/20",
  }[trendType];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`glass-card p-6 flex items-center justify-between border border-slate-200/50 dark:border-slate-800/80 transition-all duration-300 ${glowClasses[glowColor]}`}
    >
      <div className="space-y-2">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400 block">
          {title}
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-sans tracking-tight">
            {value}
          </span>
          {trend && (
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${trendColor}`}>
              {trend}
            </span>
          )}
        </div>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${glowColor}/10 dark:bg-${glowColor}/20 text-${glowColor}`}>
        <Icon className="w-6 h-6" />
      </div>
    </motion.div>
  );
}
