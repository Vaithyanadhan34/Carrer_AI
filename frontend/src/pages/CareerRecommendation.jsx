import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import { jobRoles } from "../data/mockData";
import { FiSliders, FiAward, FiArrowRight, FiBookOpen } from "react-icons/fi";
import { motion } from "framer-motion";

export default function CareerRecommendation() {
  const { user, generateCareerRecommendations, recommendedCareers } = useCareer();
  const navigate = useNavigate();

  const [skillsText, setSkillsText] = useState(user?.skills ? user.skills.join(", ") : "");
  const [interestsText, setInterestsText] = useState(user?.interests ? user.interests.join(", ") : "");
  const [cgpa, setCgpa] = useState(user?.cgpa || "3.5");
  const [projects, setProjects] = useState(user?.projects || "");
  const [certifications, setCertifications] = useState(user?.certifications || "");
  const [loading, setLoading] = useState(false);
  const [careerMatches, setCareerMatches] = useState([]);
  const [calculated, setCalculated] = useState(false);

  const handleGenerate = async (e) => {
  e.preventDefault();

  setLoading(true);

  const skillsArray = skillsText
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

  const interestsArray = interestsText
    .split(",")
    .map(i => i.trim())
    .filter(Boolean);

  const projectsArray = projects
    .split(",")
    .map(p => p.trim())
    .filter(Boolean);

  const certificationsArray = certifications
    .split(",")
    .map(c => c.trim())
    .filter(Boolean);

  try {

    const response = await fetch(
      "http://localhost:8080/api/career/match",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          skills: skillsArray,
          interests: interestsArray,
          cgpa: parseFloat(cgpa),
          projects: projectsArray,
          certifications: certificationsArray
        })
      }
    );

    if (!response.ok) {
      throw new Error("Failed to generate career recommendations");
    }

    const data = await response.json();

    console.log(data);

    setCareerMatches(data);
    setCalculated(true);

  } catch (err) {

    console.error(err);
    alert("Unable to generate career recommendations");

  } finally {

    setLoading(false);

  }
};

  const getMatchGlow = (pct) => {
    if (pct >= 85) return "border-emerald-500/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]";
    if (pct >= 70) return "border-amber-500/30 hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]";
    return "border-rose-500/30 hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]";
  };

  const getMatchBadge = (pct) => {
    if (pct >= 85) return "bg-emerald-500/10 text-emerald-500";
    if (pct >= 70) return "bg-amber-500/10 text-amber-500";
    return "bg-rose-500/10 text-rose-500";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-left"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
          Career Recommender
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Match your profile metrics and interests against industry profiles to discover career paths.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Details Inputs Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleGenerate} className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-200/10 pb-3">
              <FiSliders className="text-primary" /> Profile Parameters
            </h3>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Skills (Comma-separated)</label>
              <textarea
                rows={2}
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                placeholder="React, JavaScript, Python, SQL"
                className="w-full px-3 py-2 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Interests (Comma-separated)</label>
              <input
                type="text"
                value={interestsText}
                onChange={(e) => setInterestsText(e.target.value)}
                placeholder="Machine Learning, Designing, Consulting"
                className="w-full px-3 py-2 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">CGPA (Out of 10.0)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={cgpa}
                onChange={(e) => setCgpa(e.target.value)}
                placeholder="3.8"
                className="w-full px-3 py-2 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Major Projects Details</label>
              <textarea
                rows={2}
                value={projects}
                onChange={(e) => setProjects(e.target.value)}
                placeholder="Developed an e-commerce website using MERN stack..."
                className="w-full px-3 py-2 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Certifications</label>
              <input
                type="text"
                value={certifications}
                onChange={(e) => setCertifications(e.target.value)}
                placeholder="AWS Certified Cloud Practitioner, Cisco CCNA"
                className="w-full px-3 py-2 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 btn-gradient rounded-xl font-bold text-sm shadow-md mt-4"
            >
              {loading ? "Matching Profiles..." : "Generate Matches"}
            </button>
          </form>
        </div>

        {/* Output Recommendations Cards */}
        <div className="lg:col-span-2 space-y-6">
          {loading ? (
            <div className="glass-card p-12 border border-slate-200/50 dark:border-slate-800/80 flex items-center justify-center min-h-[300px]">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full border-4 border-t-primary border-slate-200 dark:border-slate-800 animate-spin mx-auto" />
                <p className="text-sm font-semibold text-slate-500">Evaluating roles criteria...</p>
              </div>
            </div>
          ) : calculated ? (
            <div className="space-y-6">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <FiAward className="text-secondary" /> Matched Career Avenues
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {careerMatches.map((role, index) => (
  <motion.div
    key={index}
    whileHover={{ y: -5 }}
    className={`glass-card p-6 border transition-all duration-300 flex flex-col justify-between ${getMatchGlow(role.matchPercentage)}`}
  >
    <div className="space-y-4">

      {/* Match Percentage */}
      <div className="flex justify-between items-center">
        <span
          className={`text-xs px-2 py-0.5 rounded font-bold ${getMatchBadge(
            role.matchPercentage
          )}`}
        >
          {role.matchPercentage}% Match
        </span>
      </div>

      {/* Role Name */}
      <div className="space-y-2">
        <h4 className="font-extrabold text-base text-slate-800 dark:text-slate-100">
          {role.roleName}
        </h4>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Based on your profile, this role matches your current skills.
        </p>
      </div>

      {/* Matched Skills */}
      <div className="space-y-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
          Matched Skills
        </span>

        <div className="flex flex-wrap gap-1">
          {role.matchedSkills.map((skill) => (
            <span
              key={skill}
              className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

    </div>

    <button
      onClick={() =>
        navigate("/learning-path", {
          state: {
            targetRole: role.roleName,
          },
        })
      }
      className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold btn-outline rounded-xl mt-6"
    >
      Study Learning Roadmap
      <FiArrowRight className="w-3.5 h-3.5" />
    </button>
  </motion.div>
))}
              </div>
            </div>
          ) : (
            <div className="glass-card p-12 border border-slate-200/50 dark:border-slate-800/80 text-center py-20 max-w-lg mx-auto space-y-4">
              <FiBookOpen className="w-12 h-12 mx-auto text-slate-400 stroke-1" />
              <div className="space-y-1">
                <h4 className="font-bold text-base text-slate-700 dark:text-slate-300">Evaluate Career Fit</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Provide your skills, GPA, and projects in the parameters form on the left, then click Generate to match roles.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
