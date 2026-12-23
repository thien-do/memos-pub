import { Analytics } from "@vercel/analytics/next";
import type { ReactElement, ReactNode } from "react";
import { rootInter } from "./inter/main";
import { rootJetBrains } from "./jetbrains/main";
import "./global.css";

export function RootBox(props: { children: ReactNode }): ReactElement {
  const { children } = props;

  return (
    <html lang="en" className="dark">
      <body className={`${rootInter.className} ${rootJetBrains.variable}`}>
        <main>{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
