import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion
} from "framer-motion";
import { ArrowUpRight, Monitor, Activity, Cpu } from "lucide-react";

const screens = [
  {
    title: "Digital Twin",
    subtitle: "Interactive infrastructure visualization",
    image: "/Images/cybertwin-dashboard.png",
    icon: Monitor
  },
  {
    title: "Anomaly Detection",
    subtitle: "Intelligent security monitoring",
    image: "/Images/cybertwin-anomaly.png",
    icon: Activity
  },
  {
    title: "Predictive Maintenance",
    subtitle: "Proactive device health analysis",
    image: "/Images/cybertwin-maintenance.png",
    icon: Cpu
  }
];

export default function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [9, -9]),
    { stiffness: 100, damping: 20 }
  );

  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-12, 12]),
    { stiffness: 100, damping: 20 }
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
    <section className="relative mt-16 mb-16">

      <div className="mb-6"><p className="text-xs tracking-[4px] text-violet-400">INTERACTIVE PRODUCT SHOWCASE</p></div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduced ? 0 : 0.9 }}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={{ perspective: 1600 }}
        className="relative py-8 md:py-16"
      >

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.25),transparent_70%)] pointer-events-none" />

        <motion.div
          style={{
            rotateX: reduced ? 0 : rotateX,
            rotateY: reduced ? 0 : rotateY
          }}
          className="relative max-w-5xl mx-auto rounded-2xl md:rounded-3xl border border-violet-400/30 bg-[#100b1b] p-2 md:p-3 shadow-[0_35px_100px_rgba(124,58,237,0.25)]"
        >

          <div className="flex items-center justify-between px-3 py-3">

            <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              <span className="w-2 h-2 rounded-full bg-violet-600" />
              <span className="w-2 h-2 rounded-full bg-violet-900" />
            </div>

            <span className="text-[10px] tracking-[3px] text-gray-400">
              CYBERTWIN / INTERFACE
            </span>

            <Monitor size={14} className="text-violet-400" />

          </div>

          <div className="relative overflow-hidden rounded-xl bg-[#080510] aspect-[8/5]">

            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={screens[active].image}
                alt={screens[active].title + " screenshot"}
                initial={{ opacity: 0, scale: reduced ? 1 : 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.35 }}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </AnimatePresence>

          </div>

        </motion.div>

      </motion.div>

      <div className="grid md:grid-cols-3 gap-3 max-w-5xl mx-auto">

        {screens.map((screen, index) => {
          const Icon = screen.icon;

          return (
            <button
              key={screen.title}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={`text-left rounded-2xl p-5 border transition-colors ${
                active === index
                  ? "border-violet-400 bg-violet-500/15"
                  : "border-white/10 bg-white/[0.02] hover:border-violet-500/50"
              }`}
            >

              <Icon size={22} className="text-violet-400 mb-4" />

              <h3 className="font-semibold">
                {screen.title}
              </h3>

              <p className="text-xs text-gray-400 mt-2">
                {screen.subtitle}
              </p>

            </button>
          );
        })}

      </div>

      <div className="text-center mt-10">

        <a
          href="https://cyber-twin-nine.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full bg-violet-600 hover:bg-violet-500 px-8 py-4 font-semibold transition-colors"
        >
          Experience CyberTwin
          <ArrowUpRight size={19} />
        </a>

        <p className="text-xs text-gray-400 mt-4">
          Read-only guest demo. No account required.
        </p>

      </div>

    </section>
  );
}

