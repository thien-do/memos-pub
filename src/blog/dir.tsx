import { parseMarkdown } from "@tanstack/markdown";
import { parse } from "yaml";
import { z } from "zod";
import type { ReactElement } from "react";
import { MarkFile } from "@/mark/file";
import { GitContentEntry } from "@/git/content";
import { BlogTreeDir } from "./tree";

const Frontmatter = z.object({ listing: z.boolean().optional() });

function Row(props: { entry: GitContentEntry }): ReactElement {
  const { entry } = props;

  const name = entry.type === "dir" ? `${entry.name}/` : entry.name.replace(/\.md$/, "");

  return (
    <li>
      <a href={`./${name}`}>{name}</a>
    </li>
  );
}

export function BlogDir(props: { dir: BlogTreeDir }): ReactElement {
  const { dir } = props;
  const { readme, entries } = dir;

  const document = readme === null ? null : parseMarkdown(readme);
  const listing = document?.frontmatter
    ? Frontmatter.parse(parse(document.frontmatter) ?? {}).listing
    : undefined;

  if (document && listing === false) return <MarkFile content={document} />;

  return (
    <div>
      {document ? <MarkFile content={document} /> : null}
      <ul>
        {entries.map((entry) => (
          <Row key={entry.name} entry={entry} />
        ))}
      </ul>
    </div>
  );
}
