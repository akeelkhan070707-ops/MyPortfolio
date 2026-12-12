import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./TitaniumNavbar.css";

const pages = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const location = useLocation();

  return (
    <header className="titanium-header">

      <nav className="titanium-nav" aria-label="Main navigation">

        <Link
          to="/"
          className="titanium-brand"
          onClick={() => setOpen(false)}
        >
          <strong>AKEEL<span>.</span></strong>
          <small>DIGITAL GENESIS</small>
        </Link>

        <div className="titanium-links">

          {pages.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              end={page.path === "/"}
              className="titanium-link"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId={reduced ? undefined : "titanium-active"}
                      className="titanium-active"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 32
                      }}
                    />
                  )}

                  <span className="titanium-link-text">
                    {page.name}
                  </span>
                </>
              )}
            </NavLink>
          ))}

        </div>

        <Link
          to="/contact"
          className="titanium-connect"
        >
          Let's connect
          <ArrowUpRight size={15} />
        </Link>

        <button
          className="titanium-menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="titanium-mobile"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="titanium-mobile"
            className="titanium-mobile"
            key={location.pathname}
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {pages.map((page) => (
              <NavLink
                key={page.path}
                to={page.path}
                end={page.path === "/"}
                onClick={() => setOpen(false)}
              >
                {page.name}
                <ArrowUpRight size={15} />
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
