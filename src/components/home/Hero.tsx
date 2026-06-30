import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import Magnetic from "../ui/Magnetic";
import { brand, cta } from "../../content/site";
import { HERO } from "../../content/gallery";
import { easing } from "../../design/tokens";

const lineA = "La lumière révèle.".split(" ");
const lineB = "Nous la capturons.".split(" ");

function Word({ children, i, accent }: { children: string; i: number; accent?: boolean }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        className={`inline-block ${accent ? "italic text-gold" : ""}`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: easing.silk, delay: 0.7 + i * 0.08 }}
      >
        {children}&nbsp;
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const overlayY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100dvh] w-full overflow-hidden">
      {/* photographie plein cadre + Ken Burns */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 -z-10">
        <img
          src={HERO.src}
          alt={HERO.alt}
          className="h-full w-full origin-center scale-105 animate-ken-burns object-cover graded"
        />
        {/* écrins de lisibilité : encre par la gauche + par le bas */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </motion.div>

      <motion.div style={{ y: overlayY, opacity: fade }} className="container-x flex min-h-[100dvh] flex-col justify-end pb-28 pt-28 md:justify-center md:pb-0">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="eyebrow mb-7 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gold/70" aria-hidden />
            {brand.baseline} · {brand.city}
          </motion.p>

          <h1 className="font-display text-hero text-ivory">
            <span className="block">
              {lineA.map((w, i) => (
                <Word key={w + i} i={i}>{w}</Word>
              ))}
            </span>
            <span className="block">
              {lineB.map((w, i) => (
                <Word key={w + i} i={lineA.length + i} accent={w.startsWith("capturons")}>
                  {w}
                </Word>
              ))}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8, ease: easing.silk }}
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <Magnetic strength={0.3} className="inline-block">
              <Link
                to={cta.primaryTo}
                className="group inline-flex items-center rounded-full bg-ivory px-7 py-4 text-sm font-medium text-ink transition-colors duration-500 hover:bg-gold"
              >
                {cta.primary}
                <span className="ml-3 grid h-7 w-7 place-items-center rounded-full bg-ink/10 transition-transform duration-500 ease-silk group-hover:translate-x-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </Magnetic>
            <Link to={cta.secondaryTo} className="link-underline px-2 py-2 text-sm text-ivory/85 hover:text-ivory">
              {cta.secondary}
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* légende discrète du tirage d'ouverture */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-7 right-[clamp(1.25rem,5vw,4rem)] hidden text-right text-xs leading-relaxed text-ash md:block"
      >
        <span className="text-gold">{HERO.serie}</span>
        <br />
        {HERO.lieu} · {HERO.annee}
      </motion.div>
    </section>
  );
}
