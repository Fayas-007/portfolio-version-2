import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090909",
        panel: "#111111",
        bone: "#F5F3EF",
        muted: "#8C8C88",
        red: "#EF2B24"
      },
      fontFamily: {
        display: [
          "Inter Tight",
          "Neue Montreal",
          "Helvetica Now",
          "Arial",
          "sans-serif"
        ],
        mono: ["IBM Plex Mono", "Space Mono", "Consolas", "monospace"]
      }
    }
  },
  plugins: []
} satisfies Config;
