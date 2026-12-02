/** @type {import('tailwindcss').Config} */

// Palette del brand: cambia i valori qui per aggiornare tutto il sito.
// Il bianco su "accent" ha contrasto 3,8:1: usalo solo per testi grandi e in grassetto.
// Per testi piccoli in colore accento usa "accent-hover" (5,3:1 su bianco).
const palette = {
  sage: "#9BA8A4",
  ink: "#1F1F1F",
  cream: "#F7F5F0",
  mist: "#E4E9E7",
  accent: "#1F1F1F",
  "accent-hover": "#3D3D3D",
};

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: palette,
      fontFamily: {
        heading: ["Poppins", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(31, 31, 31, 0.25)",
        card: "0 4px 24px -8px rgba(31, 31, 31, 0.14)",
      },
    },
  },
  plugins: [],
};
