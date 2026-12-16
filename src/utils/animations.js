import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const animateWithGsap = (target, animationProps, scrollProps = {}) => {
  if (prefersReducedMotion()) {
    gsap.set(target, { opacity: 1, y: 0, x: 0, scale: 1 });
    return;
  }

  gsap.to(target, {
    duration: 0.9,
    ease: "power3.out",
    ...animationProps,
    scrollTrigger: {
      trigger: target,
      start: "top 86%",
      once: true,
      ...scrollProps,
    },
  });
};
