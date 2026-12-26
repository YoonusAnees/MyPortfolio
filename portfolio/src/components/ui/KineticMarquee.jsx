import React, { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../utils/gsapSetup";

const ITEMS = [
  "FULL-STACK ARCHITECTURE",
  "REACT & NEXT.JS",
  "NODE.JS & EXPRESS",
  "LARAVEL & PHP",
  "POSTGRESQL & MONGODB",
  "GSAP CHOREOGRAPHY",
  "THREE.JS WEBGL",
  "ENTERPRISE SYSTEMS",
];

export default function KineticMarquee() {
  const sectionRef = useRef(null);
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const track1 = track1Ref.current;
    const track2 = track2Ref.current;
    if (!section || !track1 || !track2) return;

    const ctx = gsap.context(() => {
      const tween1 = gsap.to(track1, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      gsap.set(track2, { xPercent: -50 });
      const tween2 = gsap.to(track2, {
        xPercent: 0,
        duration: 34,
        ease: "none",
        repeat: -1,
      });

      const skewTo1 = gsap.quickTo(track1, "skewX", { duration: 0.35, ease: "power2.out" });
      const skewTo2 = gsap.quickTo(track2, "skewX", { duration: 0.35, ease: "power2.out" });

      let resetTimer;
      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const clampedSkew = Math.max(-8, Math.min(8, velocity / 400));
          const boost = Math.min(4, Math.abs(velocity) / 600);
          const dir = self.direction >= 0 ? 1 : -1;

          skewTo1(-clampedSkew * 0.65);
          skewTo2(clampedSkew * 0.65);

          gsap.to([tween1, tween2], {
            timeScale: dir * (1 + boost),
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });

          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            skewTo1(0);
            skewTo2(0);
            gsap.to([tween1, tween2], {
              timeScale: 1,
              duration: 0.8,
              ease: "power3.out",
              overwrite: "auto",
            });
          }, 120);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderTrackItems = (accent = false) => (
    <>
      {ITEMS.map((item, idx) => (
        <span
          key={idx}
          className="inline-flex items-center gap-6 sm:gap-10 px-4 sm:px-6 whitespace-nowrap"
        >
          <span
            className={`text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
              accent
                ? "text-transparent"
                : idx % 2 === 0
                ? "text-white/90"
                : "text-amber-300/85"
            }`}
            style={
              accent
                ? {
                    WebkitTextStroke: "1px rgba(226, 232, 240, 0.28)",
                  }
                : undefined
            }
          >
            {item}
          </span>
          <span className="w-2 h-2 rounded-full bg-amber-400/60 shrink-0" />
        </span>
      ))}
    </>
  );

  return (
    <div
      ref={sectionRef}
      className="relative z-10 py-10 sm:py-14 border-y border-neutral-800/70 bg-neutral-950/50 backdrop-blur-sm overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Left/Right soft fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#0b0c10] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#0b0c10] to-transparent z-10" />

      <div className="space-y-4 sm:space-y-5">
        <div ref={track1Ref} className="flex w-max will-change-transform">
          <div className="flex items-center">{renderTrackItems(false)}</div>
          <div className="flex items-center">{renderTrackItems(false)}</div>
        </div>
        <div ref={track2Ref} className="flex w-max will-change-transform">
          <div className="flex items-center">{renderTrackItems(true)}</div>
          <div className="flex items-center">{renderTrackItems(true)}</div>
        </div>
      </div>
    </div>
  );
}
