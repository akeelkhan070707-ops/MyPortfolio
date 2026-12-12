
import "./obsidian/TitaniumTheme.css";
import SignatureEffects from "./components/SignatureEffects";
import AuroraBackground from "./components/AuroraBackground";
import { lazy, Suspense, useLayoutEffect, useState, useCallback } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "framer-motion";

import Navbar from "./components/Navbar";

const TitaniumIntro = lazy(() => import("./obsidian/dimension/DimensionIntro"));

const Home = lazy(() => import("./obsidian/ObsidianHome"));
const About = lazy(() => import("./obsidian/ObsidianAbout"));
const Skills = lazy(() => import("./obsidian/ObsidianSkills"));
const Projects = lazy(() => import("./components/Projects"));
const CyberTwinCaseStudy = lazy(() => import("./components/CyberTwinCaseStudy"));
const Contact = lazy(() => import("./components/Contact"));

function PageLoader() {
  return (
    <div className="min-h-[70svh] flex items-center justify-center">
      <div
        role="status"
        aria-label="Loading page"
        className="w-8 h-8 rounded-full border-2 border-violet-500/20 border-t-violet-400 motion-safe:animate-spin"
      />
    </div>
  );
}

function PortfolioPages() {
  const location = useLocation();
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="luxury-portfolio"><SignatureEffects /><AuroraBackground />

      <Navbar />

      <AnimatePresence mode="wait" initial={false}>

        <motion.main
          key={location.pathname}
          className="luxury-page"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? {} : { opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.25
          }}
          onAnimationStart={() => {
            window.scrollTo({ top: 0, behavior: "instant" });
          }}
        >

          <Suspense fallback={<PageLoader />}>

            <Routes location={location}>

              <Route path="/" element={<Home />} />

              <Route path="/about" element={<About />} />

              <Route path="/skills" element={<Skills />} />

              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/cybertwin" element={<CyberTwinCaseStudy />} />

              <Route path="/contact" element={<Contact />} />

              <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>

          </Suspense>

        </motion.main>

      </AnimatePresence>

    </div>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return window.location.pathname === "/" &&
        sessionStorage.getItem("titanium-dimension-v1-seen") !== "true" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return false;
    }
  });

  const completeIntro = useCallback(() => {
    try {
      sessionStorage.setItem("titanium-dimension-v1-seen", "true");
    } catch {
      // Continue when browser storage is unavailable.
    }

    setShowIntro(false);
  }, []);

  return (
    <BrowserRouter>
      <div inert={showIntro}>
        <PortfolioPages />
      </div>

      <AnimatePresence>
        {showIntro && (
          <Suspense fallback={
      <div style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "#08090c",
        color: "#dde7f3",
        display: "grid",
        placeItems: "center"
      }}>
        <button onClick={completeIntro}>
          Skip intro
        </button>
      </div>
    }>
      <TitaniumIntro onComplete={completeIntro} />
    </Suspense>
        )}
      </AnimatePresence>
    </BrowserRouter>
  );
}













