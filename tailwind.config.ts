import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#050D18",
        ink: "#07111F",
        blue: "#1677FF",
        muted: "#9CAEC5"
      },
      boxShadow: {
        card: "0 20px 80px rgba(6, 18, 36, 0.12)",
        glow: "0 0 40px rgba(22,119,255,.35)"
      }
    },
  },
  plugins: [],
};
export default config;
