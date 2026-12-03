
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => Math.min(prev + 5, 100));
    }, 65);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(onComplete, 200);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] bg-[#050305] flex flex-col items-center justify-center"
    >

      {/* Animated Logo */}

      <div className="relative w-36 h-36 flex items-center justify-center mb-10">

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0 rounded-full border-2 border-red-500/20 border-t-red-500"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-3 rounded-full border border-red-500/20 border-b-red-500"
        />

        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-6xl font-black text-red-500"
          style={{
            textShadow: "0 0 30px #ff003c"
          }}
        >
          A.
        </motion.h1>

      </div>

      {/* Portfolio Title */}

      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-3xl font-bold tracking-[5px] text-white text-center"
      >
        AKEEL'S PORTFOLIO
      </motion.h2>

      <p className="text-gray-500 text-xs tracking-[6px] mt-5">
        INITIALIZING
      </p>

      {/* Progress Bar */}

      <div className="w-64 md:w-80 h-[3px] bg-red-950 mt-8 rounded-full overflow-hidden">

        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
          className="h-full bg-red-500"
        />

      </div>

      <p className="text-red-500 font-mono mt-4">
        {progress}%
      </p>

    </motion.div>
  );
}
