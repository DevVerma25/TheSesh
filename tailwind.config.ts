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
        ink: "#0E0B12",
        plum: "#2B1B3D",
        flash: "#FAF6F0",
        magenta: "#FF2E88",
        lime: "#C6FF3D",
        cyber: "#3DDCFF",
        coral: "#FF6B4A",
      },
      fontFamily: {
        archivo: ["var(--font-archivo)", "sans-serif"],
        space: ["var(--font-space)", "sans-serif"],
        marker: ["var(--font-marker)", "cursive"],
      },
    },
  },
  plugins: [],
};
export default config;
