import { motion, useReducedMotion } from "framer-motion";
import {
  Shield,
  Brain,
  Cpu,
  Globe,
  Box,
  Activity,
  Database,
  CheckCircle2,
  Layers3
} from "lucide-react";

const domains = [
  { icon: Shield, name: "Cybersecurity" },
  { icon: Brain, name: "Artificial Intelligence" },
  { icon: Cpu, name: "Internet of Things" },
  { icon: Globe, name: "Software Development" }
];

const features = [
  { icon: Box, title: "Interactive 3D Digital Twin" },
  { icon: Activity, title: "Real-Time IoT Telemetry" },
  { icon: Brain, title: "AI Anomaly Detection" },
  { icon: Cpu, title: "Predictive Maintenance" },
  { icon: Database, title: "Historical Data & Reports" },
  { icon: Shield, title: "Role-Based Security" }
];

const metrics = [
  { value: "96.87%", label: "Anomaly Detection Accuracy" },
  { value: "95.28%", label: "Maximum Payload Reduction" },
  { value: "420/420", label: "HTTP Benchmark Requests" },
  { value: "10/10", label: "Automated Scenario Tests" }
];

const technologies = [
  "React",
  "Python",
  "FastAPI",
  "Three.js",
  "MongoDB",
  "Scikit-learn",
  "WebSockets",
  "Tailwind CSS",
  "JWT", "Vercel", "Render", "MongoDB Atlas"
];

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen px-6 md:px-16 py-16">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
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
            Engineering intelligent and secure digital solutions.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-white/[0.03] backdrop-blur-md p-6 md:p-12"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-wrap items-center justify-between gap-4 mb-8">
            <span className="text-red-500 text-xs tracking-[3px] font-semibold">
              01 / FLAGSHIP PROJECT
            </span>

            <span className="flex items-center gap-2 text-green-400 text-xs border border-green-500/20 bg-green-500/10 rounded-full px-4 py-2">
              <CheckCircle2 size={14} />
              Cloud-Deployed Prototype
            </span>
          </div>

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">

            <div>
              <div className="w-16 h-16 rounded-2xl border border-red-500/30 bg-red-500/10 flex items-center justify-center mb-6">
                <Layers3 size={32} className="text-red-500" />
              </div>

              <h2 className="text-4xl md:text-6xl font-black">
                Cyber<span className="text-red-500">Twin</span>
              </h2>

              <h3 className="text-lg md:text-xl text-gray-300 mt-4">
                Intelligent IoT Security Digital Twin
              </h3>

              <p className="text-gray-400 leading-relaxed mt-6">
                An AI-powered platform combining interactive 3D
                visualization, real-time simulated IoT telemetry,
                anomaly detection and predictive maintenance.
                Designed to explore virtual device resilience,
                system health and intelligent security monitoring.
              </p>

              <div className="flex flex-wrap gap-2 mt-7">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs text-gray-300 border border-white/10 bg-white/5 rounded-full px-3 py-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

              <div className="flex flex-wrap gap-4 mt-8">
                <a
                  href="https://cyber-twin-nine.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-red-600/30"
                >
                  Live Demo &#8599;
                </a>
              </div>

              <p className="text-xs text-gray-400 mt-4">
                No account required. Explore the live dashboard with secure, read-only guest access.
                Free-tier backend may require a short startup delay.
              </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    whileHover={reduceMotion ? {} : { y: -4 }}
                    className="rounded-2xl border border-white/10 bg-black/30 p-5 hover:border-red-500/40 transition-colors"
                  >
                    <Icon size={26} className="text-red-500 mb-4" />
                    <p className="text-sm font-semibold">
                      {feature.title}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative border-t border-white/10 mt-10 pt-8">
            <p className="text-xs tracking-[3px] text-red-500 mb-6">
              MEASURED PERFORMANCE
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5"
                >
                  <h4 className="text-2xl md:text-3xl font-black text-red-500">
                    {metric.value}
                  </h4>

                  <p className="text-xs text-gray-400 mt-2">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-500 mt-5 leading-relaxed">
              Results measured using synthetic IoT datasets and local
              performance benchmarks. Physical hardware validation
              remains pending. Cloud deployment and initial access-control tests are complete.
            </p>
          </div>
        </motion.article>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {domains.map((domain, index) => {
            const Icon = domain.icon;

            return (
              <motion.div
                key={domain.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : index * 0.15 }}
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


