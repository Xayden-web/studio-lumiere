import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "../ui/Button";
import { contact, cta } from "../../content/site";
import { maskUp, fadeUp, stagger, inView } from "../../lib/motion";

export default function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-110">
        <img
          src="/media/gallery/02-mode.jpg"
          alt="Portrait éditorial en lumière sculptée"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover graded"
        />
        <div className="absolute inset-0 bg-ink/80" />
      </motion.div>

      <motion.div
        variants={stagger(0.14)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="container-x relative z-10 flex flex-col items-center py-32 text-center md:py-48"
      >
        <motion.span variants={fadeUp} className="eyebrow">Réservation</motion.span>
        <motion.h2 variants={maskUp} className="mt-6 max-w-4xl font-display text-display leading-[1.02] text-ivory text-balance">
          Il existe une photographie<br className="hidden md:block" /> que vous n'avez jamais vue de vous.
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-ash text-pretty">
          Disponibilités limitées chaque mois — pour garder à chaque séance le temps
          qu'elle mérite. Parlons de la vôtre.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-col items-center gap-5 sm:flex-row">
          <Button to={cta.primaryTo} variant="primary">{cta.primary}</Button>
          <a href={`mailto:${contact.email}`} className="link-underline text-sm text-ivory/85 hover:text-ivory">
            ou écrivez-nous — {contact.email}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
