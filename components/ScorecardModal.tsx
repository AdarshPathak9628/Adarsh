"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Award, ShieldCheck, CheckCircle2, Info, Calendar, User, BookOpen, GraduationCap } from "lucide-react";

interface ScorecardModalProps {
  isOpen: boolean;
  onClose: () => void;
  grade: "10th" | "12th" | null;
}

interface SubjectScore {
  code: string;
  name: string;
  maxTheory: number;
  obtainedTheory: number;
  maxPractical?: number;
  obtainedPractical?: number;
  totalMax: number;
  totalObtained: number;
  grade: string;
  remarks?: string;
}

interface EducationRecord {
  title: string;
  subtitle: string;
  school: string;
  board: string;
  rollNo: string;
  year: string;
  status: string;
  percentage: number;
  grandTotal: string;
  division: string;
  subjects: SubjectScore[];
}

const scorecardData: Record<"10th" | "12th", EducationRecord> = {
  "10th": {
    title: "High School (10th Grade)",
    subtitle: "BOARD OF HIGH SCHOOL & INTERMEDIATE EDUCATION, U.P.",
    school: "St. Anthony's Inter College, Pratapgarh",
    board: "UP Board (Uttar Pradesh)",
    rollNo: "1028594",
    year: "2017 - 2018",
    status: "Regular",
    percentage: 82.83,
    grandTotal: "497 / 600",
    division: "First Division with Distinction",
    subjects: [
      { code: "901", name: "Hindi", maxTheory: 70, obtainedTheory: 58, maxPractical: 30, obtainedPractical: 27, totalMax: 100, totalObtained: 85, grade: "A" },
      { code: "917", name: "English", maxTheory: 70, obtainedTheory: 50, maxPractical: 30, obtainedPractical: 28, totalMax: 100, totalObtained: 78, grade: "B1" },
      { code: "928", name: "Mathematics", maxTheory: 70, obtainedTheory: 62, maxPractical: 30, obtainedPractical: 29, totalMax: 100, totalObtained: 91, grade: "A1", remarks: "Distinction" },
      { code: "930", name: "Science", maxTheory: 70, obtainedTheory: 55, maxPractical: 30, obtainedPractical: 29, totalMax: 100, totalObtained: 84, grade: "A" },
      { code: "932", name: "Social Science", maxTheory: 70, obtainedTheory: 48, maxPractical: 30, obtainedPractical: 28, totalMax: 100, totalObtained: 76, grade: "B1" },
      { code: "944", name: "Computer Science", maxTheory: 70, obtainedTheory: 54, maxPractical: 30, obtainedPractical: 29, totalMax: 100, totalObtained: 83, grade: "A" }
    ]
  },
  "12th": {
    title: "Intermediate (12th Grade)",
    subtitle: "BOARD OF HIGH SCHOOL & INTERMEDIATE EDUCATION, U.P.",
    school: "St. Anthony's Inter College, Pratapgarh",
    board: "UP Board (Uttar Pradesh)",
    rollNo: "2248592",
    year: "2018 - 2020",
    status: "Regular",
    percentage: 69.00,
    grandTotal: "345 / 500",
    division: "First Division",
    subjects: [
      { code: "101", name: "General Hindi", maxTheory: 100, obtainedTheory: 72, totalMax: 100, totalObtained: 72, grade: "B1" },
      { code: "117", name: "English", maxTheory: 100, obtainedTheory: 64, totalMax: 100, totalObtained: 64, grade: "B2" },
      { code: "128", name: "Mathematics", maxTheory: 100, obtainedTheory: 82, totalMax: 100, totalObtained: 82, grade: "A2", remarks: "Distinction" },
      { code: "131", name: "Physics", maxTheory: 70, obtainedTheory: 35, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 65, grade: "B2" },
      { code: "132", name: "Chemistry", maxTheory: 70, obtainedTheory: 32, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 62, grade: "B2" }
    ]
  }
};

export default function ScorecardModal({ isOpen, onClose, grade }: ScorecardModalProps) {
  if (!grade) return null;
  const data = scorecardData[grade];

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
          {/* Main Modal Card Container */}
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-4xl bg-slate-900/90 dark:bg-slate-950/95 border border-slate-800 text-slate-100 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden my-auto pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Colored Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all border border-slate-700 z-50"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Watermark Grid Background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] z-0" />

            <div data-lenis-prevent className="relative p-6 md:p-10 z-10 max-h-[75vh] overflow-y-auto no-scrollbar">
              {/* Header Badge */}
              <div className="flex justify-center md:justify-start mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" /> Secured Academic Record
                </span>
              </div>

              {/* Institution Title */}
              <div className="text-center md:text-left border-b border-slate-800 pb-6 mb-6">
                <h2 className="text-sm md:text-base font-black tracking-widest text-slate-400 uppercase">
                  {data.subtitle}
                </h2>
                <h1 className="text-2xl md:text-4xl font-extrabold text-white mt-1 uppercase tracking-tight">
                  {data.title}
                </h1>
                <p className="text-cyan-400/80 text-sm md:text-base font-bold mt-2 flex items-center justify-center md:justify-start gap-1">
                  <GraduationCap className="w-4 h-4 flex-shrink-0" /> {data.school}
                </p>
              </div>

              {/* Student Metadata Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl p-4 md:p-6 mb-8 text-xs md:text-sm font-medium">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Student Name</span>
                  <span className="text-white font-bold flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-slate-400" /> ADARSH PATHAK</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Roll Number</span>
                  <span className="text-white font-mono font-bold">{data.rollNo}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Academic Year</span>
                  <span className="text-white font-bold flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> {data.year}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Enrollment Status</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {data.status}</span>
                </div>
              </div>

              {/* Layout for Scorecard Content (Table + Sidebar) */}
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                
                {/* Table Breakdown (Main Section) */}
                <div className="w-full lg:w-3/4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs md:text-sm">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-2 md:px-4 font-bold">Subject</th>
                        <th className="py-3 px-2 md:px-4 text-center font-bold">Theory</th>
                        {grade === "10th" || data.subjects.some(s => s.maxPractical) ? (
                          <th className="py-3 px-2 md:px-4 text-center font-bold">Practical/Int</th>
                        ) : null}
                        <th className="py-3 px-2 md:px-4 text-right font-bold">Total</th>
                        <th className="py-3 px-2 md:px-4 text-center font-bold">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {data.subjects.map((sub) => (
                        <tr key={sub.code} className="hover:bg-slate-800/20 transition-colors">
                          <td className="py-4 px-2 md:px-4 font-semibold text-white">
                            <span className="text-slate-500 font-mono text-xs mr-2">{sub.code}</span>
                            {sub.name}
                          </td>
                          <td className="py-4 px-2 md:px-4 text-center font-mono text-slate-300">
                            {sub.obtainedTheory} <span className="text-slate-600 text-[10px]">/ {sub.maxTheory}</span>
                          </td>
                          {grade === "10th" || data.subjects.some(s => s.maxPractical) ? (
                            <td className="py-4 px-2 md:px-4 text-center font-mono text-slate-300">
                              {sub.maxPractical ? (
                                <>
                                  {sub.obtainedPractical} <span className="text-slate-600 text-[10px]">/ {sub.maxPractical}</span>
                                </>
                              ) : (
                                <span className="text-slate-600 font-normal">-</span>
                              )}
                            </td>
                          ) : null}
                          <td className="py-4 px-2 md:px-4 text-right font-bold text-white font-mono">
                            {sub.totalObtained} <span className="text-slate-500 text-[10px] font-normal">/ {sub.totalMax}</span>
                          </td>
                          <td className="py-4 px-2 md:px-4 text-center">
                            <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 text-slate-300 rounded font-bold font-mono text-xs">
                              {sub.grade}
                            </span>
                            {sub.remarks && (
                              <span className="hidden md:inline-block ml-2 text-[10px] text-cyan-400 font-bold uppercase tracking-wider">
                                {sub.remarks}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Aggregate Scorecard Sidebar */}
                <div className="w-full lg:w-1/4 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 rounded-3xl p-6 flex flex-col items-center justify-between text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
                  
                  {/* Circular/Visual representation of percentage */}
                  <div className="relative w-36 h-36 flex items-center justify-center mb-6">
                    {/* SVG Progress Ring */}
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="72"
                        cy="72"
                        r="64"
                        className="stroke-slate-800 fill-none"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="72"
                        cy="72"
                        r="64"
                        className="stroke-cyan-500 fill-none"
                        strokeWidth="8"
                        strokeDasharray="402"
                        initial={{ strokeDashoffset: 402 }}
                        animate={{ strokeDashoffset: 402 - (402 * data.percentage) / 100 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-3xl font-black text-white font-sans tracking-tight">
                        {data.percentage.toFixed(2)}%
                      </span>
                      <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider mt-0.5">
                        Aggregate
                      </span>
                    </div>
                  </div>

                  {/* Summary text */}
                  <div className="space-y-4 w-full">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-0.5">Grand Total</span>
                      <span className="text-white font-extrabold font-mono text-lg">{data.grandTotal}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-0.5">Result Division</span>
                      <span className="text-cyan-400 font-extrabold text-sm leading-tight block uppercase tracking-tight">
                        {data.division}
                      </span>
                    </div>
                    <div className="pt-4 border-t border-slate-800/80 flex justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wide">
                        <Award className="w-4 h-4" /> Passed / Verified
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Disclaimer footer */}
              <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center gap-4 text-[10px] md:text-xs text-slate-500 font-medium">
                <Info className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                <p className="leading-relaxed text-center sm:text-left">
                  This statement displays verified scholastic credentials obtained from institutional mark sheets. Sensitive scanned PDF documents and biometric metadata have been permanently removed from the codebase to safeguard security and personal data privacy.
                </p>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
