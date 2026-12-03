import type { Metadata } from "next";
import Home, { type Track } from "@/components/Home";

// The homepage for RevOps, GTM ops and business systems applications. Kept out of search so the track pages don't compete with the homepage.
export const metadata: Metadata = { title: "Lucas Xie", robots: { index: false, follow: true } };

const track: Track = {
  "pre": "i fix ",
  "hl": "attribution and funnel reporting",
  "post": ", like paid vs non-paid leads at yoke.",
  "order": [
    "yokewater",
    "lucas-os",
    "useno",
    "useno-pipeline",
    "proof"
  ],
  // Yoke is the big panel here, told as lead data, and it links to the cost-per-lead case study (not /web's SEO one).
  "yoke": {
    "sw": "revopstitle",
    "def": "r1",
    "desc": "Meta Ads, HubSpot and GA4 data split so the team counts real new demand, plus the SEO and GEO pages built to grow it.",
    "href": "/work/yoke"
  },
  "cards": {
    "lucas-os": { "num": "5 data sources, 15+ agents" },
    "useno": { "num": "~300,000 roles a day" },
    "useno-pipeline": { "num": "funnel numbers" }
  },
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
