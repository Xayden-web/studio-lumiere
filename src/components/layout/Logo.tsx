import { Link } from "react-router-dom";
import { brand } from "../../content/site";

/** Marque d'ouverture : pictogramme « objectif » + wordmark espacé. */
export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" aria-label={`${brand.name} — accueil`} className="group inline-flex items-center gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 transition-colors duration-500 group-hover:border-gold">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
          <circle cx="12" cy="12" r="9" fill="none" stroke="#C9A24B" strokeWidth="1.2" />
          <g fill="#C9A24B">
            <path d="M12 4 L16 8 L12 8 Z" />
            <path d="M20 12 L16 16 L16 12 Z" />
            <path d="M12 20 L8 16 L12 16 Z" />
            <path d="M4 12 L8 8 L8 12 Z" />
          </g>
          <circle cx="12" cy="12" r="2" fill="#F3EFE7" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-lg leading-none tracking-tight text-ivory">
          {brand.wordmarkA} <span className="text-gold">{brand.wordmarkB}</span>
        </span>
      )}
    </Link>
  );
}
