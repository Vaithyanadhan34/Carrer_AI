import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import {
  FiSun,
  FiMoon,
  FiMenu,
  FiX,
  FiLogOut,
  FiUser
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({ onMenuToggle }) {
  const { theme, toggleTheme, user, logout } = useCareer();

  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const profileRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  const isDashboardRoute =
    location.pathname !== "/" &&
    location.pathname !== "/login" &&
    location.pathname !== "/register";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "hero" },
    { name: "Features", path: "features" },
    { name: "How It Works", path: "how-it-works" },
    { name: "FAQ", path: "faq" },
  ];

  const handleScrollTo = (elementId) => {
    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        const el = document.getElementById(elementId);

        if (el) {
          el.scrollIntoView({
            behavior: "smooth",
          });
        }
      }, 100);
    } else {
      const el = document.getElementById(elementId);

      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
        });
      }
    }

    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/70 dark:bg-[#0B0F19]/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* LEFT */}
          <div className="flex items-center gap-3">

            {isDashboardRoute && onMenuToggle && (
              <button
                onClick={onMenuToggle}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden transition"
              >
                <FiMenu className="h-6 w-6" />
              </button>
            )}

            <Link
              to={user ? "/dashboard" : "/"}
              className="flex items-center gap-2 group"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:scale-105 transition-transform duration-200">
                C
              </span>

              <span className="font-sans font-bold text-xl tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                CareerAI
              </span>
            </Link>
          </div>

          {/* CENTER */}
          {!isDashboardRoute && (
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScrollTo(link.path)}
                  className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition"
                >
                  {link.name}
                </button>
              ))}
            </div>
          )}

          {/* RIGHT */}
          <div className="flex items-center gap-4">

            {/* Theme */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
            >
              {theme === "dark" ? (
                <FiSun className="w-5 h-5 text-amber-400" />
              ) : (
                <FiMoon className="w-5 h-5 text-indigo-600" />
              )}
            </button>

            {/* USER MENU */}
            {user ? (
              <div
                className="relative"
                ref={profileRef}
              >
                <button
                  onClick={() =>
                    setShowProfileMenu(!showProfileMenu)
                  }
                  className={`flex items-center gap-2 px-2 py-1 rounded-xl transition-all duration-200 ${
                    showProfileMenu
                      ? "bg-primary/10 border border-primary/20"
                      : "border border-transparent"
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                      showProfileMenu
                        ? "bg-primary text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-primary dark:text-primary-light border border-primary/20"
                    }`}
                  >
                    {user?.name?.charAt(0)?.toUpperCase()}
                  </span>

                  <span className="hidden sm:inline text-sm font-medium text-slate-700 dark:text-slate-300">
                    {user.name}
                  </span>
                </button>

                <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: 10,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                      className="absolute right-0 top-full mt-3 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-slate-200 dark:border-slate-700 p-2 z-[999]"
                    >
                      <div className="px-4 py-4 border-b border-slate-200 dark:border-slate-700">

                        <div className="flex items-center gap-3">

                          <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                            {user?.name?.charAt(0)?.toUpperCase()}
                          </div>

                          <div>
                            <h4 className="font-semibold text-slate-800 dark:text-white">
                              {user?.name}
                            </h4>

                            <p className="text-xs text-slate-500 truncate">
                              {user?.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      <Link
                        to="/profile"
                        onClick={() =>
                          setShowProfileMenu(false)
                        }
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition mt-2"
                      >
                        <FiUser />
                        Profile Details
                      </Link>

                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition"
                      >
                        <FiLogOut />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium btn-gradient rounded-xl shadow-md"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* MOBILE MENU */}
            {!isDashboardRoute && (
              <button
                onClick={() =>
                  setIsOpen(!isOpen)
                }
                className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 md:hidden transition"
              >
                {isOpen ? (
                  <FiX className="w-6 h-6" />
                ) : (
                  <FiMenu className="w-6 h-6" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && !isDashboardRoute && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="md:hidden border-t border-slate-200/30 dark:border-slate-800/50 bg-white dark:bg-[#0B0F19]"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">

              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() =>
                    handleScrollTo(link.path)
                  }
                  className="w-full text-left px-3 py-2 text-base font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
                >
                  {link.name}
                </button>
              ))}

              {!user && (
                <div className="pt-4 flex flex-col gap-2 px-3 border-t border-slate-200/20 mt-2">
                  <Link
                    to="/login"
                    onClick={() =>
                      setIsOpen(false)
                    }
                    className="w-full text-center py-2 text-sm font-medium border border-slate-200 dark:border-slate-800 rounded-xl"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() =>
                      setIsOpen(false)
                    }
                    className="w-full text-center py-2 text-sm font-medium btn-gradient rounded-xl shadow-md"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}