import localFont from "next/font/local";

export const rootMono = localFont({
  src: [
    { path: "./base.woff2", style: "normal" },
    { path: "./italic.woff2", style: "italic" },
  ],
  weight: "400 700",
  variable: "--font-mono",
  display: "swap",
});
