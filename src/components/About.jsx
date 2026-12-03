
import { motion } from "framer-motion";
import { Shield, Cpu, Code } from "lucide-react";
import CyberShield from "./CyberShield";

const interests = [
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Network security, cryptography and secure systems."
  },
  {
    icon: Cpu,
    title: "Internet of Things",
    description: "Smart devices, embedded systems and automation."
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Building modern and practical software solutions."
  }
];

export default function About() {
  return (
    <section className="relative min-h-screen px-6 md:px-16 py-16">

      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 items-center gap-10">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <p className="text-red-500 tracking-[6px] text-sm mb-6">
              01 / ABOUT ME
            </p>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              Building a Secure
              <span className="block text-red-500">
                Digital Future.
              </span>
            </h1>

            <h2 className="text-xl text-gray-300 mt-6">
              IoT & Cybersecurity Student
            </h2>

            <p className="text-gray-400 leading-relaxed mt-6">
              I am a third-year B.Tech student at KL University,
              specializing in Cybersecurity within the Internet
              of Things domain.
            </p>

            <p className="text-gray-400 leading-relaxed mt-4">
              I am passionate about exploring emerging technologies,
              developing secure applications and building innovative
              solutions that address real-world challenges.
            </p>

            <div className="border-l-2 border-red-500 pl-5 mt-8">

              <p className="text-gray-500 text-sm">
                EDUCATION
              </p>

              <h3 className="text-white font-bold text-xl mt-2">
                KL University
              </h3>

              <p className="text-gray-400 mt-1">
                B.Tech | IoT - Cybersecurity
              </p>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <CyberShield />
          </motion.div>

        </div>

        {/* Interest Cards */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {interests.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="p-8 rounded-2xl border border-red-500/20 bg-white/[0.03] backdrop-blur-md hover:border-red-500/70 transition-colors"
              >

                <Icon
                  size={38}
                  className="text-red-500 mb-5"
                />

                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
