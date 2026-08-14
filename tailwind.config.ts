import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0D0F12",
        "primary-accent": "#00FF87",
        "secondary-accent": "#6366F1",
        "grid-dark": "#1E222A",
        "grid-light": "#E2E8F0",
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(to right, #1E222A 1px, transparent 1px), linear-gradient(to bottom, #1E222A 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
}
export default config
