// postcss.config.mjs
export default {
  plugins: {
    "@tailwindcss/postcss": {},
    autoprefixer: {},
  },
  // 👇 add this to silence modern CSS warnings (like DaisyUI's @property)
  postcssOptions: {
    parser: false,
    hideWarnings: true,
  },
};
