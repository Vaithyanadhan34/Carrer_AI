import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import { interviewQuestions } from "../data/mockData";
import {  FiSliders, FiPlay, FiCornerDownLeft, FiAward, FiAlertOctagon } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function MockInterview() {
  const navigate = useNavigate();
  const { saveMockInterviewReport } = useCareer();

  const [type, setType] = useState("Technical");
  const [role, setRole] = useState("Software Engineer");
  const [stage, setStage] = useState("setup"); // setup, interviewing, grading
  
  const [questionsList, setQuestionsList] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [chatLog, setChatLog] = useState([]);
  const [userReply, setUserReply] = useState("");
  const [typing, setTyping] = useState(false);
  // const [micActive, setMicActive] = useState(false);
  // const [webcamActive, setWebcamActive] = useState(false);

  // Setup interview session
  const handleStart = () => {
    let pool = [];
    if (type === "HR") pool = interviewQuestions.HR;
    else if (type === "Behavioral") pool = interviewQuestions.Behavioral;
    else pool = interviewQuestions.Technical[role] || interviewQuestions.Technical["Software Engineer"];

    // Select 4 random questions
    const selected = [...pool].sort(() => 0.5 - Math.random()).slice(0, 4);
    setQuestionsList(selected);
    setCurrentIdx(0);
    setChatLog([]);
    setStage("interviewing");
    //setWebcamActive(true);
    
    // Load first question
    triggerAiQuestion(selected[0], true);
  };

  const triggerAiQuestion = (question, isFirst = false) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setChatLog(prev => [
        ...prev,
        { sender: "ai", text: question }
      ]);
    }, isFirst ? 500 : 1000);
  };

  const handleSendAnswer = (e) => {
    if (e) e.preventDefault();
    if (!userReply.trim()) return;

    const reply = userReply;
    setUserReply("");
    
    // Log user answer
    setChatLog(prev => [
      ...prev,
      { sender: "user", text: reply }
    ]);

    const nextIdx = currentIdx + 1;
    if (nextIdx < questionsList.length) {
      setCurrentIdx(nextIdx);
      triggerAiQuestion(questionsList[nextIdx]);
    } else {
      handleFinishInterview(reply);
    }
  };

  const handleFinishInterview = (lastAnswer) => {
    setStage("grading");
    
    setTimeout(() => {
      // Simulate grading results
      const technicalScore = Math.floor(Math.random() * 20) + 70;
      const communicationScore = Math.floor(Math.random() * 20) + 75;
      const confidenceScore = Math.floor(Math.random() * 20) + 70;
      const grammarScore = Math.floor(Math.random() * 15) + 80;
      const overall = Math.round((technicalScore + communicationScore + confidenceScore + grammarScore) / 4);

      // Strengths & Weaknesses
      const strengths = ["Good structured answers", "Clear speech tone", "Solid conceptual definitions"];
      const weaknesses = ["Struggled outlining database limits", "A few filler words detected"];
      const suggestions = [
        "Review architectural paradigms of relational models.",
        "Practice pacing your speaking structure to reduce pacing gaps."
      ];

      const report = saveMockInterviewReport(
        type,
        role,
        [...chatLog, { sender: "user", text: lastAnswer }],
        overall,
        { technical: technicalScore, communication: communicationScore, confidence: confidenceScore, grammar: grammarScore },
        strengths,
        weaknesses,
        suggestions
      );

      setStage("setup");
      // setWebcamActive(false);
      // setMicActive(false);
      
      // Redirect to report page
      navigate("/interview-report", { state: { report } });
    }, 2000);
  };

return (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-8 text-left"
  >
    <div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
        AI Mock Interviewer
      </h1>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        Attend an interactive mock session and get detailed feedback.
      </p>
    </div>

    {stage === "setup" && (
      <div className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
        <h3 className="text-base font-bold flex items-center gap-2">
          <FiSliders className="text-primary" />
          Session Settings
        </h3>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full px-3 py-2 border rounded-xl"
        >
          <option value="Technical">Technical Interview</option>
          <option value="HR">HR Interview</option>
          <option value="Behavioral">Behavioral Interview</option>
        </select>

        {type === "Technical" && (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 border rounded-xl"
          >
            <option value="Software Engineer">
              Software Engineer
            </option>
            <option value="Machine Learning Engineer">
              Machine Learning Engineer
            </option>
            <option value="Data Analyst">
              Data Analyst
            </option>
          </select>
        )}

        <button
          onClick={handleStart}
          className="w-full py-3 btn-gradient rounded-xl font-bold flex items-center justify-center gap-2"
        >
          Start Interview
          <FiPlay />
        </button>
      </div>
    )}

    {stage === "grading" && (
      <div className="glass-card p-12 text-center">
        <h3 className="font-bold">
          Analyzing Interview...
        </h3>
      </div>
    )}

    {stage === "interviewing" && (
      <div className="w-full flex flex-col h-[600px] glass-card border border-slate-200/50 dark:border-slate-800/80 overflow-hidden">
        <div className="p-4 border-b">
          Question {currentIdx + 1} of {questionsList.length}
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {chatLog.map((chat, idx) => (
            <div
              key={idx}
              className={
                chat.sender === "ai"
                  ? "text-left"
                  : "text-right"
              }
            >
              <div
                className={
                  chat.sender === "ai"
                    ? "inline-block p-3 rounded-xl bg-slate-100"
                    : "inline-block p-3 rounded-xl bg-primary text-white"
                }
              >
                {chat.text}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSendAnswer}
          className="p-4 border-t flex gap-2"
        >
          <input
            value={userReply}
            onChange={(e) =>
              setUserReply(e.target.value)
            }
            placeholder="Type your answer..."
            className="flex-1 px-4 py-2 border rounded-xl"
          />

          <button
            type="submit"
            className="btn-gradient px-4 rounded-xl"
          >
            Send
          </button>
        </form>
      </div>
    )}
  </motion.div>
);
}
