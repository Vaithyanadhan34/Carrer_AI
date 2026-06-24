import React from "react";
import { FiDownload, FiCheckCircle, FiAlertTriangle, FiBookOpen, FiBriefcase } from "react-icons/fi";
import ProgressBar from "./ProgressBar";

export default function ReportCard({ report, onDownload }) {
  const score = report.atsScore;
  
  const getScoreColor = (val) => {
    if (val >= 85) return "text-emerald-500";
    if (val >= 70) return "text-amber-500";
    return "text-rose-500";
  };

  const getScoreBg = (val) => {
    if (val >= 85) return "bg-emerald-500/10";
    if (val >= 70) return "bg-amber-500/10";
    return "bg-rose-500/10";
  };

  return (
    <div className="glass-card p-6 sm:p-8 border border-slate-200/50 dark:border-slate-800/80 shadow-2xl space-y-8">
      {/* Top Banner: Score & Download */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200/20">
        <div className="flex items-center gap-4">
          <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-bold font-sans ${getScoreBg(score)}`}>
            <span className={`text-3xl ${getScoreColor(score)}`}>{score}</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">ATS</span>
          </div>
          <div className="text-left space-y-1">
            <h3 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">
              Analysis Complete
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Resume: <span className="font-semibold text-slate-700 dark:text-slate-300">{report.fileName}</span>
            </p>
            <p className="text-xs text-slate-400">
              Targeted: <span className="font-medium text-primary dark:text-primary-light">{report.targetRole}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            // If parent provided a handler, call it first
            if (onDownload) {
              try { onDownload(report); } catch (e) { /* ignore */ }
            }

            // Fallback: generate a JSON blob of the report and trigger download
            try {
              const filename = `CareerAI_Report_${(new Date()).toISOString().slice(0,10)}.json`;
              const content = JSON.stringify(report, null, 2);
              const blob = new Blob([content], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = filename;
              document.body.appendChild(a);
              a.click();
              a.remove();
              URL.revokeObjectURL(url);
            } catch (e) {
              // Last resort fallback: copy text to clipboard
              try { navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(report)); } catch (err) {}
              alert('Download failed — report copied to clipboard (fallback).');
            }
          }}
          className="w-full sm:w-auto px-4 py-2 text-sm font-semibold btn-gradient rounded-xl flex items-center justify-center gap-2"
        >
          <FiDownload /> Download PDF Report
        </button>
      </div>

      {/* Grid containing Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Side: Extracted info */}
        <div className="space-y-6">
          {/* Extracted Skills */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <FiCheckCircle className="text-emerald-500" /> Extracted Skills
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {report.skillsExtracted.map((sk) => (
                <span
                  key={sk}
                  className="text-xs px-2.5 py-1 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10 rounded-lg font-medium"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>

          {/* Extracted Projects */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <FiBriefcase className="text-primary" /> Key Projects Identified
            </h4>
            <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400 pl-2 list-disc list-inside">
              {report.projectsExtracted.map((pr, idx) => (
                <li key={idx} className="font-medium">{pr}</li>
              ))}
            </ul>
          </div>

          {/* Education & Certs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Education</h5>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{report.educationExtracted[0] || "None found"}</p>
            </div>
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Certifications</h5>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{report.certificationsExtracted[0] || "None found"}</p>
            </div>
          </div>
        </div>

        {/* Right Side: Suggestions & Missing Keywords */}
        <div className="space-y-6">
          {/* Missing Keywords */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <FiAlertTriangle className="text-rose-500 animate-bounce" /> Missing Critical Keywords
            </h4>
            <p className="text-xs text-slate-400 mb-2">
              Incorporate these keywords to improve your score for this role.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {report.missingKeywords.map((kw) => (
                <span
                  key={kw}
                  className="text-xs px-2.5 py-1 bg-rose-500/5 text-rose-600 dark:text-rose-400 border border-rose-500/10 rounded-lg font-semibold"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Actionable Suggestions */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <FiBookOpen className="text-secondary" /> Suggestions for Improvement
            </h4>
            <div className="space-y-3">
              {report.improvementSuggestions.map((sug, idx) => (
                <div key={idx} className="flex gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className="text-secondary font-bold">•</span>
                  <p className="leading-relaxed">{sug}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
