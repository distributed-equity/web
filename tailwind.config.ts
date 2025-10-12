import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", ...fontFamily.sans],
      },
      colors: {
        accent: {
          DEFAULT: "#0E7490",
          foreground: "#F8FAFC",
        },
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            color: theme("colors.slate.800"),
            a: {
              color: theme("colors.cyan.600"),
              "&:hover": {
                color: theme("colors.cyan.700"),
              },
            },
            strong: {
              color: theme("colors.slate.900"),
            },
          },
        },
        invert: {
          css: {
            color: theme("colors.slate.200"),
            a: {
              color: theme("colors.cyan.300"),
              "&:hover": {
                color: theme("colors.cyan.200"),
              },
            },
            strong: {
              color: theme("colors.white"),
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
};

export default config;
