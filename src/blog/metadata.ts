import type { Metadata } from "next";

export function getBlogMetadata(params: {
  owner: string;
  path: string[];
}): Metadata {
  const { owner, path } = params;
  const title = path.at(-1)?.replace(/\.md$/i, "") || owner;

  const icon = `https://avatars.githubusercontent.com/${owner}`;

  return { title, icons: { icon } };
}
