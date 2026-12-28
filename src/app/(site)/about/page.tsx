import { Metadata } from "next";
import { card, PageHeader, Reveal } from "@/components/site/parts";
import { Journey } from "@/components/site/Journey";
import { TechIcon } from "@/components/site/TechIcon";
import { learning } from "@/data/recap/year";

export const metadata: Metadata = {
  title: "About | Aakansh Anand",
  description: "What Aakansh Anand does and what he builds with.",
};

const TOOLKIT = [
  { group: "Web", items: ["React", "Next.js", "TypeScript", "Vite", "Tailwind", "shadcn/ui", "MUI"] },
  { group: "State and data", items: ["Redux Toolkit", "RTK Query", "Socket.IO", "Zod"] },
  { group: "Motion and graphics", items: ["Motion", "GSAP", "Three.js", "SVG", "Recharts", "Leaflet"] },
  { group: "Mobile and back end", items: ["React Native", "Expo", "NestJS", "Postgres", "Drizzle"] },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Design focused developer">
        2+ years building web and mobile. Scroll to see the progress.
      </PageHeader>

      <Journey />

      <h2 className="mb-4 mt-24 font-serif text-4xl">Learning</h2>
      <ul className="divide-y divide-border border-y border-border">
        {[
          ...learning,
          {
            when: "October and November",
            what: "Resulted in Kosh",
            detail:
              "my own finance tracker: I wrote the spec, designed the Postgres schema, built the NestJS API and wired up the web client",
          },
        ].map((item) => (
          <li
            key={item.what}
            className="grid gap-1 py-4 sm:grid-cols-[12rem_14rem_1fr] sm:gap-4"
          >
            <span className="font-mono text-xs text-muted-foreground sm:pt-1">
              {item.when}
            </span>
            <span className="font-bold">{item.what}</span>
            <span className="text-muted-foreground">{item.detail}</span>
          </li>
        ))}
      </ul>

      <h2 className="mb-4 mt-16 font-serif text-4xl">Toolkit</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {TOOLKIT.map((tool) => (
          <Reveal key={tool.group} className={card}>
            <h3 className="mb-4 font-bold">{tool.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {tool.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
                >
                  <TechIcon name={item} className="size-3.5" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </>
  );
}
