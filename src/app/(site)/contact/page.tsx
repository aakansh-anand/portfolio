import { Metadata } from "next";
import { card, PageHeader } from "@/components/site/parts";
import { RotatingLine } from "@/components/site/RotatingLine";
import { githubUrl } from "@/data/recap/year";

export const metadata: Metadata = {
  title: "Contact | Aakansh Anand",
  description: "Get in touch with Aakansh Anand.",
};

const EMAIL = "aakansh@farnodes.com";

const LINES = [
  "Have a project or a role in mind? Send me an email.",
  "Got a rough idea and no design yet? I enjoy that part.",
  "Need an interface that moves? Let's make it feel alive.",
  "Stuck between design and code? That's where I work best.",
  "Just want to say hi? My inbox is open for that too.",
];

const CHANNELS = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/aakansh-anand",
    href: "https://www.linkedin.com/in/aakansh-anand/",
  },
  { label: "GitHub", value: "github.com/aakansh-anand", href: githubUrl },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Say hello">
        <RotatingLine lines={LINES} />
      </PageHeader>
      <ul className="grid gap-4 md:grid-cols-3">
        {CHANNELS.map((channel) => (
          <li key={channel.label}>
            <a
              href={channel.href}
              {...(channel.href.startsWith("http") && {
                target: "_blank",
                rel: "noreferrer",
              })}
              className={`${card} flex h-full flex-col gap-2 transition-colors hover:bg-accent`}
            >
              <span className="font-mono text-xs text-muted-foreground">
                {channel.label}
              </span>
              <span className="break-all text-base font-bold">
                {channel.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
