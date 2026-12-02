import type { Metadata } from "next";
import Home, { type Track } from "@/components/Home";

// The homepage for growth and product engineer applications. Kept out of search so the track pages don't compete with the homepage.
export const metadata: Metadata = { title: "Lucas Xie", robots: { index: false, follow: true } };

const track: Track = {
  "pre": "i'm a product engineer who ",
  "hl": "ships growth",
  "post": ". i built useno end to end, from figma to typescript and supabase on vercel.",
  "order": [
    "useno",
    "useno-pipeline",
    "lucas-os",
    "yoke",
    "proof",
    "engine"
  ],
  "proof": [
    {
      "t": "useno student board",
      "d": "5,400+ live internships from ~2,500 companies, for 1,100+ users.",
      "href": "https://useno.app"
    },
    {
      "t": "Open-source hiring-signal scanner",
      "d": "Reads Greenhouse, Lever and Ashby job boards and ranks companies by new roles: 6,190 roles at 110 companies.",
      "href": "https://github.com/lucasxie6/hiring-signal-scanner"
    },
    {
      "t": "More on GitHub",
      "d": "Public repos, including this site.",
      "href": "https://github.com/lucasxie6"
    }
  ]
};

export default function EngineeringPage() {
  return <Home track={track} />;
}
