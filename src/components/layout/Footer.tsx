import { Link } from "react-router-dom";
import Logo from "./Logo";
import { nav, contact, brand } from "../../content/site";
import type { LegalDoc } from "../../content/legal";

export default function Footer({ onOpenLegal }: { onOpenLegal: (d: LegalDoc) => void }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-ivory/10 bg-noir">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ash">
              {brand.baseline} à {brand.city}. {brand.tagline}
            </p>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Pied de page">
            <span className="eyebrow mb-1">Navigation</span>
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="link-underline w-fit text-sm text-ivory/80 hover:text-ivory">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="eyebrow mb-1">Studio</span>
            <a href={`mailto:${contact.email}`} className="link-underline w-fit text-sm text-ivory/80 hover:text-ivory">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="link-underline w-fit text-sm text-ivory/80 hover:text-ivory">
              {contact.phone}
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="link-underline w-fit text-sm text-ivory/80 hover:text-ivory">
              {contact.instagramHandle}
            </a>
            <span className="text-sm text-slate">{contact.address}</span>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-7 text-xs text-slate md:flex-row md:items-center md:justify-between">
          <p>© {year} {brand.name}. Tous droits réservés. — Démo conçue par Nexova.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <button onClick={() => onOpenLegal("mentions")} className="link-underline hover:text-ivory">Mentions légales</button>
            <button onClick={() => onOpenLegal("confidentialite")} className="link-underline hover:text-ivory">Confidentialité</button>
            <button onClick={() => onOpenLegal("cookies")} className="link-underline hover:text-ivory">Cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
