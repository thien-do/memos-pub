import type { MarkdownDocument, UrlTransform } from "@tanstack/markdown";
import { renderMarkdownReact } from "@tanstack/markdown/react";
import { cacheLife } from "next/cache";
import type { ReactElement } from "react";
import { dropMarkAutoMD } from "./url";

const transformUrl: UrlTransform = (_url, kind, defaultUrl) =>
  kind === "link" ? dropMarkAutoMD(defaultUrl) : defaultUrl;

export async function MarkFile(props: {
  document: MarkdownDocument;
}): Promise<ReactElement> {
  "use cache: remote";
  cacheLife("days");

  return (
    <article>
      {renderMarkdownReact(props.document, {
        urlTransform: transformUrl,
        components: {
          input: ({ checked }: { checked?: boolean }) => (checked ? "[x]" : "[ ]"),
        },
      })}
    </article>
  );
}
