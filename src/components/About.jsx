import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Shield, Cpu, Code, Brain, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const interests = [
  { icon: Shield, title: "Cybersecurity", text: "Secure systems and network security" },
  { icon: Cpu, title: "Internet of Things", text: "Connected devices and digital twins" },
  { icon: Code, title: "Software Development", text: "Practical full-stack applications" },
  { icon: Brain, title: "Applied AI", text: "Intelligent monitoring and analytics" }
];

export default function About() {
  const reduced = useReducedMotion();

  return (
    <section className="about-compact bg-[#05030a] px-6 md:px-16">

      <div className="w-full max-w-7xl mx-auto">

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 0.6 }}
          className="grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16 items-center"
        >

          <div>
            <p className="text-violet-400 text-xs tracking-[4px] mb-5">
              01 / ABOUT ME
            </p>

            <h2 className="text-4xl md:text-6xl font-black tracking-tight">
              Curiosity meets
              <span className="block text-violet-400">
                engineering.
              </span>
            </h2>

            <p className="text-gray-300 text-sm md:text-base leading-relaxed mt-5">
              I'm Akeel Khan, a third-year IoT student specializing
              in Cybersecurity at KL University. I enjoy exploring
              connected systems, intelligent applications and
              practical software engineering.
            </p>

            <div className="flex items-center gap-4 mt-6 border-t border-white/10 pt-5">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">
                <GraduationCap size={25} className="text-violet-400" />
              </div>

              <div>
                <h3 className="font-semibold">KL University</h3>
                <p className="text-xs text-gray-400 mt-1">
                  B.Tech - IoT | Cybersecurity
                </p>
              </div>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-violet-300 hover:text-white transition-colors"
            >
              Explore my engineering work
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div>

            <p className="text-xs tracking-[3px] text-gray-400 mb-4">
              AREAS OF FOCUS
            </p>

            <div className="grid grid-cols-2 gap-3">

              {interests.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    whileHover={reduced ? {} : { y: -4 }}
                    className="rounded-2xl border border-violet-500/20 bg-white/[0.025] p-4 md:p-5 hover:border-violet-400/60 transition-colors"
                  >
                    <Icon size={25} className="text-violet-400 mb-3" />

                    <h3 className="text-sm font-semibold">
                      {item.title}
                    </h3>

                    <p className="text-xs text-gray-400 mt-2">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}

            </div>

            <div className="mt-4 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5">
              <p className="text-[10px] tracking-[3px] text-violet-400">
                CURRENT FOCUS
              </p>

              <h3 className="text-lg font-semibold mt-2">
                Building beyond the classroom.
              </h3>

              <p className="text-xs text-gray-400 mt-2">
                Cloud-deployed projects, intelligent IoT systems
                and practical software development.
              </p>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
