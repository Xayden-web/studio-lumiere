import { motion } from "framer-motion";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { formules, process, seo, cta } from "../content/site";
import { stagger, fadeUp, inView } from "../lib/motion";

export default function Seances() {
  return (
    <>
      <SEO title={seo.seances.title} description={seo.seances.description} />
      <PageHero
        index="03"
        eyebrow="Séances & tarifs"
        title="Des formules claires. Des images qui durent."
        intro="Quatre manières de travailler ensemble. Les tarifs sont indicatifs : chaque projet est cadré sur mesure lors d'un premier échange."
      />

      {/* formules */}
      <section className="container-x pb-24">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="grid gap-5 md:grid-cols-2"
        >
          {formules.map((f) => (
            <motion.article
              key={f.id}
              variants={fadeUp}
              className={`relative flex flex-col rounded-2xl border p-7 md:p-9 ${
                f.vedette ? "border-gold/40 bg-onyx/70" : "border-ivory/10 bg-onyx/40"
              }`}
            >
              {f.vedette && (
                <span className="absolute right-6 top-6 rounded-full border border-gold/40 px-3 py-1 text-[0.65rem] uppercase tracking-widelabel text-gold">
                  Le plus demandé
                </span>
              )}
              <h3 className="font-display text-3xl text-ivory">{f.serie}</h3>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-lg text-gold">{f.prix}</span>
                <span className="text-sm text-slate">· {f.duree}</span>
              </div>
              <p className="mt-4 text-ash text-pretty">{f.pitch}</p>

              <ul className="mt-7 flex flex-col gap-3 border-t border-ivory/8 pt-6">
                {f.inclus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-cream/85">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" aria-hidden>
                      <path d="M5 12.5l4 4 10-10" stroke="#C9A24B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <Button to={cta.primaryTo} variant={f.vedette ? "primary" : "ghost"}>
                  Réserver {f.serie}
                </Button>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <p className="mt-6 text-center text-xs text-slate">
          Tarifs indicatifs TTC, TVA non applicable (art. 293 B du CGI). Devis détaillé sur demande.
        </p>
      </section>

      {/* déroulé d'une séance */}
      <section className="border-t border-ivory/8 bg-noir py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Le déroulé" title="Comment se passe une séance." className="mb-14" />
          <motion.ol
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="grid gap-px overflow-hidden rounded-2xl border border-ivory/10 bg-ivory/10 md:grid-cols-4"
          >
            {process.map((step) => (
              <motion.li key={step.n} variants={fadeUp} className="flex flex-col bg-noir p-7 md:p-8">
                <span className="font-display text-4xl text-gold/80">{step.n}</span>
                <h4 className="mt-4 font-display text-xl text-ivory">{step.titre}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ash text-pretty">{step.texte}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      <section className="container-x flex flex-col items-center gap-6 py-24 text-center">
        <h3 className="max-w-2xl font-display text-section text-ivory text-balance">Prêt·e à réserver votre lumière ?</h3>
        <Button to={cta.primaryTo} variant="primary">{cta.primary}</Button>
      </section>
    </>
  );
}
