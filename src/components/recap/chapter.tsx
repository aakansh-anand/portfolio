import type { ReactNode } from "react";
import type { Project } from "@/data/recap/year";
import { Story } from "./story";

export function Chapter({ project, tone, flip, children, extra }: {
  project: Project;
  tone: string;
  flip?: boolean;
  children: ReactNode;
  /** More to show, between the picture and the story. */
  extra?: ReactNode;
}) {
  return (
    <section id={project.id} aria-labelledby={`${project.id}-title`} className={tone}>
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={flip ? "lg:order-2" : undefined}>
            <p className="text-lg font-medium">{project.name}, {project.when}</p>
            <h2
              id={`${project.id}-title`}
              className="mt-3 font-display text-4xl leading-[1.04] font-bold text-balance sm:text-5xl"
            >
              {project.title}
            </h2>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-pretty">{project.text}</p>
            <ul className="mt-8 divide-y divide-current/25 border-y border-current/25">
              {project.facts.map((fact) => (
                <li key={fact} className="py-3 font-medium text-pretty">{fact}</li>
              ))}
            </ul>
            {project.stack.length > 0 && (
              <p className="mt-5 text-pretty">Built with {project.stack.join(", ")}.</p>
            )}
          </div>
          <div className="min-w-0">{children}</div>
        </div>
        {extra && <div className="mt-16 md:mt-20">{extra}</div>}
        <div className="mt-16 md:mt-20">
          <Story name={project.name} moments={project.story} />
        </div>
      </div>
    </section>
  );
}
