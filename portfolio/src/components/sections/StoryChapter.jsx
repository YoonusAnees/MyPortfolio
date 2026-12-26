import React, { useEffect, useRef, useState } from "react";
import { Sparkles, Compass, ShieldCheck, Cpu, Terminal, Zap, Server, Database, Cloud, Layout } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import { playSound } from "../../utils/speechVoice";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

const STORY_CARDS = [
  {
    icon: Terminal,
    iconColor: "text-neutral-200",
    chapter: "01. The Foundation & Genesis",
    subtitle: "From curious lines of code to building enterprise systems",
    content:
      "My path into software engineering began with a genuine curiosity about how digital systems function under the hood. What started as experimentation evolved into a dedicated pursuit of mastering full-stack architecture, clean APIs, and responsive interfaces.",
  },
  {
    icon: Cpu,
    iconColor: "text-amber-400",
    chapter: "02. The Full-Stack Spectrum",
    subtitle: "End-to-End Development from Database to UI",
    content:
      "I specialize in connecting reliable backend architectures (Node.js, Express, Laravel, PostgreSQL, MongoDB) with clean, accessible frontend interfaces (React, Next.js, GSAP motion, 3D Canvas). Every layer is structured for speed and maintainability.",
  },
  {
    icon: ShieldCheck,
    iconColor: "text-emerald-400",
    chapter: "03. Engineering Philosophy",
    subtitle: "Clean Code, Security & Scalability",
    content:
      "I approach code as a craftsman: self-documenting logic, modular component boundaries, strict typing, and reliable database indexing. I build software designed to stand the test of time and scale effortlessly.",
  },
  {
    icon: Zap,
    iconColor: "text-amber-200",
    chapter: "04. Real-World Impact",
    subtitle: "Delivering for Real Clients & Enterprise Needs",
    content:
      "From government-level penalty management systems (SLREPSMS) and law enforcement fine tracking (RCFMS) to luxury e-commerce platforms (Eivor.s, ITC Gold House), I engineer real products that solve practical business problems.",
  },
];

const PIPELINE_NODES = [
  {
    id: "ui",
    label: "Frontend",
    sub: "React / Next.js",
    icon: Layout,
    detail: "Pixel-precise responsive interfaces enhanced with GSAP ScrollTrigger timelines, smooth state transitions, and accessible component libraries.",
    stack: ["React 19", "Next.js SSR", "Tailwind CSS", "GSAP & Three.js"],
  },
  {
    id: "api",
    label: "API Layer",
    sub: "Node / Laravel",
    icon: Server,
    detail: "Modular REST APIs with input validation, rate limiting, Stripe webhooks, clean MVC separation, and structured error handling.",
    stack: ["Node.js & Express", "Laravel MVC", "RESTful Design", "EmailJS / Webhooks"],
  },
  {
    id: "auth",
    label: "Security",
    sub: "JWT & RBAC",
    icon: ShieldCheck,
    detail: "Stateless JWT access/refresh token rotation, bcrypt hashing, role-based access gates, and hardened payment verification pipelines.",
    stack: ["JWT Rotation", "Role Policies", "Stripe Verification", "CORS & Sanitization"],
  },
  {
    id: "db",
    label: "Database",
    sub: "SQL & NoSQL",
    icon: Database,
    detail: "Normalized ACID-compliant PostgreSQL/MySQL schemas and high-throughput MongoDB aggregation pipelines tailored to real business domains.",
    stack: ["PostgreSQL", "MySQL", "MongoDB", "Eloquent / Mongoose"],
  },
  {
    id: "cloud",
    label: "Shipping",
    sub: "CI & Edge",
    icon: Cloud,
    detail: "Production deployments across Vercel, Render, Netlify, and Hostinger with SEO tuning, performance optimization, and Git workflows.",
    stack: ["Vercel / Netlify", "Git & GitHub", "SEO Optimization", "Core Web Vitals"],
  },
];

const QUOTE_TEXT =
  "Software engineering is about architecting systems that run smoothly, scale effortlessly, and create genuine value for the people who use them.";

export default function StoryChapter() {
  const sectionRef = useRef(null);
  const [activeNode, setActiveNode] = useState(PIPELINE_NODES[0]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".story-header-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-header-reveal",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".story-card-item", {
        y: 42,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-cards-grid",
          start: "top 82%",
          once: true,
        },
      });

      // Flowing pulse along the architecture pipeline SVG line
      gsap.to(".pipeline-pulse-line", {
        strokeDashoffset: -180,
        duration: 2.6,
        repeat: -1,
        ease: "none",
      });

      // Scrubbed word-by-word opacity reveal on manifesto quote
      gsap.fromTo(
        ".quote-word",
        { opacity: 0.18, y: 6 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".story-quote-block",
            start: "top 82%",
            end: "bottom 58%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative py-28 px-4 sm:px-6 lg:px-8 z-10"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Chapter Header */}
        <div className="text-center space-y-4">
          <div className="story-header-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 text-xs font-mono tracking-wide backdrop-blur-md">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>02 // Story &amp; Philosophy</span>
          </div>
          <h2 className="story-header-reveal text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.03em]">
            The Story Behind the{" "}
            <span className="text-amber-300">Developer</span>
          </h2>
          <p className="story-header-reveal text-neutral-400 max-w-2xl mx-auto text-base sm:text-lg font-light">
            Every great software product is born from deliberate craftsmanship, continuous learning,
            and a passion for building reliable solutions.
          </p>
        </div>

        {/* Story Grid with GSAP Spotlight Tilt Cards */}
        <div className="story-cards-grid grid md:grid-cols-2 gap-6 sm:gap-8">
          {STORY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <SpotlightCard
                key={idx}
                tiltStrength={4.5}
                onMouseEnter={() => playSound("hover")}
                className="story-card-item group p-8 rounded-3xl bg-neutral-900/65 backdrop-blur-xl border border-neutral-800/90 hover:border-neutral-700 transition-colors duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="p-3.5 rounded-2xl bg-neutral-800/80 border border-neutral-700/60 shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <Icon className={`w-5 h-5 ${card.iconColor}`} />
                  </div>
                  <div className="space-y-2 flex-1">
                    <span className="text-xs font-mono font-medium tracking-wider text-neutral-400 uppercase">
                      {card.chapter}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-200 transition-colors">
                      {card.subtitle}
                    </h3>
                    <p className="text-neutral-300/90 text-sm leading-relaxed font-light pt-1">
                      {card.content}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Interactive Full-Stack Architecture Pipeline */}
        <div className="p-6 sm:p-10 rounded-3xl bg-neutral-900/65 backdrop-blur-xl border border-neutral-800/90 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-400">
                Interactive System Blueprint
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">
                How I Architect Production Software
              </h3>
            </div>
            <span className="text-xs font-mono text-neutral-400">
              Click any node to inspect layer
            </span>
          </div>

          <div className="relative">
            {/* Animated SVG signal path (desktop) */}
            <svg
              aria-hidden="true"
              className="hidden md:block absolute top-1/2 -translate-y-1/2 left-8 right-8 h-6 w-[calc(100%-4rem)] pointer-events-none z-0"
              preserveAspectRatio="none"
              viewBox="0 0 1000 20"
            >
              <line
                x1="0"
                y1="10"
                x2="1000"
                y2="10"
                stroke="rgba(148,163,184,0.22)"
                strokeWidth="2"
              />
              <line
                className="pipeline-pulse-line"
                x1="0"
                y1="10"
                x2="1000"
                y2="10"
                stroke="rgba(251,191,36,0.85)"
                strokeWidth="2.5"
                strokeDasharray="60 120"
              />
            </svg>

            <div className="relative z-20 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
              {PIPELINE_NODES.map((node, i) => {
                const Icon = node.icon;
                const isActive = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setActiveNode(node);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col gap-2 ${
                      isActive
                        ? "bg-[#191c24] border-amber-400/75 shadow-lg shadow-amber-500/10 -translate-y-1"
                        : "bg-[#0d0e14] border-neutral-800 hover:border-neutral-600 hover:bg-[#13151c]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? "text-amber-300" : "text-neutral-400"
                        }`}
                      />
                      <span className="text-[10px] font-mono text-neutral-500">
                        0{i + 1}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {node.label}
                      </div>
                      <div className="text-[11px] font-mono text-neutral-400">
                        {node.sub}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Node Detail Panel */}
          <div className="p-5 sm:p-6 rounded-2xl bg-neutral-950/80 border border-neutral-800/90 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-wider text-amber-300">
                Active Layer // {activeNode.label} ({activeNode.sub})
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed font-light">
                {activeNode.detail}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0 md:max-w-xs md:justify-end">
              {activeNode.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-xl bg-neutral-900 border border-neutral-700/70 text-[11px] font-mono text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll-Scrubbed Manifesto Quote */}
        <div className="story-quote-block relative p-8 sm:p-12 rounded-3xl bg-neutral-900/55 border border-neutral-800 backdrop-blur-xl shadow-xl text-center max-w-4xl mx-auto">
          <Sparkles className="w-6 h-6 text-amber-400 mx-auto mb-5" />
          <p className="text-2xl sm:text-3xl font-light text-white italic leading-relaxed tracking-[-0.015em]">
            &ldquo;
            {QUOTE_TEXT.split(" ").map((word, idx) => (
              <span key={idx} className="quote-word inline-block mr-[0.26em]">
                {word}
              </span>
            ))}
            &rdquo;
          </p>
          <div className="mt-6 text-xs font-mono text-amber-400/90 uppercase tracking-[0.25em] font-semibold">
            — Yoonus Anees
          </div>
        </div>
      </div>
    </section>
  );
}
