type Props = { value: number; className?: string };

/** Rangée d'étoiles or (note sur 5). */
export default function Stars({ value, className = "" }: Props) {
  return (
    <div className={`flex items-center gap-1 ${className}`} aria-label={`Note : ${value} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" aria-hidden className="shrink-0">
          <path
            d="M12 2.5l2.95 5.98 6.6.96-4.77 4.65 1.13 6.57L12 17.6l-5.91 3.06 1.13-6.57L2.45 9.44l6.6-.96L12 2.5z"
            fill={i < Math.round(value) ? "#C9A24B" : "rgba(201,162,75,0.22)"}
          />
        </svg>
      ))}
    </div>
  );
}
