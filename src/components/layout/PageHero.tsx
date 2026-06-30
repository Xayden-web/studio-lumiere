import { motion } from "framer-motion";
import { maskUp, fadeUp, stagger } from "../../lib/motion";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  index?: string;
};

/** En-tête de page intérieure — respiration généreuse, titre serif XXL. */
export default function PageHero({ eyebrow, title, intro, index }: Props) {
  return (
    <header className="container-x pt-36 pb-12 md:pt-44 md:pb-16">
      <motion.div variants={stagger(0.12)} initial="hidden" animate="show" className="max-w-4xl">
        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-4">
          {index && <span className="text-xs tabular-nums text-gold/70">{index}</span>}
          <span className="h-px w-8 bg-gold/70" aria-hidden />
          <span className="eyebrow">{eyebrow}</span>
        </motion.div>
        <motion.h1 variants={maskUp} className="text-display font-display text-ivory text-balance">
          {title}
        </motion.h1>
        {intro && (
          <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-lg leading-relaxed text-ash text-pretty">
            {intro}
          </motion.p>
        )}
      </motion.div>
    </header>
  );
}
