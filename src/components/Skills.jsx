import { useState } from "react";
import TechnologyUniverse from "./TechnologyUniverse";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion
} from "framer-motion";

import {
  Shield, Code2, Cpu, Globe, Cloud, Database
} from "lucide-react";

const skills = [
  {
    icon: Shield,
    title: "Cybersecurity",
    number: "01",
    technologies: [
      "Cryptography",
      "Network Security",
      "Linux",
      "Security Fundamentals"
    ]
  },
  {
    icon: Code2,
    title: "Programming",
    number: "02",
    technologies: ["Python", "C", "Java", "JavaScript"]
  },
  {
    icon: Cpu,
    title: "IoT & Embedded Systems",
    number: "03",
    technologies: [
      "STM32",
      "Sensors",
      "Embedded C",
      "Home Automation"
    ]
  },
  {
    icon: Globe,
    title: "Web Development",
    number: "04",
    technologies: [
      "React.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Node.js"
    ]
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    number: "05",
    technologies: [
      "AWS", "EC2", "VPC", "Lambda", "IAM", "RDS"
    ]
  },
  {
    icon: Database,
    title: "Database & Tools",
    number: "06",
    technologies: [
      "MongoDB",
      "Git",
      "GitHub",
      "VS Code",
      "Thunder Client"
    ]
  }
];

function SkillCard({ item, index, active, onActivate }) {
  const Icon = item.icon;
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [5, -5]),
    { stiffness: 150, damping: 22 }
  );

  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-5, 5]),
    { stiffness: 150, damping: 22 }
  );

  function handleMove(event) {
    if (reduced || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className="skill-perspective"
      onPointerEnter={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      onBlur={() => onActivate(-1)}
      onClick={() => onActivate(index)}
      tabIndex={0}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.35,
        delay: reduced ? 0 : index * 0.05
      }}
      onPointerMove={handleMove}
      onPointerLeave={() => { reset(); onActivate(-1); }}
    >
      <motion.article
        className={`luxury-skill-card ${active === index ? "reactor-active" : ""}`}
        style={reduced ? {} : { rotateX, rotateY }}
      >
        <div className="flex items-center justify-between">

          <div className="skill-icon">
            <Icon size={23} />
          </div>

          <span className="text-xs text-gray-500">
            / {item.number}
          </span>

        </div>

        <h3 className="text-base md:text-lg font-semibold mt-4">
          {item.title}
        </h3>

        <div className="skill-technologies">
          {item.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

      </motion.article>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState(-1);

  const accents = [
    "#a78bfa", "#60a5fa", "#22d3ee",
    "#c084fc", "#818cf8", "#2dd4bf"
  ];

  const accent = accents[active] || "#a78bfa";
  return (
    <section className="luxury-skills" style={{ "--reactor-accent": accent }}>

      <div className="luxury-skills-inner">

        <header className="skills-heading">

          <p className="text-violet-400 text-xs tracking-[4px]">
            02 / TECHNICAL SKILLS
          </p>

          <h2>
            My technology <span>stack.</span>
          </h2>

          <p className="text-sm text-gray-400">
            Technologies and tools I use and continue to explore
            through practical engineering projects.
          </p>

        </header>

        <div className="technology-layout">

          <div className="technology-column">
            {skills.slice(0, 3).map((item, index) => (
              <SkillCard
                key={item.title}
                item={item}
                index={index}
                active={active}
                onActivate={setActive}
              />
            ))}
          </div>

          <div className="technology-center">
            <div className="technology-halo" />

            <div className="technology-canvas">
              <TechnologyUniverse active={active} />
            </div>

            <p className="technology-label">
              {active >= 0 ? skills[active].title.toUpperCase() : "TECHNOLOGY CORE"}
            </p>

            <p className="technology-description">
              {active >= 0 ? "Connected to technology core" : "Explore the connected disciplines"}
            </p>
          </div>

          <div className="technology-column">
            {skills.slice(3).map((item, index) => (
              <SkillCard
                key={item.title}
                item={item}
                index={index + 3}
                active={active}
                onActivate={setActive}
              />
            ))}
          </div>

        </div>

        <p className="skills-footer">
          CONTINUOUS LEARNING
          <span />
          PRACTICAL ENGINEERING
          <span />
          BUILDING REAL APPLICATIONS
        </p>

      </div>

    </section>
  );
}


