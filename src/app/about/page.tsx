import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { ArrowUpRight, ExternalIcon, CheckIcon } from "@/components/ui/Icons";
import { AuthorLinks } from "@/components/layout/AuthorLinks";
import { stats } from "@/data";
import { athletes } from "@/data/athletes";
import { programs } from "@/data/programs";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the Archive",
  description:
    "How Iron Legends researches, labels, and publishes bodybuilding history ‚Äî editorial policy, sources, documentation status, and limitations.",
  alternates: { canonical: "/about" },
};

const rules = [
  {
    title: "Documented, reconstructed, or attributed",
    body: "Every training program carries a status. Verified means a primary description exists. Reconstructed means the structure is our editorial synthesis. Commonly attributed means the method is associated with the athlete but was never published as a fixed plan.",
  },
  {
    title: "No invented sets and reps",
    body: "Where a source does not publish sets, reps, or rest, the row says ‚Äúnot documented‚Äù. We would rather show a gap than manufacture precision.",
  },
  {
    title: "No unlicensed photography",
    body: "The archive uses no celebrity photographs. Athlete portraits and exercise diagrams are generated as original procedural artwork. This keeps the project legall∂ªßq´^