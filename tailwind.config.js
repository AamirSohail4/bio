/** @type {import('tailwindcss').Config} */
import { iconsPlugin } from "@iconify/tailwind4";
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        abeezee: ["ABeeZee", "sans-serif"],
      },
    },
  },
  plugins: [
    iconsPlugin({
      // Optional: include only the icons you use to reduce CSS size
      collections: {
        ri: () => import("@iconify-json/ri/icons.json"),
      },
    }),
  ],
};
