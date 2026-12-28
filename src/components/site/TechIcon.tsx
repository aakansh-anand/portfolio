import {
  type RemixiconComponentType,
  RiBarChartLine,
  RiBox3Line,
  RiCodeLine,
  RiDatabase2Line,
  RiDatabaseLine,
  RiDropLine,
  RiFlashlightLine,
  RiLayoutLine,
  RiLeafLine,
  RiMagicLine,
  RiNextjsLine,
  RiPaletteLine,
  RiPencilRulerLine,
  RiPlugLine,
  RiReactjsLine,
  RiRocket2Line,
  RiServerLine,
  RiShapesLine,
  RiShareLine,
  RiShieldCheckLine,
  RiSmartphoneLine,
  RiSparkling2Line,
  RiStackLine,
  RiTailwindCssLine,
} from "@remixicon/react";

// Brand marks where the icon set has one, a picture of the job otherwise.
const ICONS: Record<string, RemixiconComponentType> = {
  "Apollo Client": RiRocket2Line,
  "Design tokens": RiPaletteLine,
  Drizzle: RiDropLine,
  Expo: RiSmartphoneLine,
  "Framer Motion": RiSparkling2Line,
  GraphQL: RiShareLine,
  GSAP: RiMagicLine,
  Leaflet: RiLeafLine,
  Motion: RiSparkling2Line,
  MUI: RiLayoutLine,
  NestJS: RiServerLine,
  "Next.js": RiNextjsLine,
  "Next.js 16": RiNextjsLine,
  Postgres: RiDatabaseLine,
  React: RiReactjsLine,
  "React 19": RiReactjsLine,
  "React Native": RiReactjsLine,
  Recharts: RiBarChartLine,
  "Redux Toolkit": RiStackLine,
  "RTK Query": RiDatabase2Line,
  "shadcn/ui": RiShapesLine,
  "Socket.IO": RiPlugLine,
  SVG: RiPencilRulerLine,
  Tailwind: RiTailwindCssLine,
  "Three.js": RiBox3Line,
  Turborepo: RiRocket2Line,
  Vite: RiFlashlightLine,
  Zod: RiShieldCheckLine,
};

export function TechIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  if (name === "TypeScript") {
    return (
      <span aria-hidden className={`${className} flex shrink-0 items-center justify-center rounded-[3px] bg-current`}>
        <span className="font-sans text-[8px] font-bold leading-none text-background">TS</span>
      </span>
    );
  }
  const Icon = ICONS[name] ?? RiCodeLine;
  return <Icon aria-hidden className={`${className} shrink-0`} />;
}
