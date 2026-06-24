import React from "react";
import { useCareer } from "../context/CareerContext";
import ChartComponent from "../components/ChartComponent";
import { FiTrendingUp, FiCheckCircle, FiClock, FiMessageSquare } from "react-icons/fi";
import { motion } from "framer-motion";

export default function ProgressDashboard() {
  const { progressHistory, placementReadinessScore, resumes, quizAttempts, interviews, enrolledCourses } = useCareer();

  // Compute stat totals
  const completedCourses = Object.values(enrolledCourses).filter(c => c.progress === 100).length;
  
  // Calculate total study hours dynamically (e.g. from history + progress)
  const totalHours = progressHistory.learningProgress.reduce((sum, item) => sum + item.hours, 0);

  const stats = [
    { name: "Ready Score", val: `${placementReadinessScore}%`, desc: "Placement probability", icon: FiTrendingUp, color: "primary" },
    { name: "Courses Completed", val: completedCourses, desc: "Syllabus checkpoints", icon: FiCheckCircle, color: "secondary" },
    { name: "Hours Studied", val: `${totalHours.toFixed(1)} hrs`, desc: "Time logging", icon: FiClock, color: "accent" },
    { name: "Interview Rounds", val: interviews.length, desc: "AI chats logged", icon: FiMessageSquare, color: "primary" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-left"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
          Progress & Analytics
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Monitor your skill curves, ATS rating history, and study logs visually.
        </p>
      </div>

      {/* Grid of Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((st, idx) => {
          const Icon = st.icon;
          const glow = {
            primary: "border-l-primary hover:shadow-[0_0_20px_rgba(37,99,235,0.15)]",
            secondary: "border-l-secondary hover:shadow-[0_0_20px_rgba(124,58,237,0.15)]",
            accent: "border-l-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
          }[st.color];

          return (
            <div
              key={idx}
              className={`glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 border-l-4 transition-all duration-300 flex items-center justify-between ${glow}`}
            >
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">{st.name}</span>
                <span className="text-2xl font-black text-slate-800 dark:text-slate-100">{st.val}</span>
                <span className="text-[10px] text-slate-450 block">{st.desc}</span>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${st.color}/10 dark:bg-${st.color}/20 text-${st.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ATS Score Growth over Time */}
        <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
              ATS Score Growth
            </h3>
            <p className="text-[10px] text-slate-400">Score improvement across consecutive resume uploads</p>
          </div>
          <div className="pt-2">
            <ChartComponent
              type="line"
              data={progressHistory.atsGrowth}
              dataKeys={["score"]}
              colors={["#2563EB"]}
              height={260}
            />
          </div>
        </div>

        {/* Weekly Study Hours */}
        <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
              Learning Time Logging
            </h3>
            <p className="text-[10px] text-slate-400">Hours spent studying suggested paths modules</p>
          </div>
          <div className="pt-2">
            <ChartComponent
              type="bar"
              data={progressHistory.learningProgress}
              dataKeys={["hours"]}
              colors={["#2563EB", "#7C3AED"]}
              height={260}
            />
          </div>
        </div>

        {/* Skills Radar */}
        <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
              Skills Breakdown Matrix
            </h3>
            <p className="text-[10px] text-slate-400">Average competency levels across major software topics</p>
          </div>
          <div className="pt-2">
            <ChartComponent
              type="radar"
              data={progressHistory.skillGrowth}
              colors={["#06B6D4"]}
              height={260}
            />
          </div>
        </div>

        {/* Quiz Scores */}
        <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
              Quiz Grades History
            </h3>
            <p className="text-[10px] text-slate-400">Assessment score trends across taken tests</p>
          </div>
          <div className="pt-2">
            <ChartComponent
              type="area"
              data={progressHistory.quizPerformance}
              dataKeys={["score"]}
              colors={["#7C3AED"]}
              height={260}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
