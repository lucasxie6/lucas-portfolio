import type { Metadata } from "next";
import Home, { type Track } from "@/components/Home";

// The homepage for founding GTM and growth generalist applications. Kept out of search so the track pages don't compete with the homepage.
export const metadata: Metadata = { title: "Lucas Xie", robots: { index: false, follow: true } };

const track: Track = {
  "pre": "i take things ",
  "hl": "from zero to users",
  "post": ". useno went from 0 to 1,100+ users with no ad spend.",
  "order": [
    "useno",
    "useno-pipeline",
    "proof",
    "yoke",
    "alvarez",
    "engine"
  ],
  "proof": [
    {
      "t": "Outbound",
      "d": "~300 recruiting agencies and 30+ Canadian universities, through Apollo, Instantly and HeyReach.",
      "href": "/work/useno"
    },
    {
      "t": "First paid placement",
      "d": "Spotted a startup hiring a software engineer, sent 3 candidates, and they hired one.",
      "href": "/work/useno"
    },
    {
      "t": "Alvarez",
      "d": "Started an apparel label: brand, storefront and $300 profit.",
      "href": "/work/alvarez"
    }
  ]
};

export default function FoundingPage() {
  return <Home track={track} />;
}
