import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { legal, type LegalDoc } from "../../content/legal";
import { easing } from "../../design/tokens";
import { getLenis } from "../../lib/useLenis";

export type { LegalDoc };

export default function LegalModal({ doc, onClose }: { doc: LegalDoc; onClose: () => void }) {
  const open = doc !== null;
  const data = doc ? legal[doc] : null;

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && data && (
        <motion.div
          className="fixed inset-0 z-[85] flex items-end justify-center bg-ink/80 backdrop-blur-md md:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.45, ease: easing.silk }}
            role="dialog"
            aria-modal="true"
            aria-label={data.title}
            className="relative max-h-[85dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-ivory/10 bg-noir p-8 md:rounded-3xl md:p-12"
          >
            <button
              onClick={onClose}
              aria-label="Fermer"
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            <p className="eyebrow mb-3">Studio Lumière</p>
            <h2 className="font-display text-3xl text-ivory md:text-4xl">{data.title}</h2>
            <p className="mt-2 text-xs text-slate">{data.updated}</p>
            <div className="gold-rule my-7 opacity-40" />

            <div className="flex flex-col gap-7">
              {data.sections.map((s) => (
                <section key={s.h}>
                  <h3 className="font-display text-lg text-gold">{s.h}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ash">{s.p}</p>
                </section>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
