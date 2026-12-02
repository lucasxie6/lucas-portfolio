import type { Metadata } from "next";
import Home from "@/components/Home";

// The homepage for GTM engineer and GTM systems applications: the same page as lucasxie.me. Kept out of search.
export const metadata: Metadata = { title: "Lucas Xie", robots: { index: false, follow: true } };

export default function GtmPage() {
  return <Home />;
}
