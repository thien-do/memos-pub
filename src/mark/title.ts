import type { InlineNode, MarkdownDocument } from "@tanstack/markdown";
import { parseDocument } from "yaml";

function plainText(node: InlineNode): string {
  if ("children" in node) return node.children.map(plainText).join("");
  if (node.type === "text" || node.type === "inlineCode") return node.value;
  if (node.type === "image") return node.alt;
  return node.type === "break" ? " " : "";
}

export function getMarkTitle(document: MarkdownDocument): string | undefined {
  if (document.frontmatter) {
    const yaml = parseDocument(document.frontmatter, { logLevel: "silent" });
    const title = yaml.get("title");
    if (!yaml.errors.length && typeof title === "string" && title.trim())
      return title.trim();
  }

  const heading = document.children.find((node) => node.type === "heading");
  return heading?.children.map(plainText).join("").trim() || undefined;
}
