import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { about, seo, cta } from "../content/site";
import { stagger, fadeUp, inView } from "../lib/motion";

function ParallaxImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-2xl border border-ivory/10 ${className}`}>
      <motion.img style={{ y }} src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full scale-110 object-cover graded" />
    </div>
  );
}

export default function Studio() {
  return (
    <>
      <SEO title={seo.studio.title} description={seo.studio.description} />
      <PageHero
        index="02"
        eyebrow={about.eyebrow}
        title="Quinze ans à chercher la même chose : la présence."
        intro={about.intro}
      />

      {/* portrait + identité */}
      <section className="container-x grid items-center gap-10 pb-24 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <ParallaxImage src="/media/studio-work.jpg" alt="Camille Véra dans le studio" className="aspect-[4/5]" />
        <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={inView}>
          <motion.h2 variants={fadeUp} className="font-display text-4xl text-ivory">{about.name}</motion.h2>
          <motion.p variants={fadeUp} className="mt-2 text-sm uppercase tracking-widelabel text-gold">{about.role}</motion.p>
          <div className="mt-7 flex flex-col gap-5">
            {about.paragraphs.map((p, i) => (
              <motion.p key={i} variants={fadeUp} className="text-base leading-relaxed text-ash text-pretty">{p}</motion.p>
            ))}
          </div>

          <motion.dl variants={fadeUp} className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ivory/10 bg-ivory/10 sm:grid-cols-4">
            {about.facts.map((f) => (
              <div key={f.k} className="bg-noir px-4 py-5 text-center">
                <dt className="text-[0.65rem] uppercase tracking-widelabel text-ash">{f.k}</dt>
                <dd className="mt-1 font-display text-xl text-ivory">{f.v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </section>

      {/* matériel + distinctions */}
      <section className="border-t border-ivory/8 bg-noir py-24">
        <div className="container-x grid gap-14 md:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-2xl text-ivory">L'atelier & le matériel</h3>
            <ul className="mt-6 flex flex-col gap-4">
              {about.gear.map((g) => (
                <li key={g} className="flex items-start gap-3 border-b border-ivory/8 pb-4 text-ash">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-display text-2xl text-ivory">Sélections & distinctions</h3>
            <ul className="mt-6 flex flex-col gap-4">
              {about.distinctions.map((d) => (
                <li key={d} className="flex items-start gap-3 border-b border-ivory/8 pb-4 text-ash">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* bandeau matériel argentique */}
      <section className="container-x py-24">
        <ParallaxImage src="/media/still-camera.jpg" alt="Matériel argentique et tirages dans l'atelier" className="aspect-[16/8]" />
      </section>

      <section className="container-x flex flex-col items-center gap-6 pb-28 text-center">
        <h3 className="max-w-2xl font-display text-section text-ivory text-balance">Le reste se raconte mieux en se rencontrant.</h3>
        <Button to={cta.primaryTo} variant="primary">{cta.primary}</Button>
      </section>
    </>
  );
}
