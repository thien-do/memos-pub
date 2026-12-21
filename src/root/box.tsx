import { Analytics } from "@vercel/analytics/next";
import type { ReactElement, ReactNode } from "react";
import { rootQuattro } from "./quattro/main";
import { rootJetBrains } from "./jetbrains/main";
import "./global.css";

export function RootBox(props: { children: ReactNode }): ReactElement {
  const { children } = props;

  return (
    <html lang="en" className="dark">
      <body className={`${rootQuattro.className} ${rootJetBrains.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
