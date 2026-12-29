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

const COMMUNITY_GROUPS: Record<string, string> = {
  "Topics heavily tested": "tip-topics",
  Surprises: "tip-surprises",
  "Time management": "tip-time",
  "Resources, ranked by how often the community points to them": "tip-resources",
  "Hands-on practice": "tip-practice",
  Traps: "tip-traps",
  Sources: "tip-sources",
  "Exam guide: what changed since launch": "tip-guide",
};

function headingText(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(headingText).join("");
}

function sectionKind(title: string): { className: string[]; tagName: "aside" | "section" } | null {
  if (title === "Exam traps") {
    return { tagName: "aside", className: ["callout-traps"] };
  }
  if (title === "Key decisions") {
    return { tagName: "aside", className: ["callout-decisions"] };
  }
  if (title === "Newer than Summer '25") {
    return { tagName: "aside", className: ["callout-newer"] };
  }
  const tipClass = COMMUNITY_GROUPS[title];
  if (tipClass) {
    return { tagName: "section", className: ["tip-group", tipClass] };
  }
  return null;
}

function rehypeSectionCallouts() {
  return (tree: HastNode) => {
    const children = tree.children ?? [];
    const next: HastNode[] = [];

    for (let index = 0; index < children.length; index += 1) {
      const node = children[index];
      const title = node.tagName === "h3" ? headingText(node).trim() : "";
      const kind = title ? sectionKind(title) : null;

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
        tagName: kind.tagName,
        properties: {
          className: kind.className,
        },
        children: group,
      });
    }

    tree.children = next;
  };
}

const components: Components = {
  a({ href, children }) {
    const external = Boolean(href && /^https?:\/\//.test(href));
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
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
