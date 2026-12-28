import { areas, pullRequests } from "./pull-requests";
import {
  commitsNote, commitsOf, commitsTitle, experiments, experimentsTitle, githubUrl, intro, lanes,
  lanesTitle, learning, learningTitle, months, nextIntro, nextPlans, nextTitle, portfolioUrl, projects,
  streams, title, type Project,
} from "./year";

const table = (head: string[], rows: (string | number)[][]) =>
  [head, head.map((_, i) => (i ? "---:" : "---")), ...rows]
    .map((row) => `| ${row.join(" | ")} |`)
    .join("\n");

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

function commitBars() {
  const totals = months.map((_, m) => streams.reduce((sum, s) => sum + s.commits[m], 0));
  const most = Math.max(...totals);
  const bars = months.map((month, m) => {
    const bar = "█".repeat(Math.max(1, Math.round((totals[m] / most) * 24)));
    return `${month}  ${bar} ${totals[m]}`;
  });
  return ["```text", ...bars, "```"].join("\n");
}

function chapter(project: Project) {
  return [
    `## ${project.name}`,
    `**${project.title}**`,
    `*${project.when[0].toUpperCase()}${project.when.slice(1)}*`,
    project.text,
    list(project.facts),
    ...(project.stack.length ? [`Built with ${project.stack.map((s) => `\`${s}\``).join(" ")}`] : []),
    ...project.story.flatMap((moment) => [`### ${moment.title}`, `*${moment.when}*`, moment.text]),
  ];
}

/** The whole recap as one Markdown document, built from the same data as the page. */
export const recapMarkdown = [
  `# ${title}`,
  intro,
  `[Portfolio](${portfolioUrl}) · [GitHub](${githubUrl})`,
  `## ${lanesTitle}`,
  list(lanes.map((lane) => `[${lane.name}](${lane.href}): ${lane.dates}`)),
  `## ${commitsTitle}`,
  commitsNote,
  commitBars(),
  table(
    ["Project", "Total", ...months],
    streams.map((s) => [s.name, `**${commitsOf(s.id)}**`, ...s.commits.map((n) => n || "·")]),
  ),
  ...Object.values(projects).flatMap(chapter),
  "### Pull requests by area",
  table(
    ["Area", "Opened", "Merged"],
    areas.map((area) => {
      const opened = pullRequests.filter((pr) => pr.area === area);
      return [area, opened.length, opened.filter((pr) => pr.state === "merged").length];
    }),
  ),
  `## ${experimentsTitle}`,
  list(experiments.map((item) => `**[${item.name}](${item.href})**, ${item.when}. ${item.text}`)),
  "## Learning",
  learningTitle + ".",
  list(learning.map((item) => `**${item.what}**, ${item.when}: ${item.detail}`)),
  "By October that turned into the API behind [Kosh](#kosh).",
  `## ${nextTitle}`,
  nextIntro,
  ...nextPlans.flatMap((plan) => [
    `### ${plan.title}`,
    list(plan.items.map((item) => `**${item.what}**: ${item.detail}`)),
  ]),
].join("\n\n");
