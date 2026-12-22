/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Values live in app/globals.css and switch with the theme. See DESIGN.md.
      colors: {
        canvas: "var(--canvas)",
        band: "var(--band)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        xray: { DEFAULT: "#c2ef4e", ink: "#1f1633", deep: "#422082" },
      },
      fontFamily: {
        sans: ["var(--font-rubik)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-rubik)", "sans-serif"],
        code: ["var(--font-mono)", "monospace"],
      },
      borderRadius: { chip: "4px", field: "6px", btn: "8px", frame: "18px" },
    },
  },
  darkMode: "selector",
  plugins: [],
};
