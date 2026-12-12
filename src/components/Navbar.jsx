import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const pages = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Skills", path: "/skills" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#05030a]/90 backdrop-blur-xl border-b border-violet-500/10">

      <div className="max-w-[1800px] mx-auto flex items-center justify-between px-6 md:px-16 py-5">

        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="text-2xl font-black tracking-tight text-white"
        >
          AKEEL<span className="text-violet-500">.</span>
        </NavLink>

        <div className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2 py-2">

          {pages.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              end={page.path === "/"}
              className={({ isActive }) =>
                `relative px-5 py-2 text-sm rounded-full transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="purpleNavigation"
                      className="absolute inset-0 rounded-full bg-violet-500/15 border border-violet-500/30"
                    />
                  )}
                  <span className="relative z-10">
                    {page.name}
                  </span>
                </>
              )}
            </NavLink>
          ))}

        </div>

        <NavLink
          to="/contact"
          className="hidden md:flex items-center gap-2 text-sm text-violet-300 hover:text-white"
        >
          Let's Connect <ArrowUpRight size={16} />
        </NavLink>

        <button
          className="md:hidden text-violet-300 p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#080510]"
          >
            <div className="flex flex-col gap-2 p-5">
              {pages.map((page) => (
                <NavLink
                  key={page.path}
                  to={page.path}
                  end={page.path === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-5 py-3 rounded-xl ${
                      isActive
                        ? "bg-violet-500/15 text-violet-300"
                        : "text-gray-300"
                    }`
                  }
                >
                  {page.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}
