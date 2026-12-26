import React, { useRef, useEffect } from "react";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

export default function MagneticButton({
  children,
  strength = 0.28,
  innerStrength = 0.14,
  className = "",
}) {
  const wrapperRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const el = wrapperRef.current;
    const inner = innerRef.current;
    if (!el || prefersReducedMotion()) return;

    const isFinePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    if (!isFinePointer) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    const ixTo = inner
      ? gsap.quickTo(inner, "x", { duration: 0.45, ease: "power3.out" })
      : null;
    const iyTo = inner
      ? gsap.quickTo(inner, "y", { duration: 0.45, ease: "power3.out" })
      : null;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
      if (ixTo && iyTo) {
        ixTo(relX * innerStrength);
        iyTo(relY * innerStrength);
      }
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
      if (ixTo && iyTo) {
        ixTo(0);
        iyTo(0);
      }
    };

    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);

    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [strength, innerStrength]);

  return (
    <div ref={wrapperRef} className={`inline-flex ${className}`}>
      <div ref={innerRef} className="inline-flex w-full h-full items-center justify-center">
        {children}
      </div>
    </div>
  );
}
