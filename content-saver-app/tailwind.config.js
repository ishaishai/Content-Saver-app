/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
      },
      spacing: {
        ...Array.from({ length: 200 }, (_, i) => i).reduce((acc, i) => {
          acc[i] = `${i * 4}px`;
          return acc;
        }, {}),
      },
    },
  },
  plugins: [],
};
