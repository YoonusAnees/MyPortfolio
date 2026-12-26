import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, Flip);

export const EASE = {
  smooth: "power3.out",
  cinematic: "power4.out",
  snappy: "expo.out",
  inOut: "power3.inOut",
  elastic: "elastic.out(1, 0.55)",
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

export { gsap, ScrollTrigger, Flip };
