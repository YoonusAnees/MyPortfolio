import React, { useEffect, useRef } from "react";
import { Milestone, Briefcase, GraduationCap, Code2, Sparkles } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import { playSound } from "../../utils/speechVoice";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

const MILESTONES = [
  {
    year: "2024 — Present",
    title: "Full-Stack Software Engineer & Solutions Architect",
    role: "Client Productions & Complex Systems",
    description:
      "Architecting production client web systems (Quora Builders, AJ Car Sale, Eivor.s Luxury Fashion, ITC Gold House, SLREPSMS) with Next.js, React, GSAP, Node.js, and PostgreSQL/MongoDB.",
    tags: ["Full-Stack", "GSAP & Motion", "Next.js", "React", "Node.js"],
    icon: Briefcase,
    iconColor: "text-amber-300",
  },
  {
    year: "2023 — 2024",
    title: "Enterprise Systems & Multi-Tier Applications",
    role: "Full-Stack Development",
    description:
      "Engineered major full-scale systems including Road Crime Fine Management System (Laravel & MySQL), Equipment Payroll Management (MERN & Stripe), and Candidate Tracking Management System (CTMS).",
    tags: ["Laravel", "MERN Stack", "MySQL", "Stripe API", "JWT Auth"],
    icon: Code2,
    iconColor: "text-sky-300",
  },
  {
    year: "2022 — 2023",
    title: "Software Engineering & Computer Science Foundation",
    role: "Technical Academic Studies & Specialization",
    description:
      "Developed deep competencies in Data Structures & Algorithms, Object-Oriented Programming (Java, C#), Database Architecture (SQL & NoSQL), and REST API design.",
    tags: ["Java", "C#", "SQL Server", "Algorithms", "OOP Architecture"],
    icon: GraduationCap,
    iconColor: "text-emerald-400",
  },
  {
    year: "Genesis",
    title: "The Passion For Modern Web Engineering",
    role: "Self-Directed Building",
    description:
      "Built first dynamic web projects, mastered JavaScript fundamentals, modern CSS, and responsive layouts that sparked a passion for modern web technologies.",
    tags: ["JavaScript", "HTML5", "CSS3", "Git & GitHub"],
    icon: Sparkles,
    iconColor: "text-neutral-300",
  },
];

export default function TimelineChapter() {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".timeline-header-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline-header-reveal",
          start: "top 85%",
          once: true,
        },
      });

      // Scroll-scrubbed drawing spine
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline-track",
              start: "top 72%",
              end: "bottom 68%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray(".timeline-item-gsap").forEach((item) => {
        gsap.from(item, {
          x: -28,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative py-28 px-4 sm:px-6 lg:px-8 z-10"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Chapter Header */}
        <div className="text-center space-y-4">
          <div className="timeline-header-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 text-xs font-mono tracking-wide backdrop-blur-md">
            <Milestone className="w-3.5 h-3.5 text-amber-400" />
            <span>05 // Journey &amp; Milestones</span>
          </div>
          <h2 className="timeline-header-reveal text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.03em]">
            Key Milestones &amp; <span className="text-amber-300">Progression</span>
          </h2>
          <p className="timeline-header-reveal text-neutral-400 max-w-2xl mx-auto text-base sm:text-lg font-light">
            A chronological timeline tracing skills, systems delivered, and career milestones.
          </p>
        </div>

        {/* Scroll-Drawn Spine Timeline */}
        <div className="timeline-track relative pl-10 sm:pl-14 space-y-10">
          {/* Base dim rail */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] sm:left-[22px] top-3 bottom-3 w-[2px] bg-neutral-800 rounded-full"
          />
          {/* Animated amber draw-on-scroll rail */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute left-[18px] sm:left-[22px] top-3 bottom-3 w-[2px] bg-amber-400 rounded-full origin-top shadow-[0_0_12px_rgba(245,158,11,0.5)]"
          />

          {MILESTONES.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                onMouseEnter={() => playSound("hover")}
                className="timeline-item-gsap relative group"
              >
                {/* Node Marker */}
                <div className="absolute -left-[40px] sm:-left-[54px] top-2 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-neutral-900 border-2 border-neutral-700 group-hover:border-amber-400 transition-colors duration-300 flex items-center justify-center shadow-lg">
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.iconColor}`} />
                </div>

                <SpotlightCard
                  tiltStrength={3}
                  className="p-6 sm:p-8 rounded-3xl bg-neutral-900/65 backdrop-blur-xl border border-neutral-800 group-hover:border-neutral-600 transition-colors duration-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-neutral-800 text-amber-300 border border-neutral-700">
                      {item.year}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">{item.role}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-200 transition-colors mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-neutral-300/90 font-light leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-neutral-800/80 text-[11px] font-mono text-neutral-300 border border-neutral-700/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
