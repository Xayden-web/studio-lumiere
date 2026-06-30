import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SERIES, type SerieCard } from "../../content/gallery";
import { stagger, scaleIn, inView } from "../../lib/motion";
import SectionHeading from "../ui/SectionHeading";

const spanClass = [
  "md:col-span-5 md:row-span-2", // Portraits — grand format vertical
  "md:col-span-7", // Mode — bandeau large
  "md:col-span-4", // Mariage
  "md:col-span-3", // Marques
];

function Tile({ card, cls }: { card: SerieCard; cls: string }) {
  return (
    <motion.div variants={scaleIn} className={`group relative ${cls}`}>
      <Link
        to="/portfolio"
        data-cursor="hover"
        className="relative block h-full min-h-[260px] overflow-hidden rounded-xl border border-ivory/8"
      >
        <img
          src={card.cover}
          alt={card.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover graded transition-transform duration-[1.1s] ease-silk group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />

        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl text-ivory md:text-3xl">{card.serie}</span>
            <span className="text-xs tabular-nums text-gold/80">{card.count}</span>
          </div>
          <p className="mt-1.5 max-w-xs text-sm text-ash">{card.baseline}</p>

          <span className="mt-4 inline-flex translate-y-2 items-center gap-2 text-xs uppercase tracking-widelabel text-gold opacity-0 transition-all duration-500 ease-silk group-hover:translate-y-0 group-hover:opacity-100">
            Voir la série
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function SeriesGrid() {
  return (
    <section className="bg-ink py-24 md:py-36">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Les univers"
            title="Quatre regards, une même lumière."
          />
          <p className="max-w-sm text-sm leading-relaxed text-ash md:text-right">
            Du portrait intime à la commande de marque, chaque série porte la même
            exigence : révéler, jamais déguiser.
          </p>
        </div>

        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="grid grid-cols-1 gap-3 md:auto-rows-[minmax(230px,34vh)] md:grid-cols-12 md:grid-flow-row-dense"
        >
          {SERIES.map((card, i) => (
            <Tile key={card.slug} card={card} cls={spanClass[i] ?? "md:col-span-4"} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
