import localFont from "next/font/local";

export const rootJetBrains = localFont({
  src: [
    { path: "./base.woff2", style: "normal" },
    { path: "./italic.woff2", style: "italic" },
  ],
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});
