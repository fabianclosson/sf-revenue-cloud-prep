import type { SlideBlock } from "@/lib/lessons";
import { RichText } from "./RichText";

const toneClass: Record<string, string> = {
  known: "border-line bg-muted/70",
  new: "border-cloud/40 bg-cloud-soft",
  trap: "border-primary/30 bg-primary-soft",
  decision: "border-accent/60 bg-accent-soft",
  tip: "border-cloud/40 bg-cloud-soft",
};

export function SlideBlocks({ blocks }: { blocks: SlideBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        if (block.type === "p") {
          return (
            <p key={index} className="text-base leading-7 text-ink">
              <RichText text={block.text} />
            </p>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5 text-base leading-7">
              {block.items.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "steps") {
          return (
            <ol key={index} className="space-y-2">
              {block.items.map((item, step) => (
                <li key={item} className="flex gap-3 text-base leading-7">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-on-primary">
                    {step + 1}
                  </span>
                  <span>
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === "table") {
          return (
            <div key={index} className="overflow-x-auto rounded-2xl border border-line">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead className="bg-muted">
                  <tr>
                    {block.headers.map((header) => (
                      <th key={header} className="px-3 py-2 font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row.join("|")} className="border-t border-line">
                      {row.map((cell) => (
                        <td key={cell} className="px-3 py-2 align-top leading-6">
                          <RichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <aside
            key={index}
            className={`rounded-2xl border px-4 py-3 ${toneClass[block.tone]}`}
          >
            <p className="text-sm font-semibold">{block.title}</p>
            {block.text ? (
              <p className="mt-1 text-sm leading-6">
                <RichText text={block.text} />
              </p>
            ) : null}
            {block.items ? (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            ) : null}
          </aside>
        );
      })}
    </div>
  );
}
