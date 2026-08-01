import React from "react";
import { motion } from "framer-motion";

export default function Loader({ message = "Processing...", fullScreen = false }) {
  const containerClasses = fullScreen 
    ? "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex flex-col items-center justify-center"
    : "w-full py-12 flex flex-col items-center justify-center space-y-4";

  return (
    <div className={containerClasses}>
      <div className="relative w-16 h-16">
        {/* Animated concentric circles */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border-4 border-secondary/20 border-b-secondary"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-sm font-semibold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
      >
        {message}
      </motion.p>
    </div>
  );
}
