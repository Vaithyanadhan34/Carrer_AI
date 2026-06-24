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
          { name: "Technical Competence", val: report.scores.technical, desc: "Subject knowledge accuracy" },
          { name: "Communication Skills", val: report.scores.communication, desc: "Clarity, pacing, and delivery" },
          { name: "Confidence Rating", val: report.scores.confidence, desc: "Pacing intervals and tones" },
          { name: "Grammatical Accuracy", val: report.scores.grammar, desc: "Structural errors count" }
        ].map((score, idx) => (
          <div key={idx} className="glass-card p-5 border border-slate-200/50 dark:border-slate-800/80 space-y-3">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-500 dark:text-slate-400">{score.name}</span>
              <span className={getScoreColor(score.val)}>{score.val}%</span>
            </div>
            <ProgressBar progress={score.val} height={1.5} color={score.val >= 80 ? "primary" : "secondary"} />
            <p className="text-[10px] text-slate-400">{score.desc}</p>
          </div>
        ))}
      </div>

      {/* Strengths, Weaknesses, suggestions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Strengths */}
        <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <FiCheckCircle className="text-emerald-500" /> Key Strengths
          </h3>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 pl-2 list-disc list-inside">
            {report.strengths.map((str, idx) => (
              <li key={idx} className="font-semibold text-slate-600 dark:text-slate-350">{str}</li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <FiAlertTriangle className="text-rose-500" /> Improvement Areas
          </h3>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 pl-2 list-disc list-inside">
            {report.weaknesses.map((wk, idx) => (
              <li key={idx} className="font-semibold text-slate-600 dark:text-slate-350">{wk}</li>
            ))}
          </ul>
        </div>

        {/* Suggestions */}
        <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <FiBookOpen className="text-secondary" /> Action Roadmap
          </h3>
          <div className="space-y-3">
            {report.suggestions.map((sug, idx) => (
              <div key={idx} className="flex gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                <span className="text-secondary font-bold">•</span>
                <p>{sug}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transcript Log */}
      <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
          Transcript Excerpt
        </h3>
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
          {report.transcript.map((line, idx) => {
            const isAi = line.sender === "ai";
            return (
              <div key={idx} className={`p-3 rounded-xl text-xs ${
                isAi 
                  ? "bg-slate-100 dark:bg-slate-900 border border-slate-200/20 text-slate-600 dark:text-slate-400" 
                  : "bg-slate-200/40 dark:bg-slate-850/60 text-slate-800 dark:text-slate-200"
              }`}>
                <p className="font-bold mb-1 uppercase tracking-widest text-[9px] text-slate-400">
                  {isAi ? "Interviewer" : "Candidate Response"}
                </p>
                <p className="leading-relaxed">{line.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
