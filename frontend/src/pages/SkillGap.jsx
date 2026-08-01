import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
//import { jobRoles } from "../data/mockData";
import SkillCard from "../components/SkillCard";
import { FiCheckSquare, FiClock, FiLayers, FiArrowRight, FiTrendingUp, FiMap } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function SkillGap() {
  const { user } = useCareer();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("Software Engineer");
  const [comparing, setComparing] = useState(false);
  const [result, setResult] = useState(null);

  const handleCompare = async () => {
  try {
    setComparing(true);

    const email = user?.email || "vidya@gmail.com";
    const response = await fetch(
      `http://localhost:8080/api/skill-gap?email=${encodeURIComponent(email)}&targetRole=${encodeURIComponent(selectedRole)}`
    );

    if (!response.ok) {
      throw new Error("Failed");
    }

    const data = await response.json();

    console.log(data);

    const missing = data.missingSkills || [];
    const existing = data.existingSkills || [];

    setResult({
      role: {
        name: selectedRole
      },
      existing,
      missing,
      priorities: missing.slice(0, 2),
      estimationTime: missing.length * 8,
      difficulty:
        missing.length > 4
          ? "Advanced"
          : missing.length > 2
          ? "Intermediate"
          : "Beginner"
    });

  } catch (err) {
    console.error(err);
    alert("Unable to compare skills");
  } finally {
    setComparing(false);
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
          Skill Gap Analysis
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Compare your current skills with your target career role to see where to focus.
        </p>
      </div>

      {/* Select Panel */}
      <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 flex-1">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Target Job Role</label>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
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
            //className="w-full md:max-w-md px-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition text-slate-700 dark:text-slate-300"
          >
            {["Software Engineer","Machine Learning Engineer","Data Analyst","Cloud Engineer","UI/UX Designer"].map(role => (
              <option key={role} value={role}>
                  {role}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={handleCompare}
          disabled={comparing}
          className="px-8 py-3 text-sm font-bold btn-gradient rounded-xl shadow-md self-end"
        >
          {comparing ? "Analyzing..." : "Compare Skills"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {comparing ? (
          <div className="glass-card p-12 border border-slate-200/50 dark:border-slate-800/80 flex items-center justify-center min-h-[250px]">
            <div className="text-center space-y-4">
              <div className="w-10 h-10 border-4 border-t-primary border-slate-200 dark:border-slate-800 rounded-full animate-spin mx-auto" />
              <p className="text-xs font-semibold text-slate-400">Calculating gaps matrix...</p>
            </div>
          </div>
        ) : result ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Left comparative grids */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Existing Skills */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Existing Competencies ({result.existing?.length || 0})
                  </h3>
                  <div className="space-y-2">
                    {result.existing?.length || 0 > 0 ? (
                      result.existing.map(skill => (
                        <SkillCard key={skill} skill={skill} type="matched" level="Proficient" />
                      ))
                    ) : (
                      <p className="text-xs text-slate-400">No overlapping skills found.</p>
                    )}
                  </div>
                </div>

                {/* Missing Skills */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Missing Competencies ({result.missing?.length || 0})
                  </h3>
                  <div className="space-y-2">
                    {result.missing?.length || 0 > 0 ? (
                      result.missing.map(skill => (
                        <SkillCard 
                          key={skill} 
                          skill={skill} 
                          type="missing" 
                          priority={result.priorities.includes(skill) ? "High Priority" : null} 
                        />
                      ))
                    ) : (
                      <p className="text-xs text-slate-400">Awesome! No missing skills for this role.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right estimation cards */}
            <div className="lg:col-span-1 space-y-6">
              <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-6">
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-200/10 pb-3">
                  <FiMap className="text-primary" /> Roadmap Indicators
                </h3>

                <div className="space-y-4">
                  {/* Hours estimation */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary flex items-center justify-center">
                      <FiClock className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estimated Study</span>
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{result.missingSkills?.length||0 * 8} hours total</span>
                    </div>
                  </div>

                  {/* Difficulty */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 dark:bg-secondary/20 text-secondary flex items-center justify-center">
                      <FiLayers className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Learning Path difficulty</span>
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{result.missingSkills?.length||0 > 6
    ? "Advanced"
    : result.missingSkills?.length||0 > 3
    ? "Intermediate"
    : "Beginner"}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-500 leading-relaxed">
                  Start with the **High Priority** gaps. These form core developer parameters and are heavily weighted by compilers.
                </div>

                <button
                  onClick={() => navigate("/learning-path", { state: { targetRole: result.role } })}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold btn-gradient rounded-xl shadow-md"
                >
                  Generate Study Timeline
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="glass-card p-12 border border-slate-200/50 dark:border-slate-800/80 text-center py-20 max-w-xl mx-auto space-y-4">
            <FiCheckSquare className="w-12 h-12 mx-auto text-slate-400 stroke-1" />
            <div className="space-y-1">
              <h4 className="font-bold text-base text-slate-700 dark:text-slate-300">Run Gap Comparison</h4>
              <p className="text-xs text-slate-400">
                Select a target role from the dropdown above and click Compare to evaluate missing keywords.
              </p>
            </div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
