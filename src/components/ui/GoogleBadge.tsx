import Stars from "./Stars";
import { reviews } from "../../content/site";

/** Bloc note Google mis en valeur (preuve sociale). */
export default function GoogleBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-4 rounded-full border border-gold/25 bg-onyx/70 px-5 py-3 backdrop-blur-sm ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="shrink-0">
        <path fill="#EA4335" d="M12 5.04c1.62 0 3.06.56 4.21 1.64l3.13-3.13C17.45 1.69 14.97.7 12 .7 7.7.7 3.99 3.16 2.18 6.74l3.66 2.84C6.71 6.91 9.14 5.04 12 5.04z" />
        <path fill="#4285F4" d="M23.3 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.34c-.27 1.450-1.1 2.68-2.35 3.51l3.6 2.79c2.11-1.95 3.71-4.82 3.71-8.55z" />
        <path fill="#FBBC05" d="M5.84 14.34a7.07 7.07 0 0 1 0-4.52L2.18 6.98a11.86 11.86 0 0 0 0 10.68l3.66-3.32z" />
        <path fill="#34A853" d="M12 23.3c3.24 0 5.95-1.07 7.93-2.9l-3.6-2.79c-1 .67-2.29 1.07-4.33 1.07-2.86 0-5.29-1.87-6.16-4.54l-3.66 3.32C3.99 20.84 7.7 23.3 12 23.3z" />
      </svg>
      <div className="flex flex-col leading-tight">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl text-ivory">{reviews.rating.toFixed(1)}</span>
          <Stars value={reviews.rating} />
        </div>
        <span className="text-xs text-ash">
          {reviews.count} avis · {reviews.source}
        </span>
      </div>
    </div>
  );
}
