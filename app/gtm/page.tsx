import type { Metadata } from "next";
import Home, { type Track } from "@/components/Home";

// The homepage for GTM engineer and GTM systems applications. Kept out of search so the track pages don't compete with the homepage.
export const metadata: Metadata = { title: "Lucas Xie", robots: { index: false, follow: true } };

const track: Track = {
  "pre": "i'm a gtm engineer who builds ",
  "hl": "the systems behind pipeline",
  "post": ".",
  "order": [
    "flow",
    "proof",
    "yoke",
    "useno",
    "useno-pipeline",
    "lucas-os"
  ],
  "proof": [
    {
      "t": "Open-source hiring-signal scanner",
      "d": "Reads Greenhouse, Lever and Ashby job boards and ranks companies by new roles: 6,190 roles at 110 companies.",
      "href": "https://github.com/lucasxie6/hiring-signal-scanner"
    },
    {
      "t": "Paid vs non-paid leads at Yoke",
      "d": "Split Meta Ads, HubSpot and GA4 data into paid and non-paid leads: 13% non-paid at baseline, working toward 35%+.",
      "href": "/work/yoke"
    }
  ]
};

export default function GtmPage() {
  return <Home track={track} />;
}
