import type { Metadata } from "next";
import Link from "next/link";
import LockedWalkthrough from "@/components/LockedWalkthrough";
import { getCaseStudy } from "@/data/caseStudies";

// Yoke's unreleased comparison pages, behind the password. Linked from /work/yoke and /work/yoke-seo; kept out of search.
export const metadata: Metadata = { title: "Yoke pages · private preview", robots: { index: false, follow: false } };

export default function YokePages() {
  const tour = getCaseStudy("yoke-seo")!.walkthrough!;
  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-dm-sans)]">
    <main className="mx-auto w-full max-w-[1240px] px-5 md:px-8 pt-24 pb-16">
      <Link href="/work/yoke" className="text-[13px] text-[#6B7280] hover:text-[#111827]">← Back to the Yoke case study</Link>
      <h1 className="m-0 mt-5 text-[30px] md:text-[40px] font-semibold leading-[1.1] tracking-[-0.04em] text-[#111827]">
        Yoke&apos;s comparison pages, <span style={{ color: "#5C7A2A" }}>as they&apos;ll ship.</span>
      </h1>
      <p className="m-0 mt-3 max-w-[620px] text-[15px] leading-[1.6] text-[#6B7280]">
        The SEO and GEO pages I built at Yoke, and the tool behind them. Scroll inside the window like the real site.
      </p>
      <LockedWalkthrough slides={tour.slides} tint="#5C7A2A" note={tour.note} full />
    </main>
    </div>
  );
}
