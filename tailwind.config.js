/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#C9A44C",
        dark: "#0F1115"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.2)"
      }
    },
  },
  plugins: [],
}
