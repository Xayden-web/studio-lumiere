import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { pageVariants } from "../../lib/motion";

/** Entrée/sortie de route (fondu + léger glissement). */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      {children}
    </motion.div>
  );
}
