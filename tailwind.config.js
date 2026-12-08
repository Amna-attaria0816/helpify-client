/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Burgundy and ivory. wine = main burgundy, plum = deep neutral (prices, cancelled),
        // moss = the one green, kept only for positive states (paid, approved, success).
        wine: { 950: "#2B0D14", 900: "#3E131C", 800: "#5B1F2A", 700: "#74303C", 600: "#8E4553", 100: "#F1E0E3" },
        plum: { 900: "#2A1D22", 800: "#3B2A30", 700: "#55434A", 100: "#ECE3E2" },
        moss: { 800: "#34502F", 700: "#4A6B43", 100: "#E4ECDD" },
        gold: { 700: "#7E6334", 600: "#97763F", 500: "#B08D57", 300: "#D9C4A0", 200: "#EBDDBF" },
        parchment: { 50: "#FFFDF8", 100: "#FAF5EA", 200: "#F1E8D6", 300: "#E2D5BA" },
        ink: { 900: "#211A1D", 700: "#443A3E", 500: "#7A6F73" },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        body: ['"Libre Franklin"', "system-ui", "sans-serif"],
        urdu: ['"Noto Naskh Arabic"', '"Noto Nastaliq Urdu"', "serif"],
      },
      boxShadow: {
        paper: "0 1px 0 rgba(176,141,87,.25), 0 14px 30px -18px rgba(62,19,28,.35)",
        lift: "0 1px 0 rgba(176,141,87,.35), 0 22px 36px -18px rgba(62,19,28,.45)",
      },
    },
  },
  plugins: [],
};
