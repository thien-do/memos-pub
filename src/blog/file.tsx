import type { ReactElement } from "react";
import { MarkFile } from "@/mark/file";
import { parseMark } from "@/mark/parse";
import type { BlogTreeFile } from "./tree";

export function BlogFile(props: { file: BlogTreeFile }): ReactElement {
  const mark = parseMark(props.file.text);
  return <MarkFile document={mark.document} />;
}
