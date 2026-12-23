import { defaultHighlighter } from "@tanstack/highlight";
import { createTanStackMarkdownHighlighter } from "@tanstack/highlight/markdown";
import type { MarkdownDocument, UrlTransform } from "@tanstack/markdown";
import { renderMarkdownReact } from "@tanstack/markdown/react";
import { cacheLife } from "next/cache";
import type { ReactNode } from "react";
import { dropMarkAutoMD } from "./url";

const highlighter = createTanStackMarkdownHighlighter(defaultHighlighter);

const transformUrl: UrlTransform = (_url, kind, defaultUrl) =>
  kind === "link" ? dropMarkAutoMD(defaultUrl) : defaultUrl;

export async function MarkFile(props: {
  document: MarkdownDocument;
}): Promise<ReactNode> {
  "use cache: remote";
  cacheLife("days");

  return renderMarkdownReact(props.document, {
    highlighter,
    urlTransform: transformUrl,
  });
}
