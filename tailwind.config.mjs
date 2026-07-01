/** @type {import('tailwindcss').Config} */
//
// Personal site — quieter counterpart to the MAGICS Lab palette.
// Cream page, deep ink text, teal as the single accent.
//
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // Page surface — warm cream, slightly desaturated.
        cream: {
          DEFAULT: "#FBF6EB",
          deep: "#F4ECDA",
          card: "#FFFBF1",
        },
        // Foreground — deep ink/navy for body.
        ink: {
          DEFAULT: "#1B2A3A",
          soft: "#3E4B5C",
          muted: "#7A8695",
        },
        // Single accent — deep teal (from the lab palette).
        teal: {
          DEFAULT: "#2E7A7A",
          dark: "#1F5F5F",
          soft: "#CFE3E1",
        },
        accent: "#2E7A7A",
        rule: "#D8CFB9",
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        eyebrow: "0.18em",
      },
      maxWidth: {
        prose: "68ch",
        page: "76rem",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
