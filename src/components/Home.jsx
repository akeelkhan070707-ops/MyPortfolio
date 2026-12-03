
import { motion } from "framer-motion";
import EnergySphere from "./EnergySphere";

export default function Home() {
  return (
    <section className="relative min-h-[calc(100svh-80px)] flex items-center overflow-hidden px-5 md:px-16 py-12 md:py-0">

      <div className="grid grid-cols-1 md:grid-cols-2 items-center w-full max-w-7xl mx-auto gap-6">

        {/* Welcome Text */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center md:text-left min-w-0"
        >

          <p className="text-red-500 tracking-[5px] md:tracking-[8px] text-xs md:text-sm mb-6">
            WELCOME TO
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight">
            AKEEL'S
          </h1>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-3 text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-red-500 to-red-800">
            PORTFOLIO
          </h2>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1.5 }}
            className="h-[2px] bg-red-500 mt-8 mx-auto md:mx-0"
          />

        </motion.div>

        {/* Interactive 3D Sphere */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="w-full min-w-0 flex items-center justify-center"
        >

          <EnergySphere />

        </motion.div>

      </div>

    </section>
  );
}
