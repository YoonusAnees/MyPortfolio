import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFine = window.matchMedia?.("(pointer: fine)")?.matches;
    if (!isFine || prefersReducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.38, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.38, ease: "power3.out" });

    let isVisible = false;

    const onMove = (e) => {
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target;
      const cursorHost = target?.closest?.("[data-cursor]");
      const interactive = target?.closest?.("a, button, input, textarea, [role='button']");

      if (cursorHost) {
        const nextLabel = cursorHost.getAttribute("data-cursor") || "";
        setLabel(nextLabel);
        gsap.to(ring, {
          scale: nextLabel ? 2.15 : 1.5,
          duration: 0.25,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else if (interactive) {
        setLabel("");
        gsap.to(ring, {
          scale: 1.45,
          duration: 0.25,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        setLabel("");
        gsap.to(ring, {
          scale: 1,
          duration: 0.25,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const onDown = () => {
      gsap.to(ring, { scale: label ? 1.85 : 0.78, duration: 0.12, ease: "power2.out" });
    };

    const onUp = () => {
      gsap.to(ring, { scale: label ? 2.15 : 1, duration: 0.22, ease: "back.out(2)" });
    };

    const onLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, label]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer Inertia Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          label
            ? "w-11 h-11 bg-amber-400/95 border-amber-300 text-neutral-950 shadow-lg shadow-amber-500/20"
            : "w-9 h-9 border-amber-300/45 bg-amber-400/5"
        }`}
      >
        {label && (
          <span
            ref={labelRef}
            className="text-[7px] font-mono font-bold tracking-[0.14em] uppercase leading-none scale-[0.72]"
          >
            {label}
          </span>
        )}
      </div>

      {/* Inner Precision Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[91] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-300 transition-opacity duration-200 ${
          visible && !label ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
