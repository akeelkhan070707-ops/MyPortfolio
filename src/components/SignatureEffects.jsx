import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import "./SignatureEffects.css";

export default function SignatureEffects() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    let active = null;
    let frame = 0;

    function move(event) {
      if (event.pointerType === "touch") return;

      const card = event.target.closest(
        ".luxury-skill-card, .signature-card"
      );

      if (active && active !== card) {
        active.style.setProperty("--spot-opacity", "0");
      }

      active = card;

      if (!card) return;

      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();

        card.style.setProperty(
          "--spot-x",
          `${event.clientX - rect.left}px`
        );

        card.style.setProperty(
          "--spot-y",
          `${event.clientY - rect.top}px`
        );

        card.style.setProperty("--spot-opacity", "1");
      });
    }

    function reset() {
      cancelAnimationFrame(frame);

      if (active) {
        active.style.setProperty("--spot-opacity", "0");
      }

      active = null;
    }

    document.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);

    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, [reduced]);

  return null;
}
