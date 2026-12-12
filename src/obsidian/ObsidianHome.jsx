import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ChromeSculpture from "./ChromeSculpture";
import "./Obsidian.css";

export default function ObsidianHome() {
  const reduced = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0 : 0.85,
      delay: reduced ? 0 : delay,
      ease: [0.22, 1, 0.36, 1]
    }
  });

  return (
    <section className="obsidian-home">

      <div className="obsidian-atmosphere" />

      <motion.div
        className="obsidian-topline"
        {...reveal()}
      >
        <span>INDEPENDENT DEVELOPER</span>
        <span>PORTFOLIO / 2026</span>
      </motion.div>

      <div className="obsidian-art">
        <div className="obsidian-art-halo" />
        <ChromeSculpture />
      </div>

      <div className="obsidian-main">

        <motion.div
          className="obsidian-intro"
          {...reveal(0.12)}
        >
          <div className="obsidian-availability">
            <span />
            OPEN TO INTERNSHIPS
          </div>

          <p className="obsidian-hello">Hello, I am</p>

          <h1>
            Akeel
            <br />
            <span>Khan.</span>
          </h1>

          <p className="obsidian-role">
            Cybersecurity &amp; IoT Developer
          </p>

          <p className="obsidian-description">
            Engineering intelligent systems and exploring
            the intersection of security, technology
            and digital experiences.
          </p>

          <div className="obsidian-actions">
            <Link
              to="/projects"
              className="obsidian-primary"
            >
              Explore my work
              <ArrowUpRight size={17} />
            </Link>

            <Link
              to="/about"
              className="obsidian-secondary"
            >
              About me
              <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="obsidian-art-caption"
          {...reveal(0.4)}
        >
          <span>FIG. 01</span>
          <h2>Beyond<br />boundaries.</h2>
          <p>THE INFINITY EXPERIENCE</p>
        </motion.div>

      </div>

      <motion.footer
        className="obsidian-footer"
        {...reveal(0.5)}
      >
        <div className="obsidian-socials">
        <a
          href="https://github.com/akeelkhan070707-ops"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub size={18} />
          GitHub
          <ArrowUpRight size={12} />
        </a>

        <a
          href="https://www.linkedin.com/in/pathan-akeel-khadar-khan-517688371/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin size={17} />
          LinkedIn
          <ArrowUpRight size={12} />
        </a>
        </div>

        <span className="obsidian-edition">
          DESIGNED WITH INTENTION.
        </span>

        <Link to="/contact">
          Let's connect
          <ArrowUpRight size={15} />
        </Link>
      </motion.footer>

    </section>
  );
}


