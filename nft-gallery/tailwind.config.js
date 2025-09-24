/** @type {import('tailwindcss').Config} */
export default {
content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
theme: {
  extend: {
    colors: {
      primary: "#f90e0eff", // dark slate
      accent: "#f88909ff",  // amber
      background: "#11191aff", // light gray
    },
  },
},
plugins: [],
}

