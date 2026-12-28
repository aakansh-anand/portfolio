import { Metadata } from "next";
import { Universe } from "@/components/work/Universe";

export const metadata: Metadata = {
  title: "Work | Aakansh Anand",
  description: "Explore the things Aakansh Anand has built.",
};

export default function WorkPage() {
  return <Universe />;
}
