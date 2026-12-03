
import {
  useState,
  useCallback,
  useEffect,
  lazy,
  Suspense
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import LoadingScreen from "./components/LoadingScreen";
import CinematicBackground from "./components/CinematicBackground";

// LAZY LOADING
const Home = lazy(() => import("./components/Home"));
const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));

// PAGE LOADING ANIMATION
function PageLoader() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center">

      <div className="w-12 h-12 rounded-full border-2 border-red-500/20 border-t-red-500 animate-spin" />

      <p className="text-red-500 text-xs tracking-[5px] mt-6">
        LOADING
      </p>

    </div>
  );
}

// ANIMATED ROUTES
function AnimatedPages() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.4 }}
        className="relative z-10"
      >

        <Suspense fallback={<PageLoader />}>

          <Routes location={location}>

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/skills" element={<Skills />} />

            <Route path="/projects" element={<Projects />} />

            <Route path="/contact" element={<Contact />} />

          </Routes>

        </Suspense>

      </motion.main>

    </AnimatePresence>
  );
}

// MAIN APPLICATION
export default function App() {
  const [loading, setLoading] = useState(true);

  const finishLoading = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <BrowserRouter>

      <AnimatePresence mode="wait">

        {loading ? (

          <LoadingScreen
            key="loader"
            onComplete={finishLoading}
          />

        ) : (

          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative min-h-screen text-white"
          >

            <CinematicBackground />

            <Navbar />

            <AnimatedPages />

          </motion.div>

        )}

      </AnimatePresence>

    </BrowserRouter>
  );
}
