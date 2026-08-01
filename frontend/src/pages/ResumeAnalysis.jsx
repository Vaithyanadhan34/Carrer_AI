import React, { useState } from "react";
import { useCareer } from "../context/CareerContext";
import UploadZone from "../components/UploadZone";
import ReportCard from "../components/ReportCard";
import Loader from "../components/Loader";
import { FiClock, FiFileText, FiAward } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { jobRoles } from "../data/mockData";

export default function ResumeAnalysis() {
  const { resumes, user, refreshResumes } = useCareer();
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState("");
  const [currentReport, setCurrentReport] = useState(null);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    } catch {
      return dateStr;
    }
  };

  const handleUpload = async (file) => {
  try {
    setAnalyzing(true);
    setCurrentReport(null);

    const email = user?.email || "vidya@gmail.com";
    const formData = new FormData();
    formData.append("file", file);
    formData.append("email", email);
    formData.append("targetRole", targetRole);

    const response = await fetch(
      "http://localhost:8080/api/resume/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    const data = await response.json();

    console.log("Resume Uploaded:", data);

    setCurrentReport({
      id: data.id,
      fileName: data.fileName,
      filePath: data.filePath,
      email: data.email,
      extractedText: data.extractedText,
      extractedSkills: data.extractedSkills,
      missingSkills: data.missingSkills,
      atsScore: data.atsScore,
      targetRole: data.targetRole,
      uploadDate: data.uploadDate
    });

    if (refreshResumes) {
      await refreshResumes();
    }

  } catch (error) {
    console.error("Upload Error:", error);
    alert("Resume upload failed");
  } finally {
    setAnalyzing(false);
  }
};


  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-left"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
          Resume Analyzer (ATS)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Upload your resume and test its compatibility against applicant tracking systems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FiAward className="text-primary" /> Analysis Settings
            </h3>
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Target Job Role
              </label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                disabled={analyzing}
                className="
w-full
px-4
py-3
rounded-2xl
border
border-slate-200
dark:border-slate-700
bg-white
dark:bg-slate-900
text-slate-700
dark:text-slate-200
font-medium
shadow-sm
focus:outline-none
focus:ring-2
focus:ring-primary/20
focus:border-primary
transition-all
duration-200
cursor-pointer
appearance-none
"
                //className="w-full px-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition text-slate-700 dark:text-slate-300"
              >
                {jobRoles.map(role => (
                  <option key={role.id} value={role.name}>{role.name}</option>
                ))}
              </select>
            </div>

            <div className="p-3.5 bg-secondary/5 dark:bg-secondary/10 border border-secondary/20 rounded-xl text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong>Why choose a role?</strong> Setting a targeted role compares your resume text with precise job definitions, helping AI locate missing skills and tags.
            </div>
          </div>

          {/* Past Analysis Log */}
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FiClock className="text-secondary" /> History Logs
            </h3>
            {resumes.length > 0 ? (
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {resumes.map((res) => (
                  <button
                    key={res.id}
                    onClick={() => setCurrentReport(res)}
                    className={`w-full text-left p-3 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                      currentReport?.id === res.id
                        ? "bg-primary/5 border-primary/30"
                        : "bg-white/20 dark:bg-slate-900/20 border-slate-200/40 dark:border-slate-800/40 hover:border-slate-300"
                    }`}
                  >
                    <div className="overflow-hidden flex-1 mr-2">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{res.fileName}</p>
                      <p className="text-[10px] text-slate-400">{res.targetRole} • {formatDate(res.uploadDate)}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${
                      res.atsScore >= 85 ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                    }`}>
                      {res.atsScore}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center py-4">No previous uploads found.</p>
            )}
          </div>
        </div>

        {/* Right Detail/Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {analyzing ? (
              <motion.div
                key="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-12 border border-slate-200/50 dark:border-slate-800/80 flex items-center justify-center min-h-[300px]"
              >
                <Loader message={analysisStep} />
              </motion.div>
            ) : currentReport ? (
              <motion.div
                key="report"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <ReportCard
                  report={currentReport}
                />
              </motion.div>
            ) : (
              <motion.div
                key="dropzone"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <UploadZone onUpload={handleUpload} accept=".pdf,.docx" maxSizeMB={3} />
                <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 text-center space-y-2 text-xs text-slate-400 leading-relaxed">
                  <p className="font-semibold text-slate-600 dark:text-slate-300">Tips for scoring 80+ points:</p>
                  <ul className="list-disc list-inside space-y-1 max-w-md mx-auto text-left">
                    <li>Use standard single-column text layouts.</li>
                    <li>Clearly write out section titles (e.g. "Work Experience", "Education").</li>
                    <li>Avoid text inside non-parsed images or heavy shapes.</li>
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );}

