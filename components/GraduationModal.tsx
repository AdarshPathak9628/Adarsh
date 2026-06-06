"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Award, ShieldCheck, CheckCircle2, Info, Calendar, User, FileText, ChevronLeft, ChevronRight, BarChart3, GraduationCap, Grid } from "lucide-react";
import Image from "next/image";

// Verified Document Imports
import bscProvisional from "../src/assets/images/Bsc_Provisional_Degree.jpg";
import bscCharacter from "../src/assets/images/Bsc_Chracter_Certificate.jpg";
import bscMigration from "../src/assets/images/Bsc_Migration.jpg";

interface GraduationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SemesterData {
  number: number;
  sgpa: number;
  status: string;
  focus: string[];
  description: string;
}

const semesterRecords: SemesterData[] = [
  { number: 1, sgpa: 7.20, status: "Passed", focus: ["Calculus", "Mechanics", "Wave Optics"], description: "Foundation in mathematics and core science subjects, establishing academic rigor." },
  { number: 2, sgpa: 7.40, status: "Passed", focus: ["Electromagnetism", "Differential Equations", "General Chemistry"], description: "Advanced calculus and analytical physics, deepening technical understanding." },
  { number: 3, sgpa: 7.10, status: "Passed", focus: ["Thermodynamics", "Abstract Algebra", "Organic Chemistry"], description: "Focused on complex algebraic structures and integrated science modeling." },
  { number: 4, sgpa: 7.50, status: "Passed", focus: ["Optics", "Real Analysis", "Inorganic Chemistry"], description: "Continued growth in mathematical analysis and evidence-based scientific methods." },
  { number: 5, sgpa: 7.60, status: "Passed", focus: ["Linear Algebra", "Education Psychology", "Pedagogy of Science"], description: "High-level specialization in mathematics and educational psychology fundamentals." },
  { number: 6, sgpa: 7.80, status: "Passed", focus: ["Complex Analysis", "Education Philosophy", "Curriculum Design"], description: "Advanced academic research and specialized science-education curriculum design." },
  { number: 7, sgpa: 7.90, status: "Passed", focus: ["Professional Teaching", "Classroom Management", "Mentorship"], description: "Completed 5-6 months of professional teaching training, enhancing mentorship and presentation skills." },
  { number: 8, sgpa: 7.50, status: "Passed", focus: ["Computer Science", "Educational Technology", "Project"], description: "Final professional training and academic synthesis, concluding the Integrated degree with excellence." }
];

const officialDocs = [
  { src: bscProvisional, title: "Provisional Degree Certificate", desc: "Successfully completed Integrated B.Sc. + B.Ed. from Shri Krishna University, demonstrating multi-disciplinary excellence." },
  { src: bscCharacter, title: "Official Character Certificate", desc: "Officially recognized for exemplary conduct, integrity, and disciplined professional behavior during the 4-year integrated program." },
  { src: bscMigration, title: "Academic Migration Certificate", desc: "Academic migration credentials facilitating a smooth transition from Shri Krishna University to Lovely Professional University (MCA)." }
];

export default function GraduationModal({ isOpen, onClose }: GraduationModalProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "documents">("dashboard");
  const [docIndex, setDocIndex] = useState(0);

  if (!isOpen) return null;

  const nextDoc = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDocIndex((prev) => (prev + 1) % officialDocs.length);
  };

  const prevDoc = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDocIndex((prev) => (prev - 1 + officialDocs.length) % officialDocs.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-center p-4 md:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-5xl bg-slate-900/90 dark:bg-slate-950/95 border border-slate-800 text-slate-100 rounded-[2.5rem] shadow-[0_0_60px_rgba(0,0,0,0.85)] overflow-hidden my-auto pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Glowing Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all border border-slate-700 z-50"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Grid Watermark */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] z-0" />

            <div data-lenis-prevent className="relative p-6 md:p-10 z-10 max-h-[75vh] overflow-y-auto no-scrollbar">
              
              {/* Top Security Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800/80 pb-6">
                <div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2">
                    <ShieldCheck className="w-3.5 h-3.5" /> University Records Verified
                  </span>
                  <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
                    B.Sc + B.Ed Integrated Degree
                  </h1>
                  <p className="text-slate-400 text-sm font-semibold flex items-center gap-1.5 mt-1">
                    <GraduationCap className="w-4 h-4 text-slate-400" /> Shri Krishna University, Chhatarpur, M.P.
                  </p>
                </div>
                
                {/* Tab Switcher */}
                <div className="flex flex-wrap w-full sm:w-auto bg-slate-900 border border-slate-800 p-1.5 rounded-2xl shrink-0 justify-center">
                  <button
                    onClick={() => setActiveTab("dashboard")}
                    className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all ${activeTab === "dashboard" ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20" : "text-slate-400 hover:text-white"}`}
                  >
                    <BarChart3 className="w-4 h-4" /> Semester Dashboard
                  </button>
                  <button
                    onClick={() => setActiveTab("documents")}
                    className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all ${activeTab === "documents" ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20" : "text-slate-400 hover:text-white"}`}
                  >
                    <FileText className="w-4 h-4" /> Official Documents
                  </button>
                </div>
              </div>

              {/* Student Meta Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl p-4 md:p-6 mb-8 text-xs md:text-sm font-medium">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Candidate</span>
                  <span className="text-white font-bold flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-slate-400" /> ADARSH PATHAK</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Course Duration</span>
                  <span className="text-white font-bold flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> 2020 - 2024</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Aggregate Result</span>
                  <span className="text-cyan-400 font-bold">7.50 CGPA (75.00%)</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Classification</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> First Class</span>
                </div>
              </div>

              {/* Content Panels */}
              <div>
                {activeTab === "dashboard" ? (
                  <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Semester Cards Grid */}
                    <div className="w-full lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {semesterRecords.map((sem) => (
                        <div key={sem.number} className="bg-slate-900/50 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-5 transition-all flex flex-col justify-between group">
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-black text-blue-400 uppercase tracking-widest">Semester {sem.number}</span>
                              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-black uppercase font-mono">
                                {sem.status}
                              </span>
                            </div>
                            <h3 className="text-lg font-black text-white font-mono flex items-baseline gap-1 mb-2">
                              {sem.sgpa.toFixed(2)} <span className="text-xs text-slate-500 font-normal">SGPA</span>
                            </h3>
                            <p className="text-slate-400 text-xs leading-relaxed mb-4">{sem.description}</p>
                          </div>
                          
                          {/* Subject tags */}
                          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/40">
                            {sem.focus.map((tag) => (
                              <span key={tag} className="px-2 py-0.5 bg-slate-950 border border-slate-800/80 rounded-md text-[9px] font-semibold text-slate-500 uppercase tracking-wide">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Analytics Summary Panel */}
                    <div className="w-full lg:w-1/4 bg-slate-900 border border-slate-800/80 rounded-3xl p-6 flex flex-col justify-between text-center relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="flex flex-col items-center">
                        <div className="w-32 h-32 relative flex items-center justify-center mb-4">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="56" className="stroke-slate-800 fill-none" strokeWidth="6" />
                            <motion.circle
                              cx="64"
                              cy="64"
                              r="56"
                              className="stroke-blue-500 fill-none"
                              strokeWidth="6"
                              strokeDasharray="351.8"
                              initial={{ strokeDashoffset: 351.8 }}
                              animate={{ strokeDashoffset: 351.8 - (351.8 * 75) / 100 }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute flex flex-col items-center">
                            <span className="text-2xl font-black text-white font-mono">7.50</span>
                            <span className="text-[9px] text-blue-400 font-bold uppercase tracking-widest mt-0.5">CGPA</span>
                          </div>
                        </div>
                        
                        <h2 className="text-white font-black text-lg mb-1">Graduation Summary</h2>
                        <p className="text-slate-400 text-xs px-2 mb-6">4-Year Integrated Bachelor of Science & Education Program</p>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-slate-950/40 border border-slate-850 rounded-xl p-3">
                          <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-0.5">Total Semesters</span>
                          <span className="text-white font-bold text-sm">8 Semesters Completed</span>
                        </div>
                        <div className="bg-slate-950/40 border border-slate-850 rounded-xl p-3">
                          <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-0.5">Aggregate Percentage</span>
                          <span className="text-cyan-400 font-bold text-sm">75.00%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Documents Slider Tab */
                  <div className="flex flex-col items-center justify-center bg-slate-950/20 border border-slate-800/60 rounded-3xl p-4 md:p-8 relative min-h-[50vh]">
                    
                    {/* Slide Selector Buttons */}
                    <div className="absolute top-6 right-6 flex items-center gap-2 z-10">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-900/60 px-3 py-1.5 border border-slate-850 rounded-xl">
                        {docIndex + 1} / {officialDocs.length}
                      </span>
                    </div>

                    {/* Navigation Arrows */}
                    <button 
                      onClick={prevDoc}
                      className="absolute left-4 z-10 p-3 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full border border-slate-800 transition-all hover:scale-110 active:scale-95"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={nextDoc}
                      className="absolute right-4 z-10 p-3 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full border border-slate-800 transition-all hover:scale-110 active:scale-95"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>

                    {/* Image Viewer */}
                    <div className="relative w-full max-w-2xl h-[42vh] flex items-center justify-center p-4">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={docIndex}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.4 }}
                          className="relative w-full h-full flex items-center justify-center"
                        >
                          <Image
                            src={officialDocs[docIndex].src}
                            alt={officialDocs[docIndex].title}
                            className="object-contain w-full h-full rounded-xl border border-slate-800/80 select-none shadow-2xl"
                            quality={100}
                            priority
                            onContextMenu={(e) => e.preventDefault()}
                            onDragStart={(e) => e.preventDefault()}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Image Info Panel */}
                    <div className="w-full max-w-2xl text-center mt-6">
                      <motion.div
                        key={docIndex}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="px-6 py-4 bg-slate-900/60 border border-slate-850 rounded-2xl backdrop-blur-sm"
                      >
                        <h3 className="text-white font-extrabold text-sm md:text-base uppercase tracking-wider mb-1">
                          {officialDocs[docIndex].title}
                        </h3>
                        <p className="text-slate-400 text-[10px] md:text-xs leading-relaxed italic tracking-wide">
                          {officialDocs[docIndex].desc}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                )}
              </div>

              {/* Secure Footer */}
              <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center gap-4 text-[10px] md:text-xs text-slate-500 font-medium">
                <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <p className="leading-relaxed text-center sm:text-left">
                  This portal protects academic document security. Scanned biometric details and sensitive semester marksheet copies have been deleted to comply with confidentiality mandates. This visual dashboard accurately represents verified credit metrics as reported by Shri Krishna University registrar.
                </p>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
