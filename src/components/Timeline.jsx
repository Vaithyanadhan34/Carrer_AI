import React from "react";
import { motion } from "framer-motion";

export default function Timeline({ steps = [] }) {
  return (
    <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-6 pl-6 sm:pl-8 space-y-8">
      {steps.map((step, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="relative"
        >
          {/* Node marker */}
          <span className={`absolute -left-[37px] sm:-left-[45px] top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-4 border-slate-50 dark:border-[#0B0F19] flex items-center justify-center text-xs font-bold shadow-md transition-all ${
            step.completed 
              ? "bg-secondary text-white" 
              : step.active 
              ? "bg-primary text-white scale-110" 
              : "bg-slate-200 dark:bg-slate-800 text-slate-500"
          }`}>
            {idx + 1}
          </span>

          {/* Step content */}
          <div className="glass-card p-5 border border-slate-200/50 dark:border-slate-800/80 hover:border-primary/20 transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <h4 className="font-bold text-base text-slate-800 dark:text-slate-100">
                {step.title}
              </h4>
              {step.badge && (
                <span className="self-start text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-primary/10 text-primary dark:text-primary-light">
                  {step.badge}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {step.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
