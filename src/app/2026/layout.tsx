import type { Metadata, Viewport } from "next";
import { Gabarito } from "next/font/google";

const gabarito = Gabarito({ subsets: ["latin"], variable: "--font-gabarito" });

export const metadata: Metadata = {
  title: "2026 recap | Aakansh Anand",
  description:
    "A year of front-end work: sports booking, broker platforms, crypto investing, travel, personal finance and AI governance.",
};

export const viewport: Viewport = { themeColor: "#ffc62b" };

/** The recap has its own colours in both themes, so it doesn't follow the theme toggle. */
export default function RecapLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`recap ${gabarito.variable}`}>{children}</div>;
}
