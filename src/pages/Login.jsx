import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import { FiMail, FiLock, FiAlertCircle } from "react-icons/fi";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login() {
  const { login } = useCareer();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const success = login(email, password);
      setLoading(false);
      if (success) {
        navigate("/dashboard");
      } else {
        setError("Invalid email or password.");
      }
    }, 800);
  };

  const handleQuickLogin = (role) => {
    if (role === "user") {
      setEmail("alex.carter@university.edu");
      setPassword("password123");
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-slate-50 dark:bg-[#0B0F19]">
      <div className="bg-mesh" />
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md glass-card p-8 border border-slate-200/50 dark:border-slate-800/80 shadow-2xl space-y-6"
        >
          {/* Header */}
          <div className="text-center space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
              Welcome Back
            </h2>
            <p className="text-sm text-slate-400">
              Sign in to manage your career roadmaps.
            </p>
          </div>

          {/* Quick Fills */}
          <div className="p-3 bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 space-y-2">
            <p className="text-xs text-slate-400 font-bold text-center uppercase tracking-wider">
              Quick Demo Login
            </p>
            <button
              onClick={() => handleQuickLogin("user")}
              className="w-full py-2 px-3 text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary text-slate-600 dark:text-slate-300 rounded-lg transition"
            >
              Student Demo
            </button>
          </div>

          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl flex items-center gap-2 text-xs font-semibold">
              <FiAlertCircle className="w-4 h-4" /> {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.carter@university.edu"
                  className="w-full pl-10 pr-4 py-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <a href="#" className="text-xs font-semibold text-primary hover:underline">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 focus:border-primary rounded-xl text-sm focus:outline-none transition"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember-me"
                className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                Remember my details on this device
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 btn-gradient rounded-xl font-bold text-sm shadow-md"
            >
              {loading ? "Verifying..." : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="w-1/3 border-t border-slate-200 dark:border-slate-800" />
            <span>or sign in with</span>
            <span className="w-1/3 border-t border-slate-200 dark:border-slate-800" />
          </div>

          {/* Social Auth */}
          <button
            onClick={() => {
              setLoading(true);
              setTimeout(() => {
                login("google.user@university.edu", "google");
                setLoading(false);
                navigate("/dashboard");
              }, 600);
            }}
            className="w-full py-3 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 transition"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          {/* Footer Link */}
          <p className="text-center text-xs text-slate-500">
            Don't have an account?{" "}
            <Link to="/register" className="font-bold text-primary hover:underline">
              Sign Up
            </Link>
          </p>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
