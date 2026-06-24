import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#202124",
        muted: "#667085",
        line: "#dde3ea",
        paper: "#fffdf8",
        soft: "#f3f7f1",
        mint: "#2f8f83",
        "mint-dark": "#1f625b",
        coral: "#ee6f57",
        bathblue: "#547aa5",
        warmyellow: "#f6c85f"
      },
      boxShadow: {
        soft: "0 20px 50px rgba(31, 56, 76, 0.14)"
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
