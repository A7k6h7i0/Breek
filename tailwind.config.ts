import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17243d",
        berry: "#ff4f94",
        aqua: "#00c4c7",
        violet: "#7857ff",
        sun: "#ffbf5f"
      },
      boxShadow: {
        glow: "0 22px 70px rgba(63, 75, 160, 0.28)",
        card: "0 18px 38px rgba(31, 42, 74, 0.14)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
