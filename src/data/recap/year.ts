export const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

export type StreamId =
  | "sportsotg" | "experiments" | "setupfx" | "pocketfolio" | "zentoera" | "kosh" | "asenion";

/** Commits per month, January to December. */
export const streams: {
  id: StreamId;
  name: string;
  color: string;
  commits: number[];
}[] = [
  { id: "pocketfolio", name: "Pocketfolio", color: "bg-gold", commits: [0, 0, 0, 0, 41, 73, 38, 73, 145, 151, 83, 0] },
  { id: "sportsotg", name: "SportsOTG", color: "bg-turf", commits: [174, 163, 62, 59, 8, 9, 9, 0, 0, 1, 0, 0] },
  { id: "setupfx", name: "SetupFX", color: "bg-cobalt", commits: [0, 0, 0, 12, 17, 5, 12, 0, 0, 0, 0, 0] },
  { id: "zentoera", name: "ZentoEra", color: "bg-[#4fa3a5]", commits: [0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0] },
  { id: "kosh", name: "Kosh", color: "bg-ink", commits: [0, 0, 0, 0, 0, 0, 0, 0, 0, 18, 1, 0] },
  { id: "asenion", name: "Asenion", color: "bg-tomato", commits: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 31] },
  { id: "experiments", name: "Experiments and courses", color: "bg-[#a24fb0]", commits: [0, 2, 1, 5, 3, 1, 6, 3, 2, 2, 0, 0] },
];

export const totalCommits = streams
  .flatMap((stream) => stream.commits)
  .reduce((sum, n) => sum + n, 0);

/** Who the work was for and when. Dates are month and day in 2026. */
export const lanes: {
  name: string;
  href: string;
  color: string;
  from: [month: number, day: number];
  to: [month: number, day: number];
  dates: string;
}[] = [
  { name: "SportsOTG", href: "#sportsotg", color: "bg-turf text-white", from: [1, 2], to: [10, 11], dates: "2 January to 11 October" },
  { name: "SetupFX", href: "#setupfx", color: "bg-cobalt text-white", from: [4, 11], to: [7, 23], dates: "11 April to 23 July" },
  { name: "Pocketfolio", href: "#pocketfolio", color: "bg-gold text-ink", from: [5, 7], to: [11, 18], dates: "7 May to 18 November" },
  { name: "Courses", href: "#learning", color: "bg-sun text-ink", from: [5, 9], to: [9, 16], dates: "9 May to 16 September" },
  { name: "ZentoEra site", href: "#zentoera", color: "bg-zento text-white", from: [6, 16], to: [6, 25], dates: "16 to 25 June" },
  { name: "MakeEasyBooking", href: "#makeeasybooking", color: "bg-jaipur text-ink", from: [9, 14], to: [11, 28], dates: "14 September to 28 November" },
  { name: "Kosh", href: "#kosh", color: "bg-ink text-white", from: [10, 18], to: [11, 3], dates: "18 October to 3 November" },
  { name: "Asenion", href: "#asenion", color: "bg-tomato text-white", from: [12, 1], to: [12, 26], dates: "from 1 December" },
];

export type Moment = { when: string; title: string; text: string };

export type Project = {
  id: string;
  name: string;
  when: string;
  title: string;
  text: string;
  facts: string[];
  stack: string[];
  /** The first moment is how the project started. */
  story: Moment[];
};

export const projects = {
  sportsotg: {
    id: "sportsotg",
    name: "SportsOTG",
    when: "January to October",
    title: "A turf booking app, from the owner's desk to the phone",
    text: "SportsOTG lets people book sports grounds, and SportsGO is the dashboard the ground owners run them from. I spent the first half of the year on SportsGO: tournament brackets, booking slots, calendars, a revenue page and the forms behind them. In March I also started its mobile app from an empty repository, and in June a landing page. In summer the platform moved into one shared codebase, and I followed it there with fixes and a few API endpoints.",
    facts: [
      "485 commits across five codebases, 414 of them in the SportsGO dashboard",
      "About 270 separate changes over 95 active days",
      "A knockout bracket taken from first sketch to live match data",
      "A mobile app that went from first commit to a working dashboard in a month",
      "43 issues on the QA sheet, 36 marked done",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "shadcn/ui", "RTK Query", "Motion", "Recharts", "Leaflet", "React Native", "Expo", "GSAP"],
    story: [
      { when: "2 January", title: "How the year started", text: "I had been on SportsOTG since June 2025 and on SportsGO since October. The first commits of 2026 were a knockout bracket: match cards, connector lines, fixture setup and the logic that sends winners through." },
      { when: "6 to 9 January", title: "Half a ground or all of it", text: "Owners could now take bookings for part of a ground. In the same week the app's API calls moved into one shared layer." },
      { when: "13 to 29 January", title: "Photos, calendar and slots", text: "Image uploads and covers, a redesigned calendar, and a way to block and unblock slots. Sign-in got reCAPTCHA in both the owner and player apps." },
      { when: "2 to 16 February", title: "The QA sheet", text: "Slot colours, calendar and booking filters, 24-hour slots, a timer on one-time codes and a new profile page, while a sheet tracked everything still wrong." },
      { when: "18 to 28 February", title: "Foundations", text: "Moved the app to Tailwind 4, wrote coding standards, and refactored sign-in and the dashboard." },
      { when: "2 to 31 March", title: "A mobile app from nothing", text: "I made the first commit of the React Native app, then added its theme, animated logo, country-aware phone input, forms, tabs, sign-in and a dashboard." },
      { when: "11 to 27 March", title: "Revenue page", text: "First the interface, then real data, then a redesign with radial and donut charts." },
      { when: "2 to 22 April", title: "One form engine", text: "A reusable step-by-step form for complexes, grounds and tournaments, with redesigned cards to match. The mobile app got new venue cards too, with an image carousel and sport icons." },
      { when: "24 April to 16 May", title: "Tournaments go live", text: "The January bracket got real matches, fixtures and results, and connector lines that light up as they draw." },
      { when: "10 to 18 June", title: "A landing page that scrolls like a story", text: "Built alone for SportsGO: a phone mockup that moves through finding a ground, booking it, player cards and tournaments as you scroll." },
      { when: "June", title: "One codebase", text: "The platform's apps came together in a single repository. I added the theme guide and tidied the revenue chart and tournaments." },
      { when: "21 to 30 July", title: "Across to the back end", text: "Tournament fixes from QA, then admin API endpoints for listing users and looking up owners." },
      { when: "October", title: "Back as reviewer", text: "Checked the new player home and profile page designs before they went ahead. My last commit was on 11 October." },
    ],
  },
  setupfx: {
    id: "setupfx",
    name: "SetupFX",
    when: "11 April to July",
    title: "One broker portal that can wear any brand",
    text: "SetupFX gives forex brokers their back office. I joined on 11 April, starting with cleanup and fixes in the existing admin panel. From there I set up a new client portal whose branding loads per broker, then laid the foundations for two new admin apps: theme, dark mode, motion, sign-in screens and written code conventions.",
    facts: [
      "46 commits across six codebases, from the old admin panel to its replacements",
      "14 email templates, from KYC approval to login alerts",
      "Super admin and broker admin started on Next.js 16, Tailwind and Motion",
    ],
    stack: ["Next.js", "React", "Tailwind", "Redux Toolkit", "RTK Query", "Motion"],
    story: [
      { when: "11 April", title: "How it started", text: "I joined to work on the admin and client panels. My first pull requests, on 15 and 16 April, cleared unused files out of both." },
      { when: "21 April", title: "Commission settings", text: "Added introducing-broker types and rankings to the commission screens and tidied the settings table." },
      { when: "30 April", title: "Client panel layout", text: "Rebuilt the client stat cards on a grid and fixed the dashboard alignment." },
      { when: "13 May", title: "A new client portal", text: "First commit of the new front end, with the dashboard, sign-in and KYC areas in place." },
      { when: "14 May", title: "Email templates", text: "A base layout and 14 templates: welcome, verification, KYC results, password resets and login alerts." },
      { when: "15 May", title: "Dynamic branding", text: "Logo, colours and links now load for each broker, so one build serves many of them." },
      { when: "26 May", title: "Wallets, named properly", text: "Transfers and withdrawals stopped showing an empty account number and started saying Wallet." },
      { when: "25 June", title: "Two new admin apps", text: "Set up the super admin and broker admin with theme, dark mode and motion from the first commit." },
      { when: "29 June", title: "Conventions the team can follow", text: "Wrote guides for components, state, files and theming, each rule with an ID to cite in review." },
      { when: "10 July", title: "Sign-in and security screens", text: "Login, one-time code, password reset, two-factor settings and the dashboard shell for super admin." },
      { when: "14 to 23 July", title: "eKYC tools", text: "Export, sorting, an approved filter and date ranges, plus the wallet balance on each client." },
    ],
  },
  pocketfolio: {
    id: "pocketfolio",
    name: "Pocketfolio",
    when: "7 May to 18 November",
    title: "Six months building a crypto investing app, front to back office",
    text: "Pocketfolio is a crypto platform with investment plans, wallets, identity checks, rewards and transfers between people. I joined in its fifth month and wrote half of all the commits in the consumer app, then moved into the admin panel that runs it. It was the biggest piece of my year.",
    facts: [
      "About 400 separate changes over 111 active days",
      "459 of the consumer app's 914 commits, and 133 in the admin panel",
      "Close to 200 pull requests across the two front ends",
      "P2P transfers, crypto deposits, referral rewards and an analytics dashboard, among others",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind", "Redux Toolkit", "RTK Query", "Framer Motion", "Socket.IO", "Recharts", "Zod"],
    story: [
      { when: "8 May", title: "How it started", text: "The app had been going since January. My first job was its move to a new domain: banners, redirects and a clean handover." },
      { when: "19 to 25 May", title: "Signing in", text: "New auth pages and validation, then two-factor login that also covers Google sign-up and phones." },
      { when: "May to August", title: "A new data layer", text: "Started the move from Zustand and Axios to Redux Toolkit, one area at a time. In August I planned the rest as ten small units and finished them in five days." },
      { when: "June", title: "Crypto deposits", text: "A redesigned deposit flow with QR codes, live status, one shared payment timer and several deposits at once." },
      { when: "18 June", title: "Into the admin panel", text: "First commits on the internal side: deposit statuses, refresh and the first rewards settings." },
      { when: "25 June to September", title: "Welcome Rewards and Refer & Earn", text: "From a first page to an animated redesign in July, then sharing, monthly limits and a referral code that follows you across tabs." },
      { when: "July and August", title: "Money and time", text: "Withdrawals, a new identity-check step, and dates and currencies that respect where you are." },
      { when: "August", title: "Clearing the ground", text: "Mapped about 130 unused files for removal, then reviewed 391 more for rendering performance." },
      { when: "9 to 17 September", title: "P2P transfers", text: "Sending money to another user, from first screen to finished flow in nine days: finding the person, limits, security step, review and history." },
      { when: "September", title: "Portfolio and loading", text: "Split the portfolio page into small parts, showed where rewards came from, and gave every page its own skeleton." },
      { when: "September", title: "Running it from the inside", text: "The admin side of P2P transfers, two bonus programmes, and plan settings built from parts that could be reused." },
      { when: "29 September to 28 October", title: "The right pop-up at the right time", text: "Promos that depend on what you have done so far, shown in a fixed order after login and edited from the admin panel." },
      { when: "19 to 30 October", title: "Everything connects", text: "Rewards link to the investment behind them and back again. Sponsors became editable, tables sortable, and limits count down live." },
      { when: "2 to 12 November", title: "Community report and analytics", text: "A stepped report builder, then Welcome Rewards Analytics: an overview, an expiry timeline, referral performance and a leaderboard behind shared filters." },
      { when: "18 November", title: "Last commit", text: "The Smart Yield Pool portfolio page, matched to its Figma design. I left the team after this." },
    ],
  },
  zentoera: {
    id: "zentoera",
    name: "ZentoEra",
    when: "June",
    title: "A company site with a globe drawn by hand",
    text: "ZentoEra builds low-latency trading and Web3 infrastructure. I created its marketing and careers site from an empty folder: a boot sequence on arrival, Three.js crypto coins, and a rotating network globe projected with plain trigonometry and SVG instead of a 3D library.",
    facts: [
      "I started the repository on 16 June and had the first full version a day later",
      "Home, careers, job pages and an application step",
      "Four design directions sketched in HTML before settling on one",
    ],
    stack: ["Next.js 16", "React 19", "Three.js", "Motion", "Tailwind", "shadcn/ui"],
    story: [
      { when: "16 June", title: "How it started", text: "An empty Next.js project and a company that needed somewhere to point people." },
      { when: "17 June", title: "First version in a day", text: "The home page, careers list, job pages and application form, along with the 3D coins and the globe." },
      { when: "25 June", title: "Coins, finished", text: "The coins got proper icons and now appear together instead of one by one." },
    ],
  },
  meb: {
    id: "makeeasybooking",
    name: "MakeEasyBooking",
    when: "September to November",
    title: "Planning a whole Rajasthan trip in one place",
    text: "MakeEasyBooking brings hotels, activities, events and transport into one trip. My sprints covered the events page, itinerary generation, the hotel page, and making buttons, filters and layouts behave the same way from one page to the next.",
    facts: [
      "On my sprint list every week from mid September to late November",
      "Itinerary generation, events page and hotel page fixes",
      "Working from a tracker of 70 deliverables, 42 of them needed for launch",
    ],
    stack: [],
    story: [
      { when: "14 September", title: "How it started", text: "First sprint: the events page, itinerary generation, the hotel page and one consistent booking button." },
      { when: "21 September", title: "Ratings", text: "A rating API joined the list, alongside showing how far away each place is." },
      { when: "28 September", title: "Telling the owners", text: "Email notifications for property owners were planned in next to the trip work." },
      { when: "October and November", title: "The long middle", text: "The project stayed on my list every sprint while its scope grew to 70 tracked deliverables." },
    ],
  },
  kosh: {
    id: "kosh",
    name: "Kosh",
    when: "October and November",
    title: "Replacing my month-end spreadsheet",
    text: "Kosh is my own project: a personal finance tracker where every rupee is logged once, tagged, and rolled up into a monthly report. I wrote the product spec, designed the schema, built the API and wired up the web client.",
    facts: [
      "19 commits, 18 of them in the last two weeks of October",
      "NestJS API for accounts, transactions, tags, debts, investments and reports",
      "Next.js web client with registration, login, onboarding and profile",
    ],
    stack: ["NestJS", "Postgres", "Drizzle", "Next.js", "Turborepo", "Zod", "Redux Toolkit"],
    story: [
      { when: "18 October", title: "How it started", text: "I was tired of reconciling cash, two banks and investments in Excel, so I wrote a product spec and a ten-table schema." },
      { when: "20 October", title: "The API, in a day", text: "Sign-in with a session per device, then income, expenses, transactions and tags, then investments and debts with part payments." },
      { when: "21 October", title: "Reports, and a restart", text: "Monthly reports finished the API. I deleted the first web client and began again with clearer rules." },
      { when: "29 October", title: "Sign up and log in", text: "The web client talks to the API: registration and login, end to end." },
      { when: "3 November", title: "Profile", text: "The profile API and page. Dashboards and the mobile app are what comes next." },
    ],
  },
  asenion: {
    id: "asenion",
    name: "Asenion",
    when: "December",
    title: "Redesigning an AI governance app in a month",
    text: "Asenion helps companies govern the AI they use. I started with a new visual foundation, then carried it through the project overview, the compliance dashboard, the sidebar, the policy screens and the printed reports, splitting big redesigns into small stacked pull requests.",
    facts: [
      "53 pull requests opened, 38 merged by 24 December",
      "19 pull requests from teammates reviewed",
      "32 issues written up",
    ],
    stack: ["React", "TypeScript", "MUI", "Design tokens"],
    story: [
      { when: "1 December", title: "How it started", text: "A first test push. Two days later, seven pull requests." },
      { when: "3 December", title: "A new foundation", text: "A linen canvas, new typefaces, a light sidebar, friendlier errors, calmer notifications and a clearer sign-in." },
      { when: "6 December", title: "Project overview", text: "Rebuilt the overview around what needs doing next, with the logic and the interface as separate pull requests." },
      { when: "10 December", title: "Twelve in a day", text: "The compliance dashboard and the sidebar, first tried as one large change each, came back as two stacks of small ones." },
      { when: "14 December", title: "Adding a policy", text: "The add-policy flow got readable parts, a drawer with checkboxes, and undo." },
      { when: "17 and 18 December", title: "Reports worth printing", text: "Assessment reports now read like documents and print as designed A4 or Letter PDFs." },
      { when: "21 to 24 December", title: "The details", text: "Exports that include every record, charts that explain their errors, and filters that say what they do." },
    ],
  },
} satisfies Record<string, Project>;

export const learning = [
  { when: "May", what: "FastAPI", detail: "first setup, following ChaiCode" },
  { when: "July", what: "Node and Express", detail: "two Traversy Media crash courses" },
  { when: "July and August", what: "Authentication", detail: "a full auth system with Sheryians Coding School" },
  { when: "August and September", what: "Backend structure", detail: "Express, folders and environment setup on Udemy" },
];

export const githubUrl = "https://github.com/aakansh-anand";
export const portfolioUrl = "https://aakansh-anand.vercel.app/";

export const commitsOf = (id: StreamId) =>
  streams.filter((s) => s.id === id).flatMap((s) => s.commits).reduce((sum, n) => sum + n, 0);

// Words used by both the page and its Markdown version.
export const title = "A year of building interfaces, one industry after another";
export const intro =
  "I began 2026 building a turf booking app and ended it redesigning an AI governance platform. In between came broker portals, six months on a crypto investing app, a Rajasthan trip planner and a finance tracker of my own.";
export const lanesTitle = "Rarely one thing at a time";
export const commitsTitle = `${totalCommits.toLocaleString("en-US")} commits, with January and October the busiest months`;
export const commitsNote = `MakeEasyBooking, and any other private work, isn't counted here. The same change was often committed to more than one branch, so SportsOTG's ${commitsOf("sportsotg")} commits stand for about 270 separate changes, and Pocketfolio's ${commitsOf("pocketfolio")} for about 400.`;
export const experimentsTitle = "Smaller things I made along the way";
export const learningTitle = "I spent the middle of the year learning the back end, then used it";

export const experiments = [
  {
    name: "Moving eyes",
    when: "April",
    text: "A looping SVG with Motion. The digits at the top of the recap grew out of it.",
    href: "https://github.com/aakansh-anand/aakansh-web-playground",
  },
  {
    name: "Portfolio gateway",
    when: "April",
    text: "A portfolio you enter through a portal, with warp rings, light streaks and a way back out.",
    href: "https://github.com/aakansh-anand/portfolio",
  },
  {
    name: "Arcade portfolio",
    when: "October",
    text: "A designer's portfolio built as a game, with a pixel duck to steer through each chapter.",
    href: "https://github.com/Shane2316/Sharad-Portfolio",
  },
];

export const nextTitle = "Where to go next: 2027";
export const nextIntro =
  "AI now does most of the typing in our development work: scaffolding, screens, refactors and first drafts of tests. What stays with us is deciding what to build, knowing whether the result is right and answering for it once it ships. That is what I want to get better at, on my own and with the team.";

export const nextPlans: { title: string; items: { what: string; detail: string }[] }[] = [
  {
    title: "Skills I want to learn",
    items: [
      { what: "Kosh, inside out", detail: "Improve it, and understand how it works and how it is deployed." },
      { what: "The gaps in my applications", detail: "Get better at software development as a whole by finding what my own app is missing." },
      { what: "Automation", detail: "Automate much more of development, deployment, testing and monitoring." },
      { what: "Personal AI agents", detail: "Learn how to build my own, and the AI workarounds that go with them." },
      { what: "More from Ollama", detail: "Find more ways to put local models to work." },
      { what: "Output from limited time", detail: "Plan my hours so that the few I have produce the most." },
      { what: "Problem solving", detail: "Traditional problem solving is my weak spot, so I will practise LeetCode, data structures and algorithms, and aptitude." },
      { what: "Interview fundamentals", detail: "System design, DBMS, operating systems and networking." },
    ],
  },
  {
    title: "Towards Farnodes",
    items: [
      { what: "Gratitude first", detail: "Appreciate the opportunities I have been given." },
      { what: "Growing on two fronts", detail: "As a developer, through our work for Asenion as a client. As a designer, on any project that comes next." },
      { what: "Managing time better", detail: "Side projects such as MakeEasyBooking and Symptomate slipped because I managed my time poorly. I want to fix that." },
      { what: "What I ask of Farnodes", detail: "AI is making development faster, so teach me the skills the company needs next, and I will grow with them." },
    ],
  },
  {
    title: "Staying relevant",
    items: [
      { what: "Build a tech radar", detail: "A project of my own that tells me about new technology in software development, because keeping up by hand feels impossible." },
      { what: "Two hours a week", detail: "Explore what it finds and widen what I know about the software ecosystem." },
      { what: "Pass it on", detail: "Share with the team whatever proves useful and stable." },
    ],
  },
  {
    title: "What I want to learn from my teammates",
    items: [
      { what: "From our CTO", detail: "An honest view of my work in 2026, and what you would have me improve in 2027." },
      { what: "From Mohit", detail: "Their retrospective talks about systems, architecture and making things robust. I want to learn that, to sharpen how I think about software." },
      { what: "From Shivam", detail: "Our video editor has a feel for motion graphics. I want to design websites that play like an interactive game or video, where scrolling, clicking and hovering reveal the next frames, and Shivam may see angles I would miss." },
    ],
  },
];
