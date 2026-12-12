import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import "./AuroraBackground.css";

export default function AuroraBackground() {
  const background = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    let frame = 0;

    function move(event) {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        if (!background.current) return;

        background.current.style.setProperty(
          "--mouse-x",
          `${event.clientX}px`
        );

        background.current.style.setProperty(
          "--mouse-y",
          `${event.clientY}px`
        );
      });
    }

    window.addEventListener("pointermove", move, {
      passive: true
    });

    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div
      ref={background}
      className="aurora-environment"
      aria-hidden="true"
    >
      <div className="aurora-light aurora-one" />
      <div className="aurora-light aurora-two" />
      <div className="aurora-light aurora-three" />

      <div className="aurora-beam beam-one" />
      <div className="aurora-beam beam-two" />

      <div className="aurora-grid" />
      <div className="aurora-spotlight" />

      <div className="aurora-particles">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
              animationDelay: `${-(i % 12)}s`,
              animationDuration: `${12 + i % 8}s`
            }}
          />
        ))}
      </div>

      <div className="aurora-vignette" />
    </div>
  );
}
