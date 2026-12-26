import React, { useRef, useEffect } from "react";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

export default function SpotlightCard({
  children,
  className = "",
  tiltStrength = 5,
  spotlightColor = "rgba(245, 158, 11, 0.12)",
  onClick,
  onMouseEnter,
  cursorLabel,
  ...rest
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    const glare = glareRef.current;
    if (!el || prefersReducedMotion()) return;

    const isFinePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    if (!isFinePointer) return;

    const rxTo = gsap.quickTo(el, "rotationX", { duration: 0.45, ease: "power3.out" });
    const ryTo = gsap.quickTo(el, "rotationY", { duration: 0.45, ease: "power3.out" });
    const gxTo = glare ? gsap.quickTo(glare, "opacity", { duration: 0.35, ease: "power2.out" }) : null;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;

      ryTo(px * tiltStrength * 2);
      rxTo(-py * tiltStrength * 2);

      if (glare) {
        glare.style.background = `radial-gradient(420px circle at ${x}px ${y}px, ${spotlightColor}, transparent 62%)`;
        gxTo(1);
      }
    };

    const handleLeave = () => {
      rxTo(0);
      ryTo(0);
      if (gxTo) gxTo(0);
    };

    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);

    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [tiltStrength, spotlightColor]);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      data-cursor={cursorLabel || undefined}
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
      className={`relative overflow-hidden will-change-transform ${className}`}
      {...rest}
    >
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
