import type { ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** The same ids GitHub gives headings, so links inside the document work. */
const slug = (children: ReactNode) => String(children).toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

/** Rendered on the server, so the Markdown parser is never sent to the browser. */
export function MarkdownDocument({ source }: { source: string }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => <h2 id={slug(children)}>{children}</h2>,
        table: ({ children }) => (
          <div className="md-table" tabIndex={0} role="region" aria-label="Table"><table>{children}</table></div>
        ),
      }}
    >
      {source}
    </Markdown>
  );
}
