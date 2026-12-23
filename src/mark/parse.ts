import { parseMarkdown, type BlockNode } from "@tanstack/markdown";
import { parse } from "yaml";
import { z } from "zod";

const Frontmatter = z.object({ listing: z.boolean().optional() });

export function parseMark(text: string) {
  const document = parseMarkdown(text);
  makeListsLoose(document.children);
  const data = document.frontmatter ? parse(document.frontmatter) : null;
  return { document, frontmatter: Frontmatter.parse(data ?? {}) };
}

// Keep paragraph wrappers in every list item, regardless of blank lines.
function makeListsLoose(blocks: BlockNode[]): void {
  for (const block of blocks) {
    if (block.type === "list") block.loose = true;

    if (block.type === "list" || block.type === "footnotes") {
      for (const item of block.items) makeListsLoose(item.children);
    } else if (
      block.type === "blockquote" ||
      block.type === "callout" ||
      block.type === "component"
    ) {
      makeListsLoose(block.children);
    }
  }
}
