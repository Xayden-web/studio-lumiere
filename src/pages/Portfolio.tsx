import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import { PORTFOLIO, SERIE_FILTERS, type Photo, type Serie } from "../content/gallery";
import { seo, cta } from "../content/site";
import { easing } from "../design/tokens";
import { stagger, fadeUp } from "../lib/motion";
import Button from "../components/ui/Button";
import { getLenis } from "../lib/useLenis";

type Filter = "Tout" | Serie;
const FILTERS: Filter[] = ["Tout", ...SERIE_FILTERS];

function Lightbox({ list, index, onClose, onNav }: { list: Photo[]; index: number; onClose: () => void; onNav: (d: number) => void }) {
  const photo = list[index];
  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNav]);

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex flex-col bg-ink/96 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="container-x flex items-center justify-between py-5">
        <span className="eyebrow">{photo.serie}</span>
        <button onClick={onClose} aria-label="Fermer" className="grid h-10 w-10 place-items-center rounded-full border border-ivory/20 text-ivory hover:border-gold hover:text-gold">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-4" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => onNav(-1)} aria-label="Précédent" className="absolute left-3 z-10 grid h-12 w-12 place-items-center rounded-full border border-ivory/20 text-ivory hover:border-gold hover:text-gold md:left-8">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <AnimatePresence mode="wait">
          <motion.figure
            key={photo.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.45, ease: easing.silk }}
            className="flex max-h-full flex-col items-center"
          >
            <img src={photo.src} alt={photo.alt} className="max-h-[72vh] w-auto rounded-lg object-contain graded-soft" />
            <figcaption className="mt-4 text-center text-sm text-ash">
              <span className="text-ivory">{photo.lieu}</span> · {photo.annee}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <button onClick={() => onNav(1)} aria-label="Suivant" className="absolute right-3 z-10 grid h-12 w-12 place-items-center rounded-full border border-ivory/20 text-ivory hover:border-gold hover:text-gold md:right-8">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("Tout");
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(
    () => (filter === "Tout" ? PORTFOLIO : PORTFOLIO.filter((p) => p.serie === filter)),
    [filter],
  );

  const nav = (d: number) =>
    setOpen((cur) => (cur === null ? cur : (cur + d + list.length) % list.length));

  return (
    <>
      <SEO title={seo.portfolio.title} description={seo.portfolio.description} />
      <PageHero
        index="01"
        eyebrow="Portfolio"
        title="Le travail, en pleine lumière."
        intro="Une sélection de séries — portraits, mode, mariages, marques. Cliquez une image pour l'ouvrir en grand."
      />

      <div className="container-x pb-28">
        {/* filtres */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                filter === f
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-ivory/15 text-ash hover:border-ivory/40 hover:text-ivory"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* masonry */}
        <motion.div
          key={filter}
          variants={stagger(0.06)}
          initial="hidden"
          animate="show"
          className="gap-4 [&>*]:mb-4 [&>*]:break-inside-avoid sm:columns-2 lg:columns-3"
        >
          {list.map((p, i) => (
            <motion.button
              key={p.id}
              variants={fadeUp}
              onClick={() => setOpen(i)}
              data-cursor="hover"
              className="group block w-full overflow-hidden rounded-xl border border-ivory/8"
            >
              <div className="relative">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover graded transition-transform duration-[1.1s] ease-silk group-hover:scale-[1.05]"
                  style={{ aspectRatio: String(p.ratio) }}
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="p-5 text-left">
                    <span className="eyebrow">{p.serie}</span>
                    <p className="mt-1 text-sm text-ivory">{p.lieu} · {p.annee}</p>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        <div className="mt-20 flex flex-col items-center gap-6 text-center">
          <p className="max-w-md text-ash">Une série vous parle ? Parlons de la vôtre.</p>
          <Button to={cta.primaryTo} variant="primary">{cta.primary}</Button>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && list[open] && (
          <Lightbox list={list} index={open} onClose={() => setOpen(null)} onNav={nav} />
        )}
      </AnimatePresence>
    </>
  );
}
