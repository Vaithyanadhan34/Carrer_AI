import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import { courses as allCourses, jobRoles } from "../data/mockData";
import CourseCard from "../components/CourseCard";
import Timeline from "../components/Timeline";
import { FiMap, FiBookOpen } from "react-icons/fi";
import { motion } from "framer-motion";

export default function LearningPath() {
  const location = useLocation();
  const navigate = useNavigate();
  const { enrolledCourses, enrollInCourse } = useCareer();

  const [selectedRole, setSelectedRole] = useState(null);

  useEffect(() => {
    if (location.state?.targetRole) {
      setSelectedRole(location.state.targetRole);
    } else {
      // Default to Software Engineer
      setSelectedRole(jobRoles[0]);
    }
  }, [location.state]);

  const handleRoleChange = (e) => {
    const role = jobRoles.find(r => r.id === e.target.value);
    setSelectedRole(role);
  };

  // Get matching courses for target role
  const getCoursesForRole = () => {
    if (!selectedRole) return [];
    return allCourses.filter(course =>
      course.skillsLearned.some(skill => 
        selectedRole.requiredSkills.includes(skill)
      )
    );
  };

  // Timeline steps based on target role
  const getTimelineSteps = () => {
    if (!selectedRole) return [];
    
    // Customise timeline step based on role
    if (selectedRole.id === "swe") {
      return [
        { title: "Week 1: HTML, CSS & React Basics", description: "Learn semantic tags, responsive styling layouts, and core React structures like components and props.", badge: "Foundations", active: true },
        { title: "Week 2: Advanced React State & Hooks", description: "Master side effects with useEffect, referencing with useRef, and performance optimization hooks.", badge: "Intermediate" },
        { title: "Week 3: Database Joins & Node REST APIs", description: "Build server databases with relational schemas, execute window joins, and build HTTP routes.", badge: "Backend" },
        { title: "Week 4: Deployment & Vitest Testing", description: "Write component unit tests and deploy your SPA to hosting providers (Vercel/Netlify).", badge: "Production" }
      ];
    }
    
    // Default fallback timeline
    return [
      { title: "Week 1: Theoretical Principles", description: "Study mathematical concepts, linear algebra, and data schema structures.", badge: "Theory", active: true },
      { title: "Week 2: Framework Configurations", description: "Learn tools, standard libraries, and set up your initial environments.", badge: "Practical" },
      { title: "Week 3: Advanced Pipeline Deployments", description: "Integrate APIs, configure database queries, and write unit checks.", badge: "Advanced" },
      { title: "Week 4: System Scaling & Analytics", description: "Measure latency metrics, check security standards, and deploy production builds.", badge: "Review" }
    ];
  };

  const currentRoleCourses = getCoursesForRole();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-left"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
            Learning Roadmaps
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Study your career roadmap step-by-step and enroll in necessary courses.
          </p>
        </div>

        {/* Role Selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">Target Path:</label>
          <select
            value={selectedRole?.id || ""}
            onChange={handleRoleChange}
            className="px-3 py-2 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-xs focus:outline-none transition text-slate-700 dark:text-slate-300 font-semibold"
          >
            {jobRoles.map(role => (
              <option key={role.id} value={role.id}>{role.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Timeline roadmap */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-6">
              <FiMap className="text-primary animate-pulse" /> {selectedRole?.name} Prep Timeline
            </h3>
            
            <Timeline steps={getTimelineSteps()} />
          </div>
        </div>

        {/* Right Side: Suggested courses */}
        <div className="lg:col-span-1 space-y-6">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FiBookOpen className="text-secondary" /> Recommended Courses ({currentRoleCourses.length})
            </h3>

            {currentRoleCourses.length > 0 ? (
              <div className="space-y-6">
                {currentRoleCourses.map(course => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    enrolledData={enrolledCourses[course.id]}
                    onEnroll={() => enrollInCourse(course.id)}
                    onView={() => navigate(`/course/${course.id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-card p-8 text-center border border-slate-200/50 dark:border-slate-800/80 text-xs text-slate-400">
                No custom courses configured for this specific role yet. Try Software Engineer path.
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
