/** @type {import('tailwindcss').Config} */
// Paleta: ink navy (principal) · deep indigo (característico) · burgundy (acento) · stone gray (neutros)
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#141B34",
        mute: "#5F5B56",
        indigo: { DEFAULT: "#352F8F", deep: "#1F1B5C", soft: "#B4B6F5", tint: "#DCDBF5" },
        burgundy: { DEFAULT: "#7A1F3D", bright: "#C43D62", tint: "#F4DDE4" },
        stone: { DEFAULT: "#ECEAE6", 100: "#ECEAE6" },
        line: "#DCD9D3",
      },
      fontFamily: {
        display: ['"Inter Tight"', "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20,27,52,.04), 0 18px 48px -18px rgba(20,27,52,.18)",
      },
      borderRadius: { panel: "22px", card: "30px", wide: "32px" },
    },
  },
  plugins: [],
};
