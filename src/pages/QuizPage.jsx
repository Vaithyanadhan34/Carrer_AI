import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import { quizzes } from "../data/mockData";
import { FiClock, FiCheck, FiX, FiAward, FiAlertCircle } from "react-icons/fi";
import { motion } from "framer-motion";

export default function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { submitQuizResult, markModulePassed } = useCareer();

  // Read optional query params for course/module gating
  const search = new URLSearchParams(window.location.search);
  const gatedCourse = search.get("course");
  const gatedModuleIdx = search.get("module") ? parseInt(search.get("module"), 10) : null;

  const [quiz, setQuiz] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const timerRef = useRef(null);

  // Initialize Quiz
  useEffect(() => {
    const found = quizzes.find(q => q.id === id);
    if (found) {
      setQuiz(found);
      setTimeLeft(found.timeLimit * 60);
      setAnswers({});
      setSubmitted(false);
      setCurrentIdx(0);
      setResult(null);
    }
  }, [id]);

  // Timer loop
  useEffect(() => {
    if (timeLeft > 0 && !submitted && quiz) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !submitted && quiz) {
      handleSubmit();
    }

    return () => clearTimeout(timerRef.current);
  }, [timeLeft, submitted, quiz]);

  if (!quiz) {
    return (
      <div className="py-20 text-center text-slate-400">
        Quiz not found. <button onClick={() => navigate(-1)} className="text-primary hover:underline font-bold">Go Back</button>
      </div>
    );
  }

  const handleSelectOption = (optIdx) => {
    if (submitted) return;
    setAnswers(prev => ({
      ...prev,
      [currentIdx]: optIdx
    }));
  };

  const handleNext = () => {
    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    clearTimeout(timerRef.current);

    // Calculate score
    let correct = 0;
    let wrong = 0;

    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        correct++;
      } else {
        wrong++;
      }
    });

    const scorePercent = Math.round((correct / quiz.questions.length) * 100);

    const attempt = submitQuizResult(quiz.id, quiz.title, scorePercent, correct, wrong);
    setResult(attempt);

    // If this quiz was taken as a module gating quiz, and passed threshold, mark module passed
    if (gatedCourse && typeof gatedModuleIdx === "number") {
      const passThreshold = 80; // require 80% to pass
      if (scorePercent >= passThreshold) {
        markModulePassed(gatedCourse, gatedModuleIdx);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const activeQuestion = quiz.questions[currentIdx];
  const selectedOption = answers[currentIdx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-6 text-left"
    >
      {/* Header Panel */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-200/20">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-white">
            {quiz.title}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {submitted ? "Evaluation complete" : `Question ${currentIdx + 1} of ${quiz.questions.length}`}
          </p>
        </div>

        {/* Timer */}
        {!submitted && (
          <div className={`px-4 py-2 rounded-xl flex items-center gap-2 border font-mono font-bold text-sm transition-colors ${
            timeLeft <= 30 
              ? "bg-rose-500/10 border-rose-500 text-rose-500 animate-pulse" 
              : "bg-white/50 dark:bg-slate-900/50 border-slate-200/20 dark:border-slate-800 text-slate-700 dark:text-slate-200"
          }`}>
            <FiClock className="w-4 h-4" /> {formatTime(timeLeft)}
          </div>
        )}
      </div>

      {/* Main Panel Content */}
      {!submitted ? (
        <div className="space-y-6">
          {/* Question Card */}
          <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 shadow-xl space-y-6">
            <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100 leading-relaxed">
              {activeQuestion.question}
            </h3>

            {/* Options List */}
            <div className="space-y-3">
              {activeQuestion.options.map((option, optIdx) => {
                const isSelected = selectedOption === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full text-left p-4 rounded-xl border font-medium text-xs sm:text-sm transition-all flex items-center justify-between ${
                      isSelected
                        ? "bg-primary/5 border-primary text-primary dark:text-primary-light"
                        : "bg-white/20 dark:bg-slate-900/20 border-slate-200/40 dark:border-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900/60"
                    }`}
                  >
                    <span>{option}</span>
                    {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="px-5 py-2 text-xs font-semibold btn-outline rounded-xl disabled:opacity-30 disabled:scale-100"
            >
              Previous
            </button>

            {currentIdx === quiz.questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="px-6 py-2.5 text-xs font-bold btn-gradient rounded-xl shadow-md"
              >
                Submit Answers
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-5 py-2 text-xs font-semibold btn-outline rounded-xl"
              >
                Next
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results Screen */
        result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 border border-slate-200/50 dark:border-slate-800/80 shadow-2xl text-center space-y-8"
          >
            {/* Radial score gauge */}
            <div className="space-y-4">
              <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center text-3xl font-black mx-auto border border-primary/20 shadow-md">
                {result.score}%
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-extrabold text-slate-800 dark:text-white">
                  Assessment Complete
                </h2>
                <p className="text-xs text-slate-400">
                  Logs submitted on {result.date}
                </p>
              </div>
            </div>

            {/* Answer breakdown */}
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
              <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 text-emerald-500 rounded-xl text-xs space-y-1">
                <span className="font-bold flex items-center justify-center gap-1"><FiCheck /> Correct</span>
                <span className="text-lg font-black">{result.correctAnswers}</span>
              </div>
              <div className="p-3 bg-rose-500/5 border border-rose-500/10 text-rose-500 rounded-xl text-xs space-y-1">
                <span className="font-bold flex items-center justify-center gap-1"><FiX /> Wrong</span>
                <span className="text-lg font-black">{result.wrongAnswers}</span>
              </div>
            </div>

            {/* Feedback & Recommendations */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg mx-auto text-xs space-y-3">
              <h4 className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1 justify-center">
                <FiAward className="text-secondary" /> CareerAI Study Feedback
              </h4>
              
              {result.score >= 80 ? (
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                  Excellent score! You have proven strong competency in these fields. You are ready to try advanced roadmaps or attempt mock interview sessions!
                </p>
              ) : (
                <div className="space-y-2 text-left">
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                    You scored below the target threshold. We highly suggest you:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-slate-500">
                    <li>Re-watch modules on advanced state updates.</li>
                    <li>Read documentation cheat sheets on specific concepts.</li>
                    <li>Retake this quiz when you feel prepared.</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                  setCurrentIdx(0);
                  setTimeLeft(quiz.timeLimit * 60);
                  setResult(null);
                }}
                className="px-6 py-2.5 text-xs font-semibold btn-outline rounded-xl"
              >
                Retake Quiz
              </button>
              <button
                onClick={() => navigate("/learning-path")}
                className="px-6 py-2.5 text-xs font-bold btn-gradient rounded-xl shadow-md"
              >
                Return to Roadmaps
              </button>
            </div>
          </motion.div>
        )
      )}
    </motion.div>
  );
}
