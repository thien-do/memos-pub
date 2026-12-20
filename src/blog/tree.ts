import type { GitContentEntry } from "@/git/content";
import { getGitContent } from "@/git/content";
import { getIsBlogPathAllowed, getIsBlogPathMarkdown } from "./path";

export interface BlogTreeFile {
  kind: "file";
  text: string;
}

export interface BlogTreeDir {
  kind: "dir";
  entries: GitContentEntry[];
  readme: string | null;
}

export type BlogTree = BlogTreeFile | BlogTreeDir;

/**
 * Get content within a specific repo.
 * Include auto ".md" suffix and auto folder README.
 */
export async function getBlogTree(params: {
  owner: string;
  repo: string;
  segments: string[];
}): Promise<BlogTree | null> {
  const { owner, repo, segments } = params;

  // Auto ".md" fetch. An empty ".md" at root is wasted 404
  const last = segments.at(-1);
  const mdSegments = [...segments.slice(0, -1), `${last ?? ""}.md`];
  const readmeSegments = [...segments, "README.md"];

  const [exact, autoMd, autoReadme] = await Promise.all([
    getGitContent({ owner, repo, segments }),
    getGitContent({ owner, repo, segments: mdSegments }),
    getGitContent({ owner, repo, segments: readmeSegments }),
  ]);

  // The exact "bar" — file or folder — beats the auto "bar.md".
  if (exact !== null) {
    if (exact.kind === "file")
      return getIsBlogPathMarkdown(last ?? "") ? exact : null;
    const names = new Set(exact.entries.map((entry) => entry.name));
    const entries = exact.entries
      .filter((entry) => {
        return entry.type === "dir"
          ? getIsBlogPathAllowed(entry.name)
          : entry.type === "file" && getIsBlogPathMarkdown(entry.name);
      })
      .map((entry) => {
        if (entry.type !== "file" || !entry.name.endsWith(".md")) return entry;
        const name = entry.name.slice(0, -3);
        // An exact sibling wins over the automatic .md lookup.
        if (!name || names.has(name) || !getIsBlogPathAllowed(name))
          return entry;
        return { ...entry, name };
      });

    return {
      kind: "dir",
      entries,
      readme: autoReadme?.kind === "file" ? autoReadme.text : null,
    };
  }

  // Only accept auto .md to a file
  if (autoMd?.kind === "file") return autoMd;

  return null;
}
