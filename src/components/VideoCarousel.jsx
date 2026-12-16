import { useCallback, useEffect, useRef, useState } from "react";
import { highlightsSlides } from "../constants";
import { pauseImg, playImg, replayImg } from "../utils";
import { prefersReducedMotion } from "../utils/animations";

const VideoCarousel = () => {
  const containerRef = useRef(null);
  const videoRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);
  const [loadedSlides, setLoadedSlides] = useState(() => new Set());

  // Observe carousel viewport visibility — only download & play when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLoadedSlides((prev) => {
            const next = new Set(prev);
            next.add(0);
            next.add(1);
            return next;
          });
          loadObserver.disconnect();
        }
      },
      { rootMargin: "250px 0px" }
    );

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setInView(visible);
        if (visible && !prefersReducedMotion()) {
          setIsPlaying(true);
        } else if (!visible) {
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    loadObserver.observe(el);
    viewObserver.observe(el);
    return () => {
      loadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  // Preload active slide + next slide lazily as user advances
  useEffect(() => {
    if (loadedSlides.size === 0) return;
    setLoadedSlides((prev) => {
      const nextIndex = (activeIndex + 1) % highlightsSlides.length;
      if (prev.has(activeIndex) && prev.has(nextIndex)) return prev;
      const next = new Set(prev);
      next.add(activeIndex);
      next.add(nextIndex);
      return next;
    });
  }, [activeIndex, loadedSlides.size]);

  // Sync HTML5 video play/pause cleanly with zero GSAP ticker leaks
  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === activeIndex && isPlaying && inView && !isCompleted) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
        if (idx !== activeIndex && vid.currentTime > 0) {
          vid.currentTime = 0;
        }
      }
    });
  }, [activeIndex, isPlaying, inView, isCompleted, loadedSlides]);

  const handleSelectSlide = useCallback((idx) => {
    setLoadedSlides((prev) => {
      const next = new Set(prev);
      next.add(idx);
      next.add((idx + 1) % highlightsSlides.length);
      return next;
    });
    const vid = videoRefs.current[idx];
    if (vid) vid.currentTime = 0;
    setActiveIndex(idx);
    setProgress(0);
    setIsCompleted(false);
    setIsPlaying(true);
  }, []);

  const handleEnded = useCallback((idx) => {
    if (idx < highlightsSlides.length - 1) {
      setActiveIndex(idx + 1);
      setProgress(0);
    } else {
      setProgress(100);
      setIsCompleted(true);
      setIsPlaying(false);
    }
  }, []);

  const handleTimeUpdate = useCallback((idx, e) => {
    if (idx !== activeIndex) return;
    const vid = e.currentTarget;
    const duration = vid.duration || highlightsSlides[idx].videoDuration;
    if (duration > 0) {
      setProgress(Math.min(100, (vid.currentTime / duration) * 100));
    }
  }, [activeIndex]);

  const handleTogglePlay = () => {
    if (isCompleted) {
      handleSelectSlide(0);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <div ref={containerRef} className="w-full">
      {/* Viewport slider */}
      <div className="overflow-hidden rounded-3xl">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {highlightsSlides.map((slide, idx) => {
            const shouldLoad = loadedSlides.has(idx);
            return (
              <div
                key={slide.id}
                className="w-full flex-shrink-0 relative aspect-[16/10] sm:aspect-[16/9] max-h-[68vh] bg-black rounded-3xl overflow-hidden"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={shouldLoad ? slide.video : undefined}
                  muted
                  playsInline
                  preload={idx === activeIndex ? "auto" : "metadata"}
                  onEnded={() => handleEnded(idx)}
                  onTimeUpdate={(e) => handleTimeUpdate(idx, e)}
                  className="w-full h-full object-cover object-center pointer-events-none"
                />

                {/* Top gradient for legible Apple typography */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

                <div className="absolute top-6 left-6 sm:top-10 sm:left-10 z-10 max-w-lg pr-6">
                  {slide.textLists.map((text) => (
                    <p
                      key={text}
                      className="text-lg sm:text-2xl md:text-3xl font-semibold tracking-tight text-white leading-snug"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls: clickable progress pills + play/pause/replay */}
      <div className="relative flex-center mt-8">
        <div
          className="flex-center gap-3 py-4 px-6 bg-gray-300/90 backdrop-blur-md border border-white/10 rounded-full"
          role="tablist"
          aria-label="Highlight slides"
        >
          {highlightsSlides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to highlight ${idx + 1}: ${slide.textLists[0]}`}
                onClick={() => handleSelectSlide(idx)}
                className={`relative h-2.5 rounded-full bg-white/30 overflow-hidden transition-all duration-300 ${
                  isActive ? "w-12 sm:w-14" : "w-2.5 hover:bg-white/60"
                }`}
              >
                {isActive && (
                  <span
                    className="absolute inset-y-0 left-0 bg-white rounded-full transition-[width] duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isCompleted ? "Replay highlights" : isPlaying ? "Pause video" : "Play video"}
          className="control-btn"
        >
          <img
            src={isCompleted ? replayImg : !isPlaying ? playImg : pauseImg}
            alt=""
            width={18}
            height={18}
          />
        </button>
      </div>
    </div>
  );
};

export default VideoCarousel;
