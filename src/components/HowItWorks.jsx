import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { chipImg, frameImg, frameVideo } from "../utils";
import { animateWithGsap, prefersReducedMotion } from "../utils/animations";
import SmartVideo from "./SmartVideo";

const HowItWorks = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (!prefersReducedMotion()) {
        gsap.from("#chip-icon", {
          scrollTrigger: {
            trigger: "#chip-icon",
            start: "top 85%",
            once: true,
          },
          opacity: 0,
          scale: 1.5,
          duration: 1.2,
          ease: "power3.out",
        });
      }

      animateWithGsap(".g_fadeIn", {
        opacity: 1,
        y: 0,
        stagger: 0.12,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="gaming"
      ref={sectionRef}
      className="common-padding bg-black overflow-x-clip"
    >
      <div className="screen-max-width">
        <div id="chip-icon" className="flex-center w-full my-10 md:my-16">
          <img
            src={chipImg}
            alt="Apple A17 Pro chip"
            width={180}
            height={180}
            loading="lazy"
            decoding="async"
            className="w-32 h-32 sm:w-44 sm:h-44 object-contain"
          />
        </div>

        <div className="flex flex-col items-center">
          <h2 className="hiw-title">
            A17 Pro chip.
            <br />A monster win for gaming.
          </h2>

          <p className="hiw-subtitle">
            It&apos;s here. The biggest redesign in the history of Apple GPUs.
          </p>
        </div>

        {/* Responsive hardware bezel + inset video that stays aligned on every breakpoint */}
        <div className="mt-8 md:mt-16 mb-12 md:mb-16">
          <div className="relative mx-auto w-full max-w-[960px]">
            <div className="relative w-full">
              <img
                src={frameImg}
                alt="iPhone 15 Pro landscape hardware frame"
                loading="lazy"
                decoding="async"
                className="relative z-10 w-full h-auto block select-none pointer-events-none"
              />
              <div className="absolute inset-[3.4%_2.3%] rounded-[6.5%] overflow-hidden bg-black">
                <SmartVideo
                  src={frameVideo}
                  loop
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
            </div>
          </div>
          <p className="text-gray font-medium text-sm sm:text-base text-center mt-4">
            Honkai: Star Rail
          </p>
        </div>

        <div className="hiw-text-container">
          <div className="flex flex-1 justify-center flex-col gap-6">
            <p className="hiw-text g_fadeIn">
              A17 Pro is an entirely new class of iPhone chip that delivers our{" "}
              <span className="text-white">best graphic performance by far</span>.
            </p>

            <p className="hiw-text g_fadeIn">
              Mobile{" "}
              <span className="text-white">
                games will look and feel so immersive
              </span>
              , with incredibly detailed environments and characters.
            </p>
          </div>

          <div className="flex-1 flex justify-center flex-col g_fadeIn">
            <p className="hiw-text">New</p>
            <p className="hiw-bigtext">Pro-class GPU</p>
            <p className="hiw-text">with 6 cores</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
