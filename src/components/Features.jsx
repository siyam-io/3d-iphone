import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { animateWithGsap } from "../utils/animations";
import { explore1Img, explore2Img, exploreVideo } from "../utils";
import SmartVideo from "./SmartVideo";

const Features = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateWithGsap("#features-title", { y: 0, opacity: 1 });
      animateWithGsap(
        ".g_grow",
        { scale: 1, opacity: 1, ease: "power2.out", duration: 1.1 },
        { start: "top 85%" }
      );
      animateWithGsap(".g_text", { y: 0, opacity: 1, stagger: 0.15 });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="titanium"
      ref={sectionRef}
      className="w-full common-padding bg-zinc relative overflow-x-clip"
    >
      <div className="screen-max-width">
        <div className="mb-10 md:mb-14 w-full">
          <h2 id="features-title" className="section-heading">
            Explore the full story.
          </h2>
        </div>

        <div className="flex flex-col justify-center items-center">
          <div className="w-full mt-8 mb-12 md:mt-20 md:mb-16 md:pl-16 lg:pl-24">
            <h3 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight leading-tight">
              iPhone.
            </h3>
            <h3 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight leading-tight text-white/95">
              Forged in titanium.
            </h3>
          </div>

          <div className="w-full flex flex-col gap-5">
            <div className="relative w-full aspect-[16/9] max-h-[540px] rounded-3xl overflow-hidden bg-black">
              <SmartVideo
                src={exploreVideo}
                loop
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            </div>

            <div className="feature-video-container">
              <div className="overflow-hidden rounded-3xl aspect-[4/3] sm:aspect-[16/11] bg-black">
                <img
                  src={explore1Img}
                  alt="Aerospace-grade titanium finish macro detail"
                  loading="lazy"
                  decoding="async"
                  className="feature-video g_grow"
                />
              </div>
              <div className="overflow-hidden rounded-3xl aspect-[4/3] sm:aspect-[16/11] bg-black">
                <img
                  src={explore2Img}
                  alt="Brushed titanium frame edge detail"
                  loading="lazy"
                  decoding="async"
                  className="feature-video g_grow"
                />
              </div>
            </div>

            <div className="feature-text-container">
              <div className="flex-1">
                <p className="feature-text g_text">
                  iPhone 15 Pro is{" "}
                  <span className="text-white">
                    the first iPhone to feature an aerospace-grade titanium design
                  </span>
                  , using the same alloy that spacecraft use for missions to Mars.
                </p>
              </div>

              <div className="flex-1">
                <p className="feature-text g_text">
                  Titanium has one of the best strength-to-weight ratios of any metal,
                  making these our{" "}
                  <span className="text-white">lightest Pro models ever.</span> You&apos;ll
                  notice the difference the moment you pick one up.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
