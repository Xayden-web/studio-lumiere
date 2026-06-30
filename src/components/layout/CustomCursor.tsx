import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsDesktop, usePrefersReducedMotion } from "../../lib/hooks";

/**
 * Curseur custom discret : point + halo magnétique sur les éléments interactifs.
 * Desktop pointeur fin uniquement, désactivé si prefers-reduced-motion.
 */
export default function CustomCursor() {
  const isDesktop = useIsDesktop();
  const reduce = usePrefersReducedMotion();
  const enabled = isDesktop && !reduce;

  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.5 });
  const dotX = useSpring(x, { stiffness: 900, damping: 40 });
  const dotY = useSpring(y, { stiffness: 900, damping: 40 });
  const raf = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("cursor-none-fine");

    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
        setHidden(false);
        const t = e.target as HTMLElement;
        setHovering(!!t.closest("a, button, [data-cursor='hover'], input, textarea, select"));
      });
    };
    const leave = () => setHidden(true);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("cursor-none-fine");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80]" aria-hidden>
      <motion.span
        className="absolute rounded-full border border-gold/70"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hovering ? 56 : 34,
          height: hovering ? 56 : 34,
          opacity: hidden ? 0 : hovering ? 1 : 0.6,
          borderColor: hovering ? "rgba(201,162,75,0.9)" : "rgba(201,162,75,0.5)",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
      />
      <motion.span
        className="absolute h-1.5 w-1.5 rounded-full bg-gold"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hidden ? 0 : 1, scale: hovering ? 0 : 1 }}
      />
    </div>
  );
}
