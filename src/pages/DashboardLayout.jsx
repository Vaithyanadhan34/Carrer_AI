import React, { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useCareer } from "../context/CareerContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout() {
  const { user } = useCareer();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Auth Guard
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0F19] transition-colors relative overflow-x-hidden">
      <div className="bg-mesh" />
      
      {/* Shared Header */}
      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex relative">
        {/* Responsive Drawer Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Content Column */}
        <main className="flex-1 min-h-[calc(100vh-64px)] md:pl-64 transition-all duration-300 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full overflow-x-hidden">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
