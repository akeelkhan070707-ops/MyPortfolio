
import { useState, useCallback, useEffect } from "react";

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

import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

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

        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </motion.main>

    </AnimatePresence>
  );
}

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
