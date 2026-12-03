
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Shield,
  Brain,
  Cpu,
  Globe
} from "lucide-react";

const domains = [
  { icon: Shield, name: "Cybersecurity" },
  { icon: Brain, name: "Artificial Intelligence" },
  { icon: Cpu, name: "Internet of Things" },
  { icon: Globe, name: "Software Development" }
];

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen px-6 md:px-16 py-16">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >

          <p className="text-red-500 tracking-[5px] text-sm mb-5">
            03 / INNOVATION & DEVELOPMENT
          </p>

          <h1 className="text-5xl md:text-7xl font-black">
            Featured
            <span className="text-red-500"> Projects.</span>
          </h1>

          <p className="text-gray-400 mt-5">
            Turning ideas into real-world solutions.
          </p>

        </motion.div>

        {/* Development Card */}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden max-w-4xl mx-auto rounded-3xl border border-red-500/20 bg-white/[0.03] backdrop-blur-md p-10 md:p-16 text-center"
        >

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Animated Technology Icon */}

          <div className="relative w-36 h-36 mx-auto mb-10 flex items-center justify-center">

            <motion.div
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 rounded-3xl border border-red-500/40"
            />

            <motion.div
              animate={reduceMotion ? {} : { rotate: -360 }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-3 rounded-2xl border border-red-500/30"
            />

            <motion.div
              animate={reduceMotion ? {} : { y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity
              }}
            >
              <Code2
                size={65}
                className="text-red-500"
              />
            </motion.div>

          </div>

          <h2 className="text-3xl md:text-5xl font-bold">
            Currently Building
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto mt-6 leading-relaxed">
            I am exploring new ideas and developing projects
            focused on cybersecurity, artificial intelligence,
            IoT and software development.
            Completed projects will be published here.
          </p>

          <div className="flex items-center justify-center gap-3 mt-8">

            <span className="relative flex h-3 w-3">

              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-60" />

              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />

            </span>

            <span className="text-red-500 text-xs tracking-widest">
              DEVELOPMENT IN PROGRESS
            </span>

          </div>

        </motion.div>

        {/* Project Domains */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">

          {domains.map((domain, index) => {
            const Icon = domain.icon;

            return (
              <motion.div
                key={domain.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={reduceMotion ? {} : { y: -7 }}
                className="rounded-xl border border-red-500/20 bg-white/[0.03] p-6 text-center hover:border-red-500/60 transition-colors"
              >

                <Icon
                  size={35}
                  className="text-red-500 mx-auto mb-4"
                />

                <h3 className="text-sm font-semibold">
                  {domain.name}
                </h3>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
