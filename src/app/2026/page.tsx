import Link from "next/link";
import { Chapter } from "@/components/recap/chapter";
import { Experiments } from "@/components/recap/experiments";
import { Eyes } from "@/components/recap/eyes";
import { MarkdownDocument } from "@/components/recap/markdown-document";
import { MarkdownButton, MarkdownPreview } from "@/components/recap/markdown-preview";
import { MotionRoot } from "@/components/recap/motion-root";
import { Bracket } from "@/components/recap/pictures/bracket";
import { Flows } from "@/components/recap/pictures/flows";
import { Globe } from "@/components/recap/pictures/globe";
import { Itinerary } from "@/components/recap/pictures/itinerary";
import { LogoLoader } from "@/components/recap/pictures/logo-loader";
import { PullRequests } from "@/components/recap/pictures/pull-requests";
import { Rebrand } from "@/components/recap/pictures/rebrand";
import { Workbench } from "@/components/recap/pictures/workbench";
import { YearDots } from "@/components/recap/year-dots";
import { YearLanes } from "@/components/recap/year-lanes";
import { recapMarkdown } from "@/data/recap/markdown";
import {
  commitsNote, commitsTitle, experimentsTitle, githubUrl, intro, lanesTitle, learning, learningTitle,
  nextIntro, nextPlans, nextTitle, projects, title,
} from "@/data/recap/year";

const wrap = "mx-auto max-w-[1240px] px-5 sm:px-8";
const heading = "font-display text-4xl leading-[1.04] font-bold text-balance sm:text-5xl";

export default function Page() {
  return (
    <MarkdownPreview rendered={<MarkdownDocument source={recapMarkdown} />} source={recapMarkdown}>
      <MotionRoot>
        <header className="bg-sun">
          <div className={`${wrap} flex min-h-svh flex-col pt-4 pb-10 md:pb-14`}>
            <nav aria-label="Projects" className="flex flex-wrap items-center gap-x-6">
              <Link href="/home" className="mr-auto flex min-h-11 items-center font-display text-xl font-bold">
                Aakansh Anand
              </Link>
              <ul className="hidden gap-x-6 xl:flex">
                {Object.values(projects).map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.id}`} className="flex min-h-11 items-center font-medium underline-offset-4 hover:underline">
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
              <MarkdownButton />
            </nav>
            <div className="flex flex-1 items-center py-10">
              <Eyes />
            </div>
            <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
              <h1 className={heading}>{title}</h1>
              <p className="max-w-[58ch] text-lg leading-relaxed text-pretty">
                {intro}
              </p>
            </div>
          </div>
        </header>

        <main>
          <section id="year" aria-labelledby="lanes-title" className="bg-white">
            <div className={`${wrap} pt-16 md:pt-24`}>
              <h2 id="lanes-title" className={heading}>{lanesTitle}</h2>
              <p className="mt-5 mb-9 max-w-[64ch] text-lg leading-relaxed text-pretty">
                Every project of the year, from my first day on it in 2026 to my last. Press one to jump
                to its story.
              </p>
              <YearLanes />
            </div>
          </section>

          <section aria-labelledby="year-title" className="bg-white">
            <div className={`${wrap} py-16 md:py-24`}>
              <h2 id="year-title" className={heading}>
                {commitsTitle}
              </h2>
              <p className="mt-5 mb-9 max-w-[64ch] text-lg leading-relaxed text-pretty">
                Each dot is one commit. {commitsNote}
              </p>
              <YearDots />
            </div>
          </section>

          <Chapter project={projects.sportsotg} tone="bg-turf text-white"><Bracket /></Chapter>
          <Chapter project={projects.setupfx} tone="bg-cobalt text-white" flip><Rebrand /></Chapter>
          <Chapter project={projects.pocketfolio} tone="bg-gold text-ink" extra={<Workbench />}>
            <LogoLoader />
          </Chapter>
          <Chapter project={projects.zentoera} tone="bg-zento text-white" flip><Globe /></Chapter>
          <Chapter project={projects.meb} tone="bg-jaipur text-ink"><Itinerary /></Chapter>
          <Chapter project={projects.kosh} tone="bg-ink text-white" flip><Flows /></Chapter>
          <Chapter project={projects.asenion} tone="bg-linen text-ink"><PullRequests /></Chapter>

          <section aria-labelledby="small-title" className="bg-white">
            <div className={`${wrap} py-16 md:py-24`}>
              <h2 id="small-title" className={`${heading} mb-10`}>{experimentsTitle}</h2>
              <Experiments />
            </div>
          </section>

          <section id="learning" aria-labelledby="learning-title" className="bg-sun">
            <div className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-2 lg:gap-16`}>
              <h2 id="learning-title" className={heading}>
                {learningTitle}
              </h2>
              <div>
                <ul className="divide-y-2 divide-ink border-y-2 border-ink">
                  {learning.map((item) => (
                    <li key={item.what} className="grid gap-x-6 py-4 sm:grid-cols-[1fr_1.4fr]">
                      <p className="font-display text-2xl leading-tight font-bold">{item.what}</p>
                      <p><span className="font-semibold">{item.when}:</span> {item.detail}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-lg leading-relaxed text-pretty">
                  By October that turned into the API behind{" "}
                  <a href="#kosh" className="font-semibold underline underline-offset-4">Kosh</a>.
                </p>
              </div>
            </div>
          </section>

          <section id="next" aria-labelledby="next-title" className="bg-white">
            <div className={`${wrap} py-16 md:py-24`}>
              <h2 id="next-title" className={heading}>{nextTitle}</h2>
              <p className="mt-5 mb-12 max-w-[64ch] text-lg leading-relaxed text-pretty">{nextIntro}</p>
              {nextPlans.map((plan) => (
                <div key={plan.title} className="grid gap-x-16 gap-y-4 border-t-2 border-ink py-8 lg:grid-cols-[1fr_2fr]">
                  <h3 className="font-display text-2xl leading-tight font-bold text-balance sm:text-3xl">{plan.title}</h3>
                  <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    {plan.items.map((item) => (
                      <li key={item.what}>
                        <p className="font-semibold">{item.what}</p>
                        <p className="mt-1 text-pretty">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="bg-ink text-white">
          <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-12`}>
            <p className="font-display text-2xl font-bold">Aakansh Anand, 2026</p>
            <div className="flex flex-wrap gap-x-8">
              <a href={githubUrl} className="flex min-h-11 items-center font-medium underline underline-offset-4">GitHub</a>
              <a href="#sportsotg" className="flex min-h-11 items-center font-medium underline underline-offset-4">Back to January</a>
              <Link href="/home" className="flex min-h-11 items-center font-medium underline underline-offset-4">aakansh-anand.vercel.app</Link>
            </div>
          </div>
        </footer>
      </MotionRoot>
    </MarkdownPreview>
  );
}
