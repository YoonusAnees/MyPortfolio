import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Database,
  Image as ImageIcon,
  FolderGit2,
  ChevronLeft,
  ChevronRight,
  X,
  LayoutGrid,
  List,
  ArrowUpRight,
} from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import { playSound } from "../../utils/speechVoice";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../utils/gsapSetup";

const PROJECTS_DATA = [
  {
    title: "QUORA BUILDERS",
    category: "client",
    badge: "Client Production",
    description:
      "Quora Builders is a Construction & Building Solution company in Sri Lanka. We provide reliable and high-quality construction services to our clients. We build your dream home with love and care.",
    technologies: ["React", "Tailwind CSS", "Email JS", "GSAP", "Framer Motion", "SEO"],
    images: ["Quora bulders.png"],
    live: "https://quora-builders.vercel.app/",
    featured: true,
  },
  {
    title: "CAR-SALE",
    category: "client",
    badge: "Client Production",
    description: "Japan-Based Automotive Dealership Showcase Web Application",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "SEO"],
    images: ["CarSale.png"],
    live: "https://aj-car-sale.netlify.app/en",
    featured: true,
  },
  {
    title: "SLREPSMS",
    category: "enterprise",
    badge: "Flagship Project",
    description:
      "Sri Lanka E-Penalty Safety Management System designed for digital law compliance, fine payments, and dispute tracking.",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "TypeScript", "AutoWrapper"],
    images: ["SLREPSM.png"],
    github: "https://github.com/YoonusAnees/SLREPMSFE.git",
    githubb: "https://github.com/YoonusAnees/SLREPSMS-Backend.git",
    live: "https://slrepmsfe.vercel.app/",
    featured: true,
  },
  {
    title: "Road Crime Fine Management System",
    category: "enterprise",
    badge: "Enterprise",
    description:
      "Full-stack traffic violations and fine tracking platform built with Laravel, Eloquent ORM, MySQL, and React.",
    technologies: ["Laravel", "React", "MySQL", "Stripe", "Eloquent ORM", "Tailwind"],
    images: [
      "RCFMS.png",
      "RCFMS-2.png",
      "RCFMS-3.png",
      "RCFMS-4.png",
      "RCFMS-5.png",
      "RCFMS-6.png",
      "RCFMS-7.png",
      "RCFMS-8.png",
      "RCFMS-9.png",
      "RCFMS-10.png",
      "RCFMS-11.png",
      "RCFMS-12.png",
      "RCFMS-13.png",
      "RCFMS-14.png",
      "RCFMS-15.png",
      "RCFMS-16.png",
      "RCFMS-17.png",
      "RCFMS-18.png",
      "RCFMS-19.png",
      "RCFMS-23.png",
    ],
    github: "https://github.com/YoonusAnees/RCFMS.git",
    featured: true,
  },
  {
    title: "Eivor.s Luxury Fashion",
    category: "client",
    badge: "Client Production",
    description:
      "High-end women's luxury fashion e-commerce storefront with seamless product curation, cart state, and responsive design.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    images: ["Eivor-1.png", "Eivor-2.png", "Eivor-3.png", "Eivor-4.png", "Eivor-5.png"],
    live: "https://eivor.vercel.app/",
    featured: true,
  },
  {
    title: "ITC GOLD HOUSE",
    category: "client",
    badge: "Client Production",
    description:
      "Premium jewellery catalogue and storefront with dynamic gold rate calculations, luxury styling, and Next.js SSR.",
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB"],
    images: ["itc-1.png", "itc-2.png", "itc-3.png", "itc-4.png", "itc-5.png", "itc-6.png"],
    live: "https://itc-gold-house.vercel.app/",
    featured: true,
  },
  {
    title: "Fund Raising Management System",
    category: "fullstack",
    badge: "Relief Platform",
    description:
      "DisasterAid humanitarian relief and donation transparency platform with secure payment channels and allocation tracking.",
    technologies: ["React", "Node.js", "Express", "JWT", "MongoDB"],
    images: ["FMS.png"],
    github: "https://github.com/YoonusAnees/DMS-FE.git",
    githubb: "https://github.com/YoonusAnees/DMS-BE.git",
    live: "https://dms-fe-ubdm.vercel.app",
  },
  {
    title: "Equipment Payroll Management System",
    category: "enterprise",
    badge: "FinTech System",
    description:
      "Automated payroll distribution, employee timesheets, equipment allowances, dynamic salary slips, and Stripe billing.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Chart.js", "Stripe"],
    images: ["MDPOS.png"],
    github: "https://github.com/YoonusAnees/POS.git",
    githubb: "https://github.com/YoonusAnees/Anexxa.git",
    live: "https://pos-tau-blond.vercel.app",
  },
  {
    title: "Candidate Tracking Management System (CTMS)",
    category: "fullstack",
    badge: "HR Tech",
    description:
      "Modern recruiting dashboard for interviewing pipelines, candidate scoring, resume indexing, and communications.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "JWT", "Context API"],
    images: ["CTMS.png"],
    github: "https://github.com/YoonusAnees/CTMSFE.git",
    githubb: "https://github.com/YoonusAnees/CTMSBE.git",
    live: "https://ctmsfe-1wfp.vercel.app",
  },
  {
    title: "State Pharmaceutical Cooperation System",
    category: "enterprise",
    badge: "Enterprise API",
    description:
      "RESTful architecture for state drug inventory, multi-warehouse batch supply chains, and procurement audits.",
    technologies: ["C#", ".NET Framework", "Entity Framework", "SQL Server", "HTML/CSS"],
    images: [
      "SPC1.png",
      "SPC2.png",
      "SPC3.png",
      "SPC4.png",
      "SPC5.png",
      "SPC6.png",
      "SPC7.png",
      "SPC8.png",
      "SPC9.png",
      "SPC10.png",
    ],
    github: "https://github.com/YoonusAnees/State-Pharmaceutical-Cooperation-System.git",
    githubb: "https://github.com/YoonusAnees/StatePharmaceuticalCooperationAPI-BE.git",
  },
  {
    title: "Pahana Book Shop Management System",
    category: "enterprise",
    badge: "Inventory & POS",
    description:
      "Enterprise system for retail book sales, barcodes, customer loyalty, and multi-tier cashier auditing.",
    technologies: ["Java", "JSP Servlet", "MySQL", "JWT", "JavaScript"],
    images: ["J1.png", "J2.png", "J3.png", "J4.png", "J5.png", "J6.png"],
    github: "https://github.com/YoonusAnees/PahanaBookShop.git",
  },
  {
    title: "Money Tracking System (KBMS)",
    category: "fullstack",
    badge: "Finance Tracker",
    description:
      "Real-time money remittance, sender verification, currency ledger, and balance accounting dashboard.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    images: ["MoneyTracker.png"],
    github: "https://github.com/YoonusAnees/KBMS-FE.git",
    githubb: "https://github.com/YoonusAnees/KBMS-BE.git",
    live: "https://kbms-seven.vercel.app/",
  },
  {
    title: "Attendance Monitoring System",
    category: "fullstack",
    badge: "Event Tech",
    description:
      "Smart digital attendance check-ins using single-use QR invite tokens and real-time attendance telemetry.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    images: ["AttendanceTrackingSystem.png"],
    github: "https://github.com/YoonusAnees/Attendances-FE.git",
    githubb: "https://github.com/YoonusAnees/Attendances-BE.git",
    live: "https://attendances-fe.vercel.app/",
  },
  {
    title: "Hotel Management System (Serenity Villa)",
    category: "fullstack",
    badge: "Hospitality",
    description:
      "Boutique villa reservation and booking portal with guest calendar synchronization and invoice generator.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
    images: ["HMS.png"],
    github: "https://github.com/YoonusAnees/Hotel-Management-.git",
    live: "https://mediumspringgreen-nightingale-863353.hostingersite.com/",
  },
  {
    title: "Authentication System",
    category: "fullstack",
    badge: "Security Core",
    description:
      "Secure authentication template with JWT access/refresh rotation, password hashing, and email validation.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "JWT"],
    images: ["Auth.png"],
    github: "https://github.com/YoonusAnees/Sample-UserAuth-FE.git",
    githubb: "https://github.com/YoonusAnees/Sample-UserAuth-BE.git",
    live: "https://sample-user-auth-fe.vercel.app",
  },
  {
    title: "Task Management App",
    category: "fullstack",
    badge: "Productivity",
    description: "Task tracking platform with milestone statuses, deadline alerts, and responsive viewports.",
    technologies: ["Node.js", "MongoDB", "HBS", "JavaScript", "CSS"],
    images: ["https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg"],
    github: "https://github.com/YoonusAnees/Task-Manager.git",
    live: "https://task-manager-ze0d.onrender.com/",
  },
];

const FEATURED_PROJECTS = PROJECTS_DATA.filter((p) => p.featured);

const FILTER_TABS = [
  { id: "all", label: "All Projects" },
  { id: "client", label: "Client Work" },
  { id: "enterprise", label: "Enterprise Systems" },
  { id: "fullstack", label: "Web Applications" },
];

const getImageSrc = (imgPath) => {
  if (!imgPath) return "https://via.placeholder.com/600x340/0f172a/ffffff?text=Project+Preview";
  if (imgPath.startsWith("http")) return imgPath;
  if (!imgPath.startsWith("./") && !imgPath.startsWith("/")) return `./${imgPath}`;
  return imgPath;
};

export default function ProjectsChapter() {
  const sectionRef = useRef(null);
  const showcaseWrapRef = useRef(null);
  const showcaseTrackRef = useRef(null);
  const showcaseProgressRef = useRef(null);
  const archiveGridRef = useRef(null);
  const floatPreviewRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'index'
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [activeFeaturedIdx, setActiveFeaturedIdx] = useState(0);
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeFilter);

  const openModal = useCallback((proj) => {
    playSound("click");
    setSelectedProject(proj);
    setCurrentImageIdx(0);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    playSound("click");
    setSelectedProject(null);
    document.body.style.overflow = "";
  }, []);

  // Keyboard navigation inside carousel modal
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight" && selectedProject.images.length > 1) {
        setCurrentImageIdx((prev) => (prev === selectedProject.images.length - 1 ? 0 : prev + 1));
      }
      if (e.key === "ArrowLeft" && selectedProject.images.length > 1) {
        setCurrentImageIdx((prev) => (prev === 0 ? selectedProject.images.length - 1 : prev - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, closeModal]);

  // GSAP Pinned Horizontal Showcase on Desktop
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const wrap = showcaseWrapRef.current;
    const track = showcaseTrackRef.current;
    if (!wrap || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () => -(track.scrollWidth - wrap.clientWidth + 64);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${Math.max(800, track.scrollWidth - wrap.clientWidth + 120)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (showcaseProgressRef.current) {
              showcaseProgressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              FEATURED_PROJECTS.length - 1,
              Math.floor(self.progress * FEATURED_PROJECTS.length)
            );
            setActiveFeaturedIdx(nextIdx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  // Re-stagger archive cards smoothly on filter or view mode switch
  useEffect(() => {
    if (!archiveGridRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".archive-item-gsap",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.035,
          ease: "power3.out",
        }
      );
    }, archiveGridRef);
    return () => ctx.revert();
  }, [activeFilter, viewMode]);

  // Cursor-following floating image preview for Index View
  useEffect(() => {
    const previewEl = floatPreviewRef.current;
    if (!previewEl || viewMode !== "index" || prefersReducedMotion()) return;

    const xTo = gsap.quickTo(previewEl, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(previewEl, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 105);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [viewMode]);

  return (
    <section ref={sectionRef} id="projects" className="relative z-10">
      {/* Pinned Horizontal Flagship Showcase */}
      <div
        ref={showcaseWrapRef}
        className="relative py-24 lg:py-0 lg:min-h-screen flex flex-col justify-center overflow-hidden px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl w-full mx-auto mb-8 lg:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 text-xs font-mono tracking-wide backdrop-blur-md">
              <FolderGit2 className="w-3.5 h-3.5 text-amber-400" />
              <span>04 // Featured Showcase</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.03em]">
              Selected Work &amp; <span className="text-amber-300">Flagships</span>
            </h2>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-neutral-400">
            <span className="text-amber-300 font-bold tabular-nums">
              0{activeFeaturedIdx + 1} / 0{FEATURED_PROJECTS.length}
            </span>
            <div className="w-36 h-1 bg-neutral-800 rounded-full overflow-hidden">
              <div
                ref={showcaseProgressRef}
                className="h-full w-full bg-amber-400 origin-left scale-x-0"
              />
            </div>
            <span className="uppercase tracking-widest text-[10px]">Scroll to glide</span>
          </div>
        </div>

        {/* Horizontal Track on Desktop / Horizontal Scroll on Mobile */}
        <div
          ref={showcaseTrackRef}
          className="flex gap-6 sm:gap-8 overflow-x-auto lg:overflow-visible pb-6 lg:pb-0 lg:pl-[max(1rem,calc((100vw-80rem)/2))] will-change-transform snap-x snap-mandatory lg:snap-none no-scrollbar"
        >
          {FEATURED_PROJECTS.map((project, idx) => (
            <div
              key={project.title}
              data-cursor="GALLERY"
              onClick={() => openModal(project)}
              onMouseEnter={() => playSound("hover")}
              className="group relative flex-shrink-0 w-[85vw] sm:w-[440px] lg:w-[540px] h-[420px] sm:h-[460px] rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-amber-400/50 transition-colors duration-300 cursor-pointer snap-center shadow-2xl"
            >
              <img
                src={getImageSrc(project.images[0])}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/800x500/0f172a/ffffff?text=Project+Preview";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/45 to-transparent" />

              <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-neutral-950/85 backdrop-blur-md border border-neutral-700/80 text-neutral-200">
                    {project.badge}
                  </span>
                  <span className="text-sm font-mono font-bold text-amber-300/90 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-amber-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 font-light line-clamp-2 max-w-md">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-neutral-950/80 backdrop-blur-md text-[10px] font-mono text-neutral-300 border border-neutral-700/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-amber-300 shrink-0">
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{project.images.length}</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Filterable Project Archive (Grid + Index Hover View) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-amber-400">
              Complete Project Archive
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.025em]">
              All {PROJECTS_DATA.length} Shipped Builds
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playSound("click");
                    setActiveFilter(tab.id);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300 cursor-pointer ${
                    activeFilter === tab.id
                      ? "bg-neutral-100 text-neutral-950 shadow-sm"
                      : "bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Grid / Index View Toggle */}
            <div className="inline-flex items-center p-1 rounded-xl bg-neutral-900 border border-neutral-800">
              <button
                type="button"
                onClick={() => {
                  playSound("click");
                  setViewMode("grid");
                }}
                aria-label="Grid view"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-neutral-800 text-amber-300"
                    : "text-neutral-500 hover:text-neutral-200"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound("click");
                  setViewMode("index");
                }}
                aria-label="Interactive list index view"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "index"
                    ? "bg-neutral-800 text-amber-300"
                    : "text-neutral-500 hover:text-neutral-200"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div ref={archiveGridRef}>
          {viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((project) => (
                <SpotlightCard
                  key={project.title}
                  tiltStrength={4}
                  onMouseEnter={() => playSound("hover")}
                  className="archive-item-gsap group flex flex-col justify-between rounded-3xl bg-neutral-900/65 backdrop-blur-xl border border-neutral-800/90 hover:border-neutral-600 transition-colors duration-300"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div
                      onClick={() => openModal(project)}
                      data-cursor="GALLERY"
                      className="relative h-52 overflow-hidden cursor-pointer bg-neutral-950"
                    >
                      <img
                        src={getImageSrc(project.images[0])}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/600x340/0f172a/ffffff?text=Project+Preview";
                        }}
                      />
                      <div className="absolute top-3.5 left-3.5">
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-medium bg-neutral-950/90 backdrop-blur-md border border-neutral-700 text-neutral-200">
                          {project.badge}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <div className="flex items-center gap-1.5 bg-neutral-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[11px] font-medium text-neutral-200 border border-neutral-700">
                          <ImageIcon className="w-3.5 h-3.5 text-amber-300" />
                          <span>Gallery ({project.images.length})</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h4 className="text-lg font-bold text-white group-hover:text-amber-200 transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-300/90 font-light leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 bg-neutral-800/80 text-neutral-300 rounded-lg text-[10px] font-mono border border-neutral-700/60"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 4 && (
                            <span className="px-2 py-1 bg-neutral-800/40 text-neutral-400 rounded-lg text-[10px] font-mono">
                              +{project.technologies.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2.5 pt-3.5 border-t border-neutral-800/80">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => playSound("click")}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 hover:text-white text-xs font-medium transition-colors"
                            >
                              <Github size={13} />
                              <span>Code</span>
                            </a>
                          )}
                          {project.githubb && (
                            <a
                              href={project.githubb}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => playSound("click")}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 hover:text-white text-xs font-medium transition-colors"
                            >
                              <Database size={13} />
                              <span>API</span>
                            </a>
                          )}
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => playSound("click")}
                              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold transition-colors ml-auto"
                            >
                              <ExternalLink size={13} />
                              <span>Live</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          ) : (
            /* Awwwards Interactive Hover Index List View */
            <div
              className="border-t border-neutral-800/90"
              onMouseLeave={() => setHoveredProject(null)}
            >
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.title}
                  onMouseEnter={() => {
                    playSound("hover");
                    setHoveredProject(project);
                  }}
                  onClick={() => openModal(project)}
                  data-cursor="VIEW"
                  className="archive-item-gsap group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 px-3 border-b border-neutral-800/80 hover:bg-neutral-900/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="text-xs font-mono text-neutral-500 tabular-nums w-6 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-base sm:text-xl font-bold text-white group-hover:text-amber-300 group-hover:translate-x-1 transition-all truncate">
                        {project.title}
                      </h4>
                      <span className="text-[11px] font-mono text-neutral-500">
                        {project.badge} • {project.technologies.slice(0, 3).join(" / ")}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pl-10 sm:pl-0">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-mono text-neutral-300 hover:text-amber-300 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Live</span>
                      </a>
                    )}
                    <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cursor-following preview card for Index View */}
      <div
        ref={floatPreviewRef}
        aria-hidden="true"
        className={`hidden lg:block fixed top-0 left-0 z-40 w-72 h-44 rounded-2xl overflow-hidden pointer-events-none border border-amber-400/50 bg-neutral-950 shadow-2xl transition-opacity duration-200 ${
          viewMode === "index" && hoveredProject ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        {hoveredProject && (
          <img
            src={getImageSrc(hoveredProject.images[0])}
            alt=""
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Image Carousel Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6"
            onClick={closeModal}
          >
            <Motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5 sm:p-6 border-b border-neutral-800 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase text-amber-400 tracking-wider">
                    {selectedProject.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white truncate">
                    {selectedProject.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold"
                    >
                      <ExternalLink size={13} />
                      <span>Visit Live</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={closeModal}
                    className="p-2.5 rounded-2xl bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="relative h-[52vh] sm:h-[56vh] flex items-center justify-center p-4 sm:p-6 bg-neutral-950">
                <img
                  src={getImageSrc(selectedProject.images[currentImageIdx])}
                  alt={`${selectedProject.title} frame ${currentImageIdx + 1}`}
                  className="max-h-full max-w-full object-contain rounded-2xl shadow-xl"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/800x600/0f172a/ffffff?text=Image+Unavailable";
                  }}
                />

                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        playSound("click");
                        setCurrentImageIdx((prev) =>
                          prev === 0 ? selectedProject.images.length - 1 : prev - 1
                        );
                      }}
                      className="absolute left-4 sm:left-6 p-3 rounded-2xl bg-neutral-900/90 backdrop-blur-md border border-neutral-700 text-white hover:bg-neutral-800 transition-all cursor-pointer"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        playSound("click");
                        setCurrentImageIdx((prev) =>
                          prev === selectedProject.images.length - 1 ? 0 : prev + 1
                        );
                      }}
                      className="absolute right-4 sm:right-6 p-3 rounded-2xl bg-neutral-900/90 backdrop-blur-md border border-neutral-700 text-white hover:bg-neutral-800 transition-all cursor-pointer"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-xs font-mono text-neutral-300">
                  {currentImageIdx + 1} / {selectedProject.images.length}
                </div>
              </div>

              {selectedProject.images.length > 1 && (
                <div className="p-4 bg-neutral-900/80 border-t border-neutral-800 overflow-x-auto flex gap-3">
                  {selectedProject.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        playSound("click");
                        setCurrentImageIdx(idx);
                      }}
                      className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        currentImageIdx === idx
                          ? "border-amber-400 scale-105"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={getImageSrc(img)}
                        alt={`thumb ${idx}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/80/0f172a/ffffff?text=Thumb";
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </Motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
