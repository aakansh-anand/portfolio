import { projects } from "@/data/recap/year";

export type Screen =
  | "list" | "calendar" | "bracket" | "chart" | "form" | "transfer"
  | "code" | "globe" | "report" | "route" | "gateway" | "orbit";

export type Step = { title: string; text: string; screen: Screen };

export type World = {
  id: string;
  name: string;
  title: string;
  /** What the product is, in a sentence or two. */
  text: string;
  /** What I did on it. */
  facts: string[];
  stack: string[];
  /** How the application works, one screen at a time. */
  flow: Step[];
  color: string;
  /** Planet diameter in px on a wide screen. */
  size: number;
  orbit: 0 | 1 | 2;
  recap?: string;
  /** One piece of work worth a scene of its own. */
  feature?: {
    name: string;
    title: string;
    from: string;
    to: string;
    text: string;
    points: string[];
  };
};

const step = (screen: Screen, title: string, text: string): Step => ({
  screen,
  title,
  text,
});

/** Name, title and stack come from the recap; the rest is about the product. */
const fromRecap = (
  key: keyof typeof projects,
  extra: Pick<World, "color" | "size" | "orbit" | "text" | "facts" | "flow"> &
    Partial<Pick<World, "feature" | "stack">>,
): World => {
  const { id, name, title, stack } = projects[key];
  return { id, name, title, stack, ...extra, recap: `/2026#${id}` };
};

export const worlds: World[] = [
  fromRecap("asenion", {
    color: "#e2452a",
    size: 52,
    orbit: 0,
    text: "Asenion helps companies govern the AI they use: what each project is, what rules apply and whether it complies.",
    flow: [
      step("list", "See what needs doing",
        "Each AI project opens on an overview of what to do next."),
      step("chart", "Track compliance",
        "A dashboard shows where projects stand, and drawers list the projects behind each number."),
      step("form", "Attach a policy",
        "Policies are picked in a drawer with checkboxes, and the change can be undone."),
      step("report", "Hand over a report",
        "Assessments become documents that print as designed PDFs."),
    ],
    facts: [
      "A new visual foundation, carried through the whole app",
      "Project overview rebuilt around what needs doing next",
      "Compliance dashboard, sidebar and policy screens redesigned",
      "Assessment reports that print as designed PDFs",
    ],
    feature: {
      name: "GraphQL",
      title: "Learning GraphQL on the job",
      from: "REST endpoints",
      to: "GraphQL",
      text: "Asenion was where I learned to integrate a GraphQL API, with Apollo Client and hooks generated from the schema.",
      points: [
        "Changed queries so dashboard drawers list every project",
        "Used generated lazy query hooks for the activity log export",
        "Gave the compliance dashboard an error state when a query fails",
      ],
    },
    stack: [...projects.asenion.stack, "GraphQL", "Apollo Client"],
  }),
  {
    id: "portfolio",
    name: "Portfolio",
    title: "A portfolio you explore instead of read",
    text: "This site: a place to try motion, SVG and interaction ideas and keep the ones that work.",
    flow: [
      step("gateway", "Warp in",
        "A gateway opens into the site, and warps back out."),
      step("route", "Watch it draw",
        "A design canvas of frames, curves and cursors animates in SVG."),
      step("orbit", "Explore the work",
        "Every project is a world you can fly into."),
    ],
    facts: [
      "A gateway you warp through, in both directions",
      "A design canvas drawn and animated in SVG",
      "A universe of work you can fly into",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Motion", "SVG"],
    color: "#0ea5e9",
    size: 40,
    orbit: 0,
  },
  fromRecap("pocketfolio", {
    color: "#e5a967",
    size: 68,
    orbit: 1,
    text: "A crypto platform with investment plans, wallets, identity checks, rewards and transfers between people.",
    flow: [
      step("form", "Sign in safely",
        "Sign-up with validation, then two-factor login."),
      step("code", "Deposit crypto",
        "Scan a QR code and watch the status change live against one payment timer."),
      step("chart", "Invest",
        "Pick a plan and follow the portfolio and where rewards came from."),
      step("transfer", "Send to a person",
        "Find them, set an amount within limits, pass the security step, review and send."),
      step("chart", "Run it from the inside",
        "An admin panel manages deposits, rewards, promos and analytics."),
    ],
    facts: [
      "Peer-to-peer transfers, from first screen to finished flow",
      "Crypto deposits with QR codes and live status",
      "A move from Zustand and Axios to Redux Toolkit",
      "Referral rewards and an analytics dashboard with a leaderboard",
    ],
  }),
  fromRecap("sportsotg", {
    color: "#1f9d6b",
    size: 68,
    orbit: 1,
    text: "SportsOTG lets people book sports grounds. SportsGO is the dashboard ground owners run them from.",
    flow: [
      step("list", "Find a ground",
        "Players browse venues, with photos and the sports each one offers."),
      step("calendar", "Pick a slot",
        "Book all of a ground or part of it. Owners block and unblock slots."),
      step("bracket", "Run a tournament",
        "Fixtures fill a knockout bracket and winners move through."),
      step("chart", "Watch revenue",
        "Owners see what their grounds earn."),
    ],
    facts: [
      "A knockout bracket taken from first sketch to live match data",
      "One step-by-step form engine for complexes, grounds and tournaments",
      "A mobile app from an empty repository to a working dashboard",
      "A landing page that tells the booking story as you scroll",
    ],
    feature: {
      name: "Migration",
      title: "Moving every API call to RTK Query",
      from: "fetch() and scattered slices",
      to: "One RTK Query API",
      text: "In January I moved SportsGO's data layer onto a single API slice, with each area injecting its own endpoints and sharing one cache.",
      points: [
        "Wrote the migration plan and tracked it area by area",
        "Moved auth, users, owners, complexes, grounds, slots and bookings",
        "Tag invalidation so screens refresh after a change",
        "Removed the old code once each area was checked",
      ],
    },
  }),
  fromRecap("setupfx", {
    color: "#4a68ff",
    size: 44,
    orbit: 1,
    text: "A back office for forex brokers, where one client portal wears each broker's own brand.",
    flow: [
      step("gateway", "Load the brand",
        "Logo, colours and links load for each broker, so one build serves many."),
      step("form", "Verify the client",
        "Clients sign in and complete identity checks."),
      step("list", "Keep them told",
        "Emails go out for welcome, verification, KYC results and login alerts."),
      step("chart", "Review as admin",
        "Admins filter, sort and export eKYC records and see wallet balances."),
    ],
    facts: [
      "A new client portal whose branding loads per broker",
      "Email templates from KYC approval to login alerts",
      "Foundations for the super admin and broker admin apps",
      "Code conventions the team can cite in review",
    ],
  }),
  {
    id: "doapp",
    name: "DoApp",
    title: "A work management application",
    text: "A work management application I worked on before this year.",
    facts: [],
    stack: [],
    flow: [],
    color: "#a8b0bd",
    size: 46,
    orbit: 2,
  },
  fromRecap("kosh", {
    color: "#8b7cf6",
    size: 36,
    orbit: 2,
    text: "My own finance tracker: every rupee logged once, tagged and rolled up into a monthly report.",
    flow: [
      step("form", "Log it once",
        "Income, expenses, investments and debts, including part payments."),
      step("list", "Tag it",
        "Transactions across cash and banks, sorted by tag."),
      step("chart", "Read the month",
        "A monthly report replaces the spreadsheet."),
    ],
    facts: [
      "A product spec and database schema of my own",
      "An API for accounts, transactions, debts, investments and reports",
      "A web client with sign-up, onboarding and profile",
    ],
  }),
  fromRecap("zentoera", {
    color: "#4fa3a5",
    size: 32,
    orbit: 2,
    text: "A company and careers site for a team building low-latency trading and Web3 infrastructure.",
    flow: [
      step("code", "Boot up",
        "A boot sequence plays on arrival."),
      step("globe", "Meet the network",
        "A globe turns, drawn point by point in SVG."),
      step("list", "Browse jobs",
        "Careers list and a page for each role."),
      step("form", "Apply",
        "An application step at the end."),
    ],
    facts: [
      "A rotating network globe drawn with trigonometry and SVG",
      "Three.js crypto coins and a boot sequence on arrival",
      "Marketing, careers and application pages",
    ],
  }),
  fromRecap("meb", {
    color: "#f29c8b",
    size: 40,
    orbit: 2,
    text: "MakeEasyBooking brings hotels, activities, events and transport into one trip.",
    flow: [
      step("list", "Browse",
        "Hotels, activities and events in one place."),
      step("calendar", "Choose dates",
        "Events and stays are picked for the days of the trip."),
      step("route", "Get an itinerary",
        "The pieces are arranged into a day-by-day plan."),
    ],
    facts: [
      "Itinerary generation for a whole trip",
      "The events page and hotel page",
      "Buttons, filters and layouts that behave the same everywhere",
    ],
  }),
];
