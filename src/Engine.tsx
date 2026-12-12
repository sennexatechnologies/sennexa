import { useEffect, useRef } from "react";
import { asset } from "./business";

export function Engine() {
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = frame.current;
    const artwork = layer.current;
    if (!host || !artwork || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let pending = false;
    let disposed = false;
    let scene: { setActive: (active: boolean) => void; dispose: () => void } | undefined;
    const update = () => {
      const active = visible && !motion.matches && !document.hidden;
      scene?.setActive(active);
      if (active && !scene && !pending) {
        pending = true;
        void import("./engine-scene")
          .then(({ createEngine }) => {
            if (!disposed && !motion.matches) {
              scene = createEngine(host, artwork);
              scene?.setActive(visible && !document.hidden && !motion.matches);
            } else if (!disposed) pending = false;
          })
          .catch(() => {
            /* The static render stays visible if WebGL cannot load. */
          });
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.03 },
    );
    observer.observe(host);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      scene?.dispose();
    };
  }, []);

  return (
    <div className="engine" ref={frame} aria-hidden>
      <div className="engine-grid" />
      <div className="engine-layer" ref={layer}>
        <img
          src={asset("revenue-engine.webp")}
          srcSet={`${asset("revenue-engine-small.webp")} 480w, ${asset("revenue-engine.webp")} 960w`}
          sizes="(max-width: 650px) 100vw, 650px"
          alt=""
          width="960"
          height="960"
          fetchPriority="high"
        />
      </div>
      <div className="engine-index">
        <i /> FIG. 01 <span>/</span> SYSTEM VISUALISATION
      </div>
      <span className="engine-cross engine-cross-top">+</span>
      <span className="engine-cross engine-cross-bottom">+</span>
      <div className="engine-caption">
        <div>
          <span>01 / CORE SYSTEM</span>
          <strong>The Revenue Engine</strong>
        </div>
        <span className="online">
          <i /> ALWAYS ON
        </span>
      </div>
    </div>
  );
}
