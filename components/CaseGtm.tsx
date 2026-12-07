import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { Sw, Dock, type Spec } from "@/components/Switch";
import { UsenoTiles, YokeBalls, YokeLogo } from "@/components/Home";

// Switchers for the two GTM case studies (useno, yoke): the hero visual, the hero numbers and the GTM section.
type Play = { phase?: string; channel: string; did: string; result: string; unit: string; href?: string; output?: string[] };
type Stat = { value: string; label: string };

const GRAIN_BG = { background: "radial-gradient(70% 90% at 0% 100%, #D6E4FF 0%, transparent 60%), radial-gradient(60% 80% at 60% 0%, #E6EEFF 0%, transparent 62%), #F5F8FF" };

function Grain({ opacity = 0.32 }: { opacity?: number }) {
  return <span aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-multiply" style={{ backgroundImage: "var(--grain)", backgroundSize: "180px", opacity }} />;
}

// The real useno site, captured from useno.app, in a browser window.
function Browser({ src, url, className = "", style }: { src: string; url: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`overflow-hidden rounded-[10px] bg-white border border-[#E5E7EB] shadow-[0_30px_60px_-30px_rgba(27,45,88,0.55)] ${className}`} style={style}>
      <div className="flex items-center gap-1.5 px-3 h-6 md:h-7 border-b border-[#F0F1F3] bg-[#FAFAFA]">
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} className="size-2 rounded-full" style={{ background: c }} />)}
        <span className="ml-2 md:ml-3 text-[9px] md:text-[10px] text-[#9CA3AF]">{url}</span>
      </div>
      <Image src={src} alt="" width={1440} height={900} className="block w-full h-auto" />
    </div>
  );
}

// The real useno board (useno-redesign), scrolling slowly inside a browser frame.
function ScrollingBoard() {
  return (
    <div className="absolute inset-0 flex items-end justify-center px-[8%] pt-[6%]">
      <div className="w-full max-w-[640px] overflow-hidden rounded-t-[12px] bg-white border border-b-0 border-[#E5E7EB] shadow-[0_30px_60px_-30px_rgba(27,45,88,0.55)]">
        <div className="flex items-center gap-1.5 px-3 h-6 md:h-7 border-b border-[#F0F1F3] bg-[#FAFAFA]">
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} className="size-2 rounded-full" style={{ background: c }} />)}
          <span className="ml-2 md:ml-3 text-[9px] md:text-[10px] text-[#9CA3AF]">useno.app/internships</span>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden">
          <Image src="/useno-product/board-tall.jpg" alt="The useno internships board, scrolling" width={1408} height={3600} className="block w-full h-auto animate-[boardscroll_22s_ease-in-out_infinite_alternate] motion-reduce:animate-none" sizes="640px" priority />
        </div>
      </div>
    </div>
  );
}

function RealSite({ look }: { look: "board" | "fan" | "landing" | "pair" }) {
  if (look === "board")
    return <div className="absolute inset-0 flex items-center justify-center p-[5%]"><Browser src="/useno-site/board.jpg" url="useno.app/internships" className="w-[86%]" /></div>;
  if (look === "landing")
    return (
      <div className="absolute inset-0 flex items-center justify-center p-[5%]">
        <Browser src="/useno-site/landing.jpg" url="useno.app" className="w-[82%]" />
      </div>
    );
  if (look === "pair")
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-[3%] px-[5%]">
        <Browser src="/useno-site/board.jpg" url="useno.app/internships" className="w-[48%]" />
        <Browser src="/useno-site/employers.jpg" url="useno.app/employers" className="w-[48%] translate-y-[8%]" />
      </div>
    );
  return (
    <div className="absolute inset-0">
      <Browser src="/useno-site/pricing.jpg" url="useno.app/pricing" className="absolute w-[56%] left-[4%] top-[18%] -rotate-[4deg] opacity-95" />
      <Browser src="/useno-site/landing.jpg" url="useno.app" className="absolute w-[56%] right-[4%] top-[14%] rotate-[4deg] opacity-95" />
      <Browser src="/useno-site/board.jpg" url="useno.app/internships" className="absolute w-[62%] left-1/2 -translate-x-1/2 top-[22%] z-10" />
    </div>
  );
}

// "The bet" visuals, built from real proof: Lucas's own job-board check, the real useno board, Yoke's lead mix.
const BOARDS = [
  { name: "LinkedIn", hits: 2, total: 25 },
  { name: "Simplify", hits: 0, total: 21 },
];

// Yoke's organic pipeline, step by step, from the case study's own facts.
const ORGANIC: { title: string; line: string; tools?: string[] }[] = [
  { title: "Research", line: "Each competitor, into a sourced fact ledger" },
  { title: "Fact-check", line: "An agent checks every claim before it ships" },
  { title: "Publish", line: "84 comparison and alternatives pages drafted, the first 5 built into the new site" },
  { title: "Get found", line: "Google, plus 10 buyer questions tracked in AI answers", tools: ["ChatGPT", "Perplexity"] },
  { title: "Measure", line: "Leads counted as paid or non-paid", tools: ["HubSpot", "GA4"] },
];

// A decoloured mesh (the background library's mesh gradient, desaturated to warm greys) for the bet.
const DECOL_BG = { background: "radial-gradient(60% 85% at 8% 12%, #E2E4DE 0%, transparent 62%), radial-gradient(55% 80% at 92% 88%, #E8E4DD 0%, transparent 60%), radial-gradient(40% 60% at 60% 30%, #ECEDEA 0%, transparent 70%), #F3F3F0" };
// The system behind the pages, explained in four steps (Lucas, 5 Dec: "explain the system, rather than showing it too much").
const SYSTEM = [
  { k: "Fact files", file: "one per competitor", line: "36 competitor records, every claim sourced and dated." },
  { k: "Fact Gate", file: "automated check", line: "An agent re-checks claims before anything ships: 56 fixes so far." },
  { k: "Blog Creator", file: "internal tool I built", line: "Turns the records into pages: 84 drafted so far." },
  { k: "Found and counted", file: "search and AI answers", line: "Made to show up in Google and AI answers, with the leads they bring tracked as non-paid." },
];

function BetSystem({ slug, flow }: { slug: string; flow: boolean }) {
  const pages = "/yoke-pages";
  return (
    <div className="cs-bet relative mt-10 overflow-hidden rounded-[22px] p-6 md:p-9" style={DECOL_BG}>
      <Grain opacity={0.26} />
      <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-end">
        <div>
          <p className="m-0 text-[56px] md:text-[72px] leading-none font-semibold tracking-[-0.055em] text-[#111827]">87%</p>
          <p className="m-0 mt-2 text-[14px] text-[#4B5563]">of leads came from paid ads{slug === "yoke" ? ", at about $150 each" : ""}</p>
        </div>
        <div>
          <div className="flex h-10 overflow-hidden rounded-[10px]">
            <div className="flex items-center px-4 text-[12.5px] font-medium text-white" style={{ width: "87%", background: "#111827" }}>paid</div>
            <div className="flex items-center justify-center text-[12.5px] font-medium text-[#111827] bg-white" style={{ width: "13%" }}>13%</div>
          </div>
          <p className="m-0 mt-2 text-[12.5px] text-[#6B7280]">Lead mix at the start. The bet: grow the white part without buying it.</p>
        </div>
      </div>
      <div className="relative mt-9 border-t border-[#111827]/10 pt-7">
        <p className="m-0 text-[18px] md:text-[21px] font-semibold tracking-[-0.02em] text-[#111827]">The system: sourced facts in, pages out</p>
        {flow ? (
          <ol className="m-0 mt-6 p-0 list-none">
            {SYSTEM.map((st, i) => (
              <li key={st.k} className="grid grid-cols-[28px_1fr] gap-x-4 md:grid-cols-[28px_190px_1fr] md:items-baseline border-b border-[#111827]/8 py-4 last:border-b-0">
                <span className="grid place-items-center size-7 rounded-full bg-[#111827] text-[12px] font-semibold text-white tabular-nums">{i + 1}</span>
                <div>
                  <p className="m-0 text-[15px] font-semibold text-[#111827]">{st.k}</p>
                  <p className="m-0 mt-0.5 font-[family-name:var(--font-dm-mono)] text-[11px] text-[#6B7280]">{st.file}</p>
                </div>
                <p className="col-start-2 md:col-start-3 m-0 mt-2 md:mt-0 text-[14px] leading-[1.55] text-[#374151]">{st.line}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="m-0 mt-6 p-0 list-none grid gap-3 md:grid-cols-4">
            {SYSTEM.map((st, i) => (
              <li key={st.k} className="relative flex flex-col rounded-[16px] bg-white/80 p-4 shadow-[0_1px_0_rgba(17,24,39,0.04)]">
                <span className="grid place-items-center size-7 rounded-full bg-[#111827] text-[12px] font-semibold text-white tabular-nums">{i + 1}</span>
                <p className="m-0 mt-3 text-[15px] font-semibold text-[#111827]">{st.k}</p>
                <p className="m-0 mt-0.5 font-[family-name:var(--font-dm-mono)] text-[10.5px] text-[#6B7280]">{st.file}</p>
                <p className="m-0 mt-3 text-[13px] leading-[1.5] text-[#374151]">{st.line}</p>
                {i < SYSTEM.length - 1 && <span aria-hidden="true" className="hidden md:block absolute -right-[9px] top-6 z-10 text-[13px] text-[#9CA3AF]">→</span>}
              </li>
            ))}
          </ol>
        )}
        <a href={pages} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1F2937] transition-colors">
          See the pages →
        </a>
      </div>
    </div>
  );
}

export function BetVisual({ slug, before }: { slug: string; before: ReactNode }) {
  if (slug === "lucas-os") return <Sw id="csbet" def="b" v={{ a: before, b: <OsBet /> }} />;
  if (slug === "yoke" || slug === "yoke-seo")
    return (
      <Sw id="csbet" def="e" v={{
        a: before,
        b: (
          <div className="cs-bet relative mt-10 overflow-hidden rounded-[20px] p-6 md:p-8" style={GRAIN_BG}>
            <Grain />
            {/* yoke-seo (linked from /web) leads with search, so it skips the cost-per-lead number. */}
            <div className="relative flex flex-wrap items-end justify-between gap-6">
              {slug === "yoke" && (
                <div>
                  <p className="m-0 text-[48px] md:text-[64px] leading-none font-semibold tracking-[-0.05em] text-[#111827]">~$150</p>
                  <p className="m-0 mt-2 text-[14px] text-[#4B5563]">per lead, the long-term average</p>
                </div>
              )}
              <p className="m-0 text-[13px] text-[#6B7280]">lead mix at baseline</p>
            </div>
            <div className={`relative ${slug === "yoke" ? "mt-8" : "mt-3"} flex h-12 overflow-hidden rounded-[10px]`}>
              <div className="flex items-center px-4 text-[13px] font-medium text-white" style={{ width: "87%", background: "#111827" }}>paid · 87%</div>
              <div className="flex items-center justify-center text-[13px] font-medium text-[#111827]" style={{ width: "13%", background: "#CDF05B" }}>13%</div>
            </div>
            <p className="relative m-0 mt-3 text-[13px] text-[#6B7280]">Only 13% of leads were non-paid.</p>
            <div className="relative mt-8 border-t border-[#111827]/10 pt-6">
              <p className="m-0 text-[17px] md:text-[19px] font-semibold tracking-[-0.015em] text-[#111827]">The GTM bet: an organic SEO and GEO pipeline</p>
              <ol className="m-0 mt-5 p-0 list-none grid gap-2 md:grid-cols-5">
                {ORGANIC.map((st, i) => (
                  <li key={st.title} className="relative flex md:flex-col gap-3 md:gap-2 rounded-[14px] bg-white/75 p-3.5">
                    <span className="grid place-items-center shrink-0 size-7 rounded-full bg-[#111827] text-[12px] font-semibold text-white tabular-nums">{i + 1}</span>
                    <div className="min-w-0">
                      <p className="m-0 text-[14px] font-semibold leading-[1.3] text-[#111827]">{st.title}</p>
                      <p className="m-0 mt-1 text-[12.5px] leading-[1.4] text-[#4B5563]">{st.line}</p>
                      {st.tools && <div className="mt-2 flex gap-1">{st.tools.map((t) => <ToolTile key={t} name={t} size={26} />)}</div>}
                    </div>
                    {i < ORGANIC.length - 1 && <span aria-hidden="true" className="hidden md:block absolute -right-[7px] top-1/2 -translate-y-1/2 z-10 text-[13px] text-[#9CA3AF]">→</span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ),
        c: (
          <div className="cs-bet mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-[#E5E7EB] py-8">
            <p className="m-0 text-[72px] md:text-[96px] leading-none font-semibold tracking-[-0.06em] text-[#111827]">$150</p>
            <p className="m-0 text-[16px] text-[#4B5563]">per lead, mostly through paid ads.</p>
          </div>
        ),
        d: <BetSystem slug={slug} flow={false} />,
        e: <BetSystem slug={slug} flow />,
      }} />
    );
  return (
    <Sw id="csbet" def="b" v={{
      a: before,
      b: (
        <div className="cs-bet mt-10 grid gap-3 md:grid-cols-[1fr_1.35fr]">
          <div className="relative overflow-hidden rounded-[18px] p-5 md:p-6 flex flex-col" style={{ background: "#F3DFD1" }}>
            <Grain opacity={0.32} />
            <p className="relative m-0 text-[17px] md:text-[19px] font-semibold tracking-[-0.015em] text-[#111827]">Job boards hide who can apply</p>
            <div className="relative mt-6 flex flex-col gap-5">
              {BOARDS.map((b) => (
                <div key={b.name}>
                  <p className="m-0 leading-none tabular-nums text-[#111827]"><span className="text-[48px] md:text-[56px] font-semibold tracking-[-0.05em]">{b.hits}</span><span className="text-[22px] text-[#6B5B50]"> / {b.total}</span></p>
                  <p className="m-0 mt-1.5 text-[14px] text-[#4B4038]">{b.name} listings say it</p>
                </div>
              ))}
            </div>
            <p className="relative m-0 mt-auto pt-6 text-[12px] text-[#6B5B50]">First page, &ldquo;software engineering intern, New York&rdquo;</p>
          </div>
          <div className="rounded-[18px] bg-[#F5F7FA] p-4 md:p-6 flex flex-col justify-center">
            <p className="m-0 mb-3 text-[12.5px] text-[#6B7280]">useno filters by who can apply</p>
            <Browser src="/useno-product/fit.jpg" url="useno.app/internships · Filters" />
          </div>
        </div>
      ),
      c: (
        <div className="cs-bet mt-10">
          <div className="flex flex-wrap gap-x-12 gap-y-4 border-y border-[#E5E7EB] py-6">
            {BOARDS.map((b) => (
              <p key={b.name} className="m-0"><span className="text-[56px] md:text-[72px] leading-none font-semibold tracking-[-0.06em] text-[#111827]">{b.hits}/{b.total}</span><span className="block mt-1 text-[13px] text-[#6B7280]">{b.name} listings say who can apply</span></p>
            ))}
          </div>
        </div>
      ),
      d: (
        <div className="cs-bet relative mt-10 overflow-hidden rounded-[20px] p-5 md:p-8" style={GRAIN_BG}>
          <Grain />
          <Browser src="/useno-site/board.jpg" url="useno.app/internships" className="relative" />
          <p className="relative m-0 mt-4 text-[13px] text-[#4B5B7C]">Roles from company career pages, with who can apply shown before you click.</p>
        </div>
      ),
    }} />
  );
}

export const CASE_SPECS = (slug: string): Spec[] => [
  {
    id: "cshero", label: "Case study hero", target: ".cs-hero", round: slug === "yoke" || slug === "yoke-seo" ? 10 : 6, def: slug === "useno" ? "k" : slug === "yoke" || slug === "yoke-seo" ? "t" : "b",
    options: slug === "lucas-os"
      ? [{ key: "b", label: "★ Terminal: the real agents, one by one" }, { key: "a", label: "Before: placeholder" }]
      : slug === "useno"
      ? [{ key: "k", label: "★ Two sides, labelled: students and agencies" }, { key: "j", label: "Real board (updated UI), scrolling" }, { key: "h", label: "Real site: landing" }, { key: "f", label: "Real site: the internships board (repeats the bet)" }, { key: "g", label: "Real site: three pages fanned" }, { key: "i", label: "Real site: board + employers" }, { key: "b", label: "Same as the homepage useno card" }, { key: "a", label: "Before: animated walkthrough" }, { key: "c", label: "Tile grid, floating (homepage alt)" }, { key: "d", label: "One glossy U icon (homepage alt)" }, { key: "e", label: "Photo + small useno card (homepage alt)" }]
      : slug === "yoke" || slug === "yoke-seo"
      ? [{ key: "p", label: "Now: blurred page stack" }, { key: "f", label: "84 squares by page family" }, { key: "s", label: "One sourced fact record (Apollo)" }, { key: "t", label: "★ The page template, labelled" }]
      : [{ key: "b", label: "★ Same as the homepage yoke card" }, { key: "a", label: "Before: animated pipeline" }, { key: "c", label: "Yoke logo in frosted glass (homepage alt)" }, { key: "d", label: "Dark: reversed logo (homepage alt)" }, { key: "e", label: "Logo + two numbers (homepage alt)" }],
  },
  {
    id: "csbet", label: "The bet visual", target: ".cs-bet", round: slug === "yoke" || slug === "yoke-seo" ? 9 : 3, def: slug === "yoke" || slug === "yoke-seo" ? "e" : "b",
    options: slug === "lucas-os"
      ? [{ key: "b", label: "★ Five sources in, one shared notes folder" }, { key: "a", label: "Before: no visual" }]
      : slug === "useno"
      ? [{ key: "b", label: "★ Proof: 2 of 25 vs the real useno board" }, { key: "c", label: "Just the numbers: 2/25, 0/21" }, { key: "d", label: "Real board only, textured" }, { key: "a", label: "Before: drawn before/after" }]
      : [{ key: "e", label: "★ Paid mix + the system, explained rows (grey wash)" }, { key: "d", label: "Paid mix + the system, 4 cards (grey wash)" }, { key: "b", label: "Before: $150 + 87/13 + 5 steps" }, { key: "c", label: "Just $150, huge" }, { key: "a", label: "Before: no visual" }],
  },
  {
    id: "csstats", label: "Hero numbers", target: ".cs-stats", round: 3, def: "a",
    options: [{ key: "a", label: "★ Plain row, smaller" }, { key: "b", label: "Grainy tiles" }, { key: "c", label: "Big serif, divided" }, { key: "d", label: "Hidden" }],
  },
  {
    id: "csgtm", label: "GTM section", target: "#gtm", round: 6, def: "i",
    options: [
      { key: "i", label: "★ Cards stack as you scroll down" },
      { key: "h", label: "Sideways carousel, numbered line" },
      { key: "g", label: "Icon rows, refined (your old favourite)" },
      { key: "b", label: "Textured cards, one per phase" }, { key: "a", label: "Before: rows with numbers" },
      { key: "c", label: "Timeline across, phases as dots" }, { key: "d", label: "Icon tiles per channel" },
      { key: "e", label: "Big numbers only" }, { key: "f", label: "Dark panel, numbers in lime" },
    ],
  },
  {
    id: "cssys", label: "The system", target: "#system", round: 1, def: "b",
    options: [{ key: "b", label: "★ Connected layers, real tool logos" }, { key: "c", label: "One flow: logo groups joined by lines" }, { key: "a", label: "Before: grey cards" }],
  },
];

export function CaseDock({ slug }: { slug: string }) {
  return <Dock specs={CASE_SPECS(slug)} />;
}

// yoke-seo hero: the real comparison pages as a neat stack, Apollo in front (one template, every competitor).
const SEO_PAGES = [
  { src: "/yoke-seo/blur/vs-expandi.jpg", name: "expandi", style: "top-[6%] scale-[0.86] opacity-70" },
  { src: "/yoke-seo/blur/vs-clay.jpg", name: "clay", style: "top-[10%] scale-[0.93] opacity-90" },
  { src: "/yoke-seo/blur/vs-apollo.jpg", name: "apollo", style: "top-[14%]" },
];
function SeoPages() {
  return (
    <div className="absolute inset-0" style={{ background: "#ECEFE6" }}>
      {SEO_PAGES.map((p) => (
        <div key={p.name} className={`absolute left-[11%] w-[78%] origin-top overflow-hidden rounded-[10px] border border-black/5 bg-white shadow-[0_22px_44px_-24px_rgba(30,40,20,0.5)] ${p.style}`}>
          <div className="flex items-center gap-1 border-b border-black/5 bg-[#F7F7F5] px-2.5 py-1.5">
            {[0, 1, 2].map((k) => <span key={k} className="size-1.5 rounded-full bg-[#DADDD5]" />)}
            <span className="ml-2 truncate font-[family-name:var(--font-dm-mono)] text-[9px] md:text-[10.5px] text-[#6B7280]">yokegtm.com/compare/yoke-vs-{p.name}</span>
          </div>
          <Image src={p.src} alt={`${p.name} vs Yoke comparison page`} width={1314} height={865} unoptimized priority className="block h-auto w-full" />
        </div>
      ))}
    </div>
  );
}

// Hero options that prove the work without showing Yoke's unlaunched pages (Dec 6).
const OLIVE = "#5C7A2A";
const FAMILIES: [string, number, string][] = [
  ["Alternatives pages", 55, "#5C7A2A"],
  ["X vs Yoke pages and the hub", 23, "#93AD5E"],
  ["Launch pages in the new site", 5, "#111827"],
  ["Blog article", 1, "#C9D3B5"],
];
// 84 squares, one per drafted page, coloured by family.
function PageFamilies() {
  const cells = FAMILIES.flatMap(([, n, c]) => Array.from({ length: n }, () => c));
  return (
    <div className="absolute inset-0 grid place-items-center p-[6%]" style={{ background: "#ECEFE6" }}>
      <div className="w-full max-w-[520px]">
        <div className="grid grid-cols-14 gap-[5px]" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
          {cells.map((c, i) => <span key={i} className="block aspect-square rounded-[3px]" style={{ background: c }} />)}
        </div>
        <ul className="m-0 mt-5 p-0 list-none grid grid-cols-2 gap-x-6 gap-y-2">
          {FAMILIES.map(([l, n, c]) => (
            <li key={l} className="flex items-center gap-2 text-[11px] md:text-[12.5px] text-[#374151]">
              <span className="size-2.5 shrink-0 rounded-[2px]" style={{ background: c }} />
              <span className="font-semibold tabular-nums text-[#111827]">{n}</span> {l}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
// One competitor record the way Fact Gate keeps it: claim, source, checked date. Apollo's prices are public.
function FactRecord() {
  const rows: [string, string][] = [["Free", "$0"], ["Basic", "$49 a seat a month, billed yearly"], ["Professional", "$79 a seat a month, billed yearly"]];
  return (
    <div className="absolute inset-0 grid place-items-center p-[6%]" style={{ background: "#ECEFE6" }}>
      <div className="w-full max-w-[520px] overflow-hidden rounded-[12px] border border-black/5 bg-white shadow-[0_22px_44px_-24px_rgba(30,40,20,0.5)]">
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-2.5">
          <span className="font-[family-name:var(--font-dm-mono)] text-[10.5px] text-[#6B7280]">record · apollo · pricing.plans</span>
          <span className="rounded-full px-2 py-0.5 text-[10.5px] font-medium text-white" style={{ background: OLIVE }}>✓ Verified</span>
        </div>
        <ul className="m-0 p-0 list-none">
          {rows.map(([k, v], i) => (
            <li key={k} className="flex gap-4 border-b border-black/5 px-4 py-2.5 text-[12px] md:text-[13px]">
              <span className="w-24 shrink-0 font-semibold text-[#111827]">{k}</span>
              <span className="text-[#374151]">{v}</span>
              <sup className="ml-auto text-[10px]" style={{ color: OLIVE }}>{i + 1}</sup>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between px-4 py-2.5 font-[family-name:var(--font-dm-mono)] text-[10.5px] text-[#6B7280]">
          <span>source: apollo.io/pricing</span><span>checked 18 Nov 2026</span>
        </div>
      </div>
      <p className="absolute bottom-[7%] m-0 text-[11.5px] md:text-[13px] text-[#374151]"><span className="font-semibold text-[#111827]">56</span> stale facts like this caught before review</p>
    </div>
  );
}
// The page template as a labelled wireframe: the system, with none of the unlaunched copy.
function TemplateMap() {
  const parts = ["Short answer: who each tool fits", "One honest table, every fact footnoted", "When to choose the competitor", "Pricing, sourced and dated", "Sources, each with its check date"];
  return (
    <div className="absolute inset-0 grid place-items-center p-[6%]" style={{ background: "#ECEFE6" }}>
      <div className="flex w-full max-w-[560px] items-center gap-5">
        <div className="w-[42%] shrink-0 space-y-2 rounded-[10px] border border-black/5 bg-white p-3 shadow-[0_22px_44px_-24px_rgba(30,40,20,0.5)]">
          {[["58%", 14], ["90%", 30], ["76%", 22], ["66%", 18], ["50%", 10]].map(([w, h], i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="grid size-4 shrink-0 place-items-center rounded-full text-[9px] font-semibold text-white" style={{ background: OLIVE }}>{i + 1}</span>
              <span className="block rounded-[3px] bg-[#E7EAE1]" style={{ width: w as string, height: h as number }} />
            </div>
          ))}
        </div>
        <ol className="m-0 p-0 list-none space-y-2.5">
          {parts.map((t, i) => (
            <li key={t} className="flex items-start gap-2 text-[11.5px] md:text-[13px] leading-[1.35] text-[#374151]">
              <span className="font-[family-name:var(--font-dm-mono)] text-[11px]" style={{ color: OLIVE }}>{String(i + 1).padStart(2, "0")}</span>{t}
            </li>
          ))}
          <li className="pt-1 text-[11.5px] md:text-[13px] font-semibold text-[#111827]">One template, 84 pages</li>
        </ol>
      </div>
    </div>
  );
}

export function HeroVisual({ slug, before }: { slug: string; before: ReactNode }) {
  const frame = (node: ReactNode, bg: React.CSSProperties | undefined = GRAIN_BG, grain = true) => (
    <div className="cs-hero group relative aspect-video overflow-hidden rounded-[8px]" style={bg}>
      {node}
      {grain && <Grain />}
    </div>
  );
  if (slug === "yoke-seo" || slug === "yoke") return <Sw id="cshero" def="t" v={{ p: frame(<SeoPages />, undefined, false), f: frame(<PageFamilies />, undefined, false), s: frame(<FactRecord />, undefined, false), t: frame(<TemplateMap />, undefined, false) }} />;
  if (slug === "lucas-os") return <Sw id="cshero" def="b" v={{ a: before, b: frame(<OsTerminal />) }} />;
  const v: Record<string, ReactNode> = slug === "useno"
    ? { k: <TwoSides />, j: frame(<ScrollingBoard />), f: frame(<RealSite look="board" />), g: frame(<RealSite look="fan" />), h: frame(<RealSite look="landing" />), i: frame(<RealSite look="pair" />), a: before, b: frame(<UsenoTiles look="banner" />), c: frame(<UsenoTiles look="grid" />), d: frame(<UsenoTiles look="icon" />), e: frame(<UsenoTiles look="photo" />, undefined, false) }
    : { a: before, b: frame(<YokeBalls />, undefined, false), c: frame(<YokeLogo look="glass" />, undefined, false), d: frame(<YokeLogo look="dark" />, undefined, false), e: frame(<YokeLogo look="facts" />, undefined, false) };
  return <Sw id="cshero" def={slug === "useno" ? "k" : "b"} v={v} />;
}

export function HeroStats({ stats, before }: { stats: Stat[]; before: ReactNode }) {
  return (
    <Sw id="csstats" def="a" v={{
      a: before,
      b: (
        <dl className="cs-stats m-0 mt-8 grid grid-cols-3 gap-2 md:gap-3">
          {stats.map((s) => (
            <div key={s.label} className="relative overflow-hidden rounded-[14px] px-4 py-4" style={GRAIN_BG}>
              <Grain opacity={0.28} />
              <dd className="relative m-0 text-[24px] md:text-[32px] leading-none font-semibold tracking-[-0.04em] text-[#1E3A8A]">{s.value}</dd>
              <dt className="relative mt-1.5 text-[12.5px] text-[#4B5B7C]">{s.label}</dt>
            </div>
          ))}
        </dl>
      ),
      c: (
        <dl className="cs-stats m-0 mt-8 grid grid-cols-3 border-y border-[#E5E7EB] divide-x divide-[#E5E7EB]">
          {stats.map((s) => (
            <div key={s.label} className="px-3 md:px-5 py-5 first:pl-0">
              <dd className="m-0 font-[family-name:var(--font-instrument)] text-[34px] md:text-[48px] leading-none text-[#111317]">{s.value}</dd>
              <dt className="mt-2 text-[12.5px] text-[#6B7280]">{s.label}</dt>
            </div>
          ))}
        </dl>
      ),
      d: null,
    }} />
  );
}

const ICONS: Record<string, string> = {
  Signals: "M12 14a2 2 0 100-4 2 2 0 000 4zM6.3 17.7a8 8 0 010-11.4M17.7 6.3a8 8 0 010 11.4M3.5 20.5a12 12 0 010-17M20.5 3.5a12 12 0 010 17",
  Outbound: "M21 3L10 14M21 3l-7 18-4-7-7-4z",
  Triage: "M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z",
  Drafts: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  "Follow-ups": "M20 11a8 8 0 10-2.3 5.7M20 4v7h-7",
  "Data checks": "M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6",
  Launch: "M4 12h3l7-5v10l-7-5H4zM17 9a4 4 0 010 6",
  Retention: "M4 7h16v10H4zM4 7l8 6 8-6",
  Distribution: "M8 11a3 3 0 100-6 3 3 0 000 6zM16 11a3 3 0 100-6 3 3 0 000 6zM3 19c0-3 2-5 5-5s5 2 5 5M11 19c0-3 2-5 5-5s5 2 5 5",
  Monetisation: "M12 3v18M16 7H10a3 3 0 000 6h4a3 3 0 010 6H7",
  Partnerships: "M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6",
  Measure: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  Content: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  Trust: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4",
  "AI search": "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
  "New channels": "M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1",
};
function Icon({ phase }: { phase?: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path d={ICONS[phase ?? ""] ?? "M12 4v16M4 12h16"} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// For rows without a single number, what was tracked or built, as small tags (from the case study text).
const TAGS: Record<string, string[]> = {
  Drafts: ["daily LinkedIn draft", "daily X draft", "never posts"],
  "Follow-ups": ["HeyReach", "LinkedIn replies"],
  Distribution: ["cost per post", "cost per 1,000 views", "cost per activation"],
  Trust: ["sourced fact ledger", "every claim checked"],
  "New channels": ["founder LinkedIn", "affiliate program", "UTM tracked"],
};
const TILE = ["#DCE6FB", "#F3DFD1", "#E0EEE3", "#E5DDF3", "#F4EDCB"];

function IconRows({ plays, tint }: { plays: Play[]; tint: string }) {
  return (
    <ol className="relative m-0 mt-10 p-0 list-none">
      {plays.map((p, i) => (
        <li key={p.channel}>
          {i > 0 && <span aria-hidden="true" className="block h-5 w-px ml-[47px] md:ml-[55px] bg-[#DCE1EA]" />}
          <div className="grid grid-cols-[48px_1fr] md:grid-cols-[56px_1fr_150px] gap-x-4 md:gap-x-6 gap-y-4 items-start rounded-[22px] border border-[#ECEEF2] bg-white p-5 md:p-6 transition-shadow hover:shadow-[0_14px_34px_-22px_rgba(17,24,39,0.35)]">
            <span className="relative overflow-hidden grid place-items-center size-12 md:size-14 rounded-[16px]" style={{ background: TILE[i % TILE.length], color: "#1E3A8A" }}>
              <Grain opacity={0.3} />
              <span className="relative"><Icon phase={p.phase} /></span>
            </span>
            <div className="min-w-0">
              <p className="m-0 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em]" style={{ color: tint }}>
                {String(i + 1).padStart(2, "0")} · {p.phase}
              </p>
              <p className="m-0 mt-1.5 text-[17px] md:text-[19px] font-medium tracking-[-0.015em] text-[#111827]">{p.channel}</p>
              <p className="m-0 mt-1.5 max-w-[56ch] text-[14px] md:text-[15px] leading-[1.55] text-[#6B7280]">{p.did}</p>
              {!p.result && TAGS[p.phase ?? ""] && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {TAGS[p.phase ?? ""].map((t) => <span key={t} className="rounded-full bg-[#F3F4F6] px-2.5 py-1 text-[12px] text-[#4B5563]">{t}</span>)}
                </div>
              )}
            </div>
            {p.result && (
              <div className="col-start-2 md:col-start-auto md:text-right md:pt-5">
                <p className="m-0 text-[30px] md:text-[38px] leading-none font-semibold tracking-[-0.045em] text-[#111827] tabular-nums whitespace-nowrap">{p.result}</p>
                <p className="m-0 mt-1.5 text-[12.5px] text-[#6B7280]">{p.unit}</p>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function GtmPlays({ plays, tint, before }: { plays: Play[]; tint: string; before: ReactNode }) {
  return (
    <Sw id="csgtm" def="i" v={{
      i: <Stack plays={plays} tint={tint} />,
      h: <Carousel plays={plays} tint={tint} />,
      g: <IconRows plays={plays} tint={tint} />,
      a: before,
      b: (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {plays.map((p) => (
            <div key={p.channel} className="relative overflow-hidden rounded-[20px] p-6 md:p-7 min-h-[220px] flex flex-col" style={GRAIN_BG}>
              <Grain />
              <p className="relative m-0 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em]" style={{ color: tint }}>{p.phase}</p>
              {p.result && <p className="relative m-0 mt-4 text-[44px] md:text-[56px] leading-none font-semibold tracking-[-0.05em] text-[#1E3A8A]">{p.result}</p>}
              {p.unit && <p className="relative m-0 mt-1.5 text-[13px] text-[#4B5B7C]">{p.unit}</p>}
              <p className="relative m-0 mt-auto pt-6 text-[17px] font-medium text-[#111827]">{p.channel}</p>
              <p className="relative m-0 mt-1.5 text-[14px] leading-[1.5] text-[#4B5563]">{p.did}</p>
            </div>
          ))}
        </div>
      ),
      c: (
        <ol className="m-0 mt-12 p-0 list-none grid gap-8" style={{ gridTemplateColumns: `repeat(${plays.length}, minmax(0, 1fr))` }}>
          {plays.map((p, i) => (
            <li key={p.channel} className="relative pt-8">
              <span aria-hidden="true" className="absolute top-[7px] left-0 right-[-2rem] h-px bg-[#D9DEE7]" style={i === plays.length - 1 ? { right: 0 } : undefined} />
              <span aria-hidden="true" className="absolute top-0 left-0 size-[15px] rounded-full border-[3px] border-white" style={{ background: tint, boxShadow: "0 0 0 1px #D9DEE7" }} />
              <p className="m-0 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em]" style={{ color: tint }}>{p.phase}</p>
              {p.result && <p className="m-0 mt-3 text-[30px] md:text-[34px] leading-none font-semibold tracking-[-0.04em] text-[#111827]">{p.result}</p>}
              {p.unit && <p className="m-0 mt-1 text-[12px] text-[#6B7280]">{p.unit}</p>}
              <p className="m-0 mt-4 text-[15px] font-medium text-[#111827]">{p.channel}</p>
              <p className="m-0 mt-1 text-[13px] leading-[1.5] text-[#6B7280] hidden md:block">{p.did}</p>
            </li>
          ))}
        </ol>
      ),
      d: (
        <div className="mt-10 flex flex-col gap-3">
          {plays.map((p, i) => (
            <div key={p.channel} className="flex items-start gap-4 md:gap-6 rounded-[18px] border border-[#ECEEF2] p-5 md:p-6">
              <span className="shrink-0 grid place-items-center size-12 rounded-[14px]" style={{ background: ["#DCE6FB", "#F3DFD1", "#E0EEE3", "#E5DDF3", "#F4EDCB"][i % 5], color: "#1E3A8A" }}><Icon phase={p.phase} /></span>
              <div className="flex-1 min-w-0">
                <p className="m-0 text-[17px] font-medium text-[#111827]">{p.channel}</p>
                <p className="m-0 mt-1 text-[14px] leading-[1.5] text-[#6B7280]">{p.did}</p>
              </div>
              {p.result && <div className="shrink-0 text-right"><p className="m-0 text-[26px] md:text-[32px] leading-none font-semibold tracking-[-0.04em] text-[#111827]">{p.result}</p><p className="m-0 mt-1 text-[12px] text-[#6B7280]">{p.unit}</p></div>}
            </div>
          ))}
        </div>
      ),
      e: (
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
          {plays.filter((p) => p.result).map((p) => (
            <div key={p.channel}>
              <p className="m-0 text-[44px] md:text-[56px] leading-none font-semibold tracking-[-0.05em] text-[#111827]">{p.result}</p>
              <p className="m-0 mt-2 text-[13px] text-[#6B7280]">{p.unit}</p>
              <p className="m-0 mt-1 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em]" style={{ color: tint }}>{p.phase}</p>
            </div>
          ))}
        </div>
      ),
      f: (
        <div className="relative mt-10 overflow-hidden rounded-[24px] bg-[#111317] p-6 md:p-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          <Grain opacity={0.5} />
          {plays.map((p) => (
            <div key={p.channel} className="relative">
              <p className="m-0 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em] text-white/50">{p.phase}</p>
              {p.result && <p className="m-0 mt-3 text-[40px] md:text-[52px] leading-none font-semibold tracking-[-0.05em] text-[#CDF05B]">{p.result}</p>}
              {p.unit && <p className="m-0 mt-1 text-[13px] text-white/60">{p.unit}</p>}
              <p className="m-0 mt-3 text-[16px] font-medium text-white">{p.channel}</p>
              <p className="m-0 mt-1 text-[13.5px] leading-[1.5] text-white/60">{p.did}</p>
            </div>
          ))}
        </div>
      ),
    }} />
  );
}

// Real tool logos (public/logos, from each tool's own site icon). Anything without a logo gets a line icon.
const LOGOS: Record<string, string> = {
  Clay: "clay", Apollo: "apollo", Grok: "grok", Instantly: "instantly", HeyReach: "heyreach", Greenhouse: "greenhouse", Lever: "lever",
  Ashby: "ashby", SmartRecruiters: "smartrecruiters", Supabase: "supabase", HubSpot: "hubspot", GA4: "ga4.svg", "Meta Ads": "meta",
  ChatGPT: "chatgpt", Perplexity: "perplexity", Reddit: "reddit", GitHub: "github", LinkedIn: "linkedin",
  Gmail: "gmail", Slack: "slack", Granola: "granola", Notion: "notion", Confluence: "confluence", Claude: "claude",
};
const NO_LOGO: Record<string, string> = { tasks: ICONS["Data checks"], "email alerts": ICONS.Retention, "SEO pages": ICONS.Content, UTMs: ICONS["New channels"] };
const logosIn = (text: string) => Object.keys(LOGOS).filter((k) => text.includes(k));

function ToolTile({ name, size = 40 }: { name: string; size?: number }) {
  const file = LOGOS[name];
  return (
    <span title={name} className="grid place-items-center shrink-0 rounded-[12px] bg-white border border-[#E8EBF0] shadow-[0_6px_16px_-10px_rgba(17,24,39,0.35)]" style={{ width: size, height: size }}>
      {file ? (
        <Image src={`/logos/${file.includes(".") ? file : `${file}.png`}`} alt={name} width={Math.round(size * 0.55)} height={Math.round(size * 0.55)} className="rounded-[4px]" />
      ) : (
        <svg viewBox="0 0 24 24" style={{ width: size * 0.5, height: size * 0.5 }} className="text-[#4B5563]" role="img" aria-label={name}>
          <path d={NO_LOGO[name] ?? "M12 4v16M4 12h16"} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

function Carousel({ plays, tint }: { plays: Play[]; tint: string }) {
  const track = useRef<HTMLOListElement>(null);
  const go = (dir: number) => track.current?.scrollBy({ left: dir * Math.min(track.current.clientWidth * 0.8, 360), behavior: "smooth" });
  const btn = "grid place-items-center size-9 rounded-full border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F5F7FA] transition-colors";
  return (
    <div className="mt-10">
      <div className="flex items-center justify-between mb-5">
        <p className="m-0 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em] text-[#9CA3AF]">{plays.length} plays, in order</p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous play" className={btn} onClick={() => go(-1)}>←</button>
          <button type="button" aria-label="Next play" className={btn} onClick={() => go(1)}>→</button>
        </div>
      </div>
      <ol ref={track} className="m-0 p-0 list-none flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 px-5 scroll-pl-5 md:mx-0 md:px-0 md:scroll-pl-0">
        {plays.map((p, i) => {
          const logos = logosIn(`${p.channel} ${p.did}`);
          return (
            <li key={p.channel} className="snap-start shrink-0 w-[84%] sm:w-[330px] pr-4 last:pr-0 flex flex-col">
              <div className="relative flex items-center gap-2.5 mb-4">
                {i < plays.length - 1 && <span aria-hidden="true" className="absolute left-9 -right-0 top-1/2 h-px bg-[#D9DEE7]" />}
                <span className="relative z-10 grid place-items-center shrink-0 size-9 rounded-full text-[14px] font-semibold text-white tabular-nums" style={{ background: tint }}>{i + 1}</span>
                <span className="relative z-10 bg-white pr-3 text-[16px] font-semibold tracking-[-0.015em] text-[#111827]">{p.phase}</span>
              </div>
              <div className="relative flex-1 flex flex-col overflow-hidden rounded-[22px] p-5 md:p-6" style={{ background: TILE[i % TILE.length] }}>
                <Grain opacity={0.34} />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="text-[#1E3A8A]"><Icon phase={p.phase} /></span>
                  {logos.length > 0 && <div className="flex -space-x-2">{logos.map((l) => <ToolTile key={l} name={l} size={32} />)}</div>}
                </div>
                <p className="relative m-0 mt-5 text-[17px] font-medium tracking-[-0.015em] text-[#111827]">{p.channel}</p>
                <p className="relative m-0 mt-1.5 text-[14px] leading-[1.55] text-[#374151]">{p.did}</p>
                <div className="relative mt-auto pt-5">
                  <div className="border-t border-[#111827]/12 pt-4">
                    {p.result ? (
                      <p className="m-0 flex items-baseline gap-2"><span className="text-[32px] leading-none font-semibold tracking-[-0.045em] text-[#111827] tabular-nums whitespace-nowrap">{p.result}</span><span className="text-[13px] text-[#374151]">{p.unit}</span></p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">{(TAGS[p.phase ?? ""] ?? []).map((t) => <span key={t} className="rounded-full bg-white/70 px-2.5 py-1 text-[12px] text-[#374151]">{t}</span>)}</div>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

type Step = { n: string; label: string; layer?: string; tools?: string[]; points?: [string, string][] };

export function SystemLayers({ steps, tint, before }: { steps: Step[]; tint: string; before: ReactNode }) {
  const last = steps.length - 1;
  return (
    <Sw id="cssys" def="b" v={{
      a: before,
      b: (
        <ol className="m-0 mt-10 p-0 list-none grid gap-10 md:grid-cols-3 md:gap-5">
          {steps.map((st, i) => (
            <li key={st.label} className="flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className="grid place-items-center shrink-0 size-10 rounded-full text-[16px] font-semibold text-white tabular-nums" style={{ background: tint }}>{i + 1}</span>
                <span className="text-[19px] md:text-[21px] leading-[1.15] font-semibold tracking-[-0.02em] text-[#111827]">{st.layer}</span>
              </div>
              <div className="flex-1 flex flex-col overflow-hidden rounded-[22px] border border-[#ECEEF2] bg-white">
                <div className="relative flex flex-wrap items-center justify-center gap-2 px-5 py-7 min-h-[120px]" style={{ background: TILE[i % TILE.length] }}>
                  <Grain opacity={0.3} />
                  {st.tools?.map((t) => <span key={t} className="relative"><ToolTile name={t} size={44} /></span>)}
                </div>
                <div className="flex-1 flex flex-col p-5 md:p-6">
                  <p className="m-0 text-[36px] md:text-[40px] leading-none font-semibold tracking-[-0.05em] text-[#111827] tabular-nums whitespace-nowrap">{st.n}</p>
                  <p className="m-0 mt-2 text-[14px] leading-[1.55] text-[#6B7280]">{st.label}</p>
                  {st.points && (
                    <ul className="m-0 mt-5 p-0 list-none border-t border-[#F1F2F4]">
                      {st.points.map(([n, t]) => (
                        <li key={t} className="flex gap-3 border-b border-[#F1F2F4] py-2.5 text-[13px] leading-[1.45]">
                          <span className="w-11 shrink-0 font-semibold tabular-nums text-[#111827]">{n}</span>
                          <span className="text-[#6B7280]">{t}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="m-0 mt-auto pt-5 font-[family-name:var(--font-dm-mono)] text-[11px] leading-[1.7] text-[#9CA3AF]">{st.tools?.join(" · ")}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      ),
      c: (
        <div className="relative mt-10 overflow-hidden rounded-[24px] border border-[#ECEEF2] p-6 md:p-10" style={{ background: "#FAFAFB" }}>
          <Grain opacity={0.22} />
          <ol className="relative m-0 p-0 list-none grid gap-8 md:grid-cols-3 md:gap-0">
            {steps.map((st, i) => (
              <li key={st.label} className="relative flex flex-col items-center text-center md:px-4">
                {i < last && <span aria-hidden="true" className="hidden md:block absolute top-[38px] left-[calc(50%+70px)] right-[calc(-50%+70px)] border-t-2 border-dashed" style={{ borderColor: tint, opacity: 0.45 }} />}
                <div className="flex -space-x-3 h-[76px] items-center">{st.tools?.map((t) => <ToolTile key={t} name={t} size={52} />)}</div>
                <p className="m-0 mt-5 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em]" style={{ color: tint }}>{String(i + 1).padStart(2, "0")} · {st.layer}</p>
                <p className="m-0 mt-2 text-[34px] leading-none font-semibold tracking-[-0.05em] text-[#111827] tabular-nums">{st.n}</p>
                <p className="m-0 mt-2 max-w-[30ch] text-[13.5px] leading-[1.5] text-[#6B7280]">{st.label}</p>
                {i < last && <span aria-hidden="true" className="md:hidden mt-6 text-[18px]" style={{ color: tint }}>↓</span>}
              </li>
            ))}
          </ol>
        </div>
      ),
    }} />
  );
}

// Sticky cards: each play pins a little lower than the last, so scrolling down piles them up in order.
function Stack({ plays, tint }: { plays: Play[]; tint: string }) {
  return (
    <ol className="m-0 mt-10 p-0 list-none">
      {plays.map((p, i) => {
        const logos = logosIn(`${p.channel} ${p.did}`);
        return (
          <li key={p.channel} className="sticky mb-6 last:mb-0" style={{ top: 96 + i * 18 }}>
            <div className="relative overflow-hidden rounded-[24px] p-6 md:p-8 min-h-[260px] flex flex-col md:flex-row md:items-end gap-6 shadow-[0_-12px_30px_-18px_rgba(17,24,39,0.35)]" style={{ background: TILE[i % TILE.length] }}>
              <Grain opacity={0.34} />
              <div className="relative flex-1 min-w-0 flex flex-col self-stretch">
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center shrink-0 size-9 rounded-full text-[14px] font-semibold text-white tabular-nums" style={{ background: tint }}>{i + 1}</span>
                  <span className="text-[16px] font-semibold tracking-[-0.015em] text-[#111827]">{p.phase}</span>
                  {logos.length > 0 && <span className="ml-2 flex -space-x-2">{logos.map((l) => <ToolTile key={l} name={l} size={32} />)}</span>}
                </div>
                <p className="m-0 mt-auto pt-8 text-[20px] md:text-[24px] font-medium tracking-[-0.02em] text-[#111827]">{p.channel}</p>
                <p className="m-0 mt-2 max-w-[52ch] text-[14px] md:text-[15px] leading-[1.55] text-[#374151]">{p.did}</p>
                {p.output && (
                  <div className="mt-4 max-w-[440px] rounded-[12px] bg-[#111827] px-4 py-3 font-[family-name:var(--font-dm-mono)] text-[11px] md:text-[12px] leading-[1.7] text-white overflow-x-auto">
                    <p className="m-0 text-[#7C8799]">$ python3 scanner.py · Dec 1, 2026</p>
                    {p.output.map((line) => <p key={line} className="m-0 whitespace-pre">{line}</p>)}
                  </div>
                )}
                {p.href && <a href={p.href} target="_blank" rel="noopener" className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/70 px-3.5 py-1.5 text-[13px] font-medium text-[#111827] hover:bg-white transition-colors">View the code on GitHub ↗</a>}
              </div>
              <div className="relative md:min-w-[180px] md:text-right shrink-0">
                {p.result ? (
                  <>
                    <p className="m-0 text-[44px] md:text-[52px] leading-none font-semibold tracking-[-0.05em] text-[#111827] tabular-nums whitespace-nowrap">{p.result}</p>
                    <p className="m-0 mt-2 text-[13px] text-[#374151]">{p.unit}</p>
                  </>
                ) : (
                  <div className="flex flex-wrap md:justify-end gap-1.5">{(TAGS[p.phase ?? ""] ?? []).map((t) => <span key={t} className="rounded-full bg-white/70 px-2.5 py-1 text-[12px] text-[#374151]">{t}</span>)}</div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// Hero row: every GTM play as a chip in its card colour, so the motions read before the reader scrolls.
export function GtmMotions({ plays, tint }: { plays: Play[]; tint: string }) {
  return (
    <div className="mt-8">
      <p className="m-0 text-[12px] text-[#6B7280]">GTM motions</p>
      <ol className="m-0 mt-2.5 p-0 list-none flex flex-wrap gap-2">
        {plays.map((p, i) => (
          <li key={p.channel}>
            <a href="#gtm" className="relative overflow-hidden flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-[13.5px] text-[#111827] hover:opacity-80 transition-opacity" style={{ background: TILE[i % TILE.length] }}>
              <Grain opacity={0.3} />
              <span className="relative grid place-items-center size-6 rounded-full text-[11.5px] font-semibold text-white tabular-nums" style={{ background: tint }}>{i + 1}</span>
              <span className="relative font-semibold">{p.phase}</span>
              <span className="relative text-[#4B5563]">{p.channel}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

// lucas os: the real named agents (from Context/Agents in Lucas OS Notes), printed like a terminal.
const OS_AGENTS = [
  { name: "Scout", job: "Yoke inbox sweep", when: "5× weekdays" },
  { name: "Mason", job: "daily task proposal", when: "9:03 daily" },
  { name: "Lindy", job: "LinkedIn drafts", when: "daily" },
  { name: "Xavi", job: "X drafts", when: "daily" },
  { name: "Hector", job: "HeyReach follow-ups", when: "" },
  { name: "Beacon", job: "career pages vs boards", when: "" },
  { name: "Fern", job: "comparison page refresh", when: "monthly" },
  { name: "Herald", job: "agents page snapshot", when: "hourly" },
  { name: "Sunny", job: "two-week plan", when: "Sundays" },
];

function OsTerminal() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[6%]">
      <div className="w-full max-w-[560px] rounded-[14px] bg-[#111827] px-4 py-3.5 md:px-6 md:py-5 font-[family-name:var(--font-dm-mono)] text-[9.5px] sm:text-[11.5px] md:text-[13px] leading-[1.75] shadow-[0_30px_60px_-30px_rgba(17,24,39,0.7)]">
        <div className="flex gap-1.5 mb-2.5">{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} className="size-2 md:size-2.5 rounded-full" style={{ background: c }} />)}</div>
        <p className="m-0 text-[#C9D3E6]"><span className="text-[#8FA8F0]">$</span> agents status</p>
        {OS_AGENTS.map((a, i) => (
          <p key={a.name} className={`m-0 ${i >= 5 ? "hidden sm:grid" : "grid"} grid-cols-[56px_1fr_auto] md:grid-cols-[84px_1fr_auto] gap-2 animate-[termin_400ms_ease-out_both] motion-reduce:animate-none`} style={{ animationDelay: `${300 + i * 220}ms` }}>
            <span className="text-[#8FA8F0]">{a.name}</span>
            <span className="text-white truncate">{a.job}</span>
            <span className="text-[#7C8799]">{a.when}</span>
          </p>
        ))}
        <p className="m-0 mt-1 text-[#CDF05B] animate-[termin_400ms_ease-out_both] motion-reduce:animate-none" style={{ animationDelay: `${300 + OS_AGENTS.length * 220}ms` }}>
          15+ running<span className="inline-block ml-1 w-[6px] h-[12px] align-middle bg-[#C9D3E6] animate-pulse" />
        </p>
      </div>
    </div>
  );
}

const OS_SOURCES = ["Gmail", "Slack", "Granola", "Notion", "Confluence"];
const OS_CONTEXT = [
  { page: "Rules", line: "read by every agent first" },
  { page: "Agents", line: "who does what, and when" },
  { page: "Agent log", line: "one line per run" },
  { page: "Yoke · Useno · Portfolio", line: "one page per project" },
];

function OsBet() {
  return (
    <div className="cs-bet mt-10 grid gap-3 md:grid-cols-[1fr_1.2fr]">
      <div className="relative overflow-hidden rounded-[18px] p-5 md:p-6 flex flex-col" style={{ background: "#F3DFD1" }}>
        <Grain opacity={0.32} />
        <p className="relative m-0 text-[17px] md:text-[19px] font-semibold tracking-[-0.015em] text-[#111827]">Work came in five places</p>
        <div className="relative mt-6 flex flex-wrap gap-2">{OS_SOURCES.map((t) => <ToolTile key={t} name={t} size={48} />)}</div>
        <p className="relative m-0 mt-auto pt-6 text-[13px] text-[#4B4038]">Email, Slack, meeting notes, Notion and Confluence, across Yoke, useno, school and a job search.</p>
      </div>
      <div className="relative overflow-hidden rounded-[18px] p-5 md:p-6" style={{ background: "#DCE6FB" }}>
        <Grain opacity={0.3} />
        <p className="relative m-0 text-[17px] md:text-[19px] font-semibold tracking-[-0.015em] text-[#111827]">One shared notes folder</p>
        <div className="relative mt-5 rounded-[12px] bg-white/80 p-4 font-[family-name:var(--font-dm-mono)] text-[12.5px] leading-[1.9]">
          <p className="m-0 text-[#111827]">Context/</p>
          {OS_CONTEXT.map((c) => (
            <p key={c.page} className="m-0 pl-4 mt-1.5 leading-[1.4]"><span className="block text-[#1E3A8A]">{c.page}</span><span className="block text-[11.5px] text-[#6B7280]">{c.line}</span></p>
          ))}
        </div>
        <p className="relative m-0 mt-4 text-[13px] text-[#374151]">Every agent reads it before it works, so they all start from the same context.</p>
      </div>
    </div>
  );
}

// useno hero: the two products side by side, each labelled, so the agency side ("buying signals") is visible up front.
// Agency rows: the top of one real agency list (Nov 2026), agency not named.
const AGENCY_ROWS = [["Reliable Robotics", 29, 75], ["Mercor", 28, 108], ["Tailscale", 22, 87], ["Chainguard", 20, 106]] as const;
function TwoSides() {
  const tag = "inline-block rounded-full bg-white/80 px-3 py-1 text-[12.5px] font-medium text-[#111827]";
  return (
    <div className="cs-hero relative overflow-hidden rounded-[8px] p-3 md:p-5 grid gap-3 md:grid-cols-2" style={GRAIN_BG}>
      <Grain />
      <div className="relative flex flex-col gap-3">
        <span className={tag}>for students · every new internship</span>
        <Browser src="/useno-product/listings.jpg" url="useno.app/internships" />
      </div>
      <div className="relative flex flex-col gap-3">
        <span className={tag}>for agencies · who&apos;s about to hire</span>
        <div className="flex-1 rounded-[10px] bg-white border border-[#E5E7EB] p-4 shadow-[0_30px_60px_-30px_rgba(27,45,88,0.55)]">
          <p className="m-0 font-[family-name:var(--font-dm-mono)] text-[10.5px] text-[#9CA3AF]">one agency&apos;s list · Nov 2026</p>
          <table className="mt-2 w-full border-collapse text-[12.5px] tabular-nums">
            <thead><tr className="text-[#9CA3AF]"><th className="text-left font-normal pb-1">company</th><th className="text-right font-normal pb-1">30-day matches</th><th className="text-right font-normal pb-1">open</th></tr></thead>
            <tbody>{AGENCY_ROWS.map(([co, m, o]) => <tr key={co} className="border-t border-[#F0F1F3]"><td className="py-1.5 font-medium text-[#111827]">{co}</td><td className="py-1.5 text-right font-semibold text-[#111827]">{m}</td><td className="py-1.5 text-right text-[#6B7280]">{o}</td></tr>)}</tbody>
          </table>
          <p className="m-0 mt-3 rounded-[8px] bg-[#F4F6FB] p-2.5 text-[12px] leading-[1.5] text-[#374151]">“…I pulled 30 companies opening those roles right now, like Reliable Robotics (29 open).”</p>
        </div>
      </div>
    </div>
  );
}

// useno "How it works": what it is → how roles become signals → the GTM it powered → results. Real numbers only:
// run totals from useno-b2b/data/fetch.log, the Reliable Robotics example from the Dec 1 run and the agency lists,
// GTM and student numbers from Lucas. Agency outbound results aren't known yet, so that tile says so.
const RUNS = [328230, 292349, 269412, 264623, 296286, 293255];
const MOTIONS = [
  { t: "Agency outbound", d: "Outreach to ~300 agencies, each note built from a Clay list, with 75+ on LinkedIn through HeyReach.", tools: ["Clay", "HeyReach"] },
  { t: "A real placement", d: "Spotted a startup hiring a software engineer, sent them 3 students, and they hired one.", tools: [] },
  { t: "Daily alerts", d: "750+ students opted in; 3,000+ alert emails in 30 days.", tools: ["email alerts"] },
  { t: "Reddit and a public GitHub list", d: "~500–600 sign-ups in 2–4 weeks, with no ad spend.", tools: ["Reddit", "GitHub"] },
];
const RESULTS = [
  { n: "1,100+", l: "users" },
  { n: "~100", l: "weekly active users" },
  { n: "$200", l: "first revenue" },
  { n: "750+", l: "students on daily alerts" },
  { n: "~500–600", l: "sign-ups in 2–4 weeks" },
  { n: "1", l: "placement: 3 students sent, 1 hired" },
];

export function UsenoStory({ tint }: { tint: string }) {
  const step = (n: number, title: string, text: string, visual: ReactNode, wide = false) => (
    <li key={n} className={`grid gap-5 ${wide ? "" : "md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]"} md:gap-8 border-t border-[#ECEEF2] pt-8 first:border-t-0 first:pt-0`}>
      <div>
        <div className="flex items-center gap-3">
          <span className="grid place-items-center shrink-0 size-9 rounded-full text-[14px] font-semibold text-white tabular-nums" style={{ background: tint }}>{n}</span>
          <p className="m-0 text-[19px] md:text-[21px] font-semibold tracking-[-0.02em] text-[#111827]">{title}</p>
        </div>
        <p className="m-0 mt-3 text-[15px] leading-[1.6] text-[#4B5563]">{text}</p>
      </div>
      <div className="min-w-0">{visual}</div>
    </li>
  );
  return (
    <ol className="m-0 mt-8 p-0 list-none flex flex-col gap-10">
      {step(1, "What it is", "An engine that reads ~300,000 open roles from nearly 20,000 company career pages across 6 job systems, every day.",
        <div className="rounded-[14px] bg-[#111827] px-4 py-3.5 font-[family-name:var(--font-dm-mono)] text-[12px] leading-[1.8] text-white">
          <p className="m-0 text-[#7C8799]">$ fetch roles · last 6 runs</p>
          {RUNS.map((r, i) => (
            <p key={i} className="m-0 flex items-center gap-3">
              <span className="w-12 text-[#7C8799]">run {i + 1}</span>
              <span className="h-1.5 rounded-full bg-[#8FA8F0]" style={{ width: `${(r / 330000) * 55}%` }} />
              <span className="tabular-nums">{r.toLocaleString("en-US")} roles</span>
            </p>
          ))}
        </div>)}
      {step(2, "Roles into buying signals", "A job post on its own means little. The engine watches for three patterns that mean a company is about to need recruiters. Each card is a real company it caught in the Dec 1, 2026 run, then where the companies end up.",
        <SignalDetect />, true)}
      {step(3, "The GTM it powered", "The lists became agency outbound, and the same pipeline fed the student side.",
        <div className="grid gap-2 sm:grid-cols-2">
          {MOTIONS.map((m, i) => (
            <div key={m.t} className="relative overflow-hidden rounded-[14px] p-4" style={{ background: TILE[i % TILE.length] }}>
              <Grain opacity={0.3} />
              <div className="relative flex items-center justify-between gap-2">
                <p className="m-0 text-[15px] font-semibold text-[#111827]">{m.t}</p>
                {m.tools.length > 0 && <span className="flex -space-x-1.5">{m.tools.map((t) => <ToolTile key={t} name={t} size={28} />)}</span>}
              </div>
              <p className="relative m-0 mt-2 text-[13.5px] leading-[1.5] text-[#374151]">{m.d}</p>
            </div>
          ))}
        </div>)}
      {step(4, "Results", "What it produced so far.",
        <div className="grid grid-cols-2 gap-2">
          {RESULTS.map((r) => (
            <div key={r.l} className="rounded-[14px] border border-[#ECEEF2] bg-white p-4">
              <p className="m-0 text-[22px] md:text-[26px] leading-none font-semibold tracking-[-0.04em] text-[#111827] tabular-nums whitespace-nowrap">{r.n}</p>
              <p className="m-0 mt-2 text-[12.5px] leading-[1.4] text-[#6B7280]">{r.l}</p>
            </div>
          ))}
          <div className="col-span-2 rounded-[14px] border border-dashed border-[#C9CED6] p-4">
            <p className="m-0 text-[14px] font-medium text-[#111827]">Agency outbound results</p>
            <p className="m-0 mt-1 text-[13px] text-[#6B7280]">Replies, calls and paying agencies are still being counted. Numbers go here once they&apos;re in.</p>
          </div>
        </div>)}
    </ol>
  );
}

// Step 2: each signal as its rule plus the real company it caught in the Dec 1, 2026 run, then where that lands.
const CLERA = [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 14, 197];
function SignalDetect() {
  const cardCls = "flex flex-col rounded-[16px] border border-[#ECEAE5] bg-white p-5";
  const rule = "m-0 font-[family-name:var(--font-dm-mono)] text-[11px] tracking-[0.08em] text-[#9CA3AF]";
  const caught = (co: string, what: string) => (
    <p className="m-0 mt-auto pt-4 flex items-center gap-2 text-[13.5px]"><span className="rounded-full bg-[#111827] px-2 py-0.5 text-[11px] font-medium text-white">flagged</span><span className="font-semibold text-[#111827]">{co}</span><span className="text-[#6B7280]">{what}</span></p>
  );
  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className={cardCls}>
          <p className={rule}>SIGNAL 1 · HIRING VELOCITY</p>
          <p className="m-0 mt-2 text-[15px] font-medium text-[#111827]">A sudden jump in new roles</p>
          <div className="mt-4 flex items-end gap-1 h-[64px]">
            {CLERA.map((v, i) => <span key={i} className={`flex-1 rounded-t-[3px] ${i === 11 ? "bg-[#111827]" : "bg-[#E7E5E0]"}`} style={{ height: `${Math.max(3, (v / 197) * 100)}%` }} />)}
          </div>
          <p className="m-0 mt-1.5 text-[11.5px] text-[#9CA3AF]">new roles per week, last 12 weeks</p>
          {caught("Clera", "197 new roles in one week")}
        </div>
        <div className={cardCls}>
          <p className={rule}>SIGNAL 2 · A NEW TEAM FORMING</p>
          <p className="m-0 mt-2 text-[15px] font-medium text-[#111827]">A first-of-its-kind role</p>
          <p className="m-0 mt-4 rounded-[10px] bg-[#F7F6F3] px-3 py-2.5 text-[14px] text-[#111827]"><mark className="rounded bg-[#111827] px-1 text-white">Founding</mark> Account Executive, EMEA</p>
          <p className="m-0 mt-1.5 text-[11.5px] text-[#9CA3AF]">posted Nov 19, 2026</p>
          {caught("Perplexity", "building a sales team in EMEA")}
        </div>
        <div className={cardCls}>
          <p className={rule}>SIGNAL 3 · ROLES OPEN 30–90 DAYS</p>
          <p className="m-0 mt-2 text-[15px] font-medium text-[#111827]">Roles they can&apos;t fill alone</p>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-[40px] leading-none font-semibold tracking-[-0.045em] tabular-nums text-[#111827]">41</span>
            <span className="text-[13px] text-[#6B7280]">roles still open after 30 to 90 days</span>
          </div>
          {caught("Chainguard", "a reason to call a recruiter")}
        </div>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-[1.2fr_1fr]">
        <div className="rounded-[16px] border border-[#ECEAE5] bg-white p-5">
          <p className="m-0 font-[family-name:var(--font-dm-mono)] text-[11px] tracking-[0.08em] text-[#9CA3AF]">THEN · SCORED AND RANKED PER AGENCY NICHE</p>
          <p className="m-0 mt-2 text-[14px] text-[#111827]">An agency hiring for engineering, product and AI gets:</p>
          {[["1", "Reliable Robotics", "29 matching roles"], ["2", "Mercor", "28"], ["3", "Tailscale", "22"], ["4", "Chainguard", "20"]].map(([n, co, m]) => (
            <p key={co} className="m-0 flex items-baseline gap-3 border-t border-[#F0EEEA] py-2 text-[13.5px] first-of-type:mt-3"><span className="w-4 text-[#9CA3AF] tabular-nums">{n}</span><span className="flex-1 font-medium text-[#111827]">{co}</span><span className="tabular-nums text-[#6B7280]">{m}</span></p>
          ))}
        </div>
        <div className="rounded-[16px] bg-[#111827] p-5 text-white">
          <p className="m-0 font-[family-name:var(--font-dm-mono)] text-[11px] tracking-[0.08em] text-white/50">AND THE FIRST LINE, SENT IN HEYREACH</p>
          <p className="m-0 mt-3 text-[14px] leading-[1.6] text-white/85">“Hey {"{first}"}, saw {"{agency}"} focuses on engineering, product and AI hires. I pulled 30 companies opening those roles right now, like Reliable Robotics (29 open). Happy to send it if it&apos;s useful.”</p>
        </div>
      </div>
    </div>
  );
}
