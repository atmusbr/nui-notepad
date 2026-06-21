/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js}"],
  theme: {
    extend: {
      fontFamily: {
        handwriting: ['"Gloria Hallelujah"', "cursive"],
      },
    },
  },
  plugins: [],
};
