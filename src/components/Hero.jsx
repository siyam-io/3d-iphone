import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroVideo, smallHeroVideo } from "../utils";
import { prefersReducedMotion } from "../utils/animations";
import SmartVideo from "./SmartVideo";

const Hero = () => {
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 759px)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 759px)");
    const handleChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(["#hero-title", "#hero-cta"], { opacity: 1, y: 0 });
        return;
      }
      gsap.to("#hero-title", {
        opacity: 1,
        duration: 0.9,
        delay: 0.25,
        ease: "power3.out",
      });
      gsap.to("#hero-cta", {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: 0.45,
        ease: "power3.out",
      });
    },
    { scope: sectionRef }
  );

  const videoSrc = isMobile ? smallHeroVideo : heroVideo;

  return (
    <section
      ref={sectionRef}
      className="w-full nav-height bg-black relative flex flex-col justify-between py-10 sm:py-14 px-5"
    >
      <div className="flex-1 w-full flex-center flex-col screen-max-width">
        <h1 id="hero-title" className="hero-title mb-6 sm:mb-8">
          iPhone 15 Pro
        </h1>
        <div className="w-full max-w-[1040px] flex-center">
          <SmartVideo
            key={videoSrc}
            src={videoSrc}
            eager
            loop
            className="w-full max-h-[56dvh] object-contain pointer-events-none"
          />
        </div>
      </div>

      <div
        id="hero-cta"
        className="flex flex-col items-center gap-3 opacity-0 translate-y-6 mt-6"
      >
        <a href="#design" className="btn">
          Buy
        </a>
        <p className="font-normal text-base sm:text-lg text-gray-200">
          From $199/month or $999
        </p>
      </div>
    </section>
  );
};

export default Hero;
