import { motion, useReducedMotion } from "framer-motion";
import {
  Shield, Brain, Cpu, Activity, Database,
  Layers3, Server, Monitor, ArrowDown
} from "lucide-react";
import ProjectShowcase from "./ProjectShowcase";

const features = [
  { icon: Layers3, title: "3D Digital Twin", text: "Interactive virtual infrastructure and device visualization." },
  { icon: Activity, title: "Real-Time Telemetry", text: "Continuous monitoring of simulated IoT sensor data." },
  { icon: Brain, title: "Intelligent Detection", text: "Machine learning for anomaly detection and predictive maintenance." },
  { icon: Shield, title: "Access Control", text: "JWT authentication, role-based permissions and audit logging." },
  { icon: Database, title: "Historical Intelligence", text: "Persistent telemetry, historical replay and report generation." },
  { icon: Cpu, title: "Scenario Simulation", text: "Virtual device failure and connectivity experiments." }
];

const metrics = [
  { value: "96.87%", label: "Anomaly detection accuracy", detail: "Synthetic test dataset" },
  { value: "95.28%", label: "Maximum compression reduction", detail: "Local response benchmark" },
  { value: "420/420", label: "Successful HTTP requests", detail: "Local sequential testing" },
  { value: "10/10", label: "Scenario tests passed", detail: "Automated simulation tests" }
];

const architecture = [
  { icon: Cpu, title: "Simulation Layer", text: "Virtual IoT devices and sensor telemetry" },
  { icon: Server, title: "Backend Services", text: "Python, FastAPI, REST APIs and WebSockets" },
  { icon: Brain, title: "Intelligence & Storage", text: "Scikit-learn models and MongoDB" },
  { icon: Monitor, title: "Visualization Layer", text: "React, Three.js and interactive analytics" }
];

const stack = [
  "React", "Python", "FastAPI", "Three.js",
  "MongoDB", "Scikit-learn", "WebSockets",
  "Tailwind CSS", "JWT", "Vercel", "Render", "MongoDB Atlas"
];

export default function Projects() {
  const reduced = useReducedMotion();

  const reveal = {
    initial: reduced ? false : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduced ? 0 : 0.65 }
  };

  return (
    <section className="relative bg-[#05030a] px-6 md:px-16 py-24">
      <div className="max-w-7xl mx-auto">

        <motion.header {...reveal}>
          <p className="text-violet-400 text-xs tracking-[5px]">
            02 / SELECTED ENGINEERING WORK
          </p>

          <h2 className="text-5xl md:text-8xl font-black tracking-tight mt-6">
            Ideas into
            <span className="block text-violet-400">reality.</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-xl leading-relaxed">
            Exploring complex engineering challenges through
            practical software and intelligent connected systems.
          </p>
        </motion.header>

        <article className="mt-20">

          <motion.div {...reveal}
            className="border-t border-violet-500/20 pt-10">

            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs tracking-[4px] text-violet-400">
                PROJECT / 001
              </span>
              <span className="text-xs text-emerald-400">
                Cloud-deployed prototype
              </span>
            </div>

            <h3 className="text-6xl md:text-9xl font-black tracking-tighter mt-8">
              Cyber<span className="text-violet-400">Twin.</span>
            </h3>

            <p className="text-xl md:text-3xl text-gray-300 mt-5">
              Intelligent IoT Security Digital Twin
            </p>

            <div className="grid md:grid-cols-2 gap-10 mt-12">

              <div>
                <p className="text-xs tracking-[3px] text-violet-400 mb-4">
                  THE CHALLENGE
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Connected devices generate continuous telemetry.
                  Identifying abnormal behavior and understanding
                  device health can be challenging without a
                  unified monitoring environment.
                </p>
              </div>

              <div>
                <p className="text-xs tracking-[3px] text-violet-400 mb-4">
                  THE SOLUTION
                </p>
                <p className="text-gray-300 leading-relaxed">
                  CyberTwin combines simulated IoT infrastructure,
                  machine learning, real-time analytics and
                  interactive 3D visualization in one platform.
                </p>
              </div>

            </div>
          </motion.div>

          <ProjectShowcase />

          <motion.div {...reveal} className="mt-24">

            <p className="text-xs tracking-[4px] text-violet-400">
              IMPLEMENTED CAPABILITIES
            </p>

            <h3 className="text-3xl md:text-5xl font-bold mt-5">
              Beyond the interface.
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 mt-10">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    {...reveal}
                    className="border-t border-white/10 py-8"
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={30} className="text-violet-400" />
                      <span className="text-xs text-gray-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h4 className="text-xl font-semibold mt-5">
                      {feature.title}
                    </h4>

                    <p className="text-sm text-gray-400 leading-relaxed mt-3">
                      {feature.text}
                    </p>
                  </motion.div>
                );
              })}

            </div>
          </motion.div>

          <motion.div {...reveal}
            className="mt-20 rounded-3xl border border-violet-500/20 bg-[#0b0714] p-6 md:p-12">

            <p className="text-xs tracking-[4px] text-violet-400">
              SYSTEM ARCHITECTURE
            </p>

            <h3 className="text-3xl md:text-5xl font-bold mt-5">
              From data to intelligence.
            </h3>

            <p className="text-gray-400 mt-4">
              Simplified overview of the application data flow.
            </p>

            <div className="max-w-3xl mx-auto mt-12">

              {architecture.map((layer, index) => {
                const Icon = layer.icon;

                return (
                  <div key={layer.title}>

                    <motion.div
                      {...reveal}
                      className="relative flex items-center gap-5 rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 md:p-7"
                    >

                      <div className="shrink-0 w-14 h-14 rounded-xl bg-violet-500/10 flex items-center justify-center">
                        <Icon size={28} className="text-violet-400" />
                      </div>

                      <div>
                        <h4 className="font-semibold text-lg">
                          {layer.title}
                        </h4>
                        <p className="text-xs md:text-sm text-gray-400 mt-2">
                          {layer.text}
                        </p>
                      </div>

                    </motion.div>

                    {index < architecture.length - 1 && (
                      <div className="relative h-12 flex items-center justify-center">
                        <div className="absolute h-full w-px bg-violet-500/30" />

                        <motion.div
                          animate={reduced ? {} : { y: [-10, 10, -10] }}
                          transition={{
                            duration: 2,
                            repeat: reduced ? 0 : Infinity
                          }}
                        >
                          <ArrowDown size={18} className="text-violet-400" />
                        </motion.div>
                      </div>
                    )}

                  </div>
                );
              })}

            </div>
          </motion.div>

          <motion.div {...reveal} className="mt-24">

            <p className="text-xs tracking-[4px] text-violet-400">
              VALIDATION & PERFORMANCE
            </p>

            <h3 className="text-3xl md:text-5xl font-bold mt-5">
              Measured. Not assumed.
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">

              {metrics.map((metric) => (
                <div key={metric.label}
                  className="border-t border-violet-500/30 pt-7">

                  <p className="text-3xl md:text-5xl font-black text-violet-400 tracking-tight">
                    {metric.value}
                  </p>

                  <h4 className="text-sm font-semibold mt-4">
                    {metric.label}
                  </h4>

                  <p className="text-xs text-gray-400 mt-2">
                    {metric.detail}
                  </p>

                </div>
              ))}

            </div>

            <p className="text-sm text-gray-400 leading-relaxed mt-10 max-w-3xl">
              Results are based on synthetic IoT datasets and local
              benchmarks. Physical hardware validation remains pending.
              The application is a cloud-deployed prototype, not a
              production-certified security system.
            </p>

          </motion.div>

          <motion.div {...reveal}
            className="mt-20 border-t border-white/10 pt-10">

            <p className="text-xs tracking-[4px] text-violet-400">
              TECHNOLOGY STACK
            </p>

            <div className="flex flex-wrap gap-3 mt-6">

              {stack.map((tech) => (
                <span key={tech}
                  className="rounded-full border border-white/10 px-5 py-3 text-sm text-gray-300 hover:border-violet-400 transition-colors">
                  {tech}
                </span>
              ))}

            </div>
          </motion.div>

        </article>
      </div>
    </section>
  );
}
