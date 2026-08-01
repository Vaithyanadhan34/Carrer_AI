import React from "react";
import { NavLink } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import {
  FiGrid,
  FiFileText,
  FiBriefcase,
  FiGitMerge,
  FiMap,
  FiMessageSquare,
  FiBarChart2,
  FiUser,
  FiSliders
} from "react-icons/fi";

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useCareer();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: FiGrid },
    { name: "Resume Analysis", path: "/resume-analysis", icon: FiFileText },
    { name: "Career Matcher", path: "/career-recommendation", icon: FiBriefcase },
    { name: "Skill Gap Analysis", path: "/skill-gap", icon: FiGitMerge },
    { name: "Learning Roadmap", path: "/learning-path", icon: FiMap },
    { name: "Mock Interview", path: "/mock-interview", icon: FiMessageSquare },
    { name: "Progress Track", path: "/progress", icon: FiBarChart2 },
    { name: "My Profile", path: "/profile", icon: FiUser },
  ];

  // Admin panel removed — single-user mode

  const baseClasses = "w-64 fixed h-[calc(100vh-64px)] z-40 bg-white/80 dark:bg-[#0B0F19]/80 border-r border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md pt-6 transition-all duration-300 ease-in-out md:left-0";
  const stateClasses = isOpen ? "left-0" : "-left-64";

  return (
    <>
      {/* Mobile Sidebar backdrop overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 top-16 bg-slate-900/30 backdrop-blur-xs z-30 md:hidden"
        />
      )}

      <aside className={`${baseClasses} ${stateClasses}`}>
        <div className="flex flex-col h-full justify-between pb-6 px-4">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    isActive ? "sidebar-link-active" : "sidebar-link"
                  }
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-sans tracking-wide">{item.name}</span>
                </NavLink>
              );
            })}
          </div>

          {/* Quick mini profile indicator inside sidebar footer */}
          {user && (
            <div className="pt-4 border-t border-slate-200/20 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-primary dark:text-primary-light border border-slate-200">
                <FiUser className="w-5 h-5" />
              </span>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{user.name}</p>
                <p className="text-xs text-slate-400 truncate">{user.department}</p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
