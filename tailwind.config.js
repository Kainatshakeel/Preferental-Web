/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        plus: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      colors: {
        primary: "#5F30E2",
        fontDark: "#333333",
        fontLight: "#8F8F8F",
        red: "#EF4852",
        green: "#00BD37",
        white: "#FFFFFF",
      },
    },
  },
  plugins: [],
};
