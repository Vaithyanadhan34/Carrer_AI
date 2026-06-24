import React, { useState, useRef } from "react";
import { FiUploadCloud, FiFile, FiCheck, FiX } from "react-icons/fi";
import { motion } from "framer-motion";

export default function UploadZone({ onUpload, accept = ".pdf,.docx", maxSizeMB = 5 }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFile = (selectedFile) => {
    setError("");
    if (!selectedFile) return false;

    // Check size
    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      setError(`File is too large. Maximum size is ${maxSizeMB}MB.`);
      return false;
    }

    // Check extension
    const extension = "." + selectedFile.name.split(".").pop().toLowerCase();
    const acceptedExtensions = accept.split(",");
    if (!acceptedExtensions.includes(extension)) {
      setError(`Unsupported format. Accepted: ${accept}`);
      return false;
    }

    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (validateFile(droppedFile)) {
        setFile(droppedFile);
        onUpload(droppedFile);
      }
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
        onUpload(selectedFile);
      }
    }
  };

  const clearFile = () => {
    setFile(null);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        id="resume-file-input"
        className="hidden"
        accept={accept}
        onChange={handleChange}
      />

      <label
        htmlFor="resume-file-input"
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`w-full h-56 flex flex-col items-center justify-center border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 relative ${
          dragActive
            ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-[0_0_20px_rgba(37,99,235,0.15)]"
            : file
            ? "border-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/10"
            : "border-slate-300 hover:border-primary dark:border-slate-700 dark:hover:border-primary/50 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm"
        }`}
      >
        {file ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center p-6 text-center space-y-3"
          >
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
              <FiCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2">
                <FiFile className="w-4 h-4 text-slate-400" /> {file.name}
              </p>
              <p className="text-xs text-slate-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB • Ready for analysis
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                clearFile();
              }}
              className="px-3 py-1.5 text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-rose-500/20 rounded-lg flex items-center gap-1 transition"
            >
              <FiX /> Remove File
            </button>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center p-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light flex items-center justify-center animate-pulse">
              <FiUploadCloud className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Drag and drop your resume here, or <span className="text-primary hover:underline">browse</span>
              </p>
              <p className="text-xs text-slate-400">
                Supports PDF, DOCX (Max {maxSizeMB}MB)
              </p>
            </div>
          </div>
        )}
      </label>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-rose-500 font-semibold mt-2 text-center"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
