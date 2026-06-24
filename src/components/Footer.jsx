import React from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-[#0B0F19] border-t border-slate-200/50 dark:border-slate-800/50 py-12 px-6 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
              C
            </span>
            <span className="font-sans font-bold text-lg tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              CareerAI
            </span>
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Empowering students and job seekers with personalized, AI-driven career roadmaps, resume optimizations, and mock tests.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-500 hover:text-primary transition">
              <FiTwitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-500 hover:text-primary transition">
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-500 hover:text-primary transition">
              <FiGithub className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">
            Product
          </h4>
          <ul className="space-y-2">
            <li>
              <Link to="/resume-analysis" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light transition">
                Resume Analyzer
              </Link>
            </li>
            <li>
              <Link to="/career-recommendation" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light transition">
                Career Fitment
              </Link>
            </li>
            <li>
              <Link to="/learning-path" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light transition">
                Roadmaps
              </Link>
            </li>
            <li>
              <Link to="/mock-interview" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light transition">
                AI Interviewer
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">
            Legal & Trust
          </h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light transition">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light transition">
                Security Standards
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">
            Get Updates
          </h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Subscribe to our newsletter for the latest career advice.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="you@domain.com"
              className="flex-1 px-3 py-2 text-sm bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-lg focus:outline-none focus:border-primary transition"
            />
            <button className="px-4 py-2 text-sm btn-gradient rounded-lg">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-200/50 dark:border-slate-800/30 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} CareerAI. All rights reserved.
        </p>
        <p className="text-xs text-slate-400 flex items-center gap-1">
          Designed with  for modern job seekers.
        </p>
      </div>
    </footer>
  );
}
