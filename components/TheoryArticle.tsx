import type { ReactNode } from "react";
import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

function textFromChildren(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(textFromChildren).join("");
  }
  if (children && typeof children === "object" && "props" in children) {
    return textFromChildren(
      (children as { props?: { children?: ReactNode } }).props?.children,
    );
  }
  return "";
}

const components: Components = {
  blockquote({ children }) {
    const text = textFromChildren(children);
    const isTrap = /legacy cpq/i.test(text);
    const isMindset = /core mindset/i.test(text);
    return (
      <aside
        className={
          isTrap
            ? "rounded-2xl border border-trap-line bg-trap-bg px-4 py-3 text-[0.98rem] leading-7 text-ink"
            : isMindset
              ? "rounded-2xl border border-accent/30 bg-accent-soft px-4 py-3 text-[0.98rem] leading-7"
              : "rounded-2xl border border-line bg-muted/60 px-4 py-3"
        }
      >
        {isTrap ? (
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-trap">
            Legacy CPQ trap
          </p>
        ) : null}
        {children}
      </aside>
    );
  },
};

export function TheoryArticle({ markdown }: { markdown: string }) {
  return (
    <article className="prose-study">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={components}
      >
        {markdown}
      </ReactMarkdown>
    </article>
  );
}
