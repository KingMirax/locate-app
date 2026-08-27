/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3157d5",
        dark: "#111827",
        background: "#f7f8fa",
        surface: "#ffffff",
        "text-primary": "#111827",
        "text-secondary": "#667085",
        success: "#12b76a",
        warning: "#f79009",
        error: "#f04438",
        border: "#e4e7ec",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
