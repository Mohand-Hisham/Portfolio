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
        accent: "var(--accent)",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        code: ["var(--font-mono)", "monospace"],
      },
      borderRadius: { btn: "8px", frame: "12px" },
    },
  },
  darkMode: "selector",
  plugins: [],
};
