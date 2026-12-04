import type { Config } from "tailwindcss";

/**
 * Tokens Vilane. Cores, tipos e escala vêm de src/styles/tokens.css.
 * Nenhuma cor fora da tabela 2.1 do briefing.
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: "var(--vilane-black)",
      g900: "var(--grafite-900)",
      g800: "var(--grafite-800)",
      c500: "var(--cinza-500)",
      c700: "var(--cinza-700)",
      off: "var(--off-white)",
      off2: "var(--off-white-2)",
      off3: "var(--off-white-3)",
      sinal: "var(--verde-sinal)",
    },
    // Cantos: só os do sistema (bloco e círculo). Raios de dentro saem da conta com --raio-bloco.
    borderRadius: { none: "0", DEFAULT: "0", bloco: "var(--raio-bloco)", full: "9999px" },
    boxShadow: { none: "none" },
    fontFamily: {
      sans: ['"Geist"', "ui-sans-serif", "sans-serif"],
      mono: ['"Geist Mono"', "ui-monospace", "monospace"],
    },
    extend: {
      maxWidth: { container: "88rem" },
      fontSize: {
        "display-1": ["var(--fs-display-1)", { lineHeight: "0.95", letterSpacing: "-0.04em", fontWeight: "500" }],
        "display-2": ["var(--fs-display-2)", { lineHeight: "0.96", letterSpacing: "-0.035em", fontWeight: "500" }],
        "display-3": ["var(--fs-display-3)", { lineHeight: "1", letterSpacing: "-0.03em", fontWeight: "500" }],
        "titulo-1": ["var(--fs-titulo-1)", { lineHeight: "1.02", letterSpacing: "-0.025em", fontWeight: "500" }],
        "titulo-2": ["var(--fs-titulo-2)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "500" }],
        "texto-l": ["var(--fs-texto-l)", { lineHeight: "1.5", letterSpacing: "-0.01em" }],
        texto: ["16px", { lineHeight: "24px", letterSpacing: "-0.005em" }],
        "texto-s": ["14px", { lineHeight: "20px", letterSpacing: "0" }],
        rotulo: ["12px", { lineHeight: "16px", letterSpacing: "0.10em", fontWeight: "500" }],
        micro: ["10px", { lineHeight: "14px", letterSpacing: "0.12em", fontWeight: "500" }],
        numeral: ["12px", { lineHeight: "16px", letterSpacing: "0.08em", fontWeight: "400" }],
      },
      spacing: {
        18: "72px",
        30: "120px",
        40: "160px",
      },
      transitionTimingFunction: {
        vilane: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        "accordion-up": "accordion-up 200ms cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
