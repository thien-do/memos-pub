import { Analytics } from "@vercel/analytics/next";
import type { ReactElement, ReactNode } from "react";
import { rootQuattro } from "./quattro/main";
import { rootMono } from "./mono/main";
import "./global.css";

export function RootBox(props: { children: ReactNode }): ReactElement {
  const { children } = props;

  return (
    <html lang="en" className="dark">
      <body className={`${rootQuattro.className} ${rootMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
