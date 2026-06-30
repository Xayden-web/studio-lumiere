import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import Magnetic from "./Magnetic";

type Variant = "primary" | "ghost" | "line";
type Common = { children: ReactNode; variant?: Variant; className?: string; arrow?: boolean };
type Props =
  | (Common & { to: string; href?: never; onClick?: never })
  | (Common & { href: string; to?: never; onClick?: never })
  | (Common & { onClick: () => void; to?: never; href?: never });

const styles: Record<Variant, string> = {
  primary:
    "bg-ivory text-ink hover:bg-gold hover:text-ink shadow-lift",
  ghost:
    "bg-transparent text-ivory border border-ivory/25 hover:border-gold hover:text-gold",
  line: "bg-transparent text-ivory",
};

function Arrow() {
  return (
    <span className="ml-3 grid h-7 w-7 place-items-center rounded-full bg-ink/10 transition-transform duration-500 ease-silk group-hover:translate-x-1">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Button(props: Props) {
  const { children, variant = "primary", className = "", arrow = true } = props;
  const base =
    "group inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-500 ease-silk will-change-transform";
  const cls = `${base} ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && variant !== "line" && <Arrow />}
    </>
  );

  let el: ReactNode;
  if ("to" in props && props.to) {
    el = (
      <Link to={props.to} className={cls}>
        {inner}
      </Link>
    );
  } else if ("href" in props && props.href) {
    el = (
      <a href={props.href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  } else {
    el = (
      <button type="button" onClick={(props as { onClick: () => void }).onClick} className={cls}>
        {inner}
      </button>
    );
  }

  return <Magnetic strength={0.25} className="inline-block">{el}</Magnetic>;
}
