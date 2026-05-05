/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', "sans-serif"],
        body: ['"Instrument Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        void: {
          950: "#020408",
          900: "#060d16",
          800: "#0c1a28",
          700: "#122438",
          600: "#1a3450",
        },
        electric: {
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
        },
        frost: {
          100: "#f0f9ff",
          200: "#e0f2fe",
          400: "#7dd3fc",
          600: "#0284c7",
        },
        signal: {
          green: "#4ade80",
          red: "#f87171",
          yellow: "#fbbf24",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        scan: "scan 4s linear infinite",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px -5px rgba(14,165,233,0.3)" },
          "50%": { boxShadow: "0 0 40px -5px rgba(14,165,233,0.6)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(400%)" },
        },
      },
      backgroundImage: {
        "grid-void": `linear-gradient(rgba(14,165,233,0.04) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(14,165,233,0.04) 1px, transparent 1px)`,
      },
      backgroundSize: {
        grid: "40px 40px",
      },
    },
  },
  plugins: [],
};
