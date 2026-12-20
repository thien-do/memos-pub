import { getMarkTitle } from "./title";
import { parseMarkdown, type UrlTransform } from "@tanstack/markdown";
import { renderMarkdownReact } from "@tanstack/markdown/react";
import { cacheLife } from "next/cache";
import { cache, type ReactElement } from "react";
import { dropMarkAutoMD } from "./url";

const transformUrl: UrlTransform = (_url, kind, defaultUrl) =>
  kind === "link" ? dropMarkAutoMD(defaultUrl) : defaultUrl;

async function renderFile(text: string) {
  "use cache: remote";
  cacheLife("days");
  const document = parseMarkdown(text);
  return {
    title: getMarkTitle(document),
    content: (
      <>{renderMarkdownReact(document, { urlTransform: transformUrl })}</>
    ),
  };
}

export const getMarkFile = cache(renderFile);

export async function MarkFile(props: { text: string }): Promise<ReactElement> {
  return (await getMarkFile(props.text)).content;
}
