import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function headingText(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(headingText).join("");
}

function rehypeSectionCallouts() {
  return (tree: HastNode) => {
    const children = tree.children ?? [];
    const next: HastNode[] = [];

    for (let index = 0; index < children.length; index += 1) {
      const node = children[index];
      const title = node.tagName === "h3" ? headingText(node).trim() : "";
      const kind =
        title === "Exam traps" ? "traps" : title === "Key decisions" ? "decisions" : null;

      if (!kind) {
        next.push(node);
        continue;
      }

      const group = [node];
      while (index + 1 < children.length) {
        const sibling = children[index + 1];
        if (sibling.tagName === "h2" || sibling.tagName === "h3") break;
        group.push(sibling);
        index += 1;
      }

      next.push({
        type: "element",
        tagName: "aside",
        properties: {
          className: [kind === "traps" ? "callout-traps" : "callout-decisions"],
        },
        children: group,
      });
    }

    tree.children = next;
  };
}

const components: Components = {
  blockquote({ children }) {
    return (
      <aside className="rounded-2xl border border-line bg-muted/60 px-4 py-3">{children}</aside>
    );
  },
};

export function TheoryArticle({ markdown }: { markdown: string }) {
  return (
    <article className="prose-study">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, rehypeSectionCallouts]}
        components={components}
      >
        {markdown}
      </ReactMarkdown>
    </article>
  );
}
