import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Christy's identity palette — Nigerian green as accent
        // against a rich dark editorial backdrop
        primary: {
          DEFAULT: "#0A6E3A",
          light: "#12A35A",
          dark: "#064D28",
        },
        accent: {
          DEFAULT: "#D4AF37", // Gold — honours, highlights
          light: "#E8C84A",
          muted: "#B8962F",
        },
        surface: {
          DEFAULT: "#0A0A0A",
          elevated: "#141414",
          card: "#1A1A1A",
          hover: "#222222",
        },
        text: {
          primary: "#FAFAFA",
          secondary: "#A0A0A0",
          muted: "#666666",
        },
        benfica: "#E20613", // For club-specific accents
      },
      fontFamily: {
        display: ['"Outfit"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
      },
      fontSize: {
        "hero-xl": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "hero-sub": ["clamp(1rem, 2vw, 1.5rem)", { lineHeight: "1.4", letterSpacing: "0.02em" }],
        "section-title": ["clamp(2rem, 5vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "stat-value": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
      },
      spacing: {
        "section": "clamp(5rem, 12vh, 10rem)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-hero":
          "linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,1) 100%)",
        "gradient-section":
          "linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.95) 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "scale-in": "scaleIn 0.6s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
