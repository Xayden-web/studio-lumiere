import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Logo from "./Logo";
import MenuOverlay from "./MenuOverlay";
import Magnetic from "../ui/Magnetic";
import { nav, cta } from "../../content/site";
import { easing } from "../../design/tokens";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: easing.silk, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-[65]"
      >
        <div
          className={`transition-colors duration-500 ${
            scrolled ? "bg-ink/80 backdrop-blur-xl border-b border-ivory/10" : "bg-transparent"
          }`}
        >
          <div className="container-x flex h-[72px] items-center justify-between">
            <Logo />

            {/* nav desktop */}
            <nav className="hidden lg:flex items-center gap-9">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `link-underline text-sm tracking-wide transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-ivory/80 hover:text-ivory"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              {/* CTA permanent desktop */}
              <Magnetic strength={0.25} className="hidden md:inline-block">
                <Link
                  to={cta.primaryTo}
                  className="group inline-flex items-center rounded-full bg-ivory px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-500 hover:bg-gold"
                >
                  {cta.primary}
                  <span className="ml-2.5 grid h-6 w-6 place-items-center rounded-full bg-ink/10 transition-transform duration-500 ease-silk group-hover:translate-x-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </Magnetic>

              {/* hamburger morph */}
              <button
                type="button"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="relative grid h-11 w-11 place-items-center rounded-full border border-ivory/15 transition-colors duration-300 hover:border-gold/50"
              >
                <span className="relative block h-3 w-5">
                  <motion.span
                    className="absolute left-0 block h-px w-5 bg-ivory"
                    animate={open ? { rotate: 45, top: "50%" } : { rotate: 0, top: 0 }}
                    style={{ translateY: open ? "-50%" : 0 }}
                    transition={{ duration: 0.4, ease: easing.silk }}
                  />
                  <motion.span
                    className="absolute bottom-0 left-0 block h-px w-5 bg-ivory"
                    animate={open ? { rotate: -45, bottom: "50%" } : { rotate: 0, bottom: 0 }}
                    style={{ translateY: open ? "50%" : 0 }}
                    transition={{ duration: 0.4, ease: easing.silk }}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
