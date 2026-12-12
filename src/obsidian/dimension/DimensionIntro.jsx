import {
  Component,
  Suspense,
  useState,
  useEffect,
  useCallback,
  useRef
} from "react";

import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";

import DimensionScene from "./DimensionScene";
import "./DimensionIntro.css";

class DimensionBoundary extends Component {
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

export default function DimensionIntro({ onComplete }) {
  const [ready, setReady] = useState(false);
  const [reveal, setReveal] = useState(false);

  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;

    finished.current = true;
    onComplete();
  }, [onComplete]);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const fallback = setTimeout(finish, 10000);

    return () => clearTimeout(fallback);
  }, [finish]);

  useEffect(() => {
    if (!ready) return;

    const timers = [
      setTimeout(() => setReveal(true), 2800),
      setTimeout(finish, 4000)
    ];

    return () => timers.forEach(clearTimeout);
  }, [ready, finish]);

  useEffect(() => {
    const handleKey = event => {
      if (event.key === "Escape") finish();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [finish]);

  return (
    <motion.div
      className={`fourth-dimension-intro ${
        reveal ? "fourth-dimension-reveal" : ""
      }`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      role="region"
      aria-label="Portfolio introduction"
    >
      <div className="fourth-dimension-backdrop" />

      <div className="fourth-dimension-canvas">
        <DimensionBoundary onFailure={finish}>
          <Canvas
            camera={{
              position: [0, 0.5, 9],
              fov: 45,
              near: 0.1,
              far: 80
            }}
            dpr={[1, 1.25]}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: "default"
            }}
          >
            <Suspense fallback={null}>
              <DimensionScene
                onReady={handleReady}
              />
            </Suspense>
          </Canvas>
        </DimensionBoundary>
      </div>

      <button
        className="fourth-dimension-skip"
        onClick={finish}
        aria-label="Skip introduction"
      >
        SKIP
      </button>
    </motion.div>
  );
}


