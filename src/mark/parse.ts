import { parseMarkdown } from "@tanstack/markdown";
import { parse } from "yaml";
import { z } from "zod";

const Frontmatter = z.object({ listing: z.boolean().optional() });

export function parseMark(text: string) {
  const document = parseMarkdown(text);
  const data = document.frontmatter ? parse(document.frontmatter) : null;
  return { document, frontmatter: Frontmatter.parse(data ?? {}) };
}
