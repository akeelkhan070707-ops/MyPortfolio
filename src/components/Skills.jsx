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

function SkillCard({ item, index }) {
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
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.35,
        delay: reduced ? 0 : index * 0.05
      }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <motion.article
        className="luxury-skill-card"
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
  return (
    <section className="luxury-skills">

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
              />
            ))}
          </div>

          <div className="technology-center">
            <div className="technology-halo" />

            <div className="technology-canvas">
              <TechnologyUniverse />
            </div>

            <p className="technology-label">
              TECHNOLOGY CORE
            </p>

            <p className="technology-description">
              Connected disciplines. Intelligent systems.
            </p>
          </div>

          <div className="technology-column">
            {skills.slice(3).map((item, index) => (
              <SkillCard
                key={item.title}
                item={item}
                index={index + 3}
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

