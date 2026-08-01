import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {  FiSliders, FiPlay } from "react-icons/fi";
import { motion } from "framer-motion";

export default function MockInterview() {
  const navigate = useNavigate();
  const [role, setRole] = useState("Software Engineer");

const [stage, setStage] = useState("setup");

const [questions, setQuestions] = useState([]);

const [currentQuestion, setCurrentQuestion] = useState(0);

const [selectedOption, setSelectedOption] = useState("");

const [answers, setAnswers] = useState([]);
  // const [micActive, setMicActive] = useState(false);
  // const [webcamActive, setWebcamActive] = useState(false);

  // Setup interview session
  const handleStart = async () => {
  try {

    const response = await fetch(
      `http://localhost:8080/api/interview/questions?role=${encodeURIComponent(role)}`
    );

    if (!response.ok) {
      throw new Error("Unable to load questions");
    }

    const data = await response.json();

    console.log(data);

    setQuestions(data);

    setCurrentQuestion(0);

    setAnswers([]);

    setSelectedOption("");

    setStage("interviewing");

  } catch (err) {

    console.error(err);

    alert("Unable to load interview questions.");

  }
};

const handleNext = () => {

  const updatedAnswers = [
    ...answers,
    {
      questionId: questions[currentQuestion].id,
      selectedAnswer: selectedOption
    }
  ];

  setAnswers(updatedAnswers);

  setSelectedOption("");

  if (currentQuestion + 1 < questions.length) {

    setCurrentQuestion(currentQuestion + 1);

  } else {

    handleSubmit(updatedAnswers);

  }
};

  const handleSubmit = async (finalAnswers) => {

  setStage("grading");

  try{

      const response = await fetch(
        "http://localhost:8080/api/interview/submit",
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            role,
            answers:finalAnswers
          })
        }
      );

      const report = await response.json();

      navigate("/interview-report",{
          state:{report}
      });

  }
  catch(err){
      console.error(err);
      alert("Unable to submit interview");
      setStage("setup");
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

        {/* <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full px-3 py-2 border rounded-xl"
        >
          <option value="Technical">Technical Interview</option>
          <option value="HR">HR Interview</option>
          <option value="Behavioral">Behavioral Interview</option>
        </select> */}

        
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

<div className="glass-card p-16 border border-slate-200/50 dark:border-slate-800/80 text-center space-y-6">

    <div className="w-14 h-14 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>

    <h2 className="text-2xl font-bold">

        Evaluating your interview...

    </h2>

    <p className="text-slate-500">

        Calculating score and preparing feedback.

    </p>

</div>

)}

    {stage === "interviewing" && questions.length > 0 && (

<div className="glass-card p-8 border border-slate-200/50 dark:border-slate-800/80 space-y-8">

    {/* Progress */}

    <div>

        <div className="flex justify-between mb-2">

            <h3 className="font-bold text-lg">

                Question {currentQuestion + 1} / {questions.length}

            </h3>

            <span className="text-sm text-slate-500">

                {role}

            </span>

        </div>

        <div className="w-full bg-slate-200 rounded-full h-2">

            <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`
                }}
            />

        </div>

    </div>

    {/* Question */}

    <div>

        <h2 className="text-xl font-semibold">

            {questions[currentQuestion].question}

        </h2>

    </div>

    {/* Options */}

    <div className="space-y-4">

        {["A","B","C","D"].map(letter=>{

            const option =
                questions[currentQuestion][`option${letter}`];

            return(

                <label
                    key={letter}
                    className={`flex items-center gap-4 border rounded-xl p-4 cursor-pointer transition

                    ${
                        selectedOption===letter
                        ? "border-primary bg-primary/10"
                        : "border-slate-300 hover:border-primary"
                    }`}
                >

                    <input
                        type="radio"
                        name="answer"
                        value={letter}
                        checked={selectedOption===letter}
                        onChange={(e)=>setSelectedOption(e.target.value)}
                    />

                    {option}

                </label>

            );

        })}

    </div>

    {/* Next Button */}

    <div className="flex justify-end">

        <button

            disabled={!selectedOption}

            onClick={handleNext}

            className="btn-gradient px-8 py-3 rounded-xl disabled:opacity-40"

        >

            {currentQuestion===questions.length-1
                ? "Submit Interview"
                : "Next Question"}

        </button>

    </div>

</div>

)}
  </motion.div>
);
}
