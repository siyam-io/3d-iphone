import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { models, sizes } from "../constants";
import { animateWithGsap } from "../utils/animations";

const ModelCanvas = lazy(() => import("./ModelCanvas"));

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex-center flex-col gap-3 px-6 text-center">
          <p className="text-white/90 text-lg font-medium">
            Interactive 3D view unavailable on this device.
          </p>
          <p className="text-gray text-sm max-w-sm">
            WebGL hardware acceleration is disabled or unsupported in this browser.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const StageFallback = () => (
  <div className="w-full h-full flex-center flex-col gap-3">
    <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white animate-spin" />
    <p className="text-xs tracking-wider uppercase text-gray">Loading 3D iPhone…</p>
  </div>
);

const Model = () => {
  const sectionRef = useRef(null);
  const [size, setSize] = useState("small");
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  // Defer downloading Three.js + scene.glb until user approaches this section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mountObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount3D(true);
          mountObserver.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.02 }
    );

    mountObserver.observe(el);
    visibilityObserver.observe(el);

    return () => {
      mountObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      animateWithGsap("#model-heading", { y: 0, opacity: 1 });
    },
    { scope: sectionRef }
  );

  const activeSizeObj = sizes.find((s) => s.value === size) || sizes[0];

  return (
    <section
      id="design"
      ref={sectionRef}
      className="common-padding bg-black relative overflow-x-clip"
    >
      <div className="screen-max-width">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <h2 id="model-heading" className="section-heading">
            Take a closer look.
          </h2>
          <p className="text-sm text-gray md:text-right">
            Drag to rotate 360° · Compare finishes &amp; sizes
          </p>
        </div>

        <div className="flex flex-col items-center">
          {/* Strictly contained 3D stage — never overlaps or disrupts page scroll */}
          <div className="relative w-full h-[54vh] sm:h-[64vh] md:h-[72vh] min-h-[380px] max-h-[700px] rounded-3xl overflow-hidden border border-white/[0.08] bg-[radial-gradient(ellipse_at_center,_rgba(40,42,48,0.45)_0%,_rgba(10,10,12,0.95)_65%,_#000_100%)]">
            <WebGLErrorBoundary>
              {shouldMount3D ? (
                <Suspense fallback={<StageFallback />}>
                  <ModelCanvas
                    item={selectedModel}
                    size={size}
                    isInView={isInView}
                    resetSignal={resetSignal}
                  />
                </Suspense>
              ) : (
                <StageFallback />
              )}
            </WebGLErrorBoundary>

            {/* Subtle top-left active spec pill */}
            <div className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10">
              <span
                className="w-2.5 h-2.5 rounded-full border border-white/30"
                style={{ backgroundColor: selectedModel.color[0] }}
              />
              <span className="text-xs font-medium text-white/90">
                {activeSizeObj.name} · {activeSizeObj.label}
              </span>
            </div>

            {/* Reset camera button */}
            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              aria-label="Reset 3D view"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 px-3 py-1.5 rounded-full text-xs font-medium text-white/80 hover:text-white bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/10 transition-colors"
            >
              Reset View
            </button>
          </div>

          {/* Controls */}
          <div className="mx-auto w-full mt-6">
            <p className="text-sm font-medium text-white/90 text-center mb-4">
              {selectedModel.title} — {activeSizeObj.label}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <ul
                className="color-container gap-3"
                role="radiogroup"
                aria-label="Choose iPhone titanium finish"
              >
                {models.map((item) => {
                  const isActive = selectedModel.id === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        aria-label={item.title}
                        title={item.title}
                        onClick={() => setSelectedModel(item)}
                        className={`w-7 h-7 rounded-full transition-transform duration-200 flex-center ${
                          isActive
                            ? "ring-2 ring-blue ring-offset-2 ring-offset-black scale-110"
                            : "hover:scale-105 opacity-85 hover:opacity-100"
                        }`}
                        style={{ backgroundColor: item.color[0] }}
                      />
                    </li>
                  );
                })}
              </ul>

              <div
                className="size-btn-container"
                role="radiogroup"
                aria-label="Choose display size"
              >
                {sizes.map(({ label, value, name }) => {
                  const isActive = size === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      aria-label={`${name} ${label}`}
                      onClick={() => setSize(value)}
                      className={`size-btn ${
                        isActive
                          ? "bg-white text-black shadow-sm"
                          : "bg-transparent text-white/80 hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Model;
