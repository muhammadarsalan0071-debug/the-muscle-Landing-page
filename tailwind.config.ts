import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: {
          DEFAULT: "#0A0A0A",
          deep: "#000000",
        },
        charcoal: "#141414",
        offwhite: "#F2F2F0",
        graylight: "#9A9A9A",
        volt: {
          DEFAULT: "#C6FF3D",
          dim: "#9FD92E",
        },
        electric: "#3DD6FF",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
      animation: {
        "spin-slow": "spin 12s linear infinite",
        marquee: "marquee 28s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at 50% 30%, rgba(198,255,61,0.08), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
