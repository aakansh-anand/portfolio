import { RiArrowRightLine } from "@remixicon/react";
import Link from "next/link";
export { Reveal } from "@/components/site/Reveal";

export function PageHeader({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <header className="mb-12 max-w-2xl sm:mb-16">
      <h1 className="font-serif text-6xl tracking-tight text-balance sm:text-8xl">
        {title}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        {children}
      </p>
    </header>
  );
}

export function RecapButton() {
  return (
    <Link
      href="/2026"
      className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-3.5 font-bold text-background"
    >
      See my years - 2026
      <RiArrowRightLine className="size-5 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export const card =
  "rounded-2xl border border-border bg-background/60 p-6 backdrop-blur-sm";
