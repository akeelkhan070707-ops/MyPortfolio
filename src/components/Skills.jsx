
import { motion } from "framer-motion";
import {
  Shield,
  Code,
  Cpu,
  Globe,
  Cloud,
  Database
} from "lucide-react";

const skills = [
  {
    icon: Shield,
    title: "Cybersecurity",
    technologies: [
      "Cryptography",
      "Network Security",
      "Linux",
      "Security Fundamentals"
    ]
  },
  {
    icon: Code,
    title: "Programming",
    technologies: [
      "Python",
      "C",
      "Java",
      "JavaScript"
    ]
  },
  {
    icon: Cpu,
    title: "IoT & Embedded Systems",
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
    technologies: [
      "AWS",
      "EC2",
      "VPC",
      "Lambda",
      "IAM",
      "RDS"
    ]
  },
  {
    icon: Database,
    title: "Database & Tools",
    technologies: [
      "MongoDB",
      "Git",
      "GitHub",
      "VS Code",
      "Thunder Client"
    ]
  }
];

export default function Skills() {
  return (
    <section className="relative min-h-screen px-6 md:px-16 py-16">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >

          <p className="text-red-500 tracking-[6px] text-sm mb-5">
            02 / TECHNICAL EXPERTISE
          </p>

          <h1 className="text-5xl md:text-7xl font-black">
            Technical
            <span className="text-red-500"> Skills.</span>
          </h1>

          <p className="text-gray-400 mt-5">
            Technologies and tools I work with.
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 100 }}
            transition={{ duration: 1 }}
            className="h-[2px] bg-red-500 mx-auto mt-6"
          />

        </motion.div>

        {/* Skills Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.title}
                initial={{
                  opacity: 0,
                  y: 40,
                  scale: 0.95
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12
                }}
                whileHover={{
                  y: -8,
                  rotateX: 4,
                  rotateY: -4
                }}
                style={{ transformPerspective: 1000 }}
                className="group relative overflow-hidden p-8 rounded-2xl border border-red-500/20 bg-white/[0.03] backdrop-blur-md hover:border-red-500/70 hover:shadow-[0_0_35px_rgba(255,0,60,0.15)] transition-colors"
              >

                {/* Background Glow */}

                <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />

                {/* Floating Icon */}

                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                  className="relative w-16 h-16 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6"
                >
                  <Icon
                    size={32}
                    className="text-red-500"
                  />
                </motion.div>

                {/* Skill Title */}

                <h2 className="text-xl font-bold mb-6">
                  {skill.title}
                </h2>

                {/* Technology Tags */}

                <div className="flex flex-wrap gap-2">

                  {skill.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 text-xs text-gray-300 rounded-lg bg-red-500/[0.06] border border-red-500/15 hover:text-red-400 hover:border-red-500/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
