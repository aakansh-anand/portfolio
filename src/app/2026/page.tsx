import Link from "next/link";
import { Chapter } from "@/components/recap/chapter";
import { Experiments } from "@/components/recap/experiments";
import { Eyes } from "@/components/recap/eyes";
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
import { githubUrl, learning, projects, streams, totalCommits, type StreamId } from "@/data/recap/year";

const commitsOf = (id: StreamId) =>
  streams.filter((s) => s.id === id).flatMap((s) => s.commits).reduce((sum, n) => sum + n, 0);

const wrap = "mx-auto max-w-[1240px] px-5 sm:px-8";
const heading = "font-display text-4xl leading-[1.04] font-bold text-balance sm:text-5xl";

export default function Page() {
  return (
    <MotionRoot>
      <header className="bg-sun">
        <div className={`${wrap} flex min-h-svh flex-col pt-4 pb-10 md:pb-14`}>
          <nav aria-label="Projects" className="flex flex-wrap items-center gap-x-6">
            <Link href="/home" className="mr-auto flex min-h-11 items-center font-display text-xl font-bold">
              Aakansh Anand
            </Link>
            <ul className="hidden gap-x-6 lg:flex">
              {Object.values(projects).map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="flex min-h-11 items-center font-medium underline-offset-4 hover:underline">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-1 items-center py-10">
            <Eyes />
          </div>
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <h1 className={heading}>A year of building interfaces, one industry after another</h1>
            <p className="max-w-[58ch] text-lg leading-relaxed text-pretty">
              I began 2026 building a turf booking app and ended it redesigning an AI
              governance platform. In between came broker portals, six months on a crypto investing
              app, a Rajasthan trip planner and a finance tracker of my own.
            </p>
          </div>
        </div>
      </header>

      <main>
        <section id="year" aria-labelledby="lanes-title" className="bg-white">
          <div className={`${wrap} pt-16 md:pt-24`}>
            <h2 id="lanes-title" className={heading}>Rarely one thing at a time</h2>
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
              {totalCommits.toLocaleString("en-US")} commits, with January and October the busiest months
            </h2>
            <p className="mt-5 mb-9 max-w-[64ch] text-lg leading-relaxed text-pretty">
              Each dot is one commit. MakeEasyBooking, and any other private work, isn&apos;t counted
              here. The same change was often committed to more than one branch, so SportsOTG&apos;s{" "}
              {commitsOf("sportsotg")} dots stand for about 270 separate changes, and Pocketfolio&apos;s{" "}
              {commitsOf("pocketfolio")} for about 400.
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
            <h2 id="small-title" className={`${heading} mb-10`}>Smaller things I made along the way</h2>
            <Experiments />
          </div>
        </section>

        <section id="learning" aria-labelledby="learning-title" className="bg-sun">
          <div className={`${wrap} grid gap-8 py-16 md:py-24 lg:grid-cols-2 lg:gap-16`}>
            <h2 id="learning-title" className={heading}>
              I spent the middle of the year learning the back end, then used it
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
  );
}
