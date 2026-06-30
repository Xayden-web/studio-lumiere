import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { nav, contact, brand } from "../../content/site";
import { easing } from "../../design/tokens";
import { getLenis } from "../../lib/useLenis";

type Props = { open: boolean; onClose: () => void };

/** Menu plein écran — révélation des liens en cascade, fond encre. */
export default function MenuOverlay({ open, onClose }: Props) {
  const location = useLocation();

  // verrouille le scroll Lenis + body quand ouvert
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);

  // ferme à l'échap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] bg-ink/97 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: easing.soft }}
        >
          <div className="container-x flex min-h-[100dvh] flex-col justify-center py-28">
            <nav className="flex flex-col gap-2">
              {nav.map((item, i) => {
                const active = location.pathname === item.to;
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: easing.silk }}
                  >
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="group flex items-baseline gap-5"
                    >
                      <span className="text-xs text-gold/60 tabular-nums w-8">0{i + 1}</span>
                      <span
                        className={`font-display text-display leading-[1.05] transition-colors duration-300 ${
                          active ? "text-gold" : "text-ivory group-hover:text-gold"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-3 text-sm text-ash"
            >
              <a href={`mailto:${contact.email}`} className="link-underline">{contact.email}</a>
              <a href={contact.phoneHref} className="link-underline">{contact.phone}</a>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="link-underline">
                {contact.instagramHandle}
              </a>
              <span className="text-slate">{brand.city}</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
