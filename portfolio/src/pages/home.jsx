import React, { useState, useEffect, useCallback } from "react";
import Scene3D from "../components/3d/Scene3D";
import Navbar from "../components/ui/Navbar";
import StoryHUD from "../components/ui/StoryHUD";
import GsapPreloader from "../components/ui/GsapPreloader";
import CustomCursor from "../components/ui/CustomCursor";
import KineticMarquee from "../components/ui/KineticMarquee";
import HeroChapter from "../components/sections/HeroChapter";
import StoryChapter from "../components/sections/StoryChapter";
import SkillsChapter from "../components/sections/SkillsChapter";
import ProjectsChapter from "../components/sections/ProjectsChapter";
import TimelineChapter from "../components/sections/TimelineChapter";
import ContactChapter from "../components/sections/ContactChapter";
import Footer from "../components/ui/Footer";
import { ScrollTrigger } from "../utils/gsapSetup";

const CHAPTERS = [
  { id: "hero", title: "Introduction" },
  { id: "story", title: "Story & Mindset" },
  { id: "skills", title: "Skills & Stack" },
  { id: "projects", title: "Projects" },
  { id: "timeline", title: "Milestones" },
  { id: "contact", title: "Contact" },
];

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeChapter, setActiveChapter] = useState(0);
  const [ready, setReady] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
    setTimeout(() => ScrollTrigger.refresh(), 100);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? currentScrollY / docHeight : 0;

      setScrollY(currentScrollY);
      setScrollProgress(progress);

      const scrollMiddle = currentScrollY + window.innerHeight * 0.35;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= scrollMiddle) {
          setActiveChapter(i);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0b0c10] text-[#e2e8f0] selection:bg-amber-400/30 selection:text-amber-100 overflow-x-clip">
      {/* Cinematic GSAP Entrance Preloader */}
      <GsapPreloader onComplete={handlePreloaderComplete} />

      {/* Custom Inertia Cursor (Desktop fine pointer only) */}
      <CustomCursor />

      {/* Live 3D WebGL Background Scene */}
      <Scene3D scrollProgress={scrollProgress} mousePos={mousePos} />

      {/* Subtle Warm Ambient Lighting Orbs */}
      <div className="fixed top-1/4 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-1/4 right-10 w-96 h-96 bg-slate-500/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Top Progress Rail + Chapter Dots + Audio Control */}
      <StoryHUD
        scrollProgress={scrollProgress}
        activeChapter={activeChapter}
        chapters={CHAPTERS}
        onJumpToChapter={scrollToSection}
      />

      {/* Navigation Header */}
      <Navbar
        activeSection={CHAPTERS[activeChapter]?.id || "hero"}
        onNavigate={scrollToSection}
        scrollY={scrollY}
      />

      {/* Chapters */}
      <main className="relative z-10">
        <HeroChapter mousePos={mousePos} onNavigate={scrollToSection} ready={ready} />
        <KineticMarquee />
        <StoryChapter />
        <SkillsChapter />
        <ProjectsChapter />
        <TimelineChapter />
        <ContactChapter />
      </main>

      <Footer />
    </div>
  );
}
