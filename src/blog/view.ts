import { cache } from "react";
import { getGitContent } from "@/git/content";
import type { GitRepo } from "@/git/repos";
import { getGitRepos } from "@/git/repos";
import type { BlogTree } from "./tree";
import { getBlogTree } from "./tree";
import { getIsBlogPathAllowed } from "./path";

interface Owner {
  kind: "owner";
  repos: GitRepo[];
}

export type BlogView = BlogTree | Owner;

export const getBlogView = cache(async function getBlogView(
  owner: string,
  ...path: string[]
): Promise<BlogView | null> {
  // Dot segments could escape the repo in the API URL.
  if (path.some((s) => s === "." || s === "..")) return null;
  if (!getIsBlogPathAllowed(path.join("/"))) return null;

  // Head could be a repo, or the whole path is resolved in profile repo
  const [head, ...rest] = path;
  const noHead = head === undefined;

  const [inProfile, isRepo, inRepo, reposRaw] = await Promise.all([
    // Always try content in profile repo
    getBlogTree({ owner, repo: owner, segments: path }),
    // Need an explicit check if head is a repo
    noHead ? null : getGitContent({ owner, repo: head, segments: [] }),
    // Content if head is a repo
    noHead ? null : getBlogTree({ owner, repo: head, segments: rest }),
    // Root can fall back to repo list
    noHead ? getGitRepos({ owner }) : null,
  ]);

  // If head is repo, repo wins, even if content is empty
  if (isRepo !== null) return inRepo;

  // If head is not repo, but profile repo found, profile wins
  if (inProfile !== null) return inProfile;

  // Owner root without a profile repo: their repos, forks excluded
  if (reposRaw !== null) {
    const repos = reposRaw.filter((repo) => {
      return !repo.fork && getIsBlogPathAllowed(repo.name);
    });

    return { kind: "owner", repos };
  }

  return null;
});
