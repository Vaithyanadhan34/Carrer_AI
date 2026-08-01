import React from "react";
import { motion } from "framer-motion";
import { FiHelpCircle, FiClock, FiPlay } from "react-icons/fi";

export default function QuizCard({ quiz, onStart, attempt }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-card p-6 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/80 hover:border-accent/30 transition-all duration-300 relative"
    >
      <div className="space-y-4">
        {/* Header Icon */}
        <div className="w-10 h-10 rounded-xl bg-accent/10 dark:bg-accent/20 text-accent flex items-center justify-center">
          <FiHelpCircle className="w-5 h-5" />
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            {quiz.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {quiz.description}
          </p>
        </div>

        {/* Duration / Question Count */}
        <div className="flex gap-4 text-xs font-medium text-slate-400">
          <span className="flex items-center gap-1">
            <FiClock /> {quiz.timeLimit} mins
          </span>
          <span>
            {quiz.questions.length} Questions
          </span>
        </div>
      </div>

      {/* Button or Attempt Results */}
      <div className="mt-6 pt-4 border-t border-slate-200/20">
        {attempt ? (
          <div className="flex items-center justify-between">
            <div className="text-left">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Best Score</span>
              <span className="text-sm font-bold text-emerald-500">{attempt.score}%</span>
            </div>
            <button
              onClick={onStart}
              className="flex items-center gap-1 py-1.5 px-3 text-xs font-semibold btn-outline rounded-lg"
            >
              Retake <FiPlay className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button
            onClick={onStart}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold bg-accent hover:opacity-90 text-white rounded-xl shadow-sm transition active:scale-95"
          >
            Start Quiz <FiPlay className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
