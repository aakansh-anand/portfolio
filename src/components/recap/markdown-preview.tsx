"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const OpenPreview = createContext<{ open: () => void; returning: boolean }>({ open: () => {}, returning: false });

/** Shows the page, or the same content as a dark Markdown file. */
export function MarkdownPreview({ rendered, source, children }: {
  rendered: ReactNode;
  source: string;
  children: ReactNode;
}) {
  const [view, setView] = useState<"page" | "preview" | "code">("page");
  const [returning, setReturning] = useState(false);

  function show(next: typeof view) {
    setView(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  if (view === "page") {
    return <OpenPreview value={{ open: () => show("preview"), returning }}>{children}</OpenPreview>;
  }

  return (
    <div className="md-view min-h-svh">
      <div className="md-bar sticky top-0 z-10">
        <div className="mx-auto flex max-w-[860px] flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2 sm:px-8">
          <p className="mr-auto hidden font-mono text-sm sm:block">2026.md</p>
          <div role="group" aria-label="Show the file as" className="flex">
            {(["preview", "code"] as const).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={view === name}
                onClick={() => show(name)}
                className="md-tab min-h-11 cursor-pointer rounded-lg px-4 font-medium capitalize"
              >
                {name}
              </button>
            ))}
          </div>
          <BackButton
            onClick={() => {
              setReturning(true);
              show("page");
            }}
          />
        </div>
      </div>
      <main className="mx-auto max-w-[860px] px-5 pt-8 pb-24 sm:px-8 sm:pt-12">
        {view === "preview"
          ? <article className="md-body">{rendered}</article>
          : <pre className="font-mono text-sm leading-relaxed break-words whitespace-pre-wrap">{source}</pre>}
      </main>
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className="ml-auto min-h-11 cursor-pointer rounded-full bg-sun px-5 font-semibold text-ink sm:ml-0"
    >
      Back to the page
    </button>
  );
}

export function MarkdownButton() {
  const { open, returning } = useContext(OpenPreview);
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (returning) ref.current?.focus({ preventScroll: true });
  }, [returning]);
  return (
    <button
      ref={ref}
      type="button"
      onClick={open}
      className="min-h-11 cursor-pointer rounded-full bg-ink px-5 font-semibold text-white"
    >
      Preview as MD
    </button>
  );
}
