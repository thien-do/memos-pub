import localFont from "next/font/local";

export const rootSans = localFont({
  src: [
    { path: "./base.woff2", style: "normal" },
    { path: "./italic.woff2", style: "italic" },
  ],
  weight: "400",
  display: "swap",
});
