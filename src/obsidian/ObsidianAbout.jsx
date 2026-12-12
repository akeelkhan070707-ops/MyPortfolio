import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  GraduationCap, Shield, Cpu,
  Code, Brain, ArrowUpRight
} from "lucide-react";
import { Link } from "react-router-dom";
import IdentityArchitecture from "./IdentityArchitecture";
import "./Identity.css";

const interests = [
  {
    icon: Shield,
    title: "Cybersecurity",
    text: "Secure systems and network security"
  },
  {
    icon: Cpu,
    title: "Internet of Things",
    text: "Connected devices and digital twins"
  },
  {
    icon: Code,
    title: "Software Development",
    text: "Practical full-stack applications"
  },
  {
    icon: Brain,
    title: "Applied AI",
    text: "Intelligent monitoring and analytics"
  }
];

export default function ObsidianAbout() {
  const [active, setActive] = useState(-1);
  const reduced = useReducedMotion();

  return (
    <section className="identity-page dimension-page">

      <IdentityArchitecture active={active} />
      <div className="dimension-shade" />

      <div className="dimension-topline">
        <span>01 / BEYOND DIMENSIONS</span>
        <span>THE IDENTITY EXPERIENCE</span>
      </div>

      <motion.div
        className="dimension-content"
        initial={reduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.8 }}
      >
        <div className="dimension-intro">
          <p className="dimension-label">
            THE PERSON BEHIND THE WORK
          </p>

          <h1>
            Beyond
            <span>the ordinary.</span>
          </h1>

          <h2>Curiosity meets engineering.</h2>

          <p className="dimension-description">
            I'm Akeel Khan, a third-year IoT student
            specializing in Cybersecurity at KL University.
            I enjoy exploring connected systems, intelligent
            applications and practical software engineering.
          </p>

          <div className="dimension-education">
            <GraduationCap size={27} strokeWidth={1.4} />
            <div>
              <strong>KL University</strong>
              <p>B.Tech - IoT | Cybersecurity</p>
            </div>
          </div>

          <Link to="/projects" className="dimension-action">
            Explore my engineering work
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="dimension-caption">
          <small>FIG. 02 / ASCENSION</small>
          <h3>Always<br />evolving.</h3>
          <p>Building beyond the classroom.</p>
          <p>
            Cloud-deployed projects, intelligent IoT systems
            and practical software development.
          </p>
        </div>
      </motion.div>

      <div className="dimension-bottom">
        <p className="dimension-label">FOUR DIMENSIONS OF INTEREST</p>

        <div className="dimension-interests">
          {interests.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.title}
                className={`dimension-interest ${active === index ? "selected" : ""}`}
                aria-pressed={active === index}
                onPointerEnter={() => setActive(index)}
                onPointerLeave={() => setActive(-1)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(-1)}
                onClick={() => setActive(index)}
              >
                <div className="dimension-interest-top">
                  <Icon size={23} strokeWidth={1.4} />
                  <span>0{index + 1}</span>
                </div>

                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </button>
            );
          })}
        </div>

        <footer className="dimension-footer">
          <span>CONTINUOUS LEARNING. PURPOSEFUL ENGINEERING.</span>
          <Link to="/skills">
            Discover my skills <ArrowUpRight size={15} />
          </Link>
        </footer>
      </div>

    </section>
  );
}
