import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import { contact, formules, seo, brand } from "../content/site";
import { easing } from "../design/tokens";

type Status = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

const field =
  "w-full rounded-xl border border-ivory/15 bg-onyx/50 px-4 py-3 text-ivory placeholder:text-slate outline-none transition-colors duration-300 focus:border-gold focus:ring-1 focus:ring-gold/40";
const labelCls = "mb-2 block text-xs uppercase tracking-widelabel text-ash";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  function validate(data: Record<string, string>): Errors {
    const e: Errors = {};
    if (!data.name?.trim()) e.name = "Votre nom est requis.";
    if (!data.email?.trim()) e.email = "Votre email est requis.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Email invalide.";
    if (!data.message?.trim()) e.message = "Dites-nous quelques mots sur votre projet.";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;

    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("loading");
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("bad status");
        setStatus("success");
        form.reset();
      } else {
        // Fallback sans backend : on confirme d'abord l'UI, PUIS on ouvre le
        // client mail (différé), pour que l'écran de succès s'affiche quoi
        // qu'il arrive côté gestionnaire de messagerie.
        const body = [
          `Nom : ${data.name}`,
          `Email : ${data.email}`,
          `Téléphone : ${data.phone || "—"}`,
          `Type de séance : ${data.serie}`,
          `Date souhaitée : ${data.date || "—"}`,
          "",
          data.message,
        ].join("\n");
        const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
          `Demande de séance — ${data.name}`,
        )}&body=${encodeURIComponent(body)}`;
        // pas de navigation automatique : on prépare un lien mailto pré-rempli
        // que l'utilisateur déclenche depuis l'écran de confirmation.
        setMailtoHref(mailto);
        setStatus("success");
        form.reset();
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <SEO title={seo.contact.title} description={seo.contact.description} />
      <PageHero
        index="04"
        eyebrow="Contact & réservation"
        title="Parlons de votre séance."
        intro="Décrivez votre projet en quelques lignes — nous revenons vers vous sous 48 h ouvrées avec une proposition."
      />

      <div className="container-x grid gap-12 pb-28 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
        {/* formulaire */}
        <div className="rounded-2xl border border-ivory/10 bg-onyx/40 p-6 md:p-9">
          <AnimatePresence initial={false}>
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easing.silk }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/40">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 13l4 4 10-11" stroke="#C9A24B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-6 font-display text-2xl text-ivory">
                  {endpoint ? "Demande envoyée." : "Votre demande est prête."}
                </h3>
                <p className="mt-3 max-w-sm text-ash">
                  {endpoint
                    ? "Merci — nous avons bien reçu votre demande et revenons vers vous sous 48 h ouvrées."
                    : "Merci — il ne reste qu'à la transmettre depuis votre messagerie. Nous vous répondons sous 48 h ouvrées."}
                </p>
                {!endpoint && mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="mt-7 inline-flex items-center rounded-full bg-ivory px-6 py-3 text-sm font-medium text-ink transition-colors duration-500 hover:bg-gold"
                  >
                    Ouvrir dans ma messagerie
                  </a>
                )}
                <button onClick={() => { setStatus("idle"); setMailtoHref(null); }} className="mt-6 link-underline text-sm text-gold">
                  Envoyer une autre demande
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelCls}>Nom *</label>
                    <input id="name" name="name" className={field} placeholder="Camille Dupont" aria-invalid={!!errors.name} />
                    {errors.name && <p className="mt-1.5 text-xs text-amber">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>Email *</label>
                    <input id="email" name="email" type="email" className={field} placeholder="vous@email.fr" aria-invalid={!!errors.email} />
                    {errors.email && <p className="mt-1.5 text-xs text-amber">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className={labelCls}>Téléphone</label>
                    <input id="phone" name="phone" type="tel" className={field} placeholder="06 00 00 00 00" />
                  </div>
                  <div>
                    <label htmlFor="serie" className={labelCls}>Type de séance</label>
                    <select id="serie" name="serie" defaultValue={formules[0].serie} className={field}>
                      {formules.map((f) => (
                        <option key={f.id} value={f.serie} className="bg-noir">{f.serie}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="date" className={labelCls}>Date souhaitée</label>
                  <input id="date" name="date" type="date" className={`${field} [color-scheme:dark]`} />
                </div>

                <div>
                  <label htmlFor="message" className={labelCls}>Votre projet *</label>
                  <textarea id="message" name="message" rows={5} className={`${field} resize-none`} placeholder="Quelques mots sur ce que vous imaginez, l'ambiance, l'usage des images…" aria-invalid={!!errors.message} />
                  {errors.message && <p className="mt-1.5 text-xs text-amber">{errors.message}</p>}
                </div>

                {status === "error" && (
                  <p className="rounded-lg border border-amber/40 bg-amber/10 px-4 py-3 text-sm text-amber">
                    L'envoi a échoué. Réessayez, ou écrivez-nous directement à {contact.email}.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group mt-2 inline-flex items-center justify-center rounded-full bg-ivory px-7 py-4 text-sm font-medium text-ink transition-colors duration-500 hover:bg-gold disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                      Envoi…
                    </span>
                  ) : (
                    "Envoyer ma demande"
                  )}
                </button>
                <p className="text-xs text-slate">
                  En envoyant ce formulaire, vous acceptez que vos données soient utilisées pour traiter votre demande. Voir la politique de confidentialité.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* coordonnées */}
        <aside className="flex flex-col gap-8">
          <div className="overflow-hidden rounded-2xl border border-ivory/10">
            <img src="/media/portrait-2.jpg" alt="Studio Lumière" loading="lazy" className="h-48 w-full object-cover graded" />
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <p className="eyebrow mb-2">Le studio</p>
              <p className="font-display text-xl text-ivory">{brand.name}</p>
              <p className="mt-1 text-sm text-ash">{contact.address}</p>
              <p className="mt-1 text-sm text-slate">{contact.hours}</p>
            </div>
            <div className="flex flex-col gap-3 border-t border-ivory/8 pt-6 text-sm">
              <a href={`mailto:${contact.email}`} className="link-underline w-fit text-ivory/85 hover:text-ivory">{contact.email}</a>
              <a href={contact.phoneHref} className="link-underline w-fit text-ivory/85 hover:text-ivory">{contact.phone}</a>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="link-underline w-fit text-ivory/85 hover:text-ivory">
                Instagram · {contact.instagramHandle}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
