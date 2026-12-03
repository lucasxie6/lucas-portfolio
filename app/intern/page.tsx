import type { Metadata } from "next";
import Home, { type Track } from "@/components/Home";

// The homepage for GTM internships applications. Kept out of search so the track pages don't compete with the homepage.
export const metadata: Metadata = { title: "Lucas Xie", robots: { index: false, follow: true } };

const track: Track = {
  "pre": "i'm a gtm engineer who builds ",
  "hl": "the systems behind pipeline",
  "post": ".",
  "order": [
    "water",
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
  ],
  "note": "Available in San Francisco from February 2027 for up to 12 months (J-1 intern visa); can start remotely from Canada in January."
};

export default function InternPage() {
  return <Home track={track} />;
}
