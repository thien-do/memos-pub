import type { Metadata } from "next";
import { getMarkFile } from "@/mark/file";
import { getBlogView } from "./view";

export async function getBlogMetadata(params: {
  owner: string;
  path: string[];
}): Promise<Metadata> {
  const { owner, path } = params;
  const icon = `https://avatars.githubusercontent.com/${owner}`;
  const view = await getBlogView(owner, ...path);
  if (!view) return { icons: { icon } };

  const segment = path.at(-1);
  const fallback =
    view.kind === "file" ? segment?.replace(/\.md$/i, "") : segment;
  const text =
    view.kind === "file" ? view.text : view.kind === "dir" ? view.readme : null;
  const title = text ? (await getMarkFile(text)).title : undefined;
  return { title: title || fallback || owner, icons: { icon } };
}
