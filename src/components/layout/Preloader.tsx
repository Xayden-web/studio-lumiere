import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brand } from "../../content/site";
import { easing } from "../../design/tokens";
import { getLenis } from "../../lib/useLenis";

/** Ouverture cinématique — wordmark qui se révèle puis le rideau d'encre se lève. */
export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      setDone(true);
      lenis?.start();
      document.body.style.overflow = "";
    }, 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: easing.lens }}
        >
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: easing.silk, delay: 0.15 }}
              className="flex flex-col items-center"
            >
              <span className="font-display text-4xl tracking-tight text-ivory md:text-6xl">
                {brand.wordmarkA} <span className="italic text-gold">{brand.wordmarkB}</span>
              </span>
            </motion.div>
          </div>

          <motion.div
            className="absolute bottom-10 left-1/2 h-px -translate-x-1/2 bg-gold/60"
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1.4, ease: easing.soft, delay: 0.3 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
