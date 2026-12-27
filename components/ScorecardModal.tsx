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
    rollNo: "1796650",
    year: "2017 - 2018",
    status: "Regular",
    percentage: 82.83,
    grandTotal: "497 / 600",
    division: "First Division with Distinction",
    subjects: [
      { code: "901", name: "Hindi", maxTheory: 70, obtainedTheory: 63, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 93, grade: "A1" },
      { code: "917", name: "English", maxTheory: 70, obtainedTheory: 60, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 90, grade: "A2" },
      { code: "928", name: "Mathematics", maxTheory: 70, obtainedTheory: 39, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 69, grade: "B2" },
      { code: "930", name: "Science", maxTheory: 70, obtainedTheory: 38, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 68, grade: "B2" },
      { code: "932", name: "Social Science", maxTheory: 70, obtainedTheory: 52, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 82, grade: "A2" },
      { code: "944", name: "Geometrical Art", maxTheory: 70, obtainedTheory: 65, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 95, grade: "A1", remarks: "Distinction" }
    ]
  },
  "12th": {
    title: "Intermediate (12th Grade)",
    subtitle: "BOARD OF HIGH SCHOOL & INTERMEDIATE EDUCATION, U.P.",
    school: "St. Anthony's Inter College, Pratapgarh",
    board: "UP Board (Uttar Pradesh)",
    rollNo: "1323725",
    year: "2019 - 2020",
    status: "Regular",
    percentage: 69.00,
    grandTotal: "345 / 500",
    division: "First Division",
    subjects: [
      { code: "101", name: "General Hindi", maxTheory: 100, obtainedTheory: 75, totalMax: 100, totalObtained: 75, grade: "A2", remarks: "Distinction" },
      { code: "117", name: "English", maxTheory: 100, obtainedTheory: 75, totalMax: 100, totalObtained: 75, grade: "A2", remarks: "Distinction" },
      { code: "128", name: "Mathematics", maxTheory: 100, obtainedTheory: 59, totalMax: 100, totalObtained: 59, grade: "B2" },
      { code: "131", name: "Physics", maxTheory: 70, obtainedTheory: 38, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 68, grade: "B1" },
      { code: "132", name: "Chemistry", maxTheory: 70, obtainedTheory: 38, maxPractical: 30, obtainedPractical: 30, totalMax: 100, totalObtained: 68, grade: "B1" }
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
          className="fixed inset-0 z-[9999] overflow-y-auto bg-[#14161A]/30 backdrop-blur-md flex justify-center p-4 md:p-10"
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
            className="relative w-full max-w-4xl bg-[#FAF9F6]/98 border border-stone-300 text-[#14161A] rounded-[2.5rem] shadow-[0_24px_80px_rgba(54,48,35,0.18)] overflow-hidden my-auto pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Colored Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-teal-700 via-teal-500 to-amber-500" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 bg-white hover:bg-stone-100 text-slate-600 hover:text-[#14161A] rounded-full transition-all border border-stone-300 z-50"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Watermark Grid Background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[linear-gradient(to_right,#78756e_1px,transparent_1px),linear-gradient(to_bottom,#78756e_1px,transparent_1px)] bg-[size:24px_24px] z-0" />

            <div data-lenis-prevent className="relative p-6 md:p-10 z-10 max-h-[75vh] overflow-y-auto no-scrollbar">
              {/* Header Badge */}
              <div className="flex justify-center md:justify-start mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 border border-teal-700/20 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" /> Secured Academic Record
                </span>
              </div>

              {/* Institution Title */}
              <div className="text-center md:text-left border-b border-stone-300 pb-6 mb-6">
                <h2 className="text-sm md:text-base font-black tracking-widest text-slate-600 uppercase">
                  {data.subtitle}
                </h2>
                <h1 className="text-2xl md:text-4xl font-extrabold text-[#14161A] mt-1 uppercase tracking-tight">
                  {data.title}
                </h1>
                <p className="text-teal-800 text-sm md:text-base font-bold mt-2 flex items-center justify-center md:justify-start gap-1">
                  <GraduationCap className="w-4 h-4 flex-shrink-0" /> {data.school}
                </p>
              </div>

              {/* Student Metadata Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/75 border border-stone-300 rounded-2xl p-4 md:p-6 mb-8 text-xs md:text-sm font-medium">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Student Name</span>
                  <span className="text-[#14161A] font-bold flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-teal-700" /> ADARSH PATHAK</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Roll Number</span>
                  <span className="text-[#14161A] font-mono font-bold">{data.rollNo}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Academic Year</span>
                  <span className="text-[#14161A] font-bold flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-teal-700" /> {data.year}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-1">Enrollment Status</span>
                  <span className="text-emerald-700 font-bold flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> {data.status}</span>
                </div>
              </div>

              {/* Layout for Scorecard Content (Table + Sidebar) */}
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                
                {/* Table Breakdown (Main Section) */}
                <div className="w-full lg:w-3/4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs md:text-sm">
                    <thead>
                      <tr className="border-b border-stone-300 text-slate-600 uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-2 md:px-4 font-bold">Subject</th>
                        <th className="py-3 px-2 md:px-4 text-center font-bold">Theory</th>
                        {grade === "10th" || data.subjects.some(s => s.maxPractical) ? (
                          <th className="py-3 px-2 md:px-4 text-center font-bold">Practical/Int</th>
                        ) : null}
                        <th className="py-3 px-2 md:px-4 text-right font-bold">Total</th>
                        <th className="py-3 px-2 md:px-4 text-center font-bold">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {data.subjects.map((sub) => (
                        <tr key={sub.code} className="hover:bg-teal-50/60 transition-colors">
                          <td className="py-4 px-2 md:px-4 font-semibold text-[#14161A]">
                            <span className="text-slate-500 font-mono text-xs mr-2">{sub.code}</span>
                            {sub.name}
                          </td>
                          <td className="py-4 px-2 md:px-4 text-center font-mono text-slate-700">
                            {sub.obtainedTheory} <span className="text-slate-500 text-[10px]">/ {sub.maxTheory}</span>
                          </td>
                          {grade === "10th" || data.subjects.some(s => s.maxPractical) ? (
                            <td className="py-4 px-2 md:px-4 text-center font-mono text-slate-700">
                              {sub.maxPractical ? (
                                <>
                                  {sub.obtainedPractical} <span className="text-slate-500 text-[10px]">/ {sub.maxPractical}</span>
                                </>
                              ) : (
                                <span className="text-slate-500 font-normal">-</span>
                              )}
                            </td>
                          ) : null}
                          <td className="py-4 px-2 md:px-4 text-right font-bold text-[#14161A] font-mono">
                            {sub.totalObtained} <span className="text-slate-500 text-[10px] font-normal">/ {sub.totalMax}</span>
                          </td>
                          <td className="py-4 px-2 md:px-4 text-center">
                            <span className="px-2 py-0.5 bg-stone-100 border border-stone-300 text-slate-700 rounded font-bold font-mono text-xs">
                              {sub.grade}
                            </span>
                            {sub.remarks && (
                              <span className="hidden md:inline-block ml-2 text-[10px] text-teal-800 font-bold uppercase tracking-wider">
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
                <div className="w-full lg:w-1/4 bg-gradient-to-b from-white to-stone-100 border border-stone-300 rounded-3xl p-6 flex flex-col items-center justify-between text-center relative overflow-hidden shadow-sm">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
                  
                  {/* Circular/Visual representation of percentage */}
                  <div className="relative w-36 h-36 flex items-center justify-center mb-6">
                    {/* SVG Progress Ring */}
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="72"
                        cy="72"
                        r="64"
                        className="stroke-stone-300 fill-none"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="72"
                        cy="72"
                        r="64"
                        className="stroke-teal-700 fill-none"
                        strokeWidth="8"
                        strokeDasharray="402"
                        initial={{ strokeDashoffset: 402 }}
                        animate={{ strokeDashoffset: 402 - (402 * data.percentage) / 100 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-3xl font-black text-[#14161A] font-sans tracking-tight">
                        {data.percentage.toFixed(2)}%
                      </span>
                      <span className="text-[10px] text-teal-800 font-bold uppercase tracking-wider mt-0.5">
                        Aggregate
                      </span>
                    </div>
                  </div>

                  {/* Summary text */}
                  <div className="space-y-4 w-full">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-0.5">Grand Total</span>
                      <span className="text-[#14161A] font-extrabold font-mono text-lg">{data.grandTotal}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase tracking-wider mb-0.5">Result Division</span>
                      <span className="text-teal-800 font-extrabold text-sm leading-tight block uppercase tracking-tight">
                        {data.division}
                      </span>
                    </div>
                    <div className="pt-4 border-t border-stone-300 flex justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-700/20 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wide">
                        <Award className="w-4 h-4" /> Passed / Verified
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
