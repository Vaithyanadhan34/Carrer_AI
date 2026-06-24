import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import DashboardCard from "../components/DashboardCard";
import ProgressBar from "../components/ProgressBar";
import {
  FiFileText,
  FiBriefcase,
  FiTrendingUp,
  FiMessageSquare,
  FiArrowRight,
  FiPlay,
  FiCheckCircle,
  FiBookOpen,
  FiHelpCircle
} from "react-icons/fi";
import { motion } from "framer-motion";
import { courses as allCourses } from "../data/mockData";

export default function Dashboard() {
  const { user, resumes, placementReadinessScore, quizAttempts, interviews, enrolledCourses } = useCareer();
  const navigate = useNavigate();

  // Get current metrics
  const latestAts = resumes.length > 0 ? resumes[0].atsScore : 0;
  const careerMatch = resumes.length > 0 ? 88 : 0; // Default or calculated match score
  const latestInterview = interviews.length > 0 ? interviews[0].overallScore : 0;
  const completedCoursesCount = Object.values(enrolledCourses).filter(c => c.progress === 100).length;

  const quickActions = [
    { name: "Upload Resume", desc: "Run ATS analysis", path: "/resume-analysis", icon: FiFileText, color: "primary" },
    { name: "Check Career Match", desc: "Evaluate roles", path: "/career-recommendation", icon: FiBriefcase, color: "secondary" },
    { name: "Start Mock Interview", desc: "Practice with AI", path: "/mock-interview", icon: FiMessageSquare, color: "accent" },
    { name: "Take Skill Quiz", desc: "Verify knowledge", path: "/learning-path", icon: FiHelpCircle, color: "primary" }
  ];

  // Activities logs
  const activities = [];
  if (resumes.length > 0) {
    activities.push({
      type: "resume",
      title: `Resume "${resumes[0].fileName}" analyzed`,
      time: resumes[0].uploadDate,
      detail: `ATS Score: ${resumes[0].atsScore}%`,
      icon: FiFileText,
      color: "text-blue-500 bg-blue-500/10"
    });
  }
  if (interviews.length > 0) {
    activities.push({
      type: "interview",
      title: `Mock Interview for ${interviews[0].role} completed`,
      time: interviews[0].date,
      detail: `Overall Rating: ${interviews[0].overallScore}%`,
      icon: FiMessageSquare,
      color: "text-purple-500 bg-purple-500/10"
    });
  }
  if (quizAttempts.length > 0) {
    activities.push({
      type: "quiz",
      title: `Quiz "${quizAttempts[0].quizTitle}" passed`,
      time: quizAttempts[0].date,
      detail: `Score: ${quizAttempts[0].score}%`,
      icon: FiHelpCircle,
      color: "text-cyan-500 bg-cyan-500/10"
    });
  }

  // Get current enrolled course details
  const currentEnrolls = Object.entries(enrolledCourses).map(([id, data]) => {
    const details = allCourses.find(c => c.id === id);
    if (!details) return null;
    return { ...details, ...data };
  }).filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-left"
    >
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
            Hello, {user?.name}!
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Here is your career preparation breakdown for today.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/30 dark:border-slate-800/80 backdrop-blur-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Placement Readiness: {placementReadinessScore}%
          </span>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="ATS Resume Score"
          value={latestAts ? `${latestAts}%` : "N/A"}
          icon={FiFileText}
          trend={latestAts >= 80 ? "Good" : latestAts > 0 ? "Needs Review" : null}
          trendType={latestAts >= 80 ? "positive" : "negative"}
          glowColor="primary"
        />
        <DashboardCard
          title="Career Match Score"
          value={careerMatch ? `${careerMatch}%` : "N/A"}
          icon={FiBriefcase}
          trend={careerMatch > 0 ? "Matches Active" : null}
          trendType="positive"
          glowColor="secondary"
        />
        <DashboardCard
          title="Placement Readiness"
          value={`${placementReadinessScore}%`}
          icon={FiTrendingUp}
          trend={placementReadinessScore >= 75 ? "Target met" : "Keep improving"}
          trendType={placementReadinessScore >= 75 ? "positive" : "neutral"}
          glowColor="accent"
        />
        <DashboardCard
          title="Avg Interview Score"
          value={latestInterview ? `${latestInterview}%` : "N/A"}
          icon={FiMessageSquare}
          trend={latestInterview >= 75 ? "Strong" : latestInterview > 0 ? "Practice" : null}
          trendType={latestInterview >= 75 ? "positive" : "neutral"}
          glowColor="primary"
        />
      </div>

      {/* Quick Actions & Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action, idx) => {
              const Icon = action.icon;
              const hoverGlow = {
                primary: "hover:border-primary/40 hover:shadow-[0_0_15px_rgba(37,99,235,0.1)]",
                secondary: "hover:border-secondary/40 hover:shadow-[0_0_15px_rgba(124,58,237,0.1)]",
                accent: "hover:border-accent/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)]",
              }[action.color];

              return (
                <Link
                  key={idx}
                  to={action.path}
                  className={`glass-card p-5 border border-slate-200/50 dark:border-slate-800/80 flex items-start gap-4 transition-all duration-300 ${hoverGlow}`}
                >
                  <div className={`p-3 rounded-xl bg-${action.color}/10 dark:bg-${action.color}/20 text-${action.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">{action.name}</h4>
                    <p className="text-xs text-slate-400">{action.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Recent Activity
          </h3>
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
            {activities.length > 0 ? (
              <div className="space-y-4 relative before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200/40 dark:before:bg-slate-800/40">
                {activities.map((act, idx) => {
                  const Icon = act.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start relative z-10">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${act.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="text-left space-y-1 flex-1">
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{act.title}</h4>
                        <div className="flex justify-between items-center text-[10px] text-slate-400">
                          <span>{act.detail}</span>
                          <span>{act.time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-slate-400 space-y-2">
                <FiCheckCircle className="w-8 h-8 mx-auto stroke-1" />
                <p>No recent actions logged. Start by uploading a resume!</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Suggested Courses */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Your Active Courses
          </h3>
          <Link to="/learning-path" className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
            Browse All <FiArrowRight />
          </Link>
        </div>

        {currentEnrolls.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentEnrolls.map((course) => (
              <div
                key={course.id}
                className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 flex flex-col sm:flex-row justify-between gap-6"
              >
                <div className="space-y-3 flex-1">
                  <div className="space-y-1">
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-secondary/10 text-secondary-light">
                      {course.difficulty}
                    </span>
                    <h4 className="font-bold text-base text-slate-800 dark:text-slate-100">{course.name}</h4>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-secondary font-bold">{course.progress}%</span>
                    </div>
                    <ProgressBar progress={course.progress} height={2} color="secondary" />
                  </div>
                </div>

                <div className="flex sm:flex-col justify-end gap-2">
                  <button
                    onClick={() => navigate(`/course/${course.id}`)}
                    className="px-4 py-2 text-xs font-bold btn-gradient rounded-xl flex items-center gap-1 shadow-sm"
                  >
                    Resume <FiPlay className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 text-center border border-slate-200/50 dark:border-slate-800/80 space-y-4 max-w-xl mx-auto">
            <FiBookOpen className="w-10 h-10 mx-auto text-slate-400 stroke-1" />
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">No enrolled courses</h4>
              <p className="text-xs text-slate-400">
                Enroll in suggested modules on your learning path to begin boosting your skills.
              </p>
            </div>
            <Link to="/learning-path" className="inline-block px-4 py-2 text-xs font-bold btn-gradient rounded-xl">
              Explore Course Roadmap
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}
