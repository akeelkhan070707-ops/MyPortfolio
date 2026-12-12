import {
  Component,
  Suspense,
  useEffect,
  useState,
  useRef,
  useCallback
} from "react";

import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import FractureScene from "./FractureScene";
import { createFractureSound } from "./FractureSound";
import "./RealityIntro.css";

class FractureBoundary extends Component {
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

export default function RealityIntro({ onComplete }) {
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [starting, setStarting] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [phase, setPhase] = useState(0);

  const sound = useRef(null);
  const finished = useRef(false);
  const locked = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;

    finished.current = true;
    sound.current?.stop();
    sound.current = null;

    onComplete();
  }, [onComplete]);

  useEffect(() => {
    return () => {
      sound.current?.stop();
      sound.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) return;

    const timer = setTimeout(finish, 12000);

    return () => clearTimeout(timer);
  }, [ready, finish]);

  async function startIntro(withSound) {
    if (!ready || locked.current || finished.current) return;

    locked.current = true;
    setStarting(true);

    if (withSound) {
      let timeout;

      try {
        sound.current = createFractureSound();

        if (sound.current) {
          await Promise.race([
            sound.current.play(),
            new Promise((_, reject) => {
              timeout = setTimeout(
                () => reject(new Error("Audio unavailable")),
                1500
              );
            })
          ]);
        }
      } catch {
        sound.current?.stop();
        sound.current = null;
      } finally {
        clearTimeout(timeout);
      }
    }

    if (finished.current) return;

    setStartedAt(performance.now() + 50);
    setPlaying(true);
    setStarting(false);
  }

  useEffect(() => {
    if (!playing) return;

    const timers = [
      setTimeout(() => setPhase(1), 850),
      setTimeout(() => setPhase(2), 2050),
      setTimeout(() => setPhase(3), 4950),
      setTimeout(finish, 6850)
    ];

    return () => timers.forEach(clearTimeout);
  }, [playing, finish]);

  const chapters = [
    "THE SILENCE",
    "THE FRACTURE",
    "THE SHATTER",
    "THE ARRIVAL"
  ];

  return (
    <motion.div
      className={`reality-intro ${
        playing ? "rf-ready" : "rf-loading"
      }`}
      role="region"
      aria-label="Reality Fracture introduction"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="rf-atmosphere" />

      <header className="rf-header">
        <span>AKEEL. / TITANIUM NOIR</span>
        <span>INDEPENDENT DEVELOPER / 2026</span>
      </header>

      <div className="rf-scene">
        <FractureBoundary onFailure={finish}>
          <Canvas
            camera={{
              position: [0, 0, 12],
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
              <FractureScene
                onReady={() => setReady(true)}
                playing={playing}
                startedAt={startedAt}
              />
            </Suspense>
          </Canvas>
        </FractureBoundary>
      </div>

      {!playing && (
        <div className="rf-entry">
          <span>THE TITANIUM NOIR EXPERIENCE</span>
          <h1>REALITY FRACTURE.</h1>
          <p>ONE IDENTITY. MULTIPLE DIMENSIONS.</p>

          <div className="rf-entry-actions">
            <button
              disabled={!ready || starting}
              onClick={() => startIntro(true)}
            >
              {starting
                ? "STARTING..."
                : ready
                  ? "PLAY WITH SOUND"
                  : "PREPARING EXPERIENCE..."}
            </button>

            <button
              disabled={!ready || starting}
              onClick={() => startIntro(false)}
            >
              CONTINUE SILENTLY
            </button>
          </div>
        </div>
      )}

      {playing && (
        <div className="rf-identity">
          <span>ONE IDENTITY. MULTIPLE DIMENSIONS.</span>
          <h1>REALITY FRACTURE.</h1>
          <p>BEYOND THE VISIBLE.</p>
        </div>
      )}

      <footer className="rf-footer">
        <div className="rf-chapter">
          <span>0{phase + 1} / 04</span>
          <span>{chapters[phase]}</span>
        </div>

        <button onClick={finish}>
          SKIP INTRO &#8599;
        </button>
      </footer>

      {playing && <div className="rf-progress" />}
    </motion.div>
  );
}
