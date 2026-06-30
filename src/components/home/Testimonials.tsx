import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import GoogleBadge from "../ui/GoogleBadge";
import Stars from "../ui/Stars";
import Reveal from "../ui/Reveal";
import { reviews } from "../../content/site";
import { stagger, fadeUp, inView } from "../../lib/motion";

const metrics = [
  { v: "4,9", k: "note moyenne" },
  { v: "94", k: "avis clients" },
  { v: "120+", k: "séances / an" },
  { v: "2017", k: "depuis" },
];

export default function Testimonials() {
  return (
    <section className="border-t border-ivory/8 bg-noir py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Preuve par l'image"
            title="On ne nous croit pas. On nous regarde."
          />
          <Reveal>
            <GoogleBadge />
          </Reveal>
        </div>

        {/* bande de chiffres surdimensionnée */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ivory/10 bg-ivory/10 md:grid-cols-4"
        >
          {metrics.map((m) => (
            <motion.div key={m.k} variants={fadeUp} className="bg-noir px-6 py-9 text-center md:py-12">
              <div className="font-display text-5xl text-ivory md:text-6xl">{m.v}</div>
              <div className="mt-2 text-xs uppercase tracking-widelabel text-ash">{m.k}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* mur de citations — masonry léger, sans cellule vide */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-6 gap-6 md:columns-2 [&>*]:mb-6 [&>*]:break-inside-avoid"
        >
          {reviews.items.map((r, i) => (
            <motion.figure
              key={r.name}
              variants={fadeUp}
              className="flex flex-col rounded-2xl border border-ivory/10 bg-onyx/60 p-7 md:p-9"
            >
              <Stars value={r.stars} className="mb-5" />
              <blockquote
                className={`font-display italic leading-snug text-ivory text-pretty ${
                  i === 0 ? "text-2xl md:text-[1.9rem]" : "text-lg md:text-xl"
                }`}
              >
                « {r.quote} »
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-sm">
                <span className="text-ivory">{r.name}</span>
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
                <span className="text-ash">{r.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
