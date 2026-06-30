import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { contact, cta } from "../../content/site";
import { easing } from "../../design/tokens";

/** Barre d'action fixe en bas (mobile/tablette) — réservation à un geste. */
export default function MobileActionBar() {
  return (
    <motion.div
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, duration: 0.7, ease: easing.silk }}
      className="fixed inset-x-0 bottom-0 z-[55] md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="m-3 flex items-center gap-2 rounded-2xl border border-ivory/12 bg-ink/85 p-2 backdrop-blur-xl shadow-frame">
        <a
          href={contact.phoneHref}
          aria-label="Appeler le studio"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-ivory/15 text-ivory"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 5c0 8.3 6.7 15 15 15a2 2 0 0 0 2-2v-2.6a1 1 0 0 0-.8-1l-3.6-.8a1 1 0 0 0-1 .4l-1 1.3a12 12 0 0 1-5.5-5.5l1.3-1a1 1 0 0 0 .4-1l-.8-3.6a1 1 0 0 0-1-.8H6a2 2 0 0 0-2 2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </a>
        <Link
          to={cta.primaryTo}
          className="flex h-12 flex-1 items-center justify-center rounded-xl bg-gold text-sm font-semibold text-ink"
        >
          {cta.primary}
        </Link>
      </div>
    </motion.div>
  );
}
