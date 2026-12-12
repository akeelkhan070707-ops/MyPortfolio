import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import GenesisMonogram from "./GenesisMonogram";
import "./Genesis.css";

export default function Home() {
  const reduced = useReducedMotion();

  const reveal = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 25 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: reduced ? 0 : delay }
  });

  return (
    <section className="genesis-hero">

      <div className="genesis-grid" />

      <div className="genesis-topline">
        <span>INDEPENDENT DEVELOPER</span>
        <span>PORTFOLIO / 2026</span>
      </div>

      <div className="genesis-content">

        <motion.div
          className="genesis-intro"
          {...reveal(0.15)}
        >
          <div className="genesis-availability">
            <span />
            OPEN TO INTERNSHIPS
          </div>

          <p className="genesis-eyebrow">Hello, I'm</p>

          <h1>
            Akeel
            <br />
            Khan<span>.</span>
          </h1>

          <p className="genesis-description">
            Engineering intelligent systems.
            Building secure digital experiences.
          </p>

          <Link to="/about" className="genesis-text-link">
            Discover my story <ArrowUpRight size={16} />
          </Link>
        </motion.div>

        <motion.div
          className="genesis-art"
          {...reveal(0)}
        >
          <GenesisMonogram />

          <span className="genesis-art-label">
            DIGITAL GENESIS / 001
          </span>
        </motion.div>

        <motion.div
          className="genesis-role"
          {...reveal(0.3)}
        >
          <p className="genesis-eyebrow">My focus</p>

          <h2>
            Cybersecurity
            <br />
            <span>&amp; IoT</span>
            <br />
            Developer.
          </h2>

          <p className="genesis-description">
            Exploring the intersection of security,
            connected devices and intelligent software.
          </p>

          <Link to="/projects" className="genesis-button">
            Explore my work <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>

      <motion.div
        className="genesis-footer"
        {...reveal(0.5)}
      >
        <a
          href="https://github.com/akeelkhan070707-ops"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="genesis-social"
        >
          <FaGithub size={21} />
        </a>

        <Link to="/about" className="genesis-discover">
          DISCOVER MY WORLD
          <ArrowDown size={16} />
        </Link>

        <Link to="/contact" className="genesis-text-link">
          Get in touch <ArrowUpRight size={16} />
        </Link>
      </motion.div>

    </section>
  );
}

