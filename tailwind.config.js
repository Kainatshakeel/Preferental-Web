/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        lato: ["Lato", "sans-serif"],
      },
      colors: {
        primary: "#5F30E2",
        fontDark: "#333333",
        fontLight: "#8F8F8F",
        red: "#EF4852",
        green: "#00BD37",
        white: "#FFFFFF",
      },
      screens: {
        'xs': '400px',
        'sm': '600px',
        "h-sm": { raw: "(min-height: 569px)" },
        "h-md": { raw: "(min-height: 758px)" },
        "h-lg": { raw: "(min-height: 1100px)" },
        "3xl": "1700px",
      },
    },
  },
  plugins: [],
};
