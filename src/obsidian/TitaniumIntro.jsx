import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./TitaniumIntro.css";

export default function TitaniumIntro({ onComplete }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      onComplete,
      reduced ? 0 : 4500
    );

    return () => window.clearTimeout(timer);
  }, [onComplete, reduced]);

  if (reduced) return null;

  return (
    <motion.div
      className="titanium-intro"
      role="region"
      aria-label="Portfolio introduction"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="ti-atmosphere" />
      <div className="ti-grid" />

      <div className="ti-topline">
        <span>INDEPENDENT DEVELOPER</span>
        <span>EST. 2026</span>
      </div>

      <div className="ti-architecture" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <div
            key={i}
            className="ti-frame"
            style={{
              "--frame-size": `${75 + i * 65}px`,
              "--frame-delay": `${i * 0.045}s`,
              "--frame-opacity": 1 - i * 0.065
            }}
          >
            <i />
            <i />
            <i />
            <i />
          </div>
        ))}
      </div>

      <div className="ti-identity">
        <div className="ti-eyebrow">
          AN INDEPENDENT DIGITAL EXPERIENCE
        </div>

        <div className="ti-name">
          {"AKEEL.".split("").map((letter, i) => (
            <span
              key={i}
              style={{ "--letter-delay": `${i * 0.065}s` }}
            >
              {letter}
            </span>
          ))}
        </div>

        <div className="ti-edition">
          TITANIUM NOIR
        </div>

        <div className="ti-line" />

        <div className="ti-tagline">
          DESIGNED WITH INTENTION.
        </div>
      </div>

      <div className="ti-footer">
        <div className="ti-status">
          <span className="ti-dot" />
          ENTERING THE EXPERIENCE
        </div>

        <button
          type="button"
          className="ti-skip"
          onClick={onComplete}
        >
          Skip intro <span>↗</span>
        </button>
      </div>
    </motion.div>
  );
}

