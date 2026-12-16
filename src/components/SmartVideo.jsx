import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { prefersReducedMotion } from "../utils/animations";

/**
 * Viewport-aware lazy video player.
 * - Does NOT fetch video bytes until the element enters the preload margin.
 * - Automatically plays when visible and pauses when scrolled out of view.
 * - Respects prefers-reduced-motion.
 */
const SmartVideo = forwardRef(function SmartVideo(
  {
    src,
    className = "",
    loop = false,
    eager = false,
    rootMargin = "250px 0px",
    threshold = 0.2,
    autoPlayInView = true,
    ...rest
  },
  forwardedRef
) {
  const internalRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(eager);

  useImperativeHandle(forwardedRef, () => internalRef.current);

  useEffect(() => {
    const el = internalRef.current;
    if (!el || eager) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin }
    );

    loadObserver.observe(el);
    return () => loadObserver.disconnect();
  }, [eager, rootMargin]);

  useEffect(() => {
    const el = internalRef.current;
    if (!el || !shouldLoad || !autoPlayInView) return;
    if (prefersReducedMotion()) return;

    const playObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold }
    );

    playObserver.observe(el);
    return () => playObserver.disconnect();
  }, [shouldLoad, autoPlayInView, threshold]);

  return (
    <video
      ref={internalRef}
      src={shouldLoad ? src : undefined}
      muted
      playsInline
      loop={loop}
      preload={eager ? "auto" : "metadata"}
      className={className}
      {...rest}
    />
  );
});

export default SmartVideo;
