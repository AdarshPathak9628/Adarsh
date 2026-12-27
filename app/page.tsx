"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });
import CertificatesModal from "@/components/CertificatesModal";
import GraduationModal from "@/components/GraduationModal";
import Lenis from "lenis";
import { Phone, Mail, Linkedin, Instagram, ArrowRight, CheckCircle2, Award, Github, Eye, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import EduLightbox from "@/components/EduLightbox";
import AudioControls, { type AudioControlsHandle } from "@/components/AudioControls";
import smartMedboxImage from "@/src/assets/images/SmartMedbox.png";

// Academic Assets
import ScorecardModal from "@/components/ScorecardModal";
import bscProvisional from "@/src/assets/images/Bsc_Provisional_Degree.jpg";
import bscCharacter from "@/src/assets/images/Bsc_Chracter_Certificate.jpg";
import bscMigration from "@/src/assets/images/Bsc_Migration.jpg";
import oLevelCert from "@/src/assets/images/O_Level.jpg";
import arudanCert from "@/src/assets/images/Auradhan.jpg";

export default function Portfolio() {
  const [mounted, setMounted] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState("/avatar-3d.png");
  const [audioMuted, setAudioMuted] = useState(false);
  const audioControlsRef = useRef<AudioControlsHandle>(null);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [initialAlbumId, setInitialAlbumId] = useState<string | undefined>(undefined);
  const [eduLightboxData, setEduLightboxData] = useState<{ isOpen: boolean; images: { src: any; caption: string }[]; title: string }>({
    isOpen: false,
    images: [],
    title: ""
  });
  const [scorecardModalData, setScorecardModalData] = useState<{ isOpen: boolean; grade: "10th" | "12th" | null }>({
    isOpen: false,
    grade: null
  });
  const [isGradModalOpen, setIsGradModalOpen] = useState(false);

  const openCertAlbum = (albumId: string) => {
    setInitialAlbumId(albumId);
    setIsCertModalOpen(true);
  };

  useEffect(() => {
    setMounted(true);

    // Fix: Force scroll to top on refresh/load
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Initialize Lenis for Awwwards-level smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Ensure Lenis also starts at the top
    lenis.scrollTo(0, { immediate: true });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-transparent text-[#14161A] font-sans overflow-hidden">
      {/* 3D Scene fixed in the background */}
      {mounted && <Scene />}
      

      {/* Scrollable Overlay Content */}
      <div className="relative z-10 w-full scroll-container">
        
        {/* Sticky Premium Navbar */}
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 md:px-12 py-4 bg-[#FAF9F6]/85 backdrop-blur-md border-b border-stone-300/70 pointer-events-auto transition-all">
          <div className="text-base md:text-xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-teal-700 to-amber-700 shrink-0">
            Adarsh Pathak
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button
              type="button"
              onClick={() => audioControlsRef.current?.toggleMute()}
              aria-pressed={audioMuted}
              aria-label={audioMuted ? "Unmute audio" : "Mute audio"}
              className="px-3 py-1.5 md:px-5 md:py-3 bg-white/80 hover:bg-teal-50 border border-stone-300 rounded-full transition-all duration-300 font-bold text-xs md:text-sm flex items-center gap-2 text-teal-800 shadow-sm"
            >
              {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              {audioMuted ? "Unmute" : "Mute"}
            </button>
            <a 
              href="/adarsh_cv.pdf" 
              download="Adarsh_Pathak_Resume.pdf"
              rel="noopener noreferrer"
              className="px-4 py-1.5 md:px-8 md:py-3 bg-white/80 hover:bg-teal-50 border border-teal-700/25 rounded-full transition-all duration-300 font-bold text-xs md:text-base flex items-center gap-2 text-teal-800 shadow-[0_8px_24px_rgba(54,48,35,0.08)] group"
            >
              Download CV <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </nav>

        {/* Zone 1: North (Hero) */}
        <section className="min-h-screen w-full flex items-center justify-center pointer-events-none px-4 py-20 relative">
          <div 
            className="text-center p-6 md:p-12 bg-white/80 backdrop-blur-xl rounded-[2.25rem] border border-stone-300/70 shadow-[0_24px_70px_rgba(54,48,35,0.09)] max-w-4xl w-full mx-4 animate-fade-in-up"
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground/80 to-muted-foreground drop-shadow-2xl tracking-tight">
              Adarsh Pathak
            </h1>
            <p className="mt-6 md:mt-8 text-xl sm:text-2xl md:text-3xl font-medium text-teal-800 tracking-wide uppercase letter-spacing-2">
              IoT &amp; AI Researcher | Full-Stack Developer
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-800">MCA &apos;27 @ LPU</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4 md:gap-6 pointer-events-auto">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 md:px-10 py-3 md:py-4 bg-[#14161A] text-white hover:bg-teal-800 rounded-full transition-all duration-300 font-bold text-xs md:text-lg shadow-md flex items-center gap-2 group"
              >
                Get In Touch <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="https://github.com/AdarshPathak9628/" target="_blank" rel="noopener noreferrer"
                className="px-6 md:px-10 py-3 md:py-4 bg-white/70 hover:bg-teal-50 border border-stone-300 rounded-full transition-all duration-300 font-bold text-xs md:text-lg flex items-center gap-2"
              >
                <Github className="w-4 h-4 md:w-5 md:h-5" /> View GitHub
              </a>
              <button 
                onClick={() => setIsCertModalOpen(true)}
                className="px-6 md:px-10 py-3 md:py-4 bg-white/65 hover:bg-teal-50 border border-stone-300 rounded-full backdrop-blur-md transition-all duration-300 font-bold text-xs md:text-lg flex items-center gap-2"
              >
                View Credentials
              </button>
            </div>
            <AudioControls ref={audioControlsRef} onMutedChange={setAudioMuted} />
          </div>
        </section>

        {/* Zone 1.5: About Me (Deep Story) */}
        <section className="min-h-screen w-full flex items-center justify-center px-4 md:px-24 py-32 pointer-events-none">
          <div className="bg-white/78 backdrop-blur-2xl rounded-[2.25rem] border border-stone-300/70 p-8 md:p-16 max-w-7xl w-full mx-4 shadow-[0_24px_70px_rgba(54,48,35,0.08)] flex flex-col lg:flex-row gap-12 items-center hover:border-teal-600/30 hover:-translate-y-1 transition-all duration-500 pointer-events-auto">
            <div className="w-full lg:w-1/2 space-y-8">
              <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-800 to-amber-700 uppercase tracking-tighter">
                My Roots & Vision
              </h2>
              <div className="space-y-6 text-[#454951] text-base md:text-xl leading-relaxed font-medium">
                <p>
                  Hailing from Pratapgarh, Uttar Pradesh, my roots shaped my commitment to practical problem-solving and community-focused technology.
                </p>
                <p>
                  I am pursuing a general MCA (2027 batch) at Lovely Professional University in Phagwara, alongside NIELIT A Level, building on my B.Sc. + B.Ed. background and NIELIT O Level.
                </p>
                <p>
                  As IEEE Student Branch Web Coordinator at LPU, I presented my IICTDS-2026 IoMT research paper and filed patent work on smart umbrella and IoMT medicine-box concepts. With Oracle certifications and a Certificate of Merit (O Grade, 90%+), I am building practical IoT, AI, and full-stack software.
                </p>
              </div>
            </div>
            <div className="w-full lg:w-1/2 rounded-3xl border border-stone-300/80 bg-white/85 p-4 shadow-[0_20px_55px_rgba(54,48,35,0.12)]">
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src={avatarSrc}
                  alt="3D avatar of Adarsh Pathak"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top w-full h-full rounded-2xl block select-none"
                  onError={() => setAvatarSrc("/placeholder-user.jpg")}
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
              </div>
              <p className="mt-3 mb-1 text-center text-base font-medium italic tracking-wide text-slate-700 sm:text-lg">
                I finish what I start, until I&apos;m done.
              </p>
            </div>
          </div>
        </section>

        {/* Zone 2: Delhi (Education & Certs) */}
        <section className="min-h-screen w-full flex items-center justify-center md:justify-start px-4 md:px-24 lg:px-40 pointer-events-none py-20">
          <div className="p-8 md:p-12 bg-white/78 backdrop-blur-2xl rounded-[2.25rem] border border-stone-300/70 shadow-[0_20px_60px_rgba(54,48,35,0.08)] w-full max-w-2xl mx-4">
            <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-800 to-amber-700 mb-8 md:mb-12 uppercase tracking-tighter">Education</h2>
            <div className="space-y-6 md:space-y-10">
              <div className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto">
                <h3 className="text-2xl md:text-4xl font-bold text-foreground mb-2">MCA</h3>
                <a href="https://www.lpu.in/" target="_blank" rel="noopener noreferrer" className="text-xl md:text-2xl text-teal-800 font-medium hover:underline inline-flex items-center gap-1 transition-all duration-300">
                  Lovely Professional University <ArrowRight className="w-4 h-4" />
                </a>
                <p className="mt-2 text-sm text-foreground/60 font-medium">2025 – 2027 (Expected)</p>
                <div className="mt-4 flex items-start gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-teal-700" />
                  <span>Pursuing a general Master of Computer Applications (MCA) with focus on IoT, AI/ML, full-stack development, and database systems.</span>
                </div>
              </div>
              <div className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto group relative overflow-hidden">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl md:text-4xl font-bold text-foreground">B.Sc + B.Ed</h3>
                  <button 
                    onClick={() => setIsGradModalOpen(true)}
                    className="p-3 bg-white hover:bg-teal-50 border border-stone-300 rounded-full transition-all duration-300 text-teal-800 hover:scale-110"
                    title="View Academic Dashboard"
                  >
                    <Eye className="w-6 h-6" />
                  </button>
                </div>
                <a href="https://www.skuindia.ac.in/" target="_blank" rel="noopener noreferrer" className="text-xl md:text-2xl text-teal-800 font-medium hover:underline inline-flex items-center gap-1 transition-all duration-300">
                  Shri Krishna University <ArrowRight className="w-4 h-4" />
                </a>
                <p className="mt-2 text-sm text-foreground/60 font-medium">2020 - 2024</p>
                <div className="mt-4 flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-teal-700" /> Mathematics focus, Analytical modeling & Teaching
                </div>
              </div>

              {/* A Level & O Level (NIELIT) */}
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                <div className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto flex-1 group relative overflow-hidden">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">A Level (Advanced IT)</h3>
                  </div>
                  <a href="https://www.nielit.gov.in/" target="_blank" rel="noopener noreferrer" className="text-lg text-teal-800 font-medium hover:underline inline-flex items-center gap-1 transition-all duration-300">
                    National Institute of Electronics & Information Technology (NIELIT) <ArrowRight className="w-3 h-3" />
                  </a>
                  <p className="mt-2 text-sm text-foreground/60 font-medium">Present (Ongoing)</p>
                  <p className="mt-1 text-sm text-muted-foreground opacity-60 font-medium uppercase tracking-wider">Advanced IT Credentials</p>
                </div>
                <div className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto flex-1 group relative overflow-hidden">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">O Level (Foundation IT)</h3>
                    <button 
                      onClick={() => setEduLightboxData({
                        isOpen: true,
                        title: "NIELIT O Level Certificate",
                        images: [{
                          src: oLevelCert,
                          caption: "Successfully certified in NIELIT O Level, validating a strong foundation in IT tools, programming logic, and system architecture."
                        }]
                      })}
                      className="p-2 bg-white hover:bg-teal-50 border border-stone-300 rounded-full transition-all duration-300 text-teal-800 hover:scale-110"
                      title="View Certificate"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                  <a href="https://www.nielit.gov.in/" target="_blank" rel="noopener noreferrer" className="text-lg text-teal-800 font-medium hover:underline inline-flex items-center gap-1 transition-all duration-300">
                    National Institute of Electronics & Information Technology (NIELIT) <ArrowRight className="w-3 h-3" />
                  </a>
                  <p className="mt-2 text-sm text-foreground/60 font-medium">2023 - 2024</p>
                  <p className="mt-1 text-sm text-muted-foreground opacity-60 font-medium uppercase tracking-wider">Core IT & Logic Foundation</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                <div className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto flex-1 group relative overflow-hidden">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">12th Grade (Intermediate)</h3>
                    <button 
                      onClick={() => setScorecardModalData({
                        isOpen: true,
                        grade: "12th"
                      })}
                      className="p-2 bg-white hover:bg-teal-50 border border-stone-300 rounded-full transition-all duration-300 text-teal-800 hover:scale-110"
                      title="View Scorecard"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-lg text-teal-800 font-medium">St. Anthony&apos;s Inter College, Pratapgarh</p>
                  <p className="mt-2 text-sm text-muted-foreground font-medium">2019 – 2020</p>
                </div>
                <div className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto flex-1 group relative overflow-hidden">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">10th Grade (High School)</h3>
                    <button 
                      onClick={() => setScorecardModalData({
                        isOpen: true,
                        grade: "10th"
                      })}
                      className="p-2 bg-white hover:bg-teal-50 border border-stone-300 rounded-full transition-all duration-300 text-teal-800 hover:scale-110"
                      title="View Scorecard"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-lg text-teal-800 font-medium">St. Anthony&apos;s Inter College, Pratapgarh</p>
                  <p className="mt-2 text-sm text-muted-foreground font-medium">2017 – 2018</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pointer-events-auto">
              <button 
                onClick={() => setIsCertModalOpen(true)}
                className="w-full py-5 bg-gradient-to-r from-teal-50 to-amber-50 hover:from-teal-100 hover:to-amber-100 border border-teal-700/25 rounded-2xl transition-all font-bold text-lg md:text-xl flex items-center justify-center gap-3 text-[#14161A] shadow-sm hover:shadow-md hover:-translate-y-1 hover:scale-[1.01]"
              >
                <Award className="w-6 h-6" /> View All Credentials & Achievements
              </button>
            </div>
          </div>
        </section>

        {/* Zone 3: Professional Journey */}
        <section className="min-h-screen w-full flex flex-col xl:flex-row items-center justify-center xl:justify-end px-4 md:px-24 lg:px-40 pointer-events-none gap-6 md:gap-12 py-20">
          <div className="p-8 md:p-12 bg-white/78 backdrop-blur-2xl rounded-[2.25rem] border border-stone-300/70 shadow-[0_20px_60px_rgba(54,48,35,0.08)] w-full max-w-2xl text-center xl:text-left mx-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-800 to-amber-700 mb-8 md:mb-12 relative uppercase tracking-tighter">
              Experience
            </h2>
            <div className="space-y-6 md:space-y-8 relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5 }}
                className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">Web Coordinator — Executive Student Branch Member</h3>
                    <span className="rounded-full border border-teal-700/25 bg-teal-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-teal-800">Featured</span>
                  </div>
                  <span className="text-sm text-foreground/60 font-medium whitespace-nowrap">Jul 2025 – Present</span>
                </div>
                <p className="text-lg md:text-xl text-teal-800 font-medium">IEEE Student Branch, Lovely Professional University</p>
                <p className="mt-1 text-sm text-foreground/60 font-medium">School of Computer Applications (SCA) | IEEE Delhi Section, Northern India</p>
                <ul className="text-muted-foreground mt-4 font-medium space-y-2 text-sm md:text-base list-disc list-inside leading-relaxed">
                  <li>Design event posters to promote IEEE student branch activities and share event information.</li>
                  <li>Create and manage Google Forms for event registrations and participant information collection.</li>
                  <li>Maintain the student branch website, updating event details and announcements with the organizing team.</li>
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                   <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">Django Backend Developer</h3>
                  <span className="text-sm text-foreground/60 font-medium whitespace-nowrap">Aug 2024 – Oct 2024</span>
                </div>
                <p className="text-lg md:text-xl text-teal-800 font-medium">TECHQRT — Lucknow</p>
                <ul className="text-muted-foreground mt-4 font-medium space-y-2 text-sm md:text-base list-disc list-inside leading-relaxed">
                  <li>Engineered backend components using Django and Django REST Framework to support authentication, product management, and order processing.</li>
                  <li>Designed relational models with Django ORM, supporting consistent data relationships and efficient retrieval.</li>
                  <li>Built REST API endpoints for authenticated CRUD operations across user accounts, product inventory, and transaction records.</li>
                  <li>Collaborated with developers on debugging, defect resolution, and backend performance improvements.</li>
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-card p-6 md:p-8 rounded-[2rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden pointer-events-auto"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <div className="flex items-center gap-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">Python Web Development Trainee</h3>
                    <button 
                      onClick={() => setEduLightboxData({
                        isOpen: true,
                        title: "Python Development Trainee Certificate",
                        images: [{
                          src: arudanCert,
                          caption: "Gained hands-on expertise in the Django framework, Python Full Stack development, and MySQL database management, building scalable and efficient web architectures."
                        }]
                      })}
                      className="p-2 bg-white hover:bg-teal-50 border border-stone-300 rounded-full transition-all duration-300 text-teal-800 hover:scale-110"
                      title="View Certificate"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                  <span className="text-sm text-foreground/60 font-medium whitespace-nowrap">Apr 2024 – Jul 2024</span>
                </div>
                <p className="text-lg md:text-xl text-teal-800 font-medium">Arudan Technologies Pvt. Ltd. — Prayagraj</p>
                <ul className="text-muted-foreground mt-4 font-medium space-y-2 text-sm md:text-base list-disc list-inside leading-relaxed">
                  <li>Assembled database-driven web modules with Django, MySQL, and Bootstrap during full-stack training.</li>
                  <li>Mapped application data to relational models through Django ORM.</li>
                  <li>Optimized database queries and backend logic to improve application responsiveness.</li>
                  <li>Configured authentication, session management, and form validation for user workflows.</li>
                </ul>
              </motion.div>
            </div>
          </div>

          <div className="p-8 md:p-12 bg-white/78 backdrop-blur-2xl rounded-[2.25rem] border border-stone-300/70 shadow-[0_20px_60px_rgba(54,48,35,0.08)] hover:border-teal-700/30 hover:-translate-y-1 transition-all duration-500 w-full max-w-lg text-left mx-4 mt-12 xl:mt-0 pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-800 to-amber-700 mb-8 text-center uppercase tracking-tight">Core Technical Stack</h2>
            <div className="space-y-6">
              {[
                { category: "Languages", items: "Python, C, C++, JavaScript, TypeScript, Java" },
                { category: "Backend", items: "Django, Django REST Framework, FastAPI, REST APIs, API Integration" },
                { category: "Frontend", items: "Next.js, Three.js, HTML5, CSS3, Bootstrap, Tailwind CSS" },
                { category: "IoT & AI/ML", items: "ESP32, Raspberry Pi, IoT Sensors (DHT11/DHT22/LDR), AI/ML, Agentic AI" },
                { category: "Databases & Cloud", items: "MySQL, MariaDB, PostgreSQL, SQLite3, Oracle Cloud, Supabase, Docker" },
                { category: "Libraries & Tools", items: "NumPy, Pandas, Matplotlib, Git, GitHub, Cisco Packet Tracer" },
                { category: "Core Concepts", items: "OOPs, MVC Architecture, Auth & Authorization, DBMS, DSA" },
              ].map(group => (
                <div key={group.category}>
                  <h3 className="text-teal-800 text-xs font-bold tracking-widest uppercase mb-2">{group.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.split(', ').map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-stone-50 border border-stone-300 hover:border-teal-700/35 hover:bg-teal-50 hover:scale-105 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 text-slate-700 cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 pointer-events-auto">
              <button 
                onClick={() => setIsCertModalOpen(true)}
                className="w-full py-5 bg-gradient-to-r from-teal-50 to-amber-50 hover:from-teal-100 hover:to-amber-100 border border-teal-700/25 rounded-2xl transition-all font-bold text-lg md:text-xl flex items-center justify-center gap-3 text-[#14161A] shadow-sm hover:shadow-md"
              >
                <Award className="w-6 h-6 text-teal-800" /> View All Credentials & Achievements
              </button>
            </div>
          </div>
        </section>

        {/* Zone 4: East (Projects) */}
        <section className="min-h-[80vh] w-full flex items-center justify-center pointer-events-none px-4 py-20">
          <div className="p-8 md:p-16 bg-white/78 backdrop-blur-2xl rounded-[2.25rem] border border-stone-300/70 shadow-[0_20px_60px_rgba(54,48,35,0.08)] text-center w-full max-w-6xl mx-4">
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 md:mb-16 gap-6">
              <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-800 via-teal-700 to-amber-700 uppercase tracking-tighter">
                Featured Projects
              </h2>
              <a 
                href="https://github.com/AdarshPathak9628/" target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 bg-[#14161A] text-white hover:bg-teal-800 border border-[#14161A] rounded-full transition-all duration-300 font-bold text-xs md:text-sm flex items-center gap-2 pointer-events-auto shadow-md hover:-translate-y-1 hover:scale-105"
              >
                <Github className="w-4 h-4" /> View All on GitHub
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {[
                { title: "GrowNear — Secure Hyperlocal Marketplace", image: null, tech: "REACT.JS, TYPESCRIPT, POSTGRESQL", period: "Jun 2026 – Present", repo: "grownear", liveUrl: null, featured: false, bullets: [
                  "Established a hyperlocal marketplace using React.js, TypeScript, and PostgreSQL.",
                  "Implemented JWT authentication, refresh-token rotation, rate limiting, account lockout, OTP verification, password recovery, session and cookie handling, and logout workflows.",
                  "Created validated REST APIs for profile and location management to protect data integrity."
                ]},
                { title: "SmartMed Box", image: smartMedboxImage, tech: "PYTHON, DJANGO, DJANGO REST FRAMEWORK, SQLITE3, BOOTSTRAP 5", period: "Feb 2026 – May 2026", repo: "MedBox", liveUrl: null, featured: true, bullets: [
                  "Developed a medicine reminder prototype with Python, Django, Django REST Framework, SQLite3, and Bootstrap 5, automating morning, afternoon, and night schedules with a 30-minute missed-dose window.",
                  "Implemented eight token-authenticated REST API endpoints for medicine CRUD, daily schedules, dose tracking, and monthly history using UUID models, serializers, Django ORM, persistent sessions, and dynamic dose-status updates.",
                  "Extended the work into the IICTDS-2026 four-layer local-first IoMT framework with digitally signed schedules, sensor-based access monitoring, emergency SOS alerts, and Monte Carlo evaluation of 50 virtual users over 30 days and 1,000 iterations."
                ]},
                { title: "Smart LabGuard", image: null, tech: "PYTHON, YOLO26 (ULTRALYTICS), OPENCV, FASTAPI, GOOGLE COLAB, ROBOFLOW, MQTT, NTFY, WOKWI", period: "Dec 2026", repo: "AI-LabGuard", liveUrl: null, featured: false, bullets: [
                  "Detects goggles, gloves, and lab coats from a camera feed using YOLO26 and OpenCV with CLAHE preprocessing.",
                  "Applies a safety rule engine over the last 10 frames to classify status as SAFE, WARNING, or HIGH RISK.",
                  "Sends phone alerts through ntfy and MQTT alerts to a virtual ESP32 in Wokwi."
                ]},
                { title: "3D Interactive Developer Portfolio", image: null, tech: "NEXT.JS, THREE.JS, TAILWIND CSS, VERCEL", period: "Oct 2025 – Jan 2026", repo: null, liveUrl: "https://adarsh-tau.vercel.app/", featured: false, bullets: [
                  "Built a 3D interactive portfolio with Next.js, Three.js, custom canvas visuals, and a warm-cream editorial UI.",
                  "Implemented a one-time welcome voice intro transitioning into looping ambient flute audio with a navbar master Mute control.",
                  "Deployed on Vercel with responsive layouts, optimized assets, and front-end content protections."
                ]},
                { title: "MultiShop E-Commerce Platform", image: "/multishop.png", tech: "DJANGO, MYSQL, BOOTSTRAP", period: "May 2024 – Oct 2024", repo: "MultiShop", liveUrl: null, featured: false, bullets: [
                  "Architected a scalable online retail platform with secure JWT authentication and dynamic catalog management.",
                  "Designed normalized relational schemas with Django ORM for reliable inventory and order processing.",
                  "Built a responsive storefront UI using HTML5, CSS3, Bootstrap, and MySQL."
                ]},
                { title: "Hospital Management System", image: "/hospital.png", tech: "PYTHON, MYSQL", period: "Jan 2024 – Mar 2024", repo: "Hospital-Management", liveUrl: null, featured: false, bullets: [
                  "Developed a healthcare management application for patient intake, appointment scheduling, and billing automation.",
                  "Implemented Role-Based Access Control (RBAC) to protect sensitive medical records and admin workflows.",
                  "Structured relational MySQL tables and clean backend logic for fast record retrieval."
                ]}
              ].map((proj, index) => (
                <motion.div
                  key={proj.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                  className="glass-card rounded-[2.5rem] hover:border-teal-700/35 hover:-translate-y-1 transition-all duration-500 pointer-events-auto flex flex-col group shadow-sm overflow-hidden"
                >
                  <div className="relative h-48 md:h-64 w-full overflow-hidden">
                    {proj.image ? (
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-teal-100 via-stone-100 to-amber-100" aria-hidden="true" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/25 via-transparent to-transparent" />
                    {proj.featured && (
                      <span className="absolute right-5 top-5 z-10 rounded-full border border-amber-600/25 bg-white/90 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-amber-800 backdrop-blur-md shadow-sm">
                        Featured
                      </span>
                    )}
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="px-3 py-1 bg-white/90 text-teal-900 border border-teal-700/20 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                        {proj.tech}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                      <h3 className="text-xl md:text-2xl font-bold text-[#14161A] group-hover:text-teal-800 transition-colors tracking-tight">{proj.title}</h3>
                      {proj.period && <span className="text-xs text-muted-foreground font-medium">{proj.period}</span>}
                    </div>
                    <ul className="pl-5 text-left text-foreground/70 text-sm md:text-base leading-relaxed font-medium flex-grow mb-8 space-y-2 list-disc">
                      {proj.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                    
                    {proj.repo && (
                      <a
                        href={`https://github.com/AdarshPathak9628/${proj.repo}`} target="_blank" rel="noopener noreferrer"
                        className="w-full py-4 bg-white hover:bg-teal-50 border border-stone-300 hover:border-teal-700/30 rounded-2xl transition-all font-bold text-sm flex items-center justify-center gap-2 text-[#14161A] mt-auto"
                      >
                        <Github className="w-5 h-5" /> Source Code
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl} target="_blank" rel="noopener noreferrer"
                        className="w-full py-4 bg-white hover:bg-teal-50 border border-stone-300 hover:border-teal-700/30 rounded-2xl transition-all font-bold text-sm flex items-center justify-center gap-2 text-[#14161A] mt-auto"
                      >
                        <ArrowRight className="w-5 h-5" /> Live Link
                      </a>
                    )}
                </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Research and publication */}
        <section className="w-full flex items-center justify-center pointer-events-none px-4 py-16">
          <div className="p-8 md:p-12 bg-white/78 backdrop-blur-2xl rounded-[2.25rem] border border-stone-300/70 shadow-[0_20px_60px_rgba(54,48,35,0.08)] w-full max-w-5xl mx-4 pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-800 to-amber-700 mb-8 uppercase tracking-tighter">
              Research &amp; Publications
            </h2>
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="glass-card bg-card/40 p-6 md:p-8 rounded-[2rem]"
            >
              <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug">
                A Healthcare-Professional-Controlled IoMT Framework for Smart Medication Management with Local-First Execution and Emergency Alerting
              </h3>
              <p className="mt-4 text-teal-800 font-semibold">
                2nd International Conference on Computational Techniques in Data Science (IICTDS-2026), STME, SVKM&apos;s NMIMS Chandigarh
              </p>
              <p className="mt-2 text-sm md:text-base text-muted-foreground">
                Track: IICTDS.006 – Application of AI in Medical Healthcare | Paper ID: 38 | Dec 2026
              </p>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-foreground/75">
                Four-layer IoMT architecture enabling offline-resilient medication tracking, emergency SOS alerts, and healthcare-professional-controlled scheduling.
              </p>
            </motion.article>
          </div>
        </section>

        {/* Ultimate Interactive Contact Hub */}
        <section id="contact" className="min-h-screen w-full flex items-center justify-center px-0 md:px-4 py-20 pointer-events-none">
          <div className="p-8 md:p-16 bg-white/82 backdrop-blur-3xl md:rounded-[2.25rem] border-y md:border border-stone-300 shadow-[0_24px_70px_rgba(54,48,35,0.1)] text-center w-full max-w-5xl relative overflow-hidden pointer-events-auto">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(22,139,140,0.08),transparent_45%),radial-gradient(circle_at_90%_80%,rgba(197,154,66,0.09),transparent_45%)] pointer-events-none" />
            
            <h2 className="text-5xl md:text-7xl font-black text-foreground mb-6 relative z-10 drop-shadow-2xl uppercase tracking-tighter">
              Let's Build The Future
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-16 max-w-2xl mx-auto relative z-10 font-medium">
              Ready to collaborate on innovative IoT, AI, and full-stack web solutions. Reach out today.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              
              {/* Phone */}
              <a href="tel:+919628453433" className="group">
                <motion.div 
                  whileHover={{ scale: 1.05, rotateX: 10, rotateY: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-card p-8 rounded-[2rem] hover:border-teal-700/30 hover:bg-teal-50/60 transition-colors flex flex-col items-center gap-4 shadow-sm"
                >
                  <div className="p-4 bg-teal-50 rounded-full group-hover:bg-teal-100 transition-colors">
                    <Phone className="w-8 h-8 text-teal-800" />
                  </div>
                  <span className="text-foreground font-bold text-lg">+91 9628453433</span>
                </motion.div>
              </a>

              {/* Email */}
              <a href="mailto:adarshpathak9628@gmail.com" className="group">
                <motion.div 
                  whileHover={{ scale: 1.05, rotateX: 10, rotateY: 10 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-card p-8 rounded-[2rem] hover:border-teal-700/30 hover:bg-teal-50/60 transition-colors flex flex-col items-center gap-4 shadow-sm"
                >
                  <div className="p-4 bg-teal-50 rounded-full group-hover:bg-teal-100 transition-colors">
                    <Mail className="w-8 h-8 text-teal-800" />
                  </div>
                  <span className="text-foreground font-bold text-xs md:text-sm lg:text-base break-all px-2 text-center">adarshpathak9628@gmail.com</span>
                </motion.div>
              </a>

              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/adarsh-pathak-14219131b" target="_blank" rel="noopener noreferrer" className="group">
                <motion.div 
                  whileHover={{ scale: 1.05, rotateX: -10, rotateY: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-card p-8 rounded-[2rem] hover:border-amber-600/30 hover:bg-amber-50/60 transition-colors flex flex-col items-center gap-4 shadow-sm"
                >
                  <div className="p-4 bg-amber-50 rounded-full group-hover:bg-amber-100 transition-colors">
                    <Linkedin className="w-8 h-8 text-amber-800" />
                  </div>
                  <span className="text-foreground font-bold text-lg">LinkedIn</span>
                </motion.div>
              </a>

              {/* Instagram */}
              <a href="https://www.instagram.com/myriad_codex/" target="_blank" rel="noopener noreferrer" className="group">
                <motion.div 
                  whileHover={{ scale: 1.05, rotateX: -10, rotateY: 10 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-card p-8 rounded-[2rem] hover:border-amber-600/30 hover:bg-amber-50/60 transition-colors flex flex-col items-center gap-4 shadow-sm"
                >
                  <div className="p-4 bg-amber-50 rounded-full group-hover:bg-amber-100 transition-colors">
                    <Instagram className="w-8 h-8 text-amber-800" />
                  </div>
                  <span className="text-foreground font-bold text-lg">Instagram</span>
                </motion.div>
              </a>

            </div>
          </div>
        </section>

      </div>
      <EduLightbox 
        isOpen={eduLightboxData.isOpen}
        onClose={() => setEduLightboxData({ ...eduLightboxData, isOpen: false })}
        images={eduLightboxData.images}
        title={eduLightboxData.title}
      />
      <ScorecardModal
        isOpen={scorecardModalData.isOpen}
        onClose={() => setScorecardModalData({ ...scorecardModalData, isOpen: false })}
        grade={scorecardModalData.grade}
      />
      <GraduationModal
        isOpen={isGradModalOpen}
        onClose={() => setIsGradModalOpen(false)}
      />
      <CertificatesModal 
        isOpen={isCertModalOpen} 
        onClose={() => {
          setIsCertModalOpen(false);
          setInitialAlbumId(undefined);
        }}
        initialAlbumId={initialAlbumId}
      />
    </div>
  );
}
