import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { GALLERY, type Photo } from "../../content/gallery";
import { usePrefersReducedMotion } from "../../lib/hooks";

const N = GALLERY.length;

/** Une couche photo plein écran : opacité + zoom continus pilotés par l'index flottant `s`. */
function Layer({ s, i, photo, reduce }: { s: MotionValue<number>; i: number; photo: Photo; reduce: boolean }) {
  // crossfade : pleine opacité quand s ≈ i, fondu linéaire vers les voisins
  const opacity = useTransform(s, [i - 1, i, i + 1], [0, 1, 0]);
  const scale = useTransform(s, [i - 1, i, i + 1], reduce ? [1, 1, 1] : [1.16, 1.04, 0.98]);
  const y = useTransform(s, [i - 1, i, i + 1], reduce ? ["0%", "0%", "0%"] : ["6%", "0%", "-6%"]);
  // la légende suit l'image, mais se révèle un poil après le fondu
  const capOpacity = useTransform(s, [i - 0.55, i - 0.2, i, i + 0.2, i + 0.55], [0, 1, 1, 1, 0]);
  const capY = useTransform(s, [i - 0.5, i], reduce ? ["0%", "0%"] : ["40%", "0%"]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.div style={{ scale, y }} className="absolute inset-0 will-change-transform">
        <img
          src={photo.src}
          alt={photo.alt}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover graded"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/45" />
      </motion.div>

      {/* légende : série / lieu / année */}
      <motion.figcaption
        style={{ opacity: capOpacity, y: capY }}
        className="absolute bottom-[clamp(2rem,8vh,5rem)] left-[clamp(1.25rem,5vw,4rem)] max-w-md"
      >
        <span className="eyebrow">{photo.serie}</span>
        <p className="mt-3 font-display text-2xl leading-tight text-ivory md:text-3xl">
          {photo.lieu}
        </p>
        <p className="mt-1 text-sm tabular-nums text-ash">{photo.annee}</p>
      </motion.figcaption>
    </motion.div>
  );
}

export default function ScrollGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // index flottant 0 → N-1 ; lissé pour un fondu soyeux
  const sRaw = useTransform(scrollYProgress, [0, 1], [0, N - 1]);
  const s = useSpring(sRaw, { stiffness: 120, damping: 30, mass: 0.4 });
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(s, "change", (v) => setIdx(Math.min(N - 1, Math.max(0, Math.round(v)))));

  return (
    <section aria-label="Galerie immersive" className="relative bg-ink" style={{ height: `${N * 90}vh` }} ref={ref}>
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {GALLERY.map((photo, i) => (
          <Layer key={photo.id} s={s} i={i} photo={photo} reduce={reduce} />
        ))}

        {/* progression — filet or + compteur */}
        <div className="pointer-events-none absolute right-[clamp(1.25rem,5vw,4rem)] top-1/2 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex">
          <span className="text-xs tabular-nums text-ash">
            <span className="text-gold">{String(idx + 1).padStart(2, "0")}</span>
            <span className="mx-1 text-slate">—</span>
            {String(N).padStart(2, "0")}
          </span>
          <div className="h-40 w-px overflow-hidden bg-ivory/15">
            <motion.div style={{ scaleY: barScale }} className="h-full w-full origin-top bg-gold" />
          </div>
        </div>

        {/* repère de section, en haut */}
        <div className="pointer-events-none absolute left-[clamp(1.25rem,5vw,4rem)] top-[88px] hidden md:block">
          <span className="eyebrow">Le livre des tirages</span>
        </div>
      </div>
    </section>
  );
}
