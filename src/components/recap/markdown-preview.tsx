"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const OpenPreview = createContext<{ open: () => void; returning: boolean }>({ open: () => {}, returning: false });

/** Shows the page, or the same content as a dark Markdown file. */
export function MarkdownPreview({ rendered, source, children }: {
  rendered: ReactNode;
  source: string;
  children: ReactNode;
}) {
  const [view, setView] = useState<"page" | "preview">("page");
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
        <div className="mx-auto flex max-w-[860px] items-center gap-3 px-5 py-2 sm:px-8">
          <p className="mr-auto font-mono text-sm">2026.md</p>
          <DownloadButton source={source} />
          <BackButton
            onClick={() => {
              setReturning(true);
              show("page");
            }}
          />
        </div>
      </div>
      <main className="mx-auto max-w-[860px] px-5 pt-8 pb-24 sm:px-8 sm:pt-12">
        <article className="md-body">{rendered}</article>
      </main>
    </div>
  );
}

const FILE = "aakansh-anand-2026.md";

function DownloadButton({ source }: { source: string }) {
  function download() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([source], { type: "text/markdown" }));
    link.download = FILE;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  return (
    <button
      type="button"
      aria-label="Download as Markdown"
      title="Download as Markdown"
      onClick={download}
      className="md-download grid size-11 shrink-0 cursor-pointer place-items-center rounded-full"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
      </svg>
    </button>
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
      className="min-h-11 cursor-pointer rounded-full bg-sun px-5 font-semibold text-ink"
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
