import type { ReactNode, Ref } from "react";
import type { CaseStudy as Study } from "@/data/caseStudies";

const INK = "#111827";
const MUTED = "#6B7280";
const ROW: [string, string, string][] = [
  ["~$100", "Cost per lead, best days", "Down from about $150"],
  ["56", "Stale competitor facts caught", "Flagged before any page reached review"],
  ["5", "Pages built into the new site", "The first to launch with the redesign"],
];

// The yoke pages' header, after 21st.dev's Bold Stats (Lucas picked it Dec 6, without the picture card): one huge
// number with its label beside it, a hairline, then three results with a line of context each. Other studies keep `now`.
export default function CaseHead({ study, tint, now, titleRef }: { study: Study; tint: string; now: ReactNode; titleRef?: Ref<HTMLHeadingElement> }) {
  if (study.slug !== "yoke" && study.slug !== "yoke-seo") return <>{now}</>;
  const text = study.headline ?? study.line;
  return (
    <div>
      <h1 id="intro-title" ref={titleRef} className="m-0 text-[30px] md:text-[40px] font-semibold leading-[1.1] tracking-[-0.045em]" style={{ color: INK }}>
        {text.split(/\*\*([^*]+)\*\*/g).map((part, i) => (i % 2 ? <span key={i} style={{ color: tint }}>{part}</span> : part))}
      </h1>
      <div className="mt-8 flex flex-col md:flex-row md:items-end gap-x-5 gap-y-3 border-b pb-8" style={{ borderColor: "#E5E7EB" }}>
        <span className="shrink-0 text-[80px] md:text-[96px] leading-none font-medium tracking-[-0.06em]" style={{ color: INK }}>84</span>
        <div className="max-w-[340px] md:pb-2">
          <h3 className="m-0 text-[20px] font-semibold tracking-[-0.02em]" style={{ color: INK }}>Comparison pages drafted</h3>
          <p className="m-0 mt-1 text-[14px] leading-[1.5]" style={{ color: MUTED }}>Sourced, fact-checked, built to rank in Google and get cited by ChatGPT and Perplexity.</p>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6">
        {ROW.map(([n, l, ctx]) => (
          <div key={l}>
            <p className="m-0 text-[36px] md:text-[44px] leading-none font-medium tracking-[-0.05em]" style={{ color: INK }}>{n}</p>
            <p className="m-0 mt-3 text-[14px] font-semibold leading-[1.35]" style={{ color: INK }}>{l}</p>
            <p className="m-0 mt-1 text-[13px] leading-[1.45]" style={{ color: MUTED }}>{ctx}</p>
          </div>
        ))}
      </div>
      <p className="m-0 mt-6 text-[13px]" style={{ color: MUTED }}>
        {study.meta.role} · {study.meta.timeline}
      </p>
    </div>
  );
}
