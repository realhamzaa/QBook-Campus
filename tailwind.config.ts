import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        iosDark: "#000000",
        iosCardDark: "#1C1C1E",
        iosBlue: "#0A84FF",
        iosGold: "#FFD60A",
        iosLightBg: "#F2F2F7"
      },
      fontFamily: { sans: ['"AppleFont"', "-apple-system", "BlinkMacSystemFont"] }
    }
  },
  plugins: []
};
export default config;
