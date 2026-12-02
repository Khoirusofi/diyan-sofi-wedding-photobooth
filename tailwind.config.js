/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
    "./lib/**/*.{js,jsx,ts,tsx,mdx}",
    "./hooks/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F3ED",
        cream: "#F1EADF",
        champagne: "#E8DED0",
        taupe: "#B9AA98",
        softbrown: "#756453",
        charcoal: "#34302D",
        gold: "#B59A70",
      },
    },
  },
  plugins: [],
};
