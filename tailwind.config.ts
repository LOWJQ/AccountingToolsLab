import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        surface: "var(--color-surface)",
        "surface-subtle": "var(--color-surface-subtle)",
        "control-border": "var(--color-control-border)",
        "tool-text": "var(--color-tool-text)",
        focus: "var(--color-focus)",
        "field-error": "var(--color-field-error)",
        positive: "var(--color-positive)",
        warning: "var(--color-warning)"
      },
      boxShadow: {
        popover: "0 8px 24px -8px rgb(15 23 42 / 0.22)"
      },
      zIndex: {
        "tool-sticky": "30",
        popover: "40",
        header: "50",
        modal: "60"
      },
      transitionDuration: {
        "sticky-ui": "300ms"
      }
    }
  },
  plugins: []
};

export default config;
