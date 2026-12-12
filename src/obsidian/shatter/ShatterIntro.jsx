import {
  Component,
  Suspense,
  useState,
  useEffect,
  useRef,
  useCallback
} from "react";

import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import GlassScene from "./GlassScene";
import { createGlassAudio } from "./GlassAudio";
import "./ShatterIntro.css";

class GlassBoundary extends Component {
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

export default function ShatterIntro({ onComplete }) {
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);

  const audio = useRef(null);
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;

    finished.current = true;

    audio.current?.stop();
    audio.current = null;

    onComplete();
  }, [onComplete]);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const fallback = setTimeout(finish, 12000);

    return () => clearTimeout(fallback);
  }, [finish]);

  useEffect(() => {
    if (!ready) return;

    try {
      audio.current = createGlassAudio();

      if (audio.current) {
        const engine = audio.current;

        engine.play().catch(() => {
          engine.stop();
        });
      }
    } catch {
      // Continue silently when autoplay is unavailable.
    }

    const audioTimeout = setTimeout(() => {
      if (audio.current?.isSuspended?.()) {
        audio.current.stop();
        audio.current = null;
      }
    }, 500);

    const reveal = setTimeout(
      () => setBroken(true),
      2000
    );

    const complete = setTimeout(finish, 5600);

    return () => {
      clearTimeout(audioTimeout);
      clearTimeout(reveal);
      clearTimeout(complete);

      audio.current?.stop();
      audio.current = null;
    };
  }, [ready, finish]);

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") finish();
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [finish]);

  return (
    <motion.div
      className={`shatter-intro ${
        broken ? "shatter-broken" : ""
      }`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      role="region"
      aria-label="Glass introduction"
    >
      <div className="shatter-backdrop" />

      <div className="shatter-canvas">
        <GlassBoundary onFailure={finish}>
          <Canvas
            camera={{
              position: [0, 0, 10],
              fov: 48,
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
              <GlassScene onReady={handleReady} />
            </Suspense>
          </Canvas>
        </GlassBoundary>
      </div>

      <button
        className="shatter-skip"
        onClick={finish}
        aria-label="Skip introduction"
      >
        SKIP
      </button>
    </motion.div>
  );
}
