import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { manifesto } from "../../content/site";
import { stagger, fadeUp, maskUp, inView } from "../../lib/motion";

export default function StudioManifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-noir">
      {/* fond photographique en parallaxe */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-0 scale-110">
        <img
          src="/media/studio-work.jpg"
          alt="La photographe à l'œuvre dans le studio"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover graded"
        />
        <div className="absolute inset-0 bg-ink/78" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent" />
      </motion.div>

      <div className="container-x relative z-10 py-28 md:py-44">
        <motion.div
          variants={stagger(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="max-w-2xl"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            {manifesto.eyebrow}
          </motion.span>

          <motion.h2 variants={maskUp} className="mt-6 font-display text-display leading-[1.02] text-ivory text-balance">
            {manifesto.title}
          </motion.h2>

          <div className="mt-9 flex flex-col gap-5">
            {manifesto.body.map((p, i) => (
              <motion.p key={i} variants={fadeUp} className="max-w-xl text-base leading-relaxed text-cream/85 text-pretty">
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <span className="font-display text-lg italic text-gold">{manifesto.signature}</span>
            <Link to="/studio" className="link-underline text-sm text-ivory/85 hover:text-ivory">
              Découvrir le studio
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
