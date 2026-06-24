import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import { courses as allCourses, quizzes } from "../data/mockData";
import ProgressBar from "../components/ProgressBar";
import { FiChevronLeft, FiPlay, FiBook, FiExternalLink, FiFileText, FiAward } from "react-icons/fi";
import { motion } from "framer-motion";

// Simple project submission form component
function ProjectSubmissionForm({ courseId, onSubmit }) {
  const [fileName, setFileName] = useState("");

  const handleFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) setFileName(f.name);
  };

  return (
    <div className="space-y-3">
      <input type="file" onChange={handleFile} className="w-full text-sm" />
      <div className="flex gap-2">
        <button
          onClick={() => {
            if (!fileName) return alert("Please choose a project zip or repo file to submit.");
            onSubmit(fileName);
          }}
          className="px-3 py-2 btn-gradient rounded-md text-sm"
        >
          Submit Project
        </button>
        <div className="text-sm text-slate-500 self-center">{fileName}</div>
      </div>
    </div>
  );
}

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enrolledCourses, enrollInCourse, updateLessonProgress, submitProject } = useCareer();

  const [course, setCourse] = useState(null);
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);

  useEffect(() => {
    const found = allCourses.find(c => c.id === id);
    setCourse(found);
  }, [id]);

  if (!course) {
    return (
      <div className="py-20 text-center text-slate-400">
        Course not found. <button onClick={() => navigate(-1)} className="text-primary hover:underline font-bold">Go Back</button>
      </div>
    );
  }

  const enrolledData = enrolledCourses[course.id];
  const isEnrolled = !!enrolledData;
  const progress = enrolledData ? enrolledData.progress : 0;

  const handleEnroll = () => {
    enrollInCourse(course.id);
  };

  const handleLessonClick = (moduleName, lessonName, currentStatus) => {
    if (!isEnrolled) {
      alert("Please enroll in the course to track your progress.");
      return;
    }
    updateLessonProgress(course.id, lessonName, !currentStatus);
  };

  const activeModule = course.modules[activeModuleIdx] || course.modules[0];
  const activeLesson = activeModule?.lessons[activeLessonIdx] || activeModule?.lessons[0];

  // Match quiz for course
  const quiz = quizzes.find(q => q.id.includes(course.id.split("-")[0]));

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 text-left"
    >
      {/* Top Navigation Row */}
      <button
        onClick={() => navigate("/learning-path")}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary transition"
      >
        <FiChevronLeft className="w-4 h-4" /> Back to Roadmaps
      </button>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200/20">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-secondary/10 text-secondary-light">
              {course.difficulty}
            </span>
            <span className="text-xs text-slate-400 font-medium">Duration: {course.duration}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white leading-tight">
            {course.name}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">{course.description}</p>
        </div>

        {/* Enroll Button / Progress Indicator */}
        <div className="w-full md:w-56 shrink-0">
          {isEnrolled ? (
            <div className="p-4 bg-white/40 dark:bg-slate-900/40 border border-slate-200/20 dark:border-slate-800/80 rounded-2xl space-y-2.5">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-slate-400">Class Progress</span>
                <span className="text-secondary">{progress}%</span>
              </div>
              <ProgressBar progress={progress} height={2} color="secondary" />
              <p className="text-[10px] text-slate-400 text-center">Lessons count towards hours learned</p>
            </div>
          ) : (
            <button
              onClick={handleEnroll}
              className="w-full py-3 text-sm font-bold btn-gradient rounded-xl shadow-lg"
            >
              Enroll in Course
            </button>
          )}
        </div>
      </div>

      {/* Video & Module Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Area: Video Player & Overview */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mock Video Player */}
          <div className="w-full aspect-[16/9] bg-slate-950 rounded-2xl overflow-hidden relative shadow-inner flex items-center justify-center border border-slate-800">
            <video
              src={activeModule?.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4"}
              controls
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=640"
            />
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded bg-black/60 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs flex items-center gap-1">
              <FiPlay className="fill-current w-2.5 h-2.5" /> Now Streaming: {activeLesson}
            </div>
          </div>

          {/* Core Resources & Guides */}
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FiBook className="text-primary" /> Study Resources & Cheat Sheets
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); alert("Simulating download: Documentation Cheat Sheet"); }}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/20 hover:border-primary/20 hover:bg-slate-100 dark:hover:bg-slate-900 transition text-xs"
              >
                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-semibold">
                  <FiFileText /> Syntax Cheat Sheet.pdf
                </span>
                <FiExternalLink className="text-slate-400" />
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); alert("Simulating download: Sample Project Prompts"); }}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/20 hover:border-primary/20 hover:bg-slate-100 dark:hover:bg-slate-900 transition text-xs"
              >
                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-semibold">
                  <FiFileText /> Hand-on Project Code.zip
                </span>
                <FiExternalLink className="text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Area: Course Sidebar modules list */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-200/10 pb-3">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Course Syllabus
              </h3>
              {isEnrolled && quiz && (
                <button
                  onClick={() => navigate(`/quiz/${quiz.id}`)}
                  className="px-2.5 py-1 text-[10px] font-bold bg-accent/10 hover:bg-accent/20 text-accent border border-accent/20 rounded-md flex items-center gap-1 transition"
                >
                  <FiAward /> Take Quiz
                </button>
              )}
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
              {course.modules.map((mod, modIdx) => {
  const moduleLocked = !(
    enrolledData?.unlockedModules
      ? enrolledData.unlockedModules[modIdx]
      : true
  );

  return (
    <div key={modIdx} className="space-y-2">
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">
        {mod.name}
      </h4>

      <div className="space-y-1">
        {mod.lessons.map((les, lesIdx) => {
          const isCompleted =
            enrolledData?.completedLessons?.includes(les) || false;

          const isActive =
            activeModuleIdx === modIdx &&
            activeLessonIdx === lesIdx;

          return (
            <div
              key={lesIdx}
              className={`flex items-center justify-between p-2.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                isActive
                  ? "bg-primary/10 text-primary dark:text-primary-light"
                  : "hover:bg-slate-100 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-300"
              }`}
              onClick={() => {
                if (moduleLocked) {
                  alert(
                    "This module is locked. Pass the previous module's quiz to unlock."
                  );
                  return;
                }

                setActiveModuleIdx(modIdx);
                setActiveLessonIdx(lesIdx);
              }}
            >
              <span className="truncate pr-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                {les}
              </span>

              <input
                type="checkbox"
                checked={isCompleted}
                onChange={() => {
                  if (moduleLocked) {
                    alert(
                      "Complete required quiz for previous module to unlock lessons."
                    );
                    return;
                  }

                  handleLessonClick(
                    mod.name,
                    les,
                    isCompleted
                  );
                }}
                onClick={(e) => e.stopPropagation()}
                className="w-4 h-4 text-secondary focus:ring-secondary border-slate-300 rounded shrink-0 cursor-pointer"
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
        {moduleLocked ? (
          <span className="text-rose-500">
            Locked
          </span>
        ) : (
          <button
            onClick={() => {
              const quizForCourse = quiz
                ? quiz.id
                : null;

              if (!quizForCourse) {
                alert(
                  "No quiz available for this course."
                );
                return;
              }

              navigate(
                `/quiz/${quizForCourse}?course=${course.id}&module=${modIdx}`
              );
            }}
            className="px-2 py-1 text-xs font-medium btn-outline rounded-md"
          >
            Take Module Quiz
          </button>
        )}
      </div>
    </div>
  );
})}
            </div>
          </div>
          {/* Final project upload if last module active */}
          {isEnrolled && activeModuleIdx === course.modules.length - 1 && (
            <div className="glass-card p-4">
              <h4 className="text-sm font-bold mb-2">Final Project Submission</h4>
              {enrolledData?.finalProjectSubmitted ? (
                <div className="text-sm text-slate-600">Project submitted: {enrolledData.projectSubmission?.fileName} on {enrolledData.projectSubmission?.date}</div>
              ) : (
                <ProjectSubmissionForm courseId={course.id} onSubmit={(fileName) => submitProject(course.id, fileName)} />
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
