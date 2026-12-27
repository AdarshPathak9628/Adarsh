"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Award, ChevronLeft, ChevronRight, LayoutGrid, Info, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { StaticImageData } from "next/image";

// Oracle, research, and recognition credentials
import oracleDb from "../src/assets/images/Oracle_Cloud_Database.jpg";
import oracleInfra from "../src/assets/images/Oracle_Cloud_Infrastructure.jpg";
import oracleDbBadge from "../src/assets/images/ODBCS25CP.jpeg";
import oracleAgenticAi from "../src/assets/images/Screenshot 2026-12-04 140004.png";
import researchPresentation from "../src/assets/images/Resurch_paper.png";
import ieeeWebCoordinator from "../src/assets/images/IEEE_Webcordinator.png";
import oracleDataScienceDetails from "../src/assets/images/Screenshot 2026-12-04 140900.png";
import eventEye1 from "../src/assets/images/EventEye1.jpeg";
import eventEye2 from "../src/assets/images/EventEye2.jpg";
import eventEye3 from "../src/assets/images/EventEye3.jpg";
import eventEye4 from "../src/assets/images/EventEye.jpg";
import ibmPy from "../src/assets/images/IBM_PY101.jpg";
import ibmAnalyst from "../src/assets/images/IBM_Dataanlist.jpg";
import ibmAnalytics from "../src/assets/images/IBM_Analtytic.jpg";
import ibmCognos from "../src/assets/images/ibm-cognos-analytics-v11-1-x-reporting-essentials.png";
import simpliML from "../src/assets/images/Simplilearn.jpg";
import simpliSQL from "../src/assets/images/Simplilearn_SQL_Analytics.jpg";
import wsFullStack from "../src/assets/images/WsCube_FullStracDeveloper.jpg";
import wsGithub from "../src/assets/images/WsCube_Github.jpg";
import yashoda1 from "../src/assets/images/Yashoda AI.jpeg";
import yashoda2 from "../src/assets/images/Yashoda AI Squort.jpg";
import cyberJandK from "../src/assets/images/cyber security quiz J & K Gov.jpg";

// New Certification Imports
import cccCert from "../src/assets/images/CCC.jpg";
import ieeeCert from "../src/assets/images/IEEE.jpg";
import tallyCert from "../src/assets/images/Tally.jpg";
import ideathonCert from "../src/assets/images/Ideathon.jpg";
import neoColabJava from "../src/assets/images/Neo_Colab_Java.png";
import oLevelCert from "../src/assets/images/O_Level.jpg";
import arudanCert from "../src/assets/images/Auradhan.jpg";

interface CertificatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAlbumId?: string;
}

interface CertImage {
  src: StaticImageData;
  caption: string;
}

interface AlbumGroup {
  id: string;
  title: string;
  section: "Oracle Cloud & AI" | "Academic & Research" | "Technical & Honors";
  category: string;
  coverImage: StaticImageData | null;
  images: CertImage[];
  previewText?: string;
  date: string;
  verificationUrl?: string;
}

// TODO: Add exact official credential verification URLs; none are present in the repository.
const certificateGroups: AlbumGroup[] = [
  {
    id: "oracle-data-science",
    title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    section: "Oracle Cloud & AI",
    category: "Oracle Professional Certification",
    coverImage: oracleInfra,
    images: [
      { src: oracleInfra, caption: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional." },
      { src: oracleDataScienceDetails, caption: "Oracle certification details confirming the Data Science Professional credential." }
    ],
    date: "Oct 2025"
  },
  {
    id: "oracle-database",
    title: "Oracle Cloud Database Services 2025 Certified Professional",
    section: "Oracle Cloud & AI",
    category: "Oracle Professional Certification",
    coverImage: oracleDb,
    images: [
      { src: oracleDb, caption: "Oracle Cloud Database Services 2025 Certified Professional certificate." },
      { src: oracleDbBadge, caption: "Oracle Cloud Database Services 2025 certification badge." }
    ],
    date: "Oct 2025"
  },
  {
    id: "oracle-agentic-ai",
    title: "Oracle Agentic AI Certified Foundations Associate",
    section: "Oracle Cloud & AI",
    category: "Oracle Foundations Certification",
    coverImage: oracleAgenticAi,
    images: [
      { src: oracleAgenticAi, caption: "Oracle Agentic AI Certified Foundations Associate certificate, issued October 2026." }
    ],
    date: "Oct 2026"
  },
  {
    id: "iictds-presentation",
    title: "IICTDS-2026 Research Paper Presentation Certificate (NMIMS Chandigarh)",
    section: "Academic & Research",
    category: "NMIMS Chandigarh · Paper 38",
    coverImage: researchPresentation,
    images: [
      { src: researchPresentation, caption: "Certificate of presentation for the IoMT smart medication management framework at IICTDS-2026, NMIMS Chandigarh." }
    ],
    date: "Dec 2026"
  },
  {
    id: "dsa-merit",
    title: "Certificate of Merit ('O' Grade, 90%+) — DSA Accelerator Program, LPU",
    section: "Academic & Research",
    category: "O Grade · 90%+",
    coverImage: null,
    images: [],
    previewText: "Awarded an O Grade (90%+) in the DSA Accelerator Program at Lovely Professional University.",
    date: "LPU"
  },
  {
    id: "nielit-o-level",
    title: "NIELIT O Level (Foundation IT)",
    section: "Academic & Research",
    category: "National Institute of Electronics & Information Technology",
    coverImage: oLevelCert,
    images: [
      { src: oLevelCert, caption: "NIELIT O Level certificate validating a foundation in IT tools and programming." }
    ],
    date: "2023 – 2024"
  },
  {
    id: "arudan-python-development",
    title: "Python Web Development Trainee Certificate — Arudan Technologies",
    section: "Technical & Honors",
    category: "Python · Django · MySQL",
    coverImage: arudanCert,
    images: [
      { src: arudanCert, caption: "Python web development training certificate from Arudan Technologies." }
    ],
    date: "2024"
  },
  {
    id: "websprint-recognition",
    title: "IEEE WebSprint 2026 Certificate of Recognition",
    section: "Technical & Honors",
    category: "IEEE Student Branch · LPU",
    coverImage: ieeeWebCoordinator,
    images: [
      { src: ieeeWebCoordinator, caption: "LPU School of Computer Applications Certificate of Recognition for coordinating WebSprint 2026 with the IEEE Student Branch." }
    ],
    date: "Oct 2026"
  },
  {
    id: "ibm",
    title: "IBM Professional Data Science",
    section: "Academic & Research",
    category: "Data Engineering",
    coverImage: ibmPy,
    images: [
      { src: ibmPy, caption: "Demonstrated proficiency in Python programming for automation, data processing, and infrastructure scripting." },
      { src: ibmAnalyst, caption: "Certified expert in extracting technical insights and performing data-driven infrastructure analysis." },
      { src: ibmAnalytics, caption: "Advanced analytics certification focusing on sophisticated reporting and business intelligence logic." },
      { src: ibmCognos, caption: "Enterprise reporting mastery using IBM Cognos for complex data visualization and system monitoring." }
    ],
    date: "Jan 2026"
  },
  {
    id: "ieee",
    title: "IEEE Professional Recognition",
    section: "Technical & Honors",
    category: "Technical Leadership",
    coverImage: ieeeCert,
    images: [
      { src: ieeeCert, caption: "Recognized by the IEEE for technical contributions and professional development in the field of engineering and technology." }
    ],
    date: "2026"
  },
  {
    id: "ccc",
    title: "CCC (Course on Computer Concepts) - NIELIT",
    section: "Technical & Honors",
    category: "IT Foundation",
    coverImage: cccCert,
    images: [
      { src: cccCert, caption: "Certified in foundational IT concepts, operating systems, and digital literacy by NIELIT." }
    ],
    date: "May 2023"
  },
  {
    id: "tally",
    title: "Tally Certification",
    section: "Technical & Honors",
    category: "Enterprise Systems",
    coverImage: tallyCert,
    images: [
      { src: tallyCert, caption: "Validated expertise in enterprise resource planning, financial accounting, and inventory management using Tally." }
    ],
    date: "Aug 2023"
  },
  {
    id: "eventeye",
    title: "Eventeye Achievements",
    section: "Technical & Honors",
    category: "Hackathons & Strategy",
    coverImage: eventEye1,
    images: [
      { src: eventEye1, caption: "Secured 1st position in 24h HackManthan by solving complex algorithmic challenges at scale." },
      { src: eventEye2, caption: "Advanced workshop certification in full-stack architecture and industrial software engineering." },
      { src: eventEye3, caption: "Masterclass in hackathon strategy and rapid architectural prototyping for high-stakes competition." },
      { src: eventEye4, caption: "Recognized for sustained technical contribution and momentum within the developer community." }
    ],
    date: "Oct 2025"
  },
  {
    id: "cybersecurity",
    title: "Government Recognition (J&K Cybersecurity)",
    section: "Technical & Honors",
    category: "Digital Security",
    coverImage: cyberJandK,
    images: [
      { src: cyberJandK, caption: "Verified expertise in cybersecurity fundamentals and threat mitigation strategies for secure systems." }
    ],
    date: "2023"
  },
  {
    id: "ideathon",
    title: "Ideathons & Patent Drafts",
    section: "Technical & Honors",
    category: "IoT & Innovation",
    coverImage: ideathonCert,
    images: [
      { src: ideathonCert, caption: "Architected an IoT-enabled Context-Aware Smart Umbrella featuring predictive weather API integration, piezoelectric energy harvesting, and emergency alert systems." }
    ],
    date: "2024 - 2025"
  },
  {
    id: "simplilearn",
    title: "Simplilearn Technical Mastery",
    section: "Technical & Honors",
    category: "AI & SQL Analytics",
    coverImage: simpliML,
    images: [
      { src: simpliML, caption: "Built and optimized predictive models using machine learning algorithms for automated system scaling." },
      { src: simpliSQL, caption: "Architected high-performance SQL analytics on Databricks Lakehouse for real-time infrastructure telemetry." }
    ],
    date: "2023"
  },
  {
    id: "wscube",
    title: "WsCube Tech Development",
    section: "Technical & Honors",
    category: "Full Stack & Version Control",
    coverImage: wsFullStack,
    images: [
      { src: wsFullStack, caption: "Comprehensive end-to-end full-stack development mastery covering both frontend and backend logic." },
      { src: wsGithub, caption: "Validation of advanced version control strategies and CI/CD repository management on GitHub." }
    ],
    date: "2024"
  },
  {
    id: "neocolab-java",
    title: "NeoColab Java Certificate",
    section: "Technical & Honors",
    category: "Java Programming",
    coverImage: neoColabJava,
    images: [
      { src: neoColabJava, caption: "NeoColab Java programming certificate." }
    ],
    date: "Date not listed"
  },
  {
    id: "others",
    title: "Institutional Recognitions",
    section: "Technical & Honors",
    category: "Specialized Honors",
    coverImage: yashoda1,
    images: [
      { src: yashoda1, caption: "National-level certification in AI literacy and ethical artificial intelligence deployment." },
      { src: yashoda2, caption: "Official participation and contribution to the National Commission for Women AI initiative." }
    ],
    date: "2023 - 2024"
  }
];

const credentialSections: AlbumGroup["section"][] = [
  "Oracle Cloud & AI",
  "Academic & Research",
  "Technical & Honors",
];

export default function CertificatesModal({ isOpen, onClose, initialAlbumId }: CertificatesModalProps) {
  const [activeAlbum, setActiveAlbum] = useState<AlbumGroup | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (initialAlbumId) {
        const album = certificateGroups.find(g => g.id === initialAlbumId);
        if (album) {
          setActiveAlbum(album);
          setCurrentSlide(0);
        }
      }
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, initialAlbumId]);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeAlbum) {
      setCurrentSlide((prev) => (prev + 1) % activeAlbum.images.length);
    }
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeAlbum) {
      setCurrentSlide((prev) => (prev - 1 + activeAlbum.images.length) % activeAlbum.images.length);
    }
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#FAF9F6]/95 backdrop-blur-3xl overflow-hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <button
            aria-label={activeAlbum ? "Close credential preview" : "Close credentials"}
            onClick={activeAlbum ? () => setActiveAlbum(null) : onClose}
            className="fixed top-4 right-4 sm:top-8 sm:right-8 p-3 sm:p-4 bg-white/90 hover:bg-teal-50 rounded-full backdrop-blur-xl transition-all text-[#14161A] border border-stone-300 z-[10001] group shadow-sm"
          >
            <X className="w-6 h-6 sm:w-8 sm:h-8 group-hover:rotate-90 transition-transform duration-300" />
          </button>

          <AnimatePresence>
            {activeAlbum && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="credential-preview-title"
                className="fixed inset-0 z-[10000] bg-[#FAF9F6]/98 flex flex-col items-center"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setActiveAlbum(null);
                }}
              >
                <div
                  className="w-full min-h-[15dvh] max-h-[25dvh] shrink-0 flex flex-col items-center justify-center overflow-y-auto px-6 py-3 text-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex flex-wrap items-center justify-center gap-3 mb-2">
                    <p className="text-teal-800 font-bold uppercase tracking-[0.3em] text-[10px]">{activeAlbum.category}</p>
                    <span className="w-1 h-1 bg-stone-400 rounded-full shrink-0" />
                    <p className="text-slate-600 font-bold uppercase tracking-[0.2em] text-[10px]">{activeAlbum.date}</p>
                  </div>
                  <h3 id="credential-preview-title" className="max-w-5xl text-xl md:text-4xl font-black text-[#14161A] leading-tight">{activeAlbum.title}</h3>
                </div>

                <div
                  className="relative w-full min-h-0 flex-1 flex items-center justify-center group"
                  onClick={(e) => e.stopPropagation()}
                >
                  {activeAlbum.images.length > 1 && (
                    <>
                      <button
                        onClick={prevSlide}
                        aria-label="Previous certificate image"
                        className="absolute left-4 md:left-8 z-10 p-4 bg-white/90 hover:bg-teal-50 rounded-full border border-stone-300 transition-all opacity-100 md:opacity-0 group-hover:opacity-100 hover:scale-110 shadow-sm"
                      >
                        <ChevronLeft className="w-7 h-7 text-[#14161A]" />
                      </button>
                      <button
                        onClick={nextSlide}
                        aria-label="Next certificate image"
                        className="absolute right-4 md:right-8 z-10 p-4 bg-white/90 hover:bg-teal-50 rounded-full border border-stone-300 transition-all opacity-100 md:opacity-0 group-hover:opacity-100 hover:scale-110 shadow-sm"
                      >
                        <ChevronRight className="w-7 h-7 text-[#14161A]" />
                      </button>
                    </>
                  )}

                  {activeAlbum.images.length > 0 ? (
                    <div className="relative w-full h-full flex items-center justify-center p-4 md:p-10">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentSlide}
                          initial={{ opacity: 0, scale: 0.985 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.985 }}
                          transition={{ duration: 0.3 }}
                          className="relative w-full h-full flex items-center justify-center"
                        >
                          <Image
                            src={activeAlbum.images[currentSlide].src}
                            alt={`${activeAlbum.title} preview ${currentSlide + 1}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 90vw"
                            className="object-contain rounded-xl border border-stone-300/80 shadow-[0_24px_80px_rgba(54,48,35,0.14)] select-none"
                            quality={100}
                            priority
                            onContextMenu={(e) => e.preventDefault()}
                            onDragStart={(e) => e.preventDefault()}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div className="mx-6 flex h-full max-w-2xl flex-col items-center justify-center rounded-[2rem] border border-teal-800/15 bg-gradient-to-br from-white to-teal-50 p-8 text-center shadow-[0_24px_80px_rgba(54,48,35,0.12)]">
                      <Award className="mb-5 h-12 w-12 text-teal-700" />
                      <p className="text-sm font-bold uppercase tracking-[0.25em] text-teal-800">Academic Recognition</p>
                      <p className="mt-4 text-lg leading-relaxed text-slate-700">{activeAlbum.previewText}</p>
                    </div>
                  )}
                </div>

                <div
                  className="w-full min-h-[7rem] max-h-[22dvh] shrink-0 flex flex-col items-center justify-center px-6 py-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  {activeAlbum.images.length > 0 && (
                    <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-y-auto text-center">
                      <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl rounded-2xl border border-stone-300 bg-white/85 px-5 py-3 shadow-sm backdrop-blur-md md:px-8"
                      >
                        <p className="flex items-center justify-center gap-3 text-xs font-medium leading-relaxed text-slate-700 md:text-sm">
                          <Info className="h-4 w-4 shrink-0 text-teal-700" />
                          {activeAlbum.images[currentSlide].caption}
                        </p>
                      </motion.div>
                    </div>
                  )}

                  {activeAlbum.images.length > 1 && <div className="flex shrink-0 gap-3 py-2">
                    {activeAlbum.images.map((_, i) => (
                      <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentSlide ? "w-10 bg-teal-700" : "w-3 bg-stone-300"}`} />
                    ))}
                  </div>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div
            data-lenis-prevent
            className="w-full h-full overflow-y-auto overflow-x-hidden px-4 md:px-12 py-24 scroll-smooth flex flex-col items-center pointer-events-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <div className="w-full max-w-7xl mx-auto">
              <div className="mb-16 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-7 inline-flex items-center gap-3 rounded-full border border-stone-300 bg-white/70 px-5 py-2"
                >
                  <LayoutGrid className="h-4 w-4 text-teal-700" />
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-600">Verified Credentials</span>
                </motion.div>
                <h2 className="mb-5 text-5xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-teal-800 to-amber-700 md:text-8xl">
                  Certificates
                </h2>
                <p className="mx-auto max-w-2xl text-base font-medium tracking-wide text-slate-600 md:text-xl">
                  Professional certifications, research recognition, and academic honors.
                </p>
              </div>

              {credentialSections.map((section) => (
                <section key={section} aria-label={section} className="mb-14 last:mb-24">
                  <div className="mb-6 flex items-end justify-between gap-4 border-b border-stone-300 pb-4">
                    <h3 className="text-2xl font-black tracking-tight text-[#14161A] md:text-3xl">{section}</h3>
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-widest text-slate-500">
                      {certificateGroups.filter((group) => group.section === section).length} credentials
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {certificateGroups.filter((group) => group.section === section).map((group, idx) => (
                      <motion.article
                        key={group.id}
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24) }}
                        className="glass-card overflow-hidden rounded-[1.75rem] transition duration-500 hover:-translate-y-1 hover:border-teal-700/35 hover:shadow-[0_20px_55px_rgba(54,48,35,0.12)]"
                      >
                        <button
                          type="button"
                          aria-label={`Open ${group.title} preview`}
                          onClick={() => {
                            setActiveAlbum(group);
                            setCurrentSlide(0);
                          }}
                          className="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-inset"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.75rem]">
                            {group.coverImage ? (
                              <Image
                                src={group.coverImage}
                                alt={group.title}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover opacity-75 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                                onContextMenu={(e) => e.preventDefault()}
                                onDragStart={(e) => e.preventDefault()}
                              />
                            ) : (
                              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-white via-stone-50 to-teal-50 p-6 text-center">
                                <Award className="mb-4 h-12 w-12 text-teal-700" />
                                <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal-800">Academic Merit</p>
                                <p className="mt-2 text-2xl font-black text-[#14161A]">O Grade · 90%+</p>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-white/75 via-white/5 to-transparent" />
                            <span className="absolute right-4 top-4 rounded-full border border-stone-300 bg-white/90 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-teal-800 backdrop-blur-md">
                              {group.images.length > 0 ? `${group.images.length} ${group.images.length === 1 ? "image" : "images"}` : "Details"}
                            </span>
                            <span className="absolute bottom-5 left-5 right-5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700">{group.category}</span>
                          </div>

                          <div className="px-5 py-5">
                            <h4 className="mb-2 text-lg font-bold leading-snug text-[#202328] transition-colors group-hover:text-teal-800 md:text-xl">{group.title}</h4>
                            <div className="flex items-center justify-between gap-3 text-xs font-semibold text-slate-500">
                              <span>{group.date}</span>
                              <span className="flex shrink-0 items-center gap-1 text-teal-800 transition-transform group-hover:translate-x-1">
                                VIEW <ChevronRight className="h-4 w-4" />
                              </span>
                            </div>
                          </div>
                        </button>
                        <div className="px-5 pb-5">
                          {group.verificationUrl ? (
                            <a
                              href={group.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/25 bg-white/80 px-4 py-2 text-xs font-bold text-teal-800 transition hover:border-teal-700/50 hover:bg-teal-50"
                            >
                              Verify Credential <ArrowUpRight className="h-4 w-4" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              disabled
                              aria-disabled="true"
                              title="Add the official credential verification URL in the certificate data."
                              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-stone-300 bg-white/60 px-4 py-2 text-xs font-bold text-slate-500"
                            >
                              Verify Credential ↗ · URL needed
                            </button>
                          )}
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
