import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeatureCard from "../components/FeatureCard";
import {
  FiFileText,
  FiBriefcase,
  FiGitMerge,
  FiMap,
  FiMessageSquare,
  FiTrendingUp,
  FiHelpCircle,
  FiLayers,
  FiChevronDown
} from "react-icons/fi";
import { motion } from "framer-motion";

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState(null);

  const features = [
    { title: "Resume Parser & ATS Analyzer", description: "Upload your resume in PDF/DOCX formats to get real-time ratings against industry standard applicant tracking algorithms.", icon: FiFileText },
    { title: "Career Recommendations", description: "Submit your academic stats and interests to find the highest-matching career avenues based on real job openings.", icon: FiBriefcase },
    { title: "Skill Gap Analysis", description: "Identify critical competencies missing from your resume and get sorted priorities to improve your market worth.", icon: FiGitMerge },
    { title: "Custom Roadmaps", description: "Structured timeline roadmaps tailored to your career aspirations, highlighting what to learn week by week.", icon: FiMap },
    { title: "AI Mock Interviews", description: "Conduct real-time technical and HR mock interviews with dynamic questioning and get immediate performance reports.", icon: FiMessageSquare },
    { title: "Placement Readiness Score", description: "Track your overall preparedness and capability score to understand when you are ready to apply.", icon: FiTrendingUp },
    { title: "Quiz Assessments", description: "Validate your conceptual knowledge with micro-quizzes and pin down areas needing review.", icon: FiHelpCircle }
  ];

  const faqData = [
    { q: "How does the ATS analyzer grade my resume?", a: "Our system parses the text of your uploaded resume, extracts skills, project descriptions, and academic credentials, then cross-references them against targeted job descriptions to flag missing keywords and structure issues." },
    { q: "Are the learning roadmaps linked to courses?", a: "Yes, once a skill gap is identified, the system suggests specific interactive courses and modules to help you bridge the gap, allowing you to track progress directly on the timeline." },
    { q: "Can I retake quizzes and mock interviews?", a: "Absolutely. All attempts are saved in your profile logs, enabling you to track your improvements over time and watch your Placement Readiness Score grow." },
    { q: "Is the Mock Interview voice-enabled?", a: "The platform supports simulated interactive text responses with typing indicators, speech-to-text input visualization, and full audio report feedback." }
  ];

  const steps = [
    { step: "01", title: "Upload Resume", desc: "Drag and drop your resume file. The AI immediately extracts details." },
    { step: "02", title: "Analyze Gaps", desc: "Choose a target job role to see missing software, concepts, or certifications." },
    { step: "03", title: "Study roadmaps", desc: "Follow week-by-week timelines and complete matching skill courses." },
    { step: "04", title: "Practice Interviews", desc: "Attend mock technical sessions to hone communication and syntax." },
    { step: "05", title: "Placement Ready", desc: "Achieve a passing readiness indicator and start applying with confidence." }
  ];

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-slate-50 dark:bg-[#0B0F19]">
      <div className="bg-mesh" />
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 max-w-3xl"
        >
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light border border-primary/20">
             Powered by Advanced AI
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
            Your Personal <span className="text-gradient">AI Career Coach</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Upload your resume, find critical skill gaps, study custom roadmaps, and practice mock interviews to score high on placement readiness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link to="/register" className="w-full sm:w-auto px-8 py-3 text-sm font-semibold btn-gradient rounded-xl shadow-lg shadow-primary/25">
              Get Started Free
            </Link>
            <Link to="/login" className="w-full sm:w-auto px-8 py-3 text-sm font-semibold btn-outline rounded-xl">
              Try Analyzer
            </Link>
          </div>
        </motion.div>

        {/* Hero mockup illustration */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 w-full max-w-4xl rounded-2xl border border-slate-200/50 dark:border-slate-800/80 p-3 sm:p-4 bg-white/20 dark:bg-slate-900/20 backdrop-blur-md shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-secondary/10 to-accent/10 rounded-2xl filter blur-xl opacity-50 z-0" />
          <div className="bg-slate-950 rounded-xl overflow-hidden shadow-inner aspect-[16/9] flex items-center justify-center relative z-10">
            <div className="text-center p-8 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-3xl font-black mx-auto shadow-lg shadow-primary/40">
                AI
              </div>
              <h3 className="text-xl font-bold text-white">CareerAI Dashboard Overview</h3>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Interactive skill radars, automated resume updates, mock chats, and real-time scores at a single click.
              </p>
              <div className="flex justify-center gap-2 pt-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
            Features Tailored for Success
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Everything you need to step up from an academic syllabus to a professional career.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <FeatureCard
              key={idx}
              title={feat.title}
              description={feat.description}
              icon={feat.icon}
              delay={idx * 0.05}
            />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-slate-100/50 dark:bg-slate-900/30 border-y border-slate-200/30 dark:border-slate-800/30 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
              The Path to Placement
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Five actionable steps to take your skills to the level requested by recruiters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {steps.map((st, idx) => (
              <div key={idx} className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between hover:border-primary/20 transition-all duration-300 relative group">
                <span className="text-4xl font-black text-slate-200 dark:text-slate-800 group-hover:text-primary/20 transition-colors">
                  {st.step}
                </span>
                <div className="mt-4 space-y-2">
                  <h4 className="font-bold text-base text-slate-800 dark:text-slate-100">{st.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
            Success Stories
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Hear from students who landed roles in leading tech companies using CareerAI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Sarah Jenkins", role: "Software Engineer @ Google", text: "The skill gap analyzer helped me identify that I was missing SQL window functions. Fixed my resume, did the course, and got hired!", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120" },
            { name: "Michael Chang", role: "ML Intern @ Nvidia", text: "Mock interviews are incredibly realistic! The feedback on my communication score and grammar was exactly what I needed to pass the actual HR round.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" },
            { name: "Amira Patel", role: "Cloud Architect @ AWS", text: "The AWS learning path was structured week-by-week. It prevented me from being overwhelmed by the massive console ecosystem.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120" }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-6 border border-slate-200/50 dark:border-slate-800/80 space-y-4">
              <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                "{item.text}"
              </p>
              <div className="flex items-center gap-3">
                <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full object-cover" />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{item.name}</h4>
                  <p className="text-[10px] text-primary dark:text-primary-light font-semibold">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-20 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200/30 dark:border-slate-800/30 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Clear answers to common questions about our features.
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="glass-card overflow-hidden border border-slate-200/50 dark:border-slate-800/80 transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between font-bold text-sm text-slate-700 dark:text-slate-300 text-left"
                  >
                    <span>{faq.q}</span>
                    <FiChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    className={`px-6 transition-all duration-300 ease-in-out text-xs text-slate-500 dark:text-slate-400 leading-relaxed overflow-hidden ${
                      isOpen ? "pb-4 max-h-40" : "max-h-0"
                    }`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
