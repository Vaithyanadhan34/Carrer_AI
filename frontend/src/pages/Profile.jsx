import React, { useState } from "react";
import { useCareer } from "../context/CareerContext";
import { FiUser, FiMail, FiPhone, FiBook, FiCheck, FiAward, FiTrash2 } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Profile() {
  const { user, updateProfile, resumes } = useCareer();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    college: user?.college || "",
    department: user?.department || "",
    currentYear: user?.currentYear || "",
    cgpa: user?.cgpa || "",
    certifications: user?.certifications || "",
  });

  const [skillsList, setSkillsList] = useState(user?.skills || []);
  const [newSkill, setNewSkill] = useState("");
  const [savedStatus, setSavedStatus] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !skillsList.includes(newSkill.trim())) {
      const updated = [...skillsList, newSkill.trim()];
      setSkillsList(updated);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    const updated = skillsList.filter(s => s !== skillToRemove);
    setSkillsList(updated);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      ...formData,
      skills: skillsList
    });
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-left"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
          My Profile
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Configure your personal details, academic affiliations, and professional skills tags.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left side: Avatar & resume list */}
        <div className="lg:col-span-1 space-y-6">
          {/* Avatar card */}
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 text-center space-y-4">
            <div className="relative w-28 h-28 mx-auto">
  <div
    className="
      w-full
      h-full
      rounded-full
      border-4
      border-primary/20
      shadow-md
      bg-gradient-to-br
      from-primary
      to-secondary
      flex
      items-center
      justify-center
      text-white
      text-5xl
      font-black
      select-none
    "
  >
    {user?.name?.charAt(0)?.toUpperCase() || "U"}
  </div>

  <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
</div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{user?.name}</h3>
              <p className="text-xs text-slate-400">{user?.department}</p>
              <p className="text-[10px] text-primary dark:text-primary-light font-bold uppercase tracking-wider">{user?.currentYear}</p>
            </div>
          </div>

          {/* Resume Log History */}
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <FiAward className="text-primary" /> Resume History
            </h4>
            
            {resumes.length > 0 ? (
              <div className="space-y-3">
                {resumes.map((res) => (
                  <div key={res.id} className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/50 rounded-xl flex items-center justify-between text-xs">
                    <div className="overflow-hidden mr-2">
                      <p className="font-semibold text-slate-700 dark:text-slate-350 truncate">{res.fileName}</p>
                      <p className="text-[10px] text-slate-400">{res.uploadDate}</p>
                    </div>
                    <span className="font-bold text-primary">{res.atsScore}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-450 text-center py-4">No uploaded resumes recorded.</p>
            )}
          </div>
        </div>

        {/* Right side: Editing forms */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSave} className="glass-card p-6 sm:p-8 border border-slate-200/50 dark:border-slate-800/80 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200/10 pb-4">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                Personal Settings
              </h3>
              {savedStatus && (
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center gap-1">
                  <FiCheck /> Profile Updated
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Full Name</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Phone Number</label>
                <div className="relative">
                  <FiPhone className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition"
                  />
                </div>
              </div>

              {/* College */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">College/University</label>
                <div className="relative">
                  <FiBook className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Department */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition"
                />
              </div>

              {/* Current Year */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Current Year</label>
                <select
                  name="currentYear"
                  value={formData.currentYear}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition text-slate-700 dark:text-slate-350"
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

              {/* CGPA */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Current CGPA</label>
                <input
                  type="text"
                  name="cgpa"
                  value={formData.cgpa}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition"
                />
              </div>

              {/* Certs */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Certifications</label>
                <input
                  type="text"
                  name="certifications"
                  value={formData.certifications}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition"
                />
              </div>
            </div>

            {/* Skills Tag Section */}
            <div className="space-y-3 pt-4 border-t border-slate-200/10">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Add Skills Tags</label>
              
              <div className="flex gap-2 max-w-md">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. Node.js"
                  className="flex-1 px-3 py-2 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2 text-xs font-semibold btn-outline rounded-xl"
                >
                  Add Tag
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {skillsList.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/20 text-slate-700 dark:text-slate-350 flex items-center gap-1.5 font-medium"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-rose-500 hover:text-rose-700 font-bold focus:outline-none"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="px-8 py-3 text-xs font-bold btn-gradient rounded-xl shadow-md mt-6"
            >
              Update Profile Settings
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
