import React, { useEffect, useRef } from "react";
import { Terminal, ArrowUp } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { playSound } from "../../utils/speechVoice";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

export default function Footer() {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmark,
        { xPercent: -6, opacity: 0.35 },
        {
          xPercent: 4,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.8,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    playSound("click");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-10 border-t border-neutral-800/80 bg-[#08090d] pt-14 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Kinetic GSAP Display Wordmark */}
      <div className="max-w-7xl mx-auto mb-10 overflow-hidden select-none" aria-hidden="true">
        <div
          ref={wordmarkRef}
          className="text-[11vw] lg:text-[8.5rem] font-black leading-[0.88] tracking-[-0.04em] text-transparent whitespace-nowrap text-center will-change-transform"
          style={{ WebkitTextStroke: "1px rgba(251, 191, 36, 0.18)" }}
        >
          YOONUS ANEES
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-t border-neutral-800/70 pt-8">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <div className="p-1.5 rounded-lg bg-neutral-800 text-amber-400">
              <Terminal size={15} />
            </div>
            <span className="text-base font-bold text-white">Yoonus Anees</span>
          </div>
          <p className="text-xs text-neutral-400">
            Full-Stack Software Engineer • Web Application Architect
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Available for New Projects &amp; Roles</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-neutral-400">
          <span>© {new Date().getFullYear()} Yoonus Anees.</span>
          <MagneticButton strength={0.3}>
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="TOP"
              className="p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-300 border border-neutral-700/80 transition-colors cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp size={15} />
            </button>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
