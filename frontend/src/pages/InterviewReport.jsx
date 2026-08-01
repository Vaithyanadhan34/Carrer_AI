import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import ProgressBar from "../components/ProgressBar";
import { FiChevronLeft, FiAward, FiCheckCircle, FiAlertTriangle, FiBookOpen, FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";

export default function InterviewReport() {
  const location = useLocation();
  const navigate = useNavigate();
  const { interviews } = useCareer();
  const [report, setReport] = useState(null);

  useEffect(() => {
    if (location.state?.report) {
      setReport(location.state.report);
    } else if (interviews.length > 0) {
      // Fallback to latest interview in context
      setReport(interviews[0]);
    }
  }, [location.state, interviews]);

  if (!report) {
    return (
      <div className="py-20 text-center text-slate-400">
        No interview reports found. <button onClick={() => navigate("/mock-interview")} className="text-primary hover:underline font-bold">Start Mock Interview</button>
      </div>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 80) return "text-emerald-500";
    if (score >= 70) return "text-amber-500";
    return "text-rose-500";
  };

  const getScoreBg = (score) => {
    if (score >= 80) return "bg-emerald-500/10";
    if (score >= 70) return "bg-amber-500/10";
    return "bg-rose-500/10";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6 text-left"
    >
      {/* Back Button */}
      <button
        onClick={() => navigate("/mock-interview")}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary transition"
      >
        <FiChevronLeft className="w-4 h-4" /> Back to Interviews
      </button>

      {/* Top Banner: Overall Score & Download */}
      <div className="glass-card p-6 sm:p-8 border border-slate-200/50 dark:border-slate-800/80 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-left">
          <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-bold font-sans ${getScoreBg(report.overallScore)}`}>
            <span className={`text-3xl ${getScoreColor(report.overallScore)}`}>{report.overallScore}</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">Score</span>
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-slate-800 dark:text-white">
              AI Interview Report
            </h2>
            <p className="text-xs text-slate-400">
              Role: <span className="font-semibold text-slate-700 dark:text-slate-300">{report.role}</span> ({report.type})
            </p>
            <p className="text-xs text-slate-400">
              Session date: <span className="font-medium">{report.date}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => alert("Downloading PDF Interview Report... (Simulated)")}
          className="w-full sm:w-auto px-4 py-2 text-sm font-semibold btn-gradient rounded-xl flex items-center justify-center gap-2"
        >
          <FiDownload /> Download Report PDF
        </button>
      </div>

      {/* Sectional Scores Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
  {
    name: "Score",
    val: report.score,
    desc: "Correct answers"
  },
  {
    name: "Percentage",
    val: `${report.percentage}%`,
    desc: "Overall performance"
  },
  {
    name: "Correct Answers",
    val: report.correctAnswers,
    desc: "Answered correctly"
  },
  {
    name: "Wrong Answers",
    val: report.wrongAnswers,
    desc: "Need improvement"
  }
].map((item) => (
  <div
    key={item.name}
    className="glass-card p-6 text-center"
  >
    <h3 className="text-3xl font-bold text-primary">
      {item.val}
    </h3>

    <p className="font-semibold mt-2">
      {item.name}
    </p>

    <p className="text-xs text-slate-500">
      {item.desc}
    </p>
  </div>
))}
      </div>

    </motion.div>
  );
}
