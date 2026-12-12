import {
  Component,
  Suspense,
  useEffect,
  useState
} from "react";

import { Canvas } from "@react-three/fiber";
import { motion, useReducedMotion } from "framer-motion";
import OriginScene from "./OriginScene";
import "./OriginIntro.css";

class OriginBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed
      ? null
      : this.props.children;
  }
}

export default function OriginIntro({ onComplete }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduced) {
      onComplete();
      return;
    }

    const timers = [
      setTimeout(() => setPhase(1), 1260),
      setTimeout(() => setPhase(2), 2520),
      setTimeout(() => setPhase(3), 4760),
      setTimeout(onComplete, 6580)
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete, reduced]);

  if (reduced) return null;

  const phases = [
    "THE ORIGIN",
    "THE TRANSFORMATION",
    "THE IDENTITY",
    "THE INFINITY"
  ];

  return (
    <motion.div
      className="origin-intro"
      role="region"
      aria-label="Titanium Noir introduction"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="oi-atmosphere" />

      <div className="oi-topline">
        <span>AKEEL. / INDEPENDENT DEVELOPER</span>
        <span>EST. 2026</span>
      </div>

      <div className="oi-scene">
        <OriginBoundary onFailure={onComplete}>
          <Canvas
            camera={{
              position: [0, 0, 10],
              fov: 45,
              near: 0.1,
              far: 60
            }}
            dpr={[1, 1.25]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "default"
            }}
            fallback={
              <div className="oi-fallback">AK.</div>
            }
          >
            <Suspense fallback={null}>
              <OriginScene />
            </Suspense>
          </Canvas>
        </OriginBoundary>
      </div>

      <div className="oi-brand">
        <span>THE ORIGIN OF IDENTITY</span>
        <h1>TITANIUM NOIR.</h1>
        <p>DESIGNED WITH INTENTION.</p>
      </div>

      <div className="oi-footer">
        <div className="oi-chapter">
          <span className="oi-index">
            0{phase + 1} / 04
          </span>

          <motion.span
            key={phase}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {phases[phase]}
          </motion.span>
        </div>

        <button
          type="button"
          className="oi-skip"
          onClick={onComplete}
        >
          Skip intro
          <span>↗</span>
        </button>
      </div>
    </motion.div>
  );
}

