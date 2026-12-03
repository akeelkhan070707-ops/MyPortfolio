
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const pages = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-red-500/20">

      <div className="flex items-center justify-between px-6 md:px-12 py-5">

        {/* Logo */}

        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="text-2xl font-black tracking-widest text-red-500"
        >
          AKEEL.
        </NavLink>

        {/* Desktop Navigation */}

        <div className="hidden md:flex items-center gap-8">

          {pages.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              end={page.path === "/"}
              className={({ isActive }) =>
                `relative text-sm py-2 transition-colors ${
                  isActive
                    ? "text-red-500"
                    : "text-gray-400 hover:text-red-500"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {page.name}

                  {isActive && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-red-500"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-red-500 p-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}

      <AnimatePresence>

        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden border-t border-red-500/10 bg-[#100508]"
          >

            <div className="flex flex-col gap-2 px-6 py-5">

              {pages.map((page) => (
                <NavLink
                  key={page.path}
                  to={page.path}
                  end={page.path === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? "text-red-500 bg-red-500/10 border-l-2 border-red-500"
                        : "text-gray-300 hover:bg-red-500/5"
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
