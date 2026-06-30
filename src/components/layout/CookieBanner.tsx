import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { easing } from "../../design/tokens";

const KEY = "sl-cookie-consent";

/** Bandeau cookies conforme CNIL — accepter / refuser à parité, choix mémorisé. */
export default function CookieBanner({ onManage }: { onManage: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!localStorage.getItem(KEY)) setVisible(true);
    }, 2600);
    return () => clearTimeout(t);
  }, []);

  const decide = (choice: "accept" | "refuse") => {
    localStorage.setItem(KEY, choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: easing.silk }}
          role="dialog"
          aria-label="Gestion des cookies"
          className="fixed inset-x-3 bottom-24 z-[58] mx-auto max-w-xl rounded-2xl border border-ivory/12 bg-onyx/95 p-5 backdrop-blur-xl shadow-frame md:bottom-5 md:inset-x-0"
        >
          <p className="text-sm leading-relaxed text-cream">
            Ce site n'utilise que des cookies strictement nécessaires. Vous pouvez en savoir plus dans la{" "}
            <button onClick={onManage} className="text-gold link-underline">politique cookies</button>.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={() => decide("accept")}
              className="rounded-full bg-ivory px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-gold"
            >
              Tout accepter
            </button>
            <button
              onClick={() => decide("refuse")}
              className="rounded-full border border-ivory/25 px-5 py-2 text-sm text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              Refuser
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
