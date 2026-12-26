import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

export default function GsapPreloader({ onComplete }) {
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      onCompleteRef.current?.();
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const counter = { val: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onCompleteRef.current?.();
        },
      });

      tl.from(".preloader-char", {
        yPercent: 115,
        opacity: 0,
        duration: 0.55,
        stagger: 0.032,
        ease: "power4.out",
      })
        .to(
          counter,
          {
            val: 100,
            duration: 0.85,
            ease: "power2.inOut",
            onUpdate: () => setPercent(Math.round(counter.val)),
          },
          0.1
        )
        .to(
          progressBarRef.current,
          {
            scaleX: 1,
            duration: 0.85,
            ease: "power2.inOut",
          },
          0.1
        )
        .to(".preloader-fade", {
          opacity: 0,
          y: -18,
          duration: 0.3,
          ease: "power2.in",
        })
        .to(container, {
          yPercent: -100,
          duration: 0.65,
          ease: "expo.inOut",
        });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  const title = "YOONUS ANEES";

  return (
    <div
      ref={containerRef}
      onClick={() => {
        if (containerRef.current) {
          gsap.killTweensOf(containerRef.current);
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 0.35,
            ease: "power3.inOut",
            onComplete: () => {
              setDone(true);
              onComplete?.();
            },
          });
        }
      }}
      className="fixed inset-0 z-[120] bg-[#07080c] flex flex-col items-center justify-center px-6 cursor-pointer select-none"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="preloader-fade flex flex-col items-center gap-6 w-full max-w-md">
        <div className="text-[11px] font-mono uppercase tracking-[0.35em] text-amber-400/80">
          Interactive Portfolio // 2026
        </div>

        <div className="overflow-hidden flex items-center justify-center">
          <div className="text-3xl sm:text-5xl font-extrabold tracking-[0.14em] text-white flex">
            {title.split("").map((char, i) => (
              <span
                key={i}
                className="preloader-char inline-block"
                style={{ minWidth: char === " " ? "0.35em" : undefined }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full space-y-2.5">
          <div className="h-[2px] w-full bg-neutral-800/80 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-amber-400 origin-left scale-x-0"
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
            <span>Initializing WebGL &amp; GSAP</span>
            <span className="text-amber-300 font-semibold tabular-nums">
              {String(percent).padStart(3, "0")}%
            </span>
          </div>
        </div>

        <div className="text-[10px] font-mono text-neutral-600 tracking-widest uppercase">
          Click anywhere to skip
        </div>
      </div>
    </div>
  );
}
