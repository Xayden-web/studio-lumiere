import { motion } from "framer-motion";
import { maskUp, fadeUp, stagger, inView } from "../../lib/motion";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
};

/** En-tête de section éditoriale : eyebrow or + titre serif + intro. */
export default function SectionHeading({ eyebrow, title, intro, align = "left", className = "" }: Props) {
  const isCenter = align === "center";
  return (
    <motion.div
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      className={`flex flex-col gap-5 ${isCenter ? "items-center text-center mx-auto max-w-3xl" : "items-start max-w-2xl"} ${className}`}
    >
      {eyebrow && (
        <motion.div variants={fadeUp} className="flex items-center gap-3">
          <span className="h-px w-8 bg-gold/70" aria-hidden />
          <span className="eyebrow">{eyebrow}</span>
        </motion.div>
      )}
      <motion.h2 variants={maskUp} className="text-section text-ivory text-balance">
        {title}
      </motion.h2>
      {intro && (
        <motion.p variants={fadeUp} className="text-ash text-lg leading-relaxed max-w-[58ch] text-pretty">
          {intro}
        </motion.p>
      )}
    </motion.div>
  );
}
