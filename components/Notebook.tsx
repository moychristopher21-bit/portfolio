import type { NotebookCell } from "@/lib/notebook";
import { basePath } from "@/lib/url";

/** Chart title from a plt.title('...') call, used as the image's alt text. */
function chartTitle(source: string): string {
  const m = source.match(/plt\.title\((?:f)?['"]([^'"]+)['"]/);
  return m ? m[1].replace(/\{window\}/, "6") : "Chart output";
}

export default function Notebook({ name, cells }: { name: string; cells: NotebookCell[] }) {
  return (
    <ol className="notebook">
      {cells.map((cell, i) => (
        <li key={i} className="nb-cell">
          <span className="nb-label" aria-hidden="true">
            [{i + 1}]
          </span>
          {cell.type === "code" ? (
            <pre className="nb-code" tabIndex={0}>
              <code>{cell.source}</code>
            </pre>
          ) : (
            <p className="nb-text">{cell.source}</p>
          )}
          {cell.outputs.map((o, j) =>
            o.kind === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={j}
                className="nb-image"
                src={`${basePath}/work-samples/${name}/${o.value}`}
                alt={chartTitle(cell.source)}
                loading="lazy"
              />
            ) : (
              <pre key={j} className="nb-output" tabIndex={0}>
                {o.value}
              </pre>
            ),
          )}
        </li>
      ))}
    </ol>
  );
}
