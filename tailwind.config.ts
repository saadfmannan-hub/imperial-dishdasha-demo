import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0A",
        imperial: "#3D0010",
        ink: "#121212",
        gold: "#D4AF37",
        "gold-bright": "#F3D77A",
        champagne: "#E8D6A3",
        pearl: "#F5F1E8",
        smoke: "#B9AEA9",
        copper: "#8B001F",
        garnet: "#6B0018"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Bodoni 72", "Didot", "Georgia", "serif"],
        body: ["Jost", "Avenir Next", "Inter", "Segoe UI", "Arial", "sans-serif"]
      },
      letterSpacing: {
        luxe: "0.22em",
        "luxe-wide": "0.42em"
      },
      backgroundImage: {
        "gold-foil":
          "linear-gradient(135deg, #F3D77A 0%, #D4AF37 45%, #A8862A 100%)",
        "imperial-night":
          "linear-gradient(180deg, #0A0A0A 0%, #3D0010 100%)",
        "imperial-rise":
          "linear-gradient(180deg, #3D0010 0%, #0A0A0A 100%)"
      },
      boxShadow: {
        gold: "0 22px 80px rgba(212, 175, 55, 0.18), 0 0 42px rgba(107, 0, 24, 0.28)",
        "gold-soft": "0 16px 50px rgba(212, 175, 55, 0.14)",
        "deep-lift": "0 30px 90px rgba(0, 0, 0, 0.58), 0 0 36px rgba(61, 0, 16, 0.32)"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        "scroll-cue": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "40%": { opacity: "1" },
          "100%": { transform: "translateY(14px)", opacity: "0" }
        }
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        "fade-in": "fade-in 1.2s ease forwards",
        "scroll-cue": "scroll-cue 2s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
