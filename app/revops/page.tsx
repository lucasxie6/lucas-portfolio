import type { Metadata } from "next";
import Home, { type Track } from "@/components/Home";

// The homepage for RevOps, GTM ops and business systems applications. Kept out of search so the track pages don't compete with the homepage.
export const metadata: Metadata = { title: "Lucas Xie", robots: { index: false, follow: true } };

const track: Track = {
  "pre": "i make ",
  "hl": "pipeline numbers trustworthy",
  "post": ", like splitting meta ads, hubspot and ga4 into paid and non-paid leads.",
  "order": [
    "yoke",
    "lucas-os",
    "proof",
    "engine",
    "useno",
    "useno-pipeline"
  ],
  "proof": [
    {
      "t": "Paid vs non-paid leads at Yoke",
      "d": "Split Meta Ads, HubSpot and GA4 data into paid and non-paid leads: 13% non-paid at baseline, working toward 35%+.",
      "href": "/work/yoke"
    },
    {
      "t": "Cost per lead at Yoke",
      "d": "Working to cut from ~$150 toward $75, dipping as low as ~$100.",
      "href": "/work/yoke"
    }
  ]
};

export default function RevopsPage() {
  return <Home track={track} />;
}
