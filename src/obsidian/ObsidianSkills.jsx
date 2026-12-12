import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Shield, Code2, Cpu, Globe2,
  Cloud, Database, ArrowUpRight
} from "lucide-react";
import { Link } from "react-router-dom";
import IntelligenceCore from "./IntelligenceCore";
import "./CoreSkills.css";

const skills = [
  {
    icon: Shield,
    title: "Cybersecurity",
    items: ["Cryptography", "Network Security", "Linux", "Security Fundamentals"]
  },
  {
    icon: Code2,
    title: "Programming",
    items: ["Python", "C", "Java", "JavaScript"]
  },
  {
    icon: Cpu,
    title: "IoT & Embedded Systems",
    items: ["STM32", "Sensors", "Embedded C", "Home Automation"]
  },
  {
    icon: Globe2,
    title: "Web Development",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS", "Node.js"]
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    items: ["AWS", "EC2", "VPC", "Lambda", "IAM", "RDS"]
  },
  {
    icon: Database,
    title: "Database & Tools",
    items: ["MongoDB", "Git", "GitHub", "VS Code", "Thunder Client"]
  }
];

export default function ObsidianSkills() {
  const [selected, setSelected] = useState(-1);
  const [hovered, setHovered] = useState(-1);
  const reduced = useReducedMotion();

  const active = hovered >= 0 ? hovered : selected;

  function renderSkill(item, index) {
    const Icon = item.icon;

    return (
      <button
        type="button"
        key={item.title}
        className={`core-module ${active === index ? "core-active" : ""}`}
        aria-pressed={selected === index}
        onPointerEnter={() => setHovered(index)}
        onPointerLeave={() => setHovered(-1)}
        onFocus={() => setHovered(index)}
        onBlur={() => setHovered(-1)}
        onClick={() => setSelected(
          selected === index ? -1 : index
        )}
      >
        <div className="core-module-heading">
          <Icon size={21} strokeWidth={1.4} />
          <strong>{item.title}</strong>
          <span>0{index + 1}</span>
        </div>

        <div className="core-tags">
          {item.items.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </button>
    );
  }

  return (
    <section className="core-skills-page">

      <div className="core-topline">
        <span>02 / TECHNICAL INTELLIGENCE</span>
        <span>TITANIUM NOIR / 2026</span>
      </div>

      <motion.header
        className="core-heading"
        initial={reduced ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.7 }}
      >
        <h1>Beyond <span>capabilities.</span></h1>
        <p>Technologies I work with. Capabilities I continue to develop.</p>
      </motion.header>

      <div className="core-layout">

        <div className="core-column">
          {skills.slice(0, 3).map(renderSkill)}
        </div>

        <div className="core-center">
          <div className="core-halo" />

          <IntelligenceCore active={active} />

          <div className="core-status">
            <span>FIG. 03 / SPATIAL INTELLIGENCE</span>

            <h2>
              {active >= 0
                ? skills[active].title
                : "Intelligence in motion."}
            </h2>

            <p>Drag to explore. Select a discipline to transform the architecture.</p>
          </div>
        </div>

        <div className="core-column">
          {skills.slice(3).map((item, i) => renderSkill(item, i + 3))}
        </div>

      </div>

      <footer className="core-footer">
        <span>LEARN. BUILD. REFINE. REPEAT.</span>

        <Link to="/projects">
          Explore applied engineering
          <ArrowUpRight size={16} />
        </Link>
      </footer>

    </section>
  );
}


