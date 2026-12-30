import { RiArrowRightUpLine } from "@remixicon/react";
import { Metadata } from "next";
import Link from "next/link";
import { card, RecapButton } from "@/components/site/parts";
import { Eyebrow } from "@/components/site/Eyebrow";
import { MagicSpark } from "@/components/site/MagicSpark";
import { Wordmark } from "@/components/site/Wordmark";

export const metadata: Metadata = {
  title: "Home | Aakansh Anand",
  description:
    "Explore the digital archive and interactive experiences of Aakansh Anand.",
};

const SECTIONS = [
  { href: "/work", title: "Work", text: "Explore the things I have built." },
  { href: "/about", title: "About", text: "What I do and what I use." },
  { href: "/contact", title: "Contact", text: "Email, LinkedIn and GitHub." },
];

export default function HomePage() {
  return (
    <>
      <p className="mb-4">
        <Eyebrow>Design focused developer</Eyebrow>
      </p>
      <Wordmark text="Aakansh" alt="Anand" />
      <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground sm:text-2xl">
        I craft <span className="text-foreground">unforgettable</span> digital
        experiences with code and a sprinkle of magic.
        <MagicSpark />
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <RecapButton />
        <Link
          href="/work"
          className="rounded-full border border-border px-7 py-3.5 font-bold transition-colors hover:bg-accent"
        >
          Explore my work
        </Link>
      </div>

      <ul className="mt-20 grid gap-4 sm:grid-cols-3">
        {SECTIONS.map((section) => (
          <li key={section.href}>
            <Link
              href={section.href}
              className={`${card} group flex h-full flex-col gap-2 transition-colors hover:bg-accent`}
            >
              <span className="flex items-center justify-between text-lg font-bold">
                {section.title}
                <RiArrowRightUpLine className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="text-sm text-muted-foreground">
                {section.text}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
