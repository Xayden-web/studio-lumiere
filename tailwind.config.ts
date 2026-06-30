import type { Config } from "tailwindcss";

/**
 * Design tokens centralisés — palette « galerie d'art / éditorial mode ».
 * Source unique de vérité partagée avec src/design/tokens.ts.
 * Univers : ENCRE profonde (écrin sombre qui fait rayonner les photos) +
 * IVOIRE chaud (texte) + un seul accent OR/AMBRE désaturé (filets, soulignés,
 * détails — jamais en aplat criard). Clin d'œil au nom « Lumière ».
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Encre (fonds — jamais noir pur)
        ink: "#0E0D10",
        noir: "#14131A",
        onyx: "#1C1A22",
        coal: "#232029",
        // Ivoire (texte chaud)
        ivory: "#F3EFE7",
        cream: "#E7E1D6",
        ash: "#A8A199",
        slate: "#6E6A63",
        // Or / ambre (accent unique, désaturé)
        gold: "#C9A24B",
        amber: "#B8893E",
        bronze: "#8C6A33",
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        sans: ['"Satoshi"', "system-ui", "-apple-system", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter2: "-0.02em",
        widelabel: "0.28em",
      },
      transitionTimingFunction: {
        silk: "cubic-bezier(0.22, 1, 0.36, 1)",
        lens: "cubic-bezier(0.16, 1, 0.3, 1)",
        soft: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      boxShadow: {
        frame: "0 40px 120px -40px rgba(0,0,0,0.85)",
        lift: "0 30px 80px -30px rgba(0,0,0,0.7)",
        gold: "0 18px 50px -18px rgba(201,162,75,0.4)",
      },
      backgroundImage: {
        "gold-line": "linear-gradient(90deg, transparent, #C9A24B, transparent)",
        "ink-fade": "linear-gradient(180deg, transparent 0%, rgba(14,13,16,0.5) 55%, #0E0D10 100%)",
        "ink-top": "linear-gradient(180deg, rgba(14,13,16,0.85) 0%, transparent 40%)",
      },
      keyframes: {
        "grain-shift": {
          "0%, 100%": { transform: "translate(0,0)" },
          "20%": { transform: "translate(-4%,3%)" },
          "40%": { transform: "translate(3%,-2%)" },
          "60%": { transform: "translate(-2%,4%)" },
          "80%": { transform: "translate(4%,-3%)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1.12) translateY(0)" },
          "100%": { transform: "scale(1.0) translateY(-1.5%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
      },
      animation: {
        "grain-shift": "grain-shift 8s steps(5) infinite",
        "ken-burns": "ken-burns 14s ease-out forwards",
        shimmer: "shimmer 2.6s linear infinite",
        blink: "blink 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
