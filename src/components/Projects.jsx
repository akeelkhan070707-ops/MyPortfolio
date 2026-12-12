import { useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Activity,
  Cpu
} from "lucide-react";
import "./EngineeringGallery.css";

const screens = [
  {
    title: "Digital Twin",
    description: "Interactive infrastructure visualization",
    image: "/Images/cybertwin-dashboard.png",
    icon: Monitor
  },
  {
    title: "Anomaly Detection",
    description: "Intelligent security monitoring",
    image: "/Images/cybertwin-anomaly.png",
    icon: Activity
  },
  {
    title: "Predictive Maintenance",
    description: "Proactive device health analysis",
    image: "/Images/cybertwin-maintenance.png",
    icon: Cpu
  }
];

export default function Projects() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  const changeScreen = (direction) => {
    setActive(previous =>
      (previous + direction + screens.length) % screens.length
    );
  };

  return (
    <section className="engineering-gallery">

      <div className="gallery-atmosphere" />

      <div className="gallery-topline">
        <span>03 / SELECTED ENGINEERING</span>
        <span>TITANIUM NOIR / 2026</span>
      </div>

      <header className="gallery-heading">
        <h1>Built beyond <span>the ordinary.</span></h1>
        <p>Turning complex ideas into meaningful digital systems.</p>
      </header>

      <div className="gallery-main">

        <motion.div
          className="gallery-intro"
          initial={reduced ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduced ? 0 : 0.7 }}
        >

          <div className="gallery-index">
            <span>01</span>
            <div>FLAGSHIP PROJECT</div>
          </div>

          <div className="gallery-live">
            <i /> CLOUD-DEPLOYED PROTOTYPE
          </div>

          <h2>Cyber<span>Twin.</span></h2>

          <h3>Intelligent Digital Twin Platform</h3>

          <p className="gallery-description">
            A virtual infrastructure monitoring platform combining
            interactive 3D visualization, simulated real-time telemetry,
            anomaly detection and predictive maintenance.
          </p>

          <div className="gallery-stack">
            {["React", "Python", "FastAPI", "Three.js",
              "MongoDB", "Scikit-learn"].map(tech => (
                <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="gallery-actions">
            <a
              className="gallery-primary"
              href="https://cyber-twin-nine.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Launch live demo <ArrowUpRight size={17} />
            </a>

            <Link
              className="gallery-secondary"
              to="/projects/cybertwin"
            >
              Case study <ArrowRight size={16} />
            </Link>
          </div>

          <p className="gallery-note">
            Read-only guest access. Free-tier startup may take a moment.
          </p>

        </motion.div>

        <motion.div
          className="gallery-visual"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.8 }}
        >

          <div className="gallery-orbit orbit-one" />
          <div className="gallery-orbit orbit-two" />

          <div
  className="gallery-display"
  onPointerMove={(event) => {
    if (reduced || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    event.currentTarget.style.setProperty("--tilt-x", `${-y * 10}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 14}deg`);
    event.currentTarget.style.setProperty("--light-x", `${(x + 0.5) * 100}%`);
  }}
  onPointerLeave={(event) => {
    event.currentTarget.style.setProperty("--tilt-x", "3deg");
    event.currentTarget.style.setProperty("--tilt-y", "-6deg");
    event.currentTarget.style.setProperty("--light-x", "50%");
  }}
>

            <div className="gallery-display-header">
              <div className="gallery-dots">
                <i /><i /><i />
              </div>
              <span>CYBERTWIN / SYSTEM INTERFACE</span>
              <Monitor size={14} />
            </div>

            <div className="gallery-screen">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={active}
                  src={screens[active].image}
                  alt={screens[active].title + " dashboard screenshot"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.25 }}
                />
              </AnimatePresence>
            </div>

            <div className="gallery-display-footer">
              <span>INTERFACE / 0{active + 1}</span>
              <span>ACTUAL APPLICATION SCREENSHOT</span>
            </div>

          </div>

          <div className="gallery-controls">

            <button
              aria-label="Previous screenshot"
              onClick={() => changeScreen(-1)}
            >
              <ChevronLeft size={20} />
            </button>

            <div aria-live="polite">
              <strong>{screens[active].title}</strong>
              <p>{screens[active].description}</p>
            </div>

            <button
              aria-label="Next screenshot"
              onClick={() => changeScreen(1)}
            >
              <ChevronRight size={20} />
            </button>

          </div>

          <div className="gallery-tabs">
            {screens.map((screen, index) => {
              const Icon = screen.icon;

              return (
                <button
                  key={screen.title}
                  aria-pressed={active === index}
                  className={active === index ? "selected" : ""}
                  onClick={() => setActive(index)}
                >
                  <Icon size={15} />
                  <span>{screen.title}</span>
                </button>
              );
            })}
          </div>

        </motion.div>

      </div>

      <div className="gallery-metrics">

        <div>
          <strong>96.87<span>%</span></strong>
          <p>Anomaly detection accuracy</p>
          <small>Synthetic test dataset</small>
        </div>

        <div>
          <strong>95.28<span>%</span></strong>
          <p>Maximum compression reduction</p>
          <small>Local response benchmark</small>
        </div>

        <div>
          <strong>420<span>/420</span></strong>
          <p>Successful HTTP requests</p>
          <small>Sequential local testing</small>
        </div>

        <div>
          <strong>10<span>/10</span></strong>
          <p>Scenario tests passed</p>
          <small>Automated simulation tests</small>
        </div>

      </div>

      <footer className="gallery-footer">
        <span>DESIGNED. ENGINEERED. VALIDATED.</span>
        <Link to="/contact">
          Let's build something <ArrowUpRight size={14} />
        </Link>
      </footer>

    </section>
  );
}

