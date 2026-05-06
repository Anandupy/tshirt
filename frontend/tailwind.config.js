/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#131A22",
        sand: "#F5EDE3",
        coral: "#EB6A4A",
        teal: "#0F766E",
        mist: "#EDF4F2",
      },
      boxShadow: {
        card: "0 18px 40px rgba(19, 26, 34, 0.08)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
};
