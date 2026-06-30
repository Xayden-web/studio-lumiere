import { motion, type Variants } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { fadeUp, maskUp, inView } from "../../lib/motion";

type Props = {
  children: ReactNode;
  variant?: "fade" | "mask";
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span" | "figure";
};

/** Révélation au scroll, une seule fois. Variante éditoriale (mask) par défaut sur les titres. */
export default function Reveal({ children, variant = "fade", delay = 0, className, as = "div" }: Props) {
  const base: Variants = variant === "mask" ? maskUp : fadeUp;
  const MotionTag = motion[as] as ElementType;
  return (
    <MotionTag
      className={className}
      variants={base}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
