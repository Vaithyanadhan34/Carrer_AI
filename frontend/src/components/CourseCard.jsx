import React from "react";
import { motion } from "framer-motion";
import { FiClock, FiStar, FiChevronRight } from "react-icons/fi";
import ProgressBar from "./ProgressBar";

export default function CourseCard({ course, enrolledData, onEnroll, onView }) {
  const isEnrolled = !!enrolledData;
  const progress = enrolledData ? enrolledData.progress : 0;

  const difficultyColors = {
    Beginner: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20",
    Intermediate: "text-amber-500 bg-amber-50 dark:bg-amber-950/20",
    Advanced: "text-rose-500 bg-rose-50 dark:bg-rose-950/20"
  }[course.difficulty];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="glass-card p-6 flex flex-col justify-between border border-slate-200/50 dark:border-slate-800/80 hover:border-secondary/30 transition-all duration-300 relative"
    >
      <div className="space-y-4">
        {/* Header: Difficulty & Rating */}
        <div className="flex justify-between items-center">
          <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${difficultyColors}`}>
            {course.difficulty}
          </span>
          <div className="flex items-center gap-1 text-amber-500 text-sm font-medium">
            <FiStar className="fill-current w-4 h-4" />
            <span>{course.rating}</span>
          </div>
        </div>

        {/* Title & Description */}
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 line-clamp-1">
            {course.name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        </div>

        {/* Info tags: duration, enrollment size */}
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <FiClock /> {course.duration}
          </span>
          <span>
            {course.enrollCount.toLocaleString()} enrolled
          </span>
        </div>

        {/* Skills Tag Cloud */}
        <div className="flex flex-wrap gap-1">
          {course.skillsLearned.map((skill) => (
            <span
              key={skill}
              className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/20"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer: Progress or Enroll CTA */}
      <div className="mt-6 pt-4 border-t border-slate-200/20 space-y-4">
        {isEnrolled ? (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-medium">Progress</span>
              <span className="text-secondary font-semibold">{progress}%</span>
            </div>
            <ProgressBar progress={progress} height={2} color="secondary" />
            <button
              onClick={onView}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold btn-outline rounded-xl"
            >
              Resume Course <FiChevronRight />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={onEnroll}
              className="flex-1 py-2 text-xs font-semibold btn-gradient rounded-xl shadow-sm text-center"
            >
              Enroll Now
            </button>
            <button
              onClick={onView}
              className="py-2 px-3 text-xs font-semibold btn-outline rounded-xl"
            >
              Details
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
