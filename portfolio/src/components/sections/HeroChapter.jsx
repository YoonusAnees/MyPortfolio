import React, { useEffect, useRef, useState } from "react";
import { Sparkles, Terminal, ArrowDown, FileText, Code } from "lucide-react";
import Avatar3D from "../3d/Avatar3D";
import MagneticButton from "../ui/MagneticButton";
import SpotlightCard from "../ui/SpotlightCard";
import cvPdf from "../../assets/Professional CV Resume Yoonus Anees.pdf";
import { playSound } from "../../utils/speechVoice";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

const TERMINAL_PHRASES = [
  'console.log("Hello, world");',
  "build({ speed: 'fast', ui: 'fluid' });",
  "deploy('scalable-enterprise-apps');",
  "craft({ motion: 'GSAP', stage: '3D' });",
];

export default function HeroChapter({ mousePos, onNavigate, ready = true }) {
  const sectionRef = useRef(null);
  const scrambleRef = useRef(null);
  const counterProjectsRef = useRef(null);
  const counterCommitmentRef = useRef(null);
  const [phraseIdx, setPhraseIdx] = useState(0);

  // Trigger entrance timeline once preloader lifts
  useEffect(() => {
    if (!ready) return;
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion()) {
      if (counterProjectsRef.current) counterProjectsRef.current.textContent = "16+";
      if (counterCommitmentRef.current) counterCommitmentRef.current.textContent = "100%";
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-stagger", {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
      })
        .from(
          ".hero-title-word",
          {
            yPercent: 115,
            rotation: 2,
            opacity: 0,
            duration: 0.85,
            stagger: 0.09,
          },
          0.08
        )
        .from(
          ".hero-avatar-stage",
          {
            scale: 0.9,
            y: 32,
            opacity: 0,
            duration: 0.95,
            ease: "expo.out",
          },
          0.18
        );

      // Animated counters
      const pCount = { val: 0 };
      gsap.to(pCount, {
        val: 16,
        duration: 1.4,
        delay: 0.35,
        ease: "power3.out",
        onUpdate: () => {
          if (counterProjectsRef.current) {
            counterProjectsRef.current.textContent = `${Math.round(pCount.val)}+`;
          }
        },
      });

      const cCount = { val: 0 };
      gsap.to(cCount, {
        val: 100,
        duration: 1.6,
        delay: 0.45,
        ease: "power3.out",
        onUpdate: () => {
          if (counterCommitmentRef.current) {
            counterCommitmentRef.current.textContent = `${Math.round(cCount.val)}%`;
          }
        },
      });

      // Scroll-linked parallax depth between text and 3D avatar
      gsap.to(".hero-copy-parallax", {
        yPercent: -14,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-avatar-parallax", {
        yPercent: 10,
        scale: 0.94,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // ScrambleText effect cycling terminal phrases
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const el = scrambleRef.current;
    if (!el) return;

    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % TERMINAL_PHRASES.length);
    }, 3600);

    return () => clearInterval(timer);
  }, [ready]);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const el = scrambleRef.current;
    if (!el) return;

    gsap.to(el, {
      duration: 0.9,
      scrambleText: {
        text: TERMINAL_PHRASES[phraseIdx],
        chars: "01{}[]()<>=;:/_abcdefghijklmnopqrstuvwxyz",
        revealDelay: 0.15,
        speed: 0.45,
      },
      ease: "none",
    });
  }, [phraseIdx, ready]);

  const triggerNextPhrase = () => {
    playSound("hover");
    setPhraseIdx((prev) => (prev + 1) % TERMINAL_PHRASES.length);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-22 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Column */}
        <div className="hero-copy-parallax lg:col-span-7 space-y-6 text-left will-change-transform">
          {/* Chapter label */}
          <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 text-xs font-mono tracking-wide backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>01 // Introduction &amp; Overview</span>
          </div>

          {/* Interactive Scramble Terminal Line */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={triggerNextPhrase}
              data-cursor="CYCLE"
              className="hero-stagger group text-sm sm:text-base font-mono text-amber-400/95 font-medium tracking-wide flex items-center gap-2 hover:text-amber-300 transition-colors cursor-pointer"
              title="Click to cycle terminal snippet"
            >
              <Terminal className="w-4 h-4 shrink-0" />
              <span ref={scrambleRef}>{TERMINAL_PHRASES[0]}</span>
              <span className="inline-block w-2 h-4 bg-amber-400/80 animate-pulse" />
            </button>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.035em] text-white leading-[1.04]">
              <span className="block overflow-hidden">
                <span className="hero-title-word inline-block">Hi,</span>{" "}
                <span className="hero-title-word inline-block">I&apos;m</span>{" "}
                <span className="hero-title-word inline-block text-amber-300">
                  Yoonus
                </span>
              </span>
            </h1>

            <p className="hero-stagger text-2xl sm:text-3xl text-neutral-300 font-light tracking-[-0.015em]">
              Software Engineer &amp;{" "}
              <span className="font-semibold text-white">
                Full-Stack Developer
              </span>
            </p>
          </div>

          <p className="hero-stagger text-base sm:text-lg text-neutral-300/90 max-w-2xl leading-relaxed font-light">
            I build responsive, scalable web applications and enterprise systems.
            With a focus on clean architecture, kinetic motion, and interactive 3D experiences,
            I turn complex software challenges into memorable digital products.
          </p>

          {/* Animated Metrics */}
          <div className="hero-stagger grid grid-cols-3 gap-3 sm:gap-4 pt-2 max-w-lg">
            <SpotlightCard
              tiltStrength={6}
              className="p-4 rounded-2xl bg-neutral-900/70 border border-neutral-800 backdrop-blur-md"
            >
              <div
                ref={counterProjectsRef}
                className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums"
              >
                0+
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-400 mt-0.5">
                Projects Delivered
              </div>
            </SpotlightCard>

            <SpotlightCard
              tiltStrength={6}
              className="p-4 rounded-2xl bg-neutral-900/70 border border-neutral-800 backdrop-blur-md"
            >
              <div className="text-xl sm:text-2xl font-bold text-amber-300 font-mono leading-tight">
                Full-Stack
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-400 mt-1">
                MERN / Laravel
              </div>
            </SpotlightCard>

            <SpotlightCard
              tiltStrength={6}
              className="p-4 rounded-2xl bg-neutral-900/70 border border-neutral-800 backdrop-blur-md"
            >
              <div
                ref={counterCommitmentRef}
                className="text-2xl sm:text-3xl font-bold text-neutral-100 font-mono tabular-nums"
              >
                0%
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-400 mt-0.5">
                Client Commitment
              </div>
            </SpotlightCard>
          </div>

          {/* Magnetic CTAs */}
          <div className="hero-stagger flex flex-wrap gap-3.5 pt-4">
            <MagneticButton strength={0.25}>
              <button
                type="button"
                onClick={() => {
                  playSound("click");
                  onNavigate("projects");
                }}
                data-cursor="OPEN"
                className="group px-7 py-3.5 rounded-2xl font-semibold text-neutral-950 bg-neutral-100 hover:bg-white transition-colors duration-300 shadow-lg flex items-center gap-2.5 cursor-pointer"
              >
                <span>Explore Projects</span>
                <Sparkles className="w-4 h-4 text-amber-600 group-hover:rotate-12 transition-transform" />
              </button>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <button
                type="button"
                onClick={() => {
                  playSound("click");
                  onNavigate("story");
                }}
                className="group px-6 py-3.5 rounded-2xl font-semibold text-neutral-200 bg-neutral-900/80 border border-neutral-700/80 hover:border-neutral-500 hover:text-white transition-colors duration-300 backdrop-blur-md flex items-center gap-2 cursor-pointer"
              >
                <Code className="w-4 h-4 text-amber-400" />
                <span>My Story</span>
              </button>
            </MagneticButton>

            <MagneticButton strength={0.2}>
              <a
                href={cvPdf}
                download="Yoonus_Anees_CV.pdf"
                onClick={() => playSound("click")}
                className="group px-6 py-3.5 rounded-2xl font-semibold text-neutral-300 bg-neutral-900/80 border border-neutral-800 hover:border-neutral-600 hover:text-white transition-colors duration-300 backdrop-blur-md flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-neutral-400 group-hover:scale-110 transition-transform" />
                <span>Resume PDF</span>
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Right Column: Interactive 3D Developer Stage */}
        <div className="hero-avatar-parallax lg:col-span-5 flex flex-col items-center justify-center will-change-transform">
          <SpotlightCard
            tiltStrength={4}
            spotlightColor="rgba(245, 158, 11, 0.09)"
            className="hero-avatar-stage p-4 rounded-3xl bg-neutral-900/55 backdrop-blur-2xl border border-neutral-800 shadow-2xl"
          >
            <Avatar3D mousePos={mousePos} />
          </SpotlightCard>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => {
          playSound("click");
          onNavigate("story");
        }}
        data-cursor="SCROLL"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group z-20 text-neutral-400 hover:text-white transition-colors"
      >
        <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-neutral-500 group-hover:text-amber-300 transition-colors">
          Scroll to Explore
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-amber-400/80" />
      </button>
    </section>
  );
}
