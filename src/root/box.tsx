import { Analytics } from "@vercel/analytics/next";
import { JetBrains_Mono } from "next/font/google";
import type { ReactElement, ReactNode } from "react";
import { rootInter } from "./inter/main";
import "./global.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-mono",
});

export function RootBox(props: { children: ReactNode }): ReactElement {
  const { children } = props;

  return (
    <html lang="en" className="dark">
      <body className={`${rootInter.className} ${mono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
