import fs from "node:fs";
import path from "node:path";

export type NotebookOutput = { kind: "text" | "image"; value: string };
export type NotebookCell = { type: string; source: string; outputs: NotebookOutput[] };

/** A cleaned notebook from content/notebooks/<name>.json (images live in public/work-samples/<name>/). */
export function getNotebook(name: string): NotebookCell[] {
  const file = path.join(process.cwd(), "content", "notebooks", `${name}.json`);
  return (JSON.parse(fs.readFileSync(file, "utf8")) as { cells: NotebookCell[] }).cells;
}
