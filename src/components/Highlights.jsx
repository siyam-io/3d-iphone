import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { rightImg, watchImg } from "../utils";
import { animateWithGsap } from "../utils/animations";
import VideoCarousel from "./VideoCarousel";

const Highlights = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateWithGsap("#highlights-title", { opacity: 1, y: 0 });
      animateWithGsap(".highlights-link", {
        opacity: 1,
        y: 0,
        stagger: 0.15,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="highlights"
      ref={sectionRef}
      className="w-full overflow-x-clip common-padding bg-zinc"
    >
      <div className="screen-max-width">
        <div className="mb-10 md:mb-12 w-full flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 id="highlights-title" className="section-heading">
            Get the highlights.
          </h2>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <a href="#titanium" className="link highlights-link">
              Watch the film
              <img src={watchImg} alt="" width={18} height={18} className="ml-2" />
            </a>
            <a href="#gaming" className="link highlights-link">
              Watch the event
              <img src={rightImg} alt="" width={7} height={12} className="ml-2" />
            </a>
          </div>
        </div>

        <VideoCarousel />
      </div>
    </section>
  );
};

export default Highlights;
