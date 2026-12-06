import type { Metadata } from "next";
import Home, { type Track } from "@/components/Home";

// The homepage for web, SEO and content applications. Kept out of search so the track pages don't compete with the homepage.
export const metadata: Metadata = { title: "Lucas Xie", robots: { index: false, follow: true } };

const track: Track = {
  "pre": "i build ",
  "hl": "pages that get found",
  "post": ", in google and in ai answers.",
  "order": [
    "yokewater",
    "lucas-os",
    "useno",
    "proof"
  ],
  "proof": [
    {
      "t": "84 comparison and alternatives pages drafted",
      "d": "Competitor research, sourced claims, drafting and review in one flow at Yoke; the first 5 go live with the redesign.",
      "href": "/work/yoke-seo"
    },
    {
      "t": "AI fact-checking agent",
      "d": "Researches each competitor into a sourced fact ledger and checks every claim on a page before it goes live.",
      "href": "/work/yoke-seo"
    },
    {
      "t": "AI-search baseline",
      "d": "10 buyer questions tracked in ChatGPT and Perplexity, re-run to see how often Yoke gets named.",
      "href": "/work/yoke-seo"
    }
  ]
};

export default function WebPage() {
  return <Home track={track} />;
}
