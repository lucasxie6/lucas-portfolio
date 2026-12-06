import Image from "next/image";
import Link from "next/link";
import NavVariants, { NAV_SPEC } from "@/components/NavVariants";
import { RememberHome } from "@/components/HomePath";
import { NumsCursor, NumsPloy, NumsRobot, NumsCollins, NumsMora, NumsV7, NumsApollo, NumsSpade, NumsAir, NumsSpeakeasy, NumsDuna, NumsKlarna, NumsTwingate, EngineRaw, EngineColumnsPro, EngineNodes, EngineHub, EngineSteps, EngineLog, EngineSearch, EngineSpike, EngineFunnel, EngineWired, EngineBento, EngineTabs, EngineTimeline, EngineColumns } from "@/components/EngineVisuals";
import { Sw, Dock, type Spec } from "@/components/Switch";
import { EMAIL, CoverArt, itemBySlug } from "@/components/records";

// The homepage (v3), after ramp.design: a quiet nav, one line about me, then a bento of soft cards. Each card holds a
// real piece of the work (a browser window, phones, a pipeline, a hoodie) floating like an object on a desk, plus one
// live detail on some. The v2 music-player homepage lives on at /v2.

type Phone = { src: string; w: number; h: number };
type Card = { slug: string; name: string; kind: string; span: string; tone: "grey" | "white"; visual: React.ReactNode; site?: string; href?: string | null; line?: string; num?: string };

const lift = "transition-transform duration-500 ease-out";

// A phone screen with a thin dark bezel.
function PhoneShot({ src, w, h, className = "" }: Phone & { className?: string }) {
  return (
    <div className={`h-[78%] aspect-[9/19.5] rounded-[26px] bg-[#111] p-[5px] shadow-[0_30px_50px_-28px_rgba(17,24,39,0.55)] ${lift} ${className}`}>
      <Image src={src} alt="" width={w} height={h} className="size-full rounded-[21px] object-cover object-top" />
    </div>
  );
}

// Two phones, the back one tilted out from behind the front.
function PhonePair({ front, back }: { front: Phone; back: Phone }) {
  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <PhoneShot {...back} className="absolute translate-x-[38%] rotate-[8deg] opacity-95 group-hover:translate-x-[46%] group-hover:rotate-[11deg]" />
      <PhoneShot {...front} className="relative -translate-x-[18%] -rotate-[4deg] group-hover:-translate-x-[22%] group-hover:-rotate-[6deg]" />
    </div>
  );
}

// useno, after Lucas's own banner: pastel rounded tiles around the navy U.
const TILE = { blue: "#CFE0F7", peach: "#F5D9C6", green: "#D6EBDB", lilac: "#DED3F4", yellow: "#F3E7B8" };
const USENO_NAVY = "#25385F";
type TileKey = keyof typeof TILE | "u" | null;
const BANNER: TileKey[] = ["blue", "peach", null, "green", "lilac", "u", "yellow", "blue", null, "green", "peach", "lilac"];

function UsenoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M13 10v13a7 7 0 0 0 7 7M27 10v13a7 7 0 0 1-3 5.7" fill="none" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" />
    </svg>
  );
}

function Tile({ k, className = "", style }: { k: TileKey; className?: string; style?: React.CSSProperties }) {
  if (!k) return <span className={className} />;
  return (
    <span className={`block aspect-square rounded-[22%] ${className}`} style={{ background: k === "u" ? USENO_NAVY : TILE[k], ...style }}>
      {k === "u" && <UsenoMark className="size-full p-[18%]" />}
    </span>
  );
}

export function UsenoTiles({ look }: { look: "banner" | "grid" | "pulse" | "icon" | "photo" | "type" | "wave" }) {
  const line = <p className="m-0 whitespace-nowrap text-[19px] sm:text-[22px] md:text-[26px] leading-[1.1] font-semibold tracking-[-0.035em]" style={{ color: USENO_NAVY }}>Never miss an<br />internship again.</p>;
  if (look === "banner")
    return (
      <div className="relative h-full w-full overflow-hidden flex items-center">
        <div className="relative z-10 pl-6 md:pl-10 mt-8">{line}</div>
        <div className={`absolute right-[-6%] top-1/2 -translate-y-1/2 w-[50%] grid grid-cols-4 gap-[3%] group-hover:-translate-y-[52%] ${lift}`}>
          {BANNER.map((k, i) => <Tile key={i} k={k} />)}
        </div>
      </div>
    );
  if (look === "grid" || look === "pulse")
    return (
      <div className="obj-anim relative h-full w-full flex items-center justify-center">
        <div className={`w-[min(54%,300px)] grid grid-cols-4 gap-[4%] mt-6 ${look === "grid" ? "animate-[floaty_6s_ease-in-out_infinite]" : ""}`}>
          {BANNER.map((k, i) => (
            <Tile key={i} k={k} className={look === "pulse" && k && k !== "u" ? "animate-[tilepulse_4.8s_ease-in-out_infinite]" : ""} style={look === "pulse" ? { animationDelay: `${(i * 0.37) % 4.8}s` } : undefined} />
          ))}
        </div>
      </div>
    );
  if (look === "icon")
    return (
      <div className="obj-anim relative h-full w-full flex items-center justify-center">
        {(["blue", "peach", "green", "lilac"] as const).map((k, i) => (
          <span key={k} aria-hidden="true" className="absolute size-[90px] rounded-full blur-2xl opacity-80" style={{ background: TILE[k], transform: `translate(${[-70, 70, -50, 60][i]}px, ${[-40, -30, 50, 45][i]}px)` }} />
        ))}
        <span className="relative block size-[112px] rounded-[26px] animate-[floaty_5s_ease-in-out_infinite] shadow-[0_28px_40px_-18px_rgba(37,56,95,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]" style={{ background: `linear-gradient(160deg,#34497A,${USENO_NAVY} 55%,#1B2B4B)` }}>
          <UsenoMark className="size-full p-[20%]" />
          <span aria-hidden="true" className="absolute inset-0 rounded-[26px] bg-[linear-gradient(135deg,rgba(255,255,255,0.22),rgba(255,255,255,0)_45%)]" />
        </span>
      </div>
    );
  if (look === "photo")
    return (
      <div className="relative h-full w-full">
        <Image src="/usenomeetup2.jpeg" alt="" width={736} height={981} className="absolute inset-0 size-full object-cover saturate-[0.85] contrast-[0.95]" />
        <span aria-hidden="true" className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: "var(--grain)", backgroundSize: "180px" }} />
        <div className={`absolute left-1/2 bottom-[12%] -translate-x-1/2 w-[min(78%,340px)] rounded-[16px] bg-white/92 backdrop-blur p-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] flex items-center gap-3 group-hover:-translate-y-1 ${lift}`}>
          <Tile k="u" className="w-11 shrink-0 rounded-[12px]" />
          <div>
            <p className="m-0 text-[15px] font-semibold tracking-[-0.02em]" style={{ color: USENO_NAVY }}>Never miss an internship again.</p>
            <p className="m-0 mt-0.5 text-[12px] text-[#6B7280]">1,100+ students get new roles the day they open.</p>
          </div>
        </div>
      </div>
    );
  if (look === "type")
    return (
      <div className="relative h-full w-full flex flex-col justify-end p-6 md:p-10">
        <div className="absolute right-8 top-16 grid grid-cols-2 gap-2 w-[92px]">
          {(["blue", "peach", "u", "green"] as const).map((k) => <Tile key={k} k={k} />)}
        </div>
        <p className="m-0 text-[34px] md:text-[54px] leading-[0.98] font-semibold tracking-[-0.045em]" style={{ color: USENO_NAVY }}>Never miss an<br />internship again.</p>
      </div>
    );
  return (
    <div className="obj-anim relative h-full w-full flex items-center justify-center gap-[2.5%]">
      {(["blue", "peach", "lilac", "u", "yellow", "green", "blue"] as const).map((k, i) => (
        <Tile key={i} k={k} className="w-[9%] animate-[wave_2.2s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.12}s` }} />
      ))}
    </div>
  );
}

// Work cards round 26: plain layouts for the useno card, all keeping its one line.
export function UsenoCard({ look }: { look: "poster" | "center" | "window" | "row" | "quad" }) {
  const line = (cls: string) => <p className={`m-0 font-semibold tracking-[-0.035em] ${cls}`} style={{ color: USENO_NAVY }}>Never miss an<br />internship again.</p>;
  if (look === "poster")
    return (
      <div className="relative h-full w-full flex flex-col justify-between p-6 md:p-10 pb-14 md:pb-16">
        <Tile k="u" className="w-10 md:w-11 rounded-[12px]" />
        {line("text-[34px] md:text-[52px] leading-[0.98]")}
      </div>
    );
  if (look === "center")
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center gap-5 pb-8 text-center">
        <Tile k="u" className={`w-14 md:w-16 rounded-[16px] group-hover:-translate-y-1 ${lift}`} />
        {line("text-[26px] md:text-[34px] leading-[1.05]")}
      </div>
    );
  if (look === "window")
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute left-6 top-8 md:left-10 md:top-10">{line("text-[22px] md:text-[28px] leading-[1.08]")}</div>
        <div className="absolute right-[-6%] top-[17%] w-[58%]"><UsenoWindow className="group-hover:-translate-y-1.5" /></div>
      </div>
    );
  if (look === "row")
    return (
      <div className="relative h-full w-full flex flex-col justify-center gap-7 px-6 md:px-10 pb-8">
        {line("text-[24px] md:text-[32px] leading-[1.05]")}
        <div className={`flex gap-2 md:gap-2.5 group-hover:-translate-y-1 ${lift}`}>
          {(["blue", "peach", "lilac", "u", "yellow", "green", "blue", "peach"] as const).map((k, i) => <Tile key={i} k={k} className="w-[9%] max-w-[52px]" />)}
        </div>
      </div>
    );
  return (
    <div className="relative h-full w-full flex items-center justify-between gap-6 px-6 md:px-10 pb-8">
      {line("text-[22px] md:text-[30px] leading-[1.08]")}
      <div className={`grid grid-cols-2 gap-2 w-[min(30%,140px)] shrink-0 group-hover:-translate-y-1 ${lift}`}>
        {(["blue", "peach", "u", "green"] as const).map((k) => <Tile key={k} k={k} />)}
      </div>
    </div>
  );
}

// Work cards round 26: plain layouts for the yoke card, no spheres, all keeping "LinkedIn outreach, on autopilot."
export function YokeCard({ look }: { look: "center" | "poster" | "type" | "browser" | "split" | "mark" | "row" }) {
  const line = (cls: string) => <p className={`m-0 font-[family-name:var(--font-instrument-sans)] text-[#111317] ${cls}`}>LinkedIn outreach, <span className="tx-yoke-mark">on autopilot.</span></p>;
  const lockup = (w: string) => <Image src="/yoke-logo/yoke-lockup.svg" alt="Yoke" width={402} height={102} className={`${w} h-auto`} unoptimized />;
  if (look === "center")
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center pb-8">
        {lockup("w-[170px] md:w-[210px]")}
        {line("mt-4 text-[15px] md:text-[16px]")}
      </div>
    );
  if (look === "poster")
    return (
      <div className="relative h-full w-full flex flex-col justify-between p-6 md:p-9 pb-14 md:pb-16">
        <Image src="/yoke-logo/yoke-symbol.svg" alt="Yoke" width={120} height={80} className="w-11 h-auto" unoptimized />
        {line("text-[28px] md:text-[38px] leading-[1.05] tracking-[-0.03em]")}
      </div>
    );
  if (look === "type")
    return (
      <div className="relative h-full w-full flex items-center px-6 md:px-9 pb-8">
        {line("text-[34px] md:text-[46px] leading-[1.02] tracking-[-0.035em]")}
      </div>
    );
  if (look === "browser")
    return (
      <div className="relative h-full w-full flex items-center justify-center pb-8">
        <div className={`w-[82%] rounded-[12px] bg-white border border-[#E5E7EB] overflow-hidden shadow-[0_24px_44px_-28px_rgba(17,19,23,0.45)] group-hover:-translate-y-1 ${lift}`}>
          <div className="flex items-center gap-1.5 px-3 h-7 border-b border-[#F0F1F3] bg-[#FAFAFA]">
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} className="size-2 rounded-full" style={{ background: c }} />)}
            <span className="ml-3 text-[10px] text-[#9CA3AF]">yokegtm.com</span>
          </div>
          <div className="flex flex-col items-center px-6 py-10 md:py-12">
            {lockup("w-[130px] md:w-[150px]")}
            {line("mt-3 text-[13px] md:text-[14px]")}
          </div>
        </div>
      </div>
    );
  if (look === "split")
    return (
      <div className="relative h-full w-full flex items-center justify-between gap-5 px-6 md:px-9 pb-8">
        {line("text-[22px] md:text-[28px] leading-[1.08] tracking-[-0.02em]")}
        <Image src="/yoke-logo/yoke-app-icon.svg" alt="Yoke" width={512} height={512} unoptimized className={`size-[84px] md:size-[100px] shrink-0 rounded-[22px] shadow-[0_18px_30px_-18px_rgba(17,19,23,0.45)] group-hover:-translate-y-1 ${lift}`} />
      </div>
    );
  if (look === "mark")
    return (
      <div className="relative h-full w-full overflow-hidden">
        <Image src="/yoke-logo/yoke-symbol.svg" alt="" width={120} height={80} unoptimized className={`absolute right-[-14%] top-[8%] w-[78%] h-auto opacity-90 group-hover:-translate-x-2 ${lift}`} />
        <div className="absolute left-6 md:left-9 bottom-14 md:bottom-16">{line("text-[24px] md:text-[30px] leading-[1.06] tracking-[-0.025em]")}</div>
      </div>
    );
  return (
    <div className="relative h-full w-full flex items-center justify-center gap-5 px-6 pb-8">
      {lockup("w-[120px] md:w-[140px] shrink-0")}
      <span aria-hidden="true" className="h-10 w-px bg-[#111317]/15" />
      {line("text-[15px] md:text-[17px] leading-[1.3] max-w-[13ch]")}
    </div>
  );
}

// useno: the live landing page (useno.app/landing) in a browser window.
function UsenoWindow({ className = "" }: { className?: string }) {
  return (
    <div className={`relative rounded-[12px] bg-white border border-[#E5E7EB] overflow-hidden shadow-[0_30px_50px_-28px_rgba(27,45,88,0.5)] ${lift} ${className}`}>
      <div className="flex items-center gap-1.5 px-3 h-7 border-b border-[#F0F1F3] bg-[#FAFAFA]">
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <span key={c} className="size-2 rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-3 text-[10px] text-[#9CA3AF]">useno.app</span>
      </div>
      <Image src="/useno-spotlight/landing.jpg" alt="" width={1600} height={1000} className="w-full h-auto" />
    </div>
  );
}

function UsenoVisual({ look = "a" }: { look?: "a" | "b" | "c" }) {
  if (look === "b")
    return (
      <div className="relative h-full w-full flex items-end justify-center">
        <UsenoWindow className="w-[78%] translate-y-[14%] group-hover:translate-y-[11%]" />
      </div>
    );
  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_58%,#E4EBFA_0%,transparent_70%)]" aria-hidden="true" />
      <UsenoWindow className="mt-6 w-[64%] -rotate-[1.5deg] group-hover:rotate-0 group-hover:-translate-y-1.5" />
      {look === "c" && (
        <>
          <span className="absolute left-[9%] bottom-[16%] rounded-[12px] bg-white/90 backdrop-blur px-3 py-2 shadow-[0_12px_30px_-16px_rgba(27,45,88,0.45)] ring-1 ring-[#E6ECF9]">
            <span className="block text-[18px] font-semibold tracking-[-0.02em] text-[#2C4FB8] leading-none">1,100+</span>
            <span className="block mt-1 text-[11px] text-[#6B7280]">students signed up</span>
          </span>
          <span className="absolute right-[8%] top-[24%] rounded-[12px] bg-white/90 backdrop-blur px-3 py-2 shadow-[0_12px_30px_-16px_rgba(27,45,88,0.45)] ring-1 ring-[#E6ECF9]">
            <span className="block text-[18px] font-semibold tracking-[-0.02em] text-[#2C4FB8] leading-none">~100</span>
            <span className="block mt-1 text-[11px] text-[#6B7280]">active every week</span>
          </span>
        </>
      )}
    </div>
  );
}

// yoke: the content pipeline as three linked nodes, each step ticked off.
function YokeVisual({ look = "a" }: { look?: "a" | "b" | "c" | "d" }) {
  const blue = look !== "a";
  const steps = [
    { t: "Research", s: "competitors, sourced" },
    { t: "Fact check", s: "agent checks every claim" },
    { t: "84 pages drafted", s: "search and AI answers", out: true },
  ];
  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <div aria-hidden="true" className="absolute right-6 top-6 md:right-8 md:top-8 flex items-center gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`block size-2 rounded-full ${blue ? "bg-[#2C4FB8]" : "bg-[#121815]"} animate-[hop_1.6s_ease-in-out_infinite]`} style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>
      <ol className={`m-0 mt-8 md:mt-0 p-0 list-none flex items-center group-hover:-translate-y-1.5 ${lift} ${look === "d" ? "flex-col md:flex-row w-[min(86%,280px)] md:w-[88%]" : "flex-col w-[min(78%,280px)]"}`}>
        {steps.map((st, i) => (
          <li key={st.t} className={`w-full flex items-center ${look === "d" ? "flex-col md:flex-row" : "flex-col"}`}>
            {i > 0 && <span aria-hidden="true" className={`block shrink-0 ${blue ? "bg-[#C5D3F2]" : "bg-[#C9CDC9]"} ${look === "d" ? "w-px h-3 md:h-px md:w-3" : "w-px h-3 md:h-6"}`} />}
            <div
              className={`relative w-full rounded-[12px] border px-4 py-2 md:py-3 shadow-[0_14px_30px_-22px_rgba(17,24,39,0.5)] ${st.out ? (look === "a" ? "bg-[#121815] border-[#121815] text-[#E8F0EA]" : look === "c" ? "bg-[#DCE7FF] border-[#C9D8FA] text-[#1E3A8A]" : "bg-[#2C4FB8] border-[#2C4FB8] text-white") : look === "c" ? "bg-white/70 backdrop-blur border-white text-[#111827]" : "bg-white border-[#E5E7EB] text-[#111827]"}`}
            >
              <span className={`absolute -top-2 right-3 rounded-full px-2 py-px text-[10px] font-semibold ${look === "a" ? (st.out ? "bg-[#C8F169] text-[#121815]" : "bg-[#EAF7D2] text-[#3F6212]") : st.out ? "bg-white text-[#2C4FB8] ring-1 ring-[#C9D8FA]" : "bg-[#E6EEFF] text-[#2C4FB8]"}`}>
                {st.out ? "shipped" : "done"}
              </span>
              <p className="m-0 text-[14px] font-medium">{st.t}</p>
              <p className={`m-0 mt-0.5 text-[12px] ${st.out ? (look === "a" ? "text-[#E8F0EA]/65" : look === "c" ? "text-[#1E3A8A]/70" : "text-white/75") : "text-[#6B7280]"}`}>{st.s}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// The useno job pipeline: company career pages in, live roles, then alerts out, each step with its real number.
// Footers after BAGGU and Zellerfeld (board row "footers").
const FOOT_COLS = [
  { h: "pages", links: [["work", "/#work"], ["about", "/about"], ["archive", "/archive"], ["old site", "/v2"]] },
  { h: "contact", links: [["email", "EMAIL"], ["linkedin", "https://www.linkedin.com/in/lucas-xie-630238244"], ["github", "https://github.com/lucasxie6"]] },
  { h: "more", links: [["resume (pdf)", "/resume.pdf"]] },
];
function FootLink({ label, href, className = "" }: { label: string; href: string; className?: string }) {
  const h = href === "EMAIL" ? EMAIL : href;
  const external = h.startsWith("http") || h.endsWith(".pdf");
  return h.startsWith("/") && !h.endsWith(".pdf")
    ? <Link href={h} className={`hover:underline underline-offset-4 ${className}`}>{label}</Link>
    : <a href={h} {...(external ? { target: "_blank", rel: "noopener" } : {})} className={`hover:underline underline-offset-4 ${className}`}>{label}</a>;
}
const STRIP = [
  { src: "/useno-spotlight/landing.jpg", w: 1600, h: 1000, label: "useno" },
  { src: "/sponty/map.jpg", w: 786, h: 1704, label: "sponty" },
  { src: "/grove/see.png", w: 344, h: 756, label: "grove" },
  { src: "/alvarez/hoodie-front.png", w: 607, h: 638, label: "alvarez" },
];

function BagguFooter({ photos = true }: { photos?: boolean }) {
  return (
    <footer className="mt-24 md:mt-32 mb-6 overflow-hidden">
      {photos && (
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          {STRIP.map((p) => (
            <div key={p.label} className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-[#F1EFEA]">
              <Image src={p.src} alt="" width={p.w} height={p.h} className="size-full object-cover object-top" />
              <span className="absolute left-2 bottom-2 font-[family-name:var(--font-dm-mono)] text-[10px] uppercase tracking-[0.12em] bg-white/85 rounded-[3px] px-1.5 py-0.5 text-[#111827]">{p.label}</span>
            </div>
          ))}
        </div>
      )}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-[13px] uppercase tracking-[0.04em] text-[#111827]">
        <div className="col-span-2 md:col-span-1">
          <p className="m-0 font-semibold">open to gtm engineering roles</p>
          <p className="m-0 mt-1 text-[#6B7280]">kingston, on · open to san francisco</p>
          <a href={EMAIL} className="inline-block mt-4 rounded-full bg-[#111827] text-white px-4 py-2 text-[12px] font-semibold">email me</a>
        </div>
        {FOOT_COLS.map((c) => (
          <div key={c.h} className="flex flex-col gap-1.5">
            {c.links.map(([l, h]) => <FootLink key={l} label={l} href={h} />)}
          </div>
        ))}
      </div>
      <p aria-hidden="true" className="m-0 mt-10 font-[family-name:var(--font-archivo)] uppercase whitespace-nowrap leading-[0.82] tracking-[-0.03em] text-[#111827] select-none text-[clamp(40px,12.4vw,168px)]">lucas xie</p>
      <p className="m-0 mt-3 text-[12px] text-[#9CA3AF]">© 2026 lucas xie</p>
    </footer>
  );
}

function ZellerfeldFooter({ dark = true }: { dark?: boolean }) {
  const ink = dark ? "text-white" : "text-[#111827]";
  const mute = dark ? "text-white/55" : "text-[#6B7280]";
  return (
    <footer className={`mt-24 md:mt-32 mb-8 overflow-hidden rounded-[24px] px-6 pt-8 pb-6 md:px-10 md:pt-10 ${dark ? "bg-[#111317]" : "bg-[#F4F2EE]"}`}>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-[13px]">
        <div className={`col-span-2 ${mute}`}>
          <p className={`m-0 ${ink}`}>lucas xie</p>
          <p className="m-0 mt-1">gtm engineer and designer</p>
          <p className="m-0">kingston, on · open to san francisco</p>
        </div>
        {FOOT_COLS.map((c) => (
          <div key={c.h} className="flex flex-col gap-1.5">
            <p className={`m-0 mb-1 font-[family-name:var(--font-dm-mono)] text-[10.5px] uppercase tracking-[0.14em] ${mute}`}>{c.h}</p>
            {c.links.map(([l, h]) => <FootLink key={l} label={l} href={h} className={ink} />)}
          </div>
        ))}
      </div>
      <div className="mt-12 md:mt-16 flex items-end gap-3 md:gap-5">
        <Image src="/lucas-face-bright.jpg" alt="" width={256} height={256} className="shrink-0 rounded-full object-cover size-[clamp(44px,10vw,132px)]" />
        <p aria-hidden="true" className={`m-0 whitespace-nowrap leading-[0.8] font-semibold tracking-[-0.06em] select-none text-[clamp(44px,13vw,176px)] ${ink}`}>lucas xie</p>
      </div>
    </footer>
  );
}

// The statistics card: one huge number at a time, cycling through the real ones (pure CSS, 3s each).
const PROOF = [
  { n: "1,100+", l: "students signed up to useno" },
  { n: "$200", l: "useno's first revenue" },
  { n: "~100", l: "weekly active users on useno" },
  { n: "~300,000", l: "open roles tracked by the useno engine" },
  { n: "750+", l: "students on daily alerts" },
  { n: "84", l: "pages drafted at yoke" },
  { n: "$75", l: "cost-per-lead target at yoke, from ~$150" },
];

function StatsCard({ look }: { look: "cycle" | "grid" }) {
  if (look === "grid") {
    const short = ["students", "first revenue", "weekly active users", "open roles tracked"];
    return (
      // Sized to the card's width so it also fits a third-width card (work layouts b and d).
      <div className="@container h-full w-full"><div className="tx-neutral relative h-full w-full grid grid-cols-[auto_auto] place-content-center gap-x-[clamp(20px,16cqw,96px)] gap-y-8 md:gap-y-10 px-6 pb-8">
        {PROOF.slice(0, 4).map((p, i) => (
          <div key={p.l}>
            <p className="stat-num m-0 text-[min(52px,8.5cqw)] leading-none text-[#111317]">{p.n}</p>
            <p className="m-0 mt-2 text-[13px] text-[#8A857B]">{short[i]}</p>
          </div>
        ))}
      </div></div>
    );
  }
  const total = PROOF.length * 3;
  return (
    <div className="tx-neutral obj-anim relative h-full w-full">
      {PROOF.map((p, i) => (
        <div key={p.l} className="absolute inset-0 flex flex-col items-center justify-center opacity-0 animate-[statcycle_linear_infinite]" style={{ animationDuration: `${total}s`, animationDelay: `${i * 3}s`, ["--slot" as string]: `${100 / PROOF.length}%` }}>
          <p className="stat-num m-0 text-[80px] md:text-[112px] leading-none font-semibold tracking-[-0.06em] text-[#111317]">{p.n}</p>
          <p className="m-0 mt-2 text-[14px] text-[#6B7280]">{p.l}</p>
        </div>
      ))}
      <div aria-hidden="true" className="absolute bottom-16 inset-x-0 flex justify-center gap-1.5">
        {PROOF.map((p, i) => <span key={p.l} className="block h-1 w-5 rounded-full bg-[#DAD6CE] overflow-hidden"><span className="block h-full w-full origin-left scale-x-0 bg-[#111317] animate-[statbar_linear_infinite]" style={{ animationDuration: `${total}s`, animationDelay: `${i * 3}s` }} /></span>)}
      </div>
    </div>
  );
}

// Job pipeline options that look unlike the other cards: code, a funnel, a field of dots, an index, plain type.
function PipelineAlt({ look }: { look: "code" | "funnel" | "dots" | "index" | "type" }) {
  if (look === "code")
    return (
      <div className="relative h-full w-full flex items-center justify-center bg-[#0F1420] px-6">
        <pre className="m-0 font-[family-name:var(--font-dm-mono)] text-[12px] md:text-[13.5px] leading-[1.75] text-[#C9D3E6] whitespace-pre-wrap">
<span className="text-[#6B7A99]">{"// every morning"}</span>{"\n"}
<span className="text-[#8FA8F0]">for</span>{" page "}<span className="text-[#8FA8F0]">of</span>{" careerPages "}<span className="text-[#6B7A99]">{"// ~20,000"}</span>{"\n"}
{"  roles.upsert(fetch(page)) "}<span className="text-[#6B7A99]">{"// ~300,000 live"}</span>{"\n"}
{"\n"}
<span className="text-[#8FA8F0]">at</span>{" "}<span className="text-[#CDF05B]">&quot;7:00&quot;</span>{" email(students) "}<span className="text-[#6B7A99]">{"// 750+"}</span>
        </pre>
      </div>
    );
  if (look === "funnel")
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center gap-1.5 px-6">
        {[["~20,000", "career pages", "100%"], ["~300,000", "live roles", "74%"], ["750+", "students at 7am", "46%"]].map(([n, l, w], i) => (
          <div key={l} className="flex items-center justify-between rounded-[10px] px-4 py-2.5" style={{ width: w, minWidth: 200, background: ["#DCE6FB", "#AFC3EE", "#2C4FB8"][i], color: i === 2 ? "#fff" : "#1E3A8A" }}>
            <span className="text-[18px] md:text-[20px] font-semibold tracking-[-0.03em]">{n}</span>
            <span className={`text-[12px] ${i === 2 ? "text-white/80" : "text-[#1E3A8A]/70"}`}>{l}</span>
          </div>
        ))}
      </div>
    );
  if (look === "dots")
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center px-6">
        <div className="grid gap-[3px]" style={{ gridTemplateColumns: "repeat(50, minmax(0, 1fr))", width: "min(86%, 420px)" }}>
          {Array.from({ length: 2500 }, (_, i) => <span key={i} className="block aspect-square rounded-full" style={{ background: i % 13 === 0 ? "#2C4FB8" : "#C9D3E6" }} />)}
        </div>
        <p className="m-0 mt-4 text-[13px] text-[#374151]">~20,000 career pages, shown as dots. Checked every day.</p>
      </div>
    );
  if (look === "index")
    return (
      <div className="relative h-full w-full flex items-center justify-center px-6">
        <dl className="m-0 w-full max-w-[380px] font-[family-name:var(--font-dm-mono)] text-[13px] text-[#374151] divide-y divide-[#DCE3EF] border-y border-[#DCE3EF]">
          {[["career pages watched", "~20,000"], ["live roles indexed", "~300,000"], ["students on alerts", "750+"], ["alerts sent", "7:00 am"]].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5"><dt>{k}</dt><dd className="m-0 text-[#111827]">{v}</dd></div>
          ))}
        </dl>
      </div>
    );
  return (
    <div className="relative h-full w-full flex flex-col justify-center px-8 md:px-12">
      <p className="m-0 text-[26px] md:text-[36px] leading-[1.12] font-medium tracking-[-0.03em] text-[#111827]">
        ~20,000 career pages, <span className="text-[#9CA3AF]">checked every day.</span> ~300,000 live roles. <span className="text-[#2C4FB8]">750+ students emailed at 7am.</span>
      </p>
    </div>
  );
}

// Texture treatments from the texture sheet, applied to the pipeline and agents cards (switchers "pipeline" and "agents").
type Tex = "none" | "paper" | "glass" | "emb" | "half" | "weave" | "grain" | "pills";

// What sits behind the card's content for each texture.
function Backdrop({ tex }: { tex: Tex }) {
  if (tex === "glass")
    return (
      <span aria-hidden="true" className="absolute inset-0">
        <span className="absolute left-[6%] top-[10%] size-[44%] rounded-full bg-[#B9CCF7] blur-[44px]" />
        <span className="absolute right-[8%] top-[4%] size-[36%] rounded-full bg-[#D9CFF6] blur-[44px]" />
        <span className="absolute right-[6%] bottom-[6%] size-[48%] rounded-full bg-[#8FA8F0] blur-[48px] opacity-80" />
      </span>
    );
  if (tex === "emb") return <span aria-hidden="true" className="absolute inset-0 bg-[#EEEEEC]" />;
  if (tex === "half") return <span aria-hidden="true" className="tx-half absolute inset-0 !opacity-25" />;
  if (tex === "weave") return <span aria-hidden="true" className="tx-weave absolute inset-0" />;
  if (tex === "grain") return <span aria-hidden="true" className="tx-grainwash absolute inset-0" />;
  return null;
}

const PILLS = ["tx-pill tx-pill-coral", "tx-pill tx-pill-iris", "tx-pill tx-pill-moss"];

function PipelineVisual({ tex = "none" }: { tex?: Tex }) {
  const steps = [
    { n: "~20,000", t: "company career pages", tool: "Greenhouse · Lever · Ashby +3" },
    { n: "~300,000", t: "live roles indexed", tool: "Supabase" },
    { n: "750+", t: "students on daily alerts", tool: "email at 7am", out: true },
  ];
  const plain = { tile: "bg-white border border-[#E3E7EF] text-[#111827] shadow-[0_14px_30px_-22px_rgba(27,45,88,0.55)]", out: "bg-[#1B2D58] border border-[#1B2D58] text-white shadow-[0_14px_30px_-22px_rgba(27,45,88,0.55)]", sub: "text-[#4B5563]", outSub: "text-white/75", mono: "text-[#8A93A6]", outMono: "text-[#C8D6F5]" };
  const look = {
    none: plain, half: plain, weave: plain, grain: plain,
    paper: { tile: "tx-paper", out: "tx-paper", sub: "text-[#6B5D48]", outSub: "text-[#6B5D48]", mono: "text-[#8C7B62]", outMono: "text-[#2C4FB8]" },
    glass: { tile: "bg-white/40 backdrop-blur-xl border border-white/70 text-[#111827] shadow-[0_14px_30px_-20px_rgba(30,58,138,0.4)]", out: "bg-[#1B2D58]/75 backdrop-blur-xl border border-white/30 text-white shadow-[0_14px_30px_-20px_rgba(30,58,138,0.5)]", sub: "text-[#374151]", outSub: "text-white/80", mono: "text-[#5B6B8C]", outMono: "text-[#C8D6F5]" },
    emb: { tile: "tx-emb text-[#111827]", out: "tx-emb text-[#1E3A8A]", sub: "text-[#6B7280]", outSub: "text-[#2C4FB8]", mono: "text-[#9CA3AF]", outMono: "text-[#2C4FB8]/70" },
    pills: { tile: "text-white", out: "text-white", sub: "text-white/85", outSub: "text-white/85", mono: "text-white/70", outMono: "text-white/70" },
  }[tex];
  const tilt = ["-rotate-[2deg]", "rotate-[1.5deg]", "-rotate-[1deg]"];
  return (
    <div className="relative h-full w-full flex items-center justify-center px-5 md:px-8">
      <Backdrop tex={tex} />
      <ol className={`relative m-0 -mt-4 sm:mt-8 md:mt-4 p-0 list-none w-full max-w-[560px] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0 group-hover:-translate-y-1.5 ${lift}`}>
        {steps.map((st, i) => (
          <li key={st.t} className="flex flex-col sm:flex-row items-center flex-1 min-w-0">
            {i > 0 && <span aria-hidden="true" className={`block w-px h-2 sm:h-px sm:w-5 md:w-7 shrink-0 ${tex === "glass" ? "bg-white/70" : "bg-[#C3CBDA]"}`} />}
            <div className={`relative w-full rounded-[14px] px-3.5 py-2.5 sm:py-3 ${st.out ? look.out : look.tile} ${tex === "paper" ? `!rounded-[3px] ${tilt[i]}` : ""} ${tex === "pills" ? `${PILLS[i]} !rounded-[18px]` : ""}`}>
              <p className="m-0 text-[20px] sm:text-[22px] md:text-[26px] font-semibold tracking-[-0.03em] leading-none">{st.n}</p>
              <p className={`m-0 mt-1.5 text-[12.5px] leading-[1.35] ${st.out ? look.outSub : look.sub}`}>{st.t}</p>
              <p className={`hidden sm:block m-0 mt-2 font-[family-name:var(--font-dm-mono)] text-[10.5px] ${st.out ? look.outMono : look.mono}`}>{st.tool}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Lucas OS: a few of the scheduled agents that run my week, as a status list.
function AgentsVisual({ tex = "none" }: { tex?: Tex }) {
  const box = {
    none: "rounded-[16px] bg-white border border-[#E5E7EB] shadow-[0_24px_40px_-26px_rgba(17,24,39,0.45)]",
    half: "rounded-[16px] bg-white border border-[#E5E7EB] shadow-[0_24px_40px_-26px_rgba(17,24,39,0.45)]",
    weave: "rounded-[16px] bg-white border border-[#E5E7EB] shadow-[0_24px_40px_-26px_rgba(17,24,39,0.45)]",
    grain: "rounded-[16px] bg-white/90 border border-white shadow-[0_24px_40px_-26px_rgba(17,24,39,0.45)]",
    paper: "tx-paper rounded-[3px] -rotate-[1.5deg]",
    glass: "rounded-[18px] bg-white/40 backdrop-blur-xl border border-white/70 shadow-[0_18px_40px_-22px_rgba(30,58,138,0.35)]",
    emb: "tx-emb rounded-[18px]",
    pills: "rounded-[16px] bg-white border border-[#E5E7EB] shadow-[0_24px_40px_-26px_rgba(17,24,39,0.45)]",
  }[tex];
  const warm = tex === "paper";
  const line = warm ? "border-[rgba(120,95,60,0.15)]" : tex === "glass" ? "border-white/50" : tex === "emb" ? "border-[#E2E2DF]" : "border-[#F5F5F4]";
  return (
    <div className="relative h-full w-full flex items-center justify-center px-5">
      <Backdrop tex={tex} />
      <div className={`relative mt-8 md:mt-4 w-full max-w-[420px] overflow-hidden group-hover:-translate-y-1.5 ${lift} ${box}`}>
        <div className={`flex items-center justify-between px-4 py-2.5 border-b ${warm ? line : tex === "glass" ? "border-white/50" : "border-[#F0F1F3]"}`}>
          <p className={`m-0 ${warm ? "font-[family-name:var(--font-instrument)] text-[20px] leading-none" : "text-[13px] font-medium"}`}>Agents</p>
          <p className={`m-0 text-[11.5px] ${warm ? "text-[#6B5D48]" : "text-[#6B7280]"}`}>15+ running</p>
        </div>
        <ul className="m-0 p-0 list-none">
          {AGENTS.map((a, i) => (
            <li key={a.name} className={`flex items-center gap-3 px-4 py-2 border-b last:border-b-0 ${line}`}>
              {tex === "pills" ? (
                <span className={`${PILLS[i % 3]} relative shrink-0 rounded-full px-2.5 py-0.5 text-[11.5px] font-medium text-white`}>{a.name}</span>
              ) : (
                <span aria-hidden="true" className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex size-full rounded-full bg-[#4FBF5A] opacity-60 animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#4FBF5A]" />
                </span>
              )}
              <p className={`m-0 min-w-0 flex-1 text-[12.5px] leading-[1.35] truncate ${warm ? "text-[#4A3F30]" : ""}`}>
                {tex !== "pills" && <b className="font-medium">{a.name} </b>}<span className={warm ? "text-[#6B5D48]" : "text-[#6B7280]"}>{a.job}</span>
              </p>
              <span className={`shrink-0 font-[family-name:var(--font-dm-mono)] text-[10.5px] ${warm ? "text-[#8C7B62]" : "text-[#9CA3AF]"}`}>{a.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// alvarez: the hoodie, front over back.
function AlvarezVisual() {
  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <Image src="/alvarez/hoodie-back.png" alt="" width={617} height={639} className={`absolute h-[62%] w-auto translate-x-[30%] rotate-[7deg] opacity-90 group-hover:translate-x-[36%] ${lift}`} />
      <Image src="/alvarez/hoodie-front.png" alt="" width={607} height={638} className={`relative h-[70%] w-auto -translate-x-[14%] -rotate-[3deg] drop-shadow-[0_24px_24px_rgba(17,24,39,0.22)] group-hover:-translate-y-1.5 ${lift}`} />
    </div>
  );
}

// Object visuals, after Ramp: one small tactile thing in a lot of air, with a slow loop.
// A glossy card face: an image under a light sheen.
function GlossCard({ src, w, h, className = "", style }: { src: string; w: number; h: number; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute aspect-[1.586] rounded-[12px] overflow-hidden bg-white shadow-[0_24px_40px_-22px_rgba(27,45,88,0.55),0_2px_4px_rgba(27,45,88,0.08)] ${className}`} style={style}>
      <Image src={src} alt="" width={w} height={h} className="size-full object-cover object-top" />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0)_38%,rgba(255,255,255,0)_70%,rgba(255,255,255,0.25)_100%)]" />
      <span aria-hidden="true" className="absolute inset-0 rounded-[12px] ring-1 ring-inset ring-white/60" />
    </div>
  );
}

// useno as a slow carousel of cards; the middle one is the live landing page, the sides peek in from the edges.
function UsenoCarousel() {
  return (
    <div className="obj-anim relative h-full w-full overflow-hidden [perspective:900px]">
      <div className="absolute inset-0 animate-[drift_12s_ease-in-out_infinite]">
        <GlossCard src="/sponty/map.jpg" w={786} h={1704} className="w-[34%] left-[-14%] top-1/2 -translate-y-1/2 [transform:translateY(-50%)_rotateY(38deg)] opacity-90" />
        <GlossCard src="/useno-spotlight/landing.jpg" w={1600} h={1000} className="w-[46%] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[4deg] group-hover:rotate-0 transition-transform duration-500" />
        <GlossCard src="/grove/see.png" w={344} h={756} className="w-[34%] right-[-14%] top-1/2 [transform:translateY(-50%)_rotateY(-38deg)] opacity-90" />
      </div>
    </div>
  );
}

// yoke as real objects: glossy, grainy balls in Yoke's colours bouncing like ping-pong balls behind a glass panel with the real logo.
export function YokeBalls() {
  const balls = [
    { c: "#F04B37", size: "size-[92px] md:size-[120px]", pos: "left-[10%] top-[16%]", delay: "0s", dur: "7s" },
    { c: "#CDF05B", size: "size-[70px] md:size-[92px]", pos: "right-[14%] top-[10%]", delay: "-2s", dur: "8s" },
    { c: "#315BFF", size: "size-[104px] md:size-[136px]", pos: "right-[8%] bottom-[14%]", delay: "-4s", dur: "9s" },
    { c: "#A7D8FF", size: "size-[52px] md:size-[64px]", pos: "left-[22%] bottom-[16%]", delay: "-1s", dur: "6.5s" },
  ];
  return (
    <div className="obj-anim relative h-full w-full overflow-hidden flex items-center justify-center bg-[#F7F4EC]">
      <span aria-hidden="true" className="absolute inset-0 opacity-[0.38] mix-blend-multiply" style={{ backgroundImage: "var(--grain)", backgroundSize: "150px" }} />
      {balls.map((b) => (
        <span key={b.c} aria-hidden="true" className={`ball-wrap absolute ${b.pos} ${b.size} animate-[ballfloat_ease-in-out_infinite]`} style={{ animationDuration: b.dur, animationDelay: b.delay }}>
          <span className="tx-ball block size-full rounded-full" style={{ ["--ball" as string]: b.c }} />
        </span>
      ))}
      <div className={`relative rounded-[22px] border border-white/70 bg-white/35 backdrop-blur-[14px] px-8 py-7 shadow-[0_18px_40px_-22px_rgba(17,19,23,0.35),inset_0_1px_0_rgba(255,255,255,0.6)] group-hover:-translate-y-1 ${lift}`}>
        <Image src="/yoke-logo/yoke-lockup.svg" alt="Yoke" width={402} height={102} className="w-[170px] md:w-[210px] h-auto" unoptimized />
        <p className="m-0 mt-3 font-[family-name:var(--font-instrument-sans)] text-[15px] text-[#111317]">LinkedIn outreach, <span className="tx-yoke-mark">on autopilot.</span></p>
      </div>
    </div>
  );
}

// yoke with its real logo (from the yoke-brand kit, used as-is) and Yoke's own colours.
export function YokeLogo({ look }: { look: "canvas" | "facts" | "icon" | "glass" | "dark" }) {
  const lockup = (src = "/yoke-logo/yoke-lockup.svg", w = "w-[180px] md:w-[220px]") => <Image src={src} alt="Yoke" width={402} height={102} className={`${w} h-auto`} unoptimized />;
  if (look === "dark")
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center bg-[#111317]">
        {lockup("/yoke-logo/yoke-lockup-reversed.svg")}
        <p className="m-0 mt-5 text-[14px] text-[#CDF05B]">84 pages drafted</p>
      </div>
    );
  if (look === "icon")
    return (
      <div className="obj-anim relative h-full w-full flex items-center justify-center bg-[#F7F4EC]">
        <Image src="/yoke-logo/yoke-app-icon.svg" alt="Yoke" width={512} height={512} unoptimized className="size-[112px] rounded-[26px] animate-[floaty_5s_ease-in-out_infinite] shadow-[0_28px_40px_-18px_rgba(17,19,23,0.45)]" />
      </div>
    );
  if (look === "glass")
    return (
      <div className="relative h-full w-full overflow-hidden flex items-center justify-center bg-[#F7F4EC]">
        <span aria-hidden="true" className="absolute left-[8%] top-[12%] size-[44%] rounded-full bg-[#F04B37] blur-[50px] opacity-70" />
        <span aria-hidden="true" className="absolute right-[10%] top-[4%] size-[38%] rounded-full bg-[#CDF05B] blur-[46px] opacity-90" />
        <span aria-hidden="true" className="absolute right-[4%] bottom-[6%] size-[48%] rounded-full bg-[#A7D8FF] blur-[48px]" />
        <span aria-hidden="true" className="absolute inset-0 opacity-[0.25] mix-blend-multiply" style={{ backgroundImage: "var(--grain)", backgroundSize: "180px" }} />
        <div className={`relative rounded-[22px] border border-white/70 bg-white/40 backdrop-blur-xl px-8 py-7 shadow-[0_18px_40px_-22px_rgba(17,19,23,0.35),inset_0_1px_0_rgba(255,255,255,0.6)] group-hover:-translate-y-1 ${lift}`}>
          {lockup()}
          <p className="m-0 mt-3 text-[14px] text-[#111317]">LinkedIn outreach, on autopilot.</p>
        </div>
      </div>
    );
  if (look === "facts")
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center gap-6 bg-[#F7F4EC]">
        {lockup()}
        <div className="flex gap-6 md:gap-10 text-center">
          {[["84", "pages drafted"], ["$150 → $75", "cost per lead, the goal"]].map(([n, l]) => (
            <div key={l}><p className="m-0 text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] text-[#111317] leading-none">{n}</p><p className="m-0 mt-1.5 text-[12px] text-[#686A63]">{l}</p></div>
          ))}
        </div>
      </div>
    );
  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center bg-[#F7F4EC]">
      {lockup()}
      <p className="m-0 mt-5 text-[14px] text-[#686A63]">gtm engineering · 84 pages drafted</p>
    </div>
  );
}

// yoke in frosted glass: soft colour blobs on warm off-white, a translucent panel over them (over colour, never over text).
function YokeGlass({ look, yoke = false }: { look: "title" | "steps"; yoke?: boolean }) {
  // Yoke's palette (yoke-brand tokens): canvas #F7F4EC, coral #F04B37, lime #CDF05B, blue #315BFF, ink #111317.
  const [bg, b1, b2, b3] = yoke ? ["#F7F4EC", "#F04B37", "#CDF05B", "#315BFF"] : ["#F3F1EC", "#F9A889", "#F6CB52", "#93A8F4"];
  return (
    <div className="relative h-full w-full overflow-hidden flex items-center justify-center" style={{ background: bg }}>
      <span aria-hidden="true" className="absolute left-[8%] top-[12%] size-[46%] rounded-full blur-[44px]" style={{ background: b1 }} />
      <span aria-hidden="true" className="absolute right-[10%] top-[2%] size-[38%] rounded-full blur-[44px] opacity-90" style={{ background: b2 }} />
      <span aria-hidden="true" className={`absolute right-[4%] bottom-[8%] size-[50%] rounded-full blur-[48px] ${yoke ? "opacity-45" : ""}`} style={{ background: b3 }} />
      {yoke && <span aria-hidden="true" className="absolute inset-0 opacity-[0.28] mix-blend-multiply" style={{ backgroundImage: "var(--grain)", backgroundSize: "180px" }} />}
      <div className={`relative w-[min(80%,360px)] rounded-[22px] border border-white/70 bg-white/35 backdrop-blur-xl px-6 py-6 md:px-8 md:py-7 shadow-[0_18px_40px_-22px_rgba(60,50,40,0.35),inset_0_1px_0_rgba(255,255,255,0.6)] group-hover:-translate-y-1 ${lift}`}>
        {look === "title" ? (
          <>
            <p className="m-0 font-[family-name:var(--font-instrument)] text-[34px] md:text-[40px] leading-none text-[#1F1B16]">yoke</p>
            <p className="m-0 mt-3 text-[14px] md:text-[15px] text-[#3F3A33]">LinkedIn outreach, on autopilot.</p>
          </>
        ) : (
          <div className="flex items-center justify-center gap-2 text-[13px] md:text-[14px] text-[#2B2620]">
            {["Connect", "Message", "Reply"].map((t, i) => (
              <span key={t} className="flex items-center gap-2">
                {i > 0 && <span className="text-[#8A8278]">→</span>}
                <span className={i === 2 ? "font-[family-name:var(--font-instrument)] text-[20px] md:text-[22px]" : ""}>{t}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// yoke as LinkedIn outreach on autopilot, each option one tiny idea.
function YokeLi({ look }: { look: "connect" | "link" | "typing" | "steps" | "reply" | "profile" | "crowd" }) {
  const BLUE = "#2C4FB8";
  const wrap = "obj-anim relative h-full w-full flex flex-col items-center justify-center";
  const avatar = (c = "#C5D0E4", size = "size-10") => <span className={`block ${size} rounded-full`} style={{ background: c }} />;
  if (look === "connect")
    return (
      <div className={wrap}>
        <span className="relative rounded-full px-6 py-2.5 text-[16px] font-semibold text-white shadow-[0_12px_26px_-12px_rgba(44,79,184,0.8)] animate-[press_2.4s_ease-in-out_infinite]" style={{ background: BLUE }}>
          + Connect
          <svg viewBox="0 0 24 24" className="absolute -right-4 -bottom-5 size-6 drop-shadow animate-[cursor_2.4s_ease-in-out_infinite]" aria-hidden="true"><path d="M5 3l14 8-6 1.5L10 19z" fill="#111827" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        </span>
        <p className="m-0 mt-5 text-[13px] text-[#6B7280]">sent for you, every day</p>
      </div>
    );
  if (look === "link")
    return (
      <div className={`${wrap} flex-row gap-0`}>
        {avatar("#C5D0E4", "size-14")}
        <span className="relative block w-24 h-px bg-[#C9D3E6]">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center size-7 rounded-full text-white text-[13px] animate-[fillin_0.6s_ease-out_both]" style={{ background: BLUE }}>✓</span>
        </span>
        {avatar("#AFC3EE", "size-14")}
      </div>
    );
  if (look === "typing")
    return (
      <div className={wrap}>
        <div className="max-w-[260px] rounded-[18px] rounded-bl-[6px] bg-white border border-[#E6ECF9] px-4 py-3 text-[14px] text-[#111827] shadow-[0_12px_28px_-16px_rgba(30,58,138,0.35)]">
          Hi Sam, saw you&apos;re hiring for growth. Worth a quick chat?
        </div>
        <span className="mt-2 self-[center] flex items-center gap-1 text-[12px] text-[#6B7280]"><span className="size-1.5 rounded-full" style={{ background: BLUE }} />sent automatically</span>
      </div>
    );
  if (look === "steps")
    return (
      <div className={`${wrap} flex-row gap-2 md:gap-3 text-[13px] md:text-[14px]`}>
        {["Connect", "Message", "Reply"].map((t, i) => (
          <span key={t} className="flex items-center gap-2 md:gap-3">
            {i > 0 && <span className="text-[#9CA3AF]">→</span>}
            <span className={`rounded-full px-3.5 py-2 ${i === 2 ? "text-white font-medium" : "bg-white border border-[#E6ECF9] text-[#374151]"}`} style={i === 2 ? { background: BLUE } : undefined}>{t}</span>
          </span>
        ))}
      </div>
    );
  if (look === "reply")
    return (
      <div className={wrap}>
        <div className="flex items-center gap-3 rounded-[16px] bg-white border border-[#E6ECF9] pl-3 pr-5 py-3 shadow-[0_14px_30px_-16px_rgba(30,58,138,0.4)] animate-[floaty_5s_ease-in-out_infinite]">
          {avatar("#DCE3EF")}
          <div>
            <p className="m-0 text-[14px] font-medium text-[#111827]">Sam replied</p>
            <p className="m-0 text-[12px] text-[#6B7280]">&quot;Sure, does Thursday work?&quot;</p>
          </div>
          <span className="ml-1 size-2 rounded-full" style={{ background: BLUE }} />
        </div>
      </div>
    );
  if (look === "profile")
    return (
      <div className={wrap}>
        <div className="w-[220px] rounded-[16px] bg-white border border-[#E6ECF9] p-4 shadow-[0_14px_30px_-16px_rgba(30,58,138,0.35)]">
          <div className="flex items-center gap-3">
            {avatar("#DCE3EF", "size-11")}
            <div className="flex-1 space-y-1.5"><span className="block h-2.5 w-3/4 rounded-full bg-[#E3E8F1]" /><span className="block h-2 w-1/2 rounded-full bg-[#EEF1F6]" /></div>
          </div>
          <span className="mt-4 block text-center rounded-full py-1.5 text-[13px] font-medium border" style={{ color: BLUE, borderColor: "#C9D8FA", background: "#F2F6FF" }}>Pending ✓</span>
        </div>
      </div>
    );
  return (
    <div className={wrap}>
      <div className="flex items-center gap-2.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span key={i} className="relative">
            {avatar(i === 3 ? BLUE : "#C5D0E4", "size-9 md:size-10")}
            {i === 3 && <span className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-full bg-white border border-[#E6ECF9] px-2 py-0.5 text-[11px] text-[#111827] shadow-sm">replied</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

// yoke, simpler: one small idea per option.
function YokeSimple({ look }: { look: "num" | "cpl" | "pages" | "search" | "chart" | "word" | "grid" | "strike" }) {
  const NAVY = "#1E3A8A", BLUE = "#2C4FB8";
  const wrap = "obj-anim relative h-full w-full flex flex-col items-center justify-center";
  if (look === "num")
    return (
      <div className={wrap}>
        <p className="m-0 text-[88px] md:text-[120px] leading-none font-semibold tracking-[-0.06em]" style={{ color: NAVY }}>84</p>
        <p className="m-0 mt-2 text-[14px] text-[#6B7280]">pages drafted</p>
      </div>
    );
  if (look === "cpl")
    return (
      <div className={wrap}>
        <p className="m-0 flex items-baseline gap-3 md:gap-4 font-semibold tracking-[-0.05em] leading-none">
          <span className="text-[40px] md:text-[52px] text-[#9CA3AF]">$150</span>
          <span className="text-[28px] md:text-[34px] text-[#9CA3AF]">→</span>
          <span className="text-[56px] md:text-[76px]" style={{ color: NAVY }}>$75</span>
        </p>
        <p className="m-0 mt-3 text-[14px] text-[#6B7280]">cost per lead, the target</p>
      </div>
    );
  if (look === "strike")
    return (
      <div className={`${wrap} gap-2.5`}>
        <span className="rounded-full bg-white/70 px-4 py-2 text-[15px] text-[#9CA3AF] line-through decoration-[#9CA3AF]">$150 per lead</span>
        <span className="rounded-full px-5 py-2.5 text-[18px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(44,79,184,0.7)]" style={{ background: BLUE }}>$75 target</span>
      </div>
    );
  if (look === "pages")
    return (
      <div className={wrap}>
        <div className={`relative w-[120px] h-[150px] group-hover:-translate-y-1 ${lift}`}>
          {[-9, -3, 3].map((r, i) => (
            <div key={r} className="absolute inset-0 rounded-[8px] bg-white border border-[#E6ECF9] shadow-[0_10px_24px_-14px_rgba(30,58,138,0.35)] p-3.5 flex flex-col gap-1.5" style={{ transform: `rotate(${r}deg) translate(${(i - 1) * 10}px, ${(1 - i) * 4}px)` }}>
              <span className="block h-2 w-3/5 rounded-full bg-[#DCE6FB]" />
              {[90, 75, 85, 60, 80].map((w, j) => <span key={j} className="block h-1.5 rounded-full bg-[#EEF2F8]" style={{ width: `${w}%` }} />)}
            </div>
          ))}
          <span className="absolute -right-4 -top-3 rounded-full px-2.5 py-1 text-[12px] font-semibold text-white" style={{ background: BLUE }}>84</span>
        </div>
      </div>
    );
  if (look === "search")
    return (
      <div className={wrap}>
        <div className="flex items-center gap-2.5 rounded-full bg-white border border-[#E6ECF9] pl-4 pr-5 py-3 shadow-[0_12px_28px_-16px_rgba(30,58,138,0.4)] text-[16px] text-[#111827]">
          <svg viewBox="0 0 20 20" className="size-4 text-[#9CA3AF]" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m14 14 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          yoke vs<span className="ml-0.5 inline-block w-[2px] h-[18px] animate-pulse" style={{ background: BLUE }} />
        </div>
        <p className="m-0 mt-3 text-[13px] text-[#6B7280]">84 pages drafted to answer it</p>
      </div>
    );
  if (look === "chart")
    return (
      <div className={wrap}>
        <svg viewBox="0 0 220 110" className="w-[min(70%,280px)]" aria-hidden="true">
          <path d="M10 22 C 60 26, 80 40, 110 58 S 170 86, 210 88" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
          <circle cx="10" cy="22" r="4.5" fill="#fff" stroke="#9CA3AF" strokeWidth="2" />
          <circle cx="210" cy="88" r="5.5" fill={BLUE} />
          <text x="10" y="12" fontSize="11" fill="#9CA3AF">$150</text>
          <text x="210" y="106" fontSize="12" fontWeight="600" fill={NAVY} textAnchor="end">$75 target</text>
        </svg>
        <p className="m-0 mt-2 text-[13px] text-[#6B7280]">cost per lead, heading to the target</p>
      </div>
    );
  if (look === "word")
    return (
      <div className={wrap}>
        <p className="m-0 flex items-end font-[family-name:var(--font-dm-mono)] text-[72px] md:text-[96px] leading-none tracking-[-0.06em]" style={{ color: NAVY }}>
          yoke<span className="mb-[0.18em] ml-1 inline-block size-3 md:size-4 rounded-full" style={{ background: BLUE }} />
        </p>
      </div>
    );
  return (
    <div className={wrap}>
      <div className="grid grid-cols-12 gap-1.5">
        {Array.from({ length: 84 }, (_, i) => (
          <span key={i} className="block size-3.5 md:size-4 rounded-[4px] animate-[fillin_0.4s_ease-out_both]" style={{ background: BLUE, animationDelay: `${i * 0.04}s` }} />
        ))}
      </div>
      <p className="m-0 mt-4 text-[13px] text-[#6B7280]">84 pages drafted, one square each</p>
    </div>
  );
}

// yoke as a row of dots hopping one after another, like work moving down a line.
function YokeDots() {
  return (
    <div className="obj-anim relative h-full w-full flex items-center justify-center gap-3.5">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="block size-3 rounded-full bg-[#0F1420] animate-[wave_1.8s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.13}s` }} />
      ))}
    </div>
  );
}

// The job pipeline as one gauge: of 1,100+ useno users, 750+ get new roles by email each morning.
function PipelineGauge() {
  const r = 70, len = Math.PI * r * 1.5, part = len * (750 / 1100);
  return (
    <div className="obj-anim relative h-full w-full flex items-center justify-center gap-6">
      <div className="relative size-[180px]">
        <svg viewBox="0 0 180 180" className="size-full -rotate-[225deg]" aria-hidden="true">
          <circle cx="90" cy="90" r={r} fill="none" stroke="#D9E1F2" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${len} 999`} />
          <circle cx="90" cy="90" r={r} fill="none" stroke="#3F63CC" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${len} 999`}
            className="animate-[draw_1.6s_cubic-bezier(.25,1,.5,1)_both]" style={{ ["--len" as string]: `${len}`, ["--off" as string]: `${len - part}`, strokeDashoffset: len - part }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[30px] font-medium tracking-[-0.03em] leading-none">750+</span>
          <span className="mt-1.5 text-[11px] text-[#6B7280]">on daily alerts</span>
        </div>
      </div>
      <p className="hidden sm:block m-0 max-w-[130px] text-[11px] leading-snug text-[#6B7280]">of 1,100+ useno users get new roles by email at 7am.</p>
    </div>
  );
}

// lucas os as one small coin that turns slowly: 15+ agents running.
function AgentsCoin() {
  return (
    <div className="obj-anim relative h-full w-full flex items-center justify-center [perspective:600px]">
      <span aria-hidden="true" className="absolute size-[104px] rounded-full ring-1 ring-[#C9D8FA] animate-ping [animation-duration:3s] opacity-40" />
      <div className="relative size-[84px] rounded-full animate-[wobble_5s_ease-in-out_infinite] shadow-[0_18px_28px_-14px_rgba(27,45,88,0.6)] bg-[radial-gradient(circle_at_32%_28%,#FFFFFF_0%,#DCE6FF_22%,#9DB4EE_55%,#5B7BD6_100%)]">
        <span className="absolute inset-[7px] rounded-full ring-1 ring-white/70 shadow-[inset_0_2px_6px_rgba(27,45,88,0.25)] flex flex-col items-center justify-center text-[#1E3A8A]">
          <span className="text-[18px] font-semibold tracking-[-0.03em] leading-none">15+</span>
          <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.14em]">agents</span>
        </span>
      </div>
    </div>
  );
}

// Simple options for the job pipeline and lucas os cards.
const SITE_BLUE = "#2C4FB8", SITE_NAVY = "#1E3A8A";
const AGENTS = [
  { name: "Scout", job: "sweeps Yoke email, Slack and Confluence into tasks", when: "5× a day" },
  { name: "Mason", job: "drafts the daily Kanban for approval", when: "9:03" },
  { name: "Fern", job: "refreshes the comparison pages", when: "monthly" },
  { name: "Beacon", job: "checks career pages against job boards", when: "daily" },
  { name: "Lindy", job: "drafts LinkedIn posts, never posts them", when: "daily" },
  { name: "Scanner", job: "reads 110 job boards and ranks GTM buying signals", when: "on demand" },
];

function BlueGlass({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full w-full overflow-hidden flex items-center justify-center">
      <span aria-hidden="true" className="absolute left-[6%] top-[10%] size-[44%] rounded-full bg-[#B9CCF7] blur-[44px]" />
      <span aria-hidden="true" className="absolute right-[8%] top-[4%] size-[36%] rounded-full bg-[#D9CFF6] blur-[44px]" />
      <span aria-hidden="true" className="absolute right-[6%] bottom-[6%] size-[48%] rounded-full bg-[#8FA8F0] blur-[48px] opacity-80" />
      <div className={`relative w-[min(82%,380px)] rounded-[22px] border border-white/70 bg-white/35 backdrop-blur-xl px-6 py-6 shadow-[0_18px_40px_-22px_rgba(30,58,138,0.35),inset_0_1px_0_rgba(255,255,255,0.6)] group-hover:-translate-y-1 ${lift}`}>
        {children}
      </div>
    </div>
  );
}

function PipelineSimple({ look }: { look: "num" | "flow" | "email" | "sources" | "clock" | "glass" }) {
  const wrap = "obj-anim relative h-full w-full flex flex-col items-center justify-center";
  if (look === "num")
    return (
      <div className={wrap}>
        <p className="m-0 text-[80px] md:text-[112px] leading-none font-semibold tracking-[-0.06em]" style={{ color: SITE_NAVY }}>~300,000</p>
        <p className="m-0 mt-2 text-[14px] text-[#6B7280]">live roles, straight from career pages</p>
      </div>
    );
  if (look === "flow")
    return (
      <div className={`${wrap} flex-row gap-3 md:gap-5`}>
        {[["~20,000", "career pages"], ["~300,000", "live roles"], ["750+", "inboxes at 7am"]].map(([n, l], i) => (
          <span key={l} className="flex items-center gap-3 md:gap-5">
            {i > 0 && <span className="text-[20px] text-[#9CA3AF]">→</span>}
            <span className="flex flex-col items-center">
              <span className="text-[26px] md:text-[34px] font-semibold tracking-[-0.04em] leading-none" style={{ color: i === 2 ? SITE_BLUE : SITE_NAVY }}>{n}</span>
              <span className="mt-1.5 text-[12px] text-[#6B7280]">{l}</span>
            </span>
          </span>
        ))}
      </div>
    );
  if (look === "email")
    return (
      <div className={wrap}>
        <div className="w-[min(78%,320px)] rounded-[16px] bg-white border border-[#E6ECF9] p-4 shadow-[0_14px_30px_-16px_rgba(30,58,138,0.35)] animate-[floaty_6s_ease-in-out_infinite]">
          <div className="flex items-center justify-between text-[12px] text-[#6B7280]"><span className="font-medium text-[#111827]">useno</span><span>7:00 am</span></div>
          <p className="m-0 mt-2 text-[15px] font-semibold text-[#111827]">Your daily drop</p>
          <p className="m-0 mt-1 text-[13px] text-[#6B7280]">New internships from the companies you picked, the day they open.</p>
        </div>
        <p className="m-0 mt-4 text-[13px] text-[#6B7280]">to 750+ students, every morning</p>
      </div>
    );
  if (look === "sources")
    return (
      <div className={`${wrap} flex-row gap-4 md:gap-6`}>
        <div className="flex flex-col gap-2">
          {["Greenhouse", "Lever", "Ashby", "+3 more"].map((t) => <span key={t} className="rounded-full bg-white border border-[#E6ECF9] px-3 py-1 text-[12px] text-[#374151]">{t}</span>)}
        </div>
        <span className="text-[22px] text-[#9CA3AF]">→</span>
        <span className="grid place-items-center size-24 md:size-28 rounded-full text-white text-center shadow-[0_14px_30px_-14px_rgba(44,79,184,0.7)]" style={{ background: SITE_BLUE }}>
          <span><span className="block text-[20px] md:text-[24px] font-semibold leading-none">~300,000</span><span className="block mt-1 text-[11px] opacity-80">roles</span></span>
        </span>
      </div>
    );
  if (look === "clock")
    return (
      <div className={wrap}>
        <svg viewBox="0 0 100 100" className="size-28 md:size-32" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#E6ECF9" strokeWidth="2" />
          {Array.from({ length: 12 }, (_, i) => <line key={i} x1="50" y1="9" x2="50" y2="14" stroke="#C9D3E6" strokeWidth="2" transform={`rotate(${i * 30} 50 50)`} />)}
          <line x1="50" y1="50" x2="50" y2="22" stroke={SITE_NAVY} strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="50" x2="31" y2="62" stroke={SITE_NAVY} strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="4" fill={SITE_BLUE} />
        </svg>
        <p className="m-0 mt-4 text-[14px] text-[#374151]">7am. 750+ students get new roles.</p>
      </div>
    );
  return (
    <BlueGlass>
      <p className="m-0 font-[family-name:var(--font-instrument)] text-[30px] md:text-[36px] leading-none text-[#111827]">job pipeline</p>
      <p className="m-0 mt-3 text-[14px] text-[#374151]">~20,000 career pages → ~300,000 roles → 750+ inboxes at 7am.</p>
    </BlueGlass>
  );
}

function AgentsSimple({ look }: { look: "num" | "chips" | "terminal" | "orbit" | "one" | "glass" }) {
  const wrap = "obj-anim relative h-full w-full flex flex-col items-center justify-center";
  if (look === "num")
    return (
      <div className={wrap}>
        <p className="m-0 text-[88px] md:text-[120px] leading-none font-semibold tracking-[-0.06em]" style={{ color: SITE_NAVY }}>15+</p>
        <p className="m-0 mt-2 text-[14px] text-[#6B7280]">ai agents running my week</p>
      </div>
    );
  if (look === "chips")
    return (
      <div className={`${wrap} flex-row flex-wrap gap-2 px-10 content-center`}>
        {AGENTS.map((a) => (
          <span key={a.name} className="flex items-center gap-2 rounded-full bg-white border border-[#E6ECF9] pl-2.5 pr-3.5 py-1.5 text-[14px] text-[#111827] shadow-[0_6px_14px_-10px_rgba(30,58,138,0.4)]">
            <span className="relative flex size-2"><span className="absolute inset-0 rounded-full bg-[#34C38F] animate-ping opacity-60" /><span className="relative size-2 rounded-full bg-[#34C38F]" /></span>{a.name}
          </span>
        ))}
        <span className="rounded-full px-3.5 py-1.5 text-[14px] text-[#6B7280]">+10 more</span>
      </div>
    );
  if (look === "terminal")
    return (
      <div className={wrap}>
        <div className="w-[min(80%,340px)] rounded-[12px] bg-[#0F1420] p-4 font-[family-name:var(--font-dm-mono)] text-[12.5px] text-[#C9D3E6] shadow-[0_18px_36px_-18px_rgba(15,20,32,0.7)]">
          <div className="flex gap-1.5 mb-3">{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} className="size-2 rounded-full" style={{ background: c }} />)}</div>
          <p className="m-0"><span className="text-[#8FA8F0]">$</span> agents status</p>
          {/* Real agents print one by one, then the list clears and runs again. */}
          {TERM_AGENTS.map((a, i) => (
            <p key={a[0]} className="m-0 mt-0.5 flex gap-3 opacity-0 animate-[termloop_8s_ease-out_infinite] motion-reduce:animate-none motion-reduce:opacity-100" style={{ animationDelay: `${i * 0.55}s` }}>
              <span className="w-[52px] shrink-0 text-[#8FA8F0]">{a[0]}</span><span className="truncate text-white">{a[1]}</span>
            </p>
          ))}
          <p className="m-0 mt-1.5 text-[#CDF05B] opacity-0 animate-[termloop_8s_ease-out_infinite] motion-reduce:animate-none motion-reduce:opacity-100" style={{ animationDelay: `${TERM_AGENTS.length * 0.55}s` }}>15+ running<span className="inline-block ml-1 w-[7px] h-[13px] align-middle bg-[#C9D3E6] animate-pulse" /></p>
        </div>
      </div>
    );
  if (look === "orbit")
    return (
      <div className={wrap}>
        <div className="relative size-[180px]">
          <span className="absolute inset-0 rounded-full border border-dashed border-[#C9D3E6]" />
          <div className="absolute inset-0 animate-[spin_18s_linear_infinite]">
            {AGENTS.map((a, i) => (
              <span key={a.name} className="absolute left-1/2 top-1/2 size-3 -ml-1.5 -mt-1.5 rounded-full" style={{ background: SITE_BLUE, transform: `rotate(${i * 72}deg) translateY(-90px)` }} />
            ))}
          </div>
          <span className="absolute inset-0 m-auto grid place-items-center size-16 rounded-full text-white text-[18px] font-semibold" style={{ background: SITE_NAVY }}>15+</span>
        </div>
      </div>
    );
  if (look === "one")
    return (
      <div className={wrap}>
        <div className="w-[min(82%,360px)] rounded-[16px] bg-white border border-[#E6ECF9] p-5 shadow-[0_14px_30px_-16px_rgba(30,58,138,0.35)]">
          <div className="flex items-center justify-between"><span className="text-[16px] font-semibold text-[#111827]">Scout</span><span className="text-[12px] text-[#6B7280]">5× a day</span></div>
          <p className="m-0 mt-1.5 text-[14px] text-[#374151]">sweeps Yoke email, Slack and Confluence into tasks</p>
          <p className="m-0 mt-3 text-[12px] text-[#9CA3AF]">1 of 15+ agents</p>
        </div>
      </div>
    );
  return (
    <BlueGlass>
      <p className="m-0 font-[family-name:var(--font-instrument)] text-[30px] md:text-[36px] leading-none text-[#111827]">lucas os</p>
      <p className="m-0 mt-3 text-[14px] text-[#374151]">15+ AI agents that run my week.</p>
    </BlueGlass>
  );
}

const WORK_GRID = "grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4";

// Spans are out of 12 columns; each row adds to 12. Phones stack them.
const CARDS: Card[] = [
  { slug: "useno", line: "Internships the day they open, for students.", num: "1,100+ users", name: "useno", kind: "startup · 1,100+ users", span: "md:col-span-7", tone: "grey", visual: <Sw id="useno" def="u4" v={{ f: <UsenoTiles look="banner" />, u1: <UsenoCard look="poster" />, u2: <UsenoCard look="center" />, u3: <UsenoCard look="window" />, u4: <UsenoCard look="row" />, u5: <UsenoCard look="quad" />, g: <UsenoTiles look="grid" />, h: <UsenoTiles look="pulse" />, i: <UsenoTiles look="icon" />, j: <UsenoTiles look="photo" />, k: <UsenoTiles look="type" />, l: <UsenoTiles look="wave" />, d: <UsenoCarousel />, a: <UsenoVisual />, b: <UsenoVisual look="b" />, c: <UsenoVisual look="c" /> }} />, site: "https://useno.app" },
  { slug: "yoke", line: "The content and data systems behind a startup's pipeline.", num: "84 pages", name: "yoke", kind: "gtm engineering", span: "md:col-span-5", tone: "white", visual: <Sw id="yoke" def="y1" v={{ zd: <YokeBalls />, y1: <YokeCard look="center" />, y2: <YokeCard look="poster" />, y3: <YokeCard look="type" />, y4: <YokeCard look="browser" />, y5: <YokeCard look="split" />, y6: <YokeCard look="mark" />, y7: <YokeCard look="row" />, y: <YokeLogo look="canvas" />, z: <YokeLogo look="facts" />, za: <YokeLogo look="icon" />, zb: <YokeLogo look="glass" />, zc: <YokeLogo look="dark" />, w: <YokeGlass look="title" yoke />, x: <YokeGlass look="steps" yoke />, u: <YokeGlass look="title" />, v: <YokeGlass look="steps" />, n: <YokeLi look="connect" />, o: <YokeLi look="link" />, p: <YokeLi look="typing" />, q: <YokeLi look="steps" />, r: <YokeLi look="reply" />, s: <YokeLi look="profile" />, t: <YokeLi look="crowd" />, e: <YokeDots />, f: <YokeSimple look="num" />, g: <YokeSimple look="cpl" />, h: <YokeSimple look="strike" />, i: <YokeSimple look="pages" />, j: <YokeSimple look="search" />, k: <YokeSimple look="chart" />, l: <YokeSimple look="word" />, m: <YokeSimple look="grid" />, a: <YokeVisual />, b: <YokeVisual look="b" />, c: <YokeVisual look="c" />, d: <YokeVisual look="d" /> }} /> },
  { slug: "useno-pipeline", line: "The numbers behind useno so far.", num: "useno", name: "by the numbers", kind: "proof", span: "md:col-span-6", tone: "white", visual: <Sw id="pipeline" def="u" v={{ u: <StatsCard look="cycle" />, v: <StatsCard look="grid" />, p: <PipelineAlt look="code" />, q: <PipelineAlt look="funnel" />, r: <PipelineAlt look="dots" />, s: <PipelineAlt look="index" />, t: <PipelineAlt look="type" />, i: <PipelineVisual tex="paper" />, j: <PipelineVisual tex="glass" />, k: <PipelineVisual tex="emb" />, l: <PipelineVisual tex="half" />, m: <PipelineVisual tex="weave" />, n: <PipelineVisual tex="grain" />, o: <PipelineVisual tex="pills" />, a: <PipelineVisual />, b: <PipelineGauge />, c: <PipelineSimple look="num" />, d: <PipelineSimple look="flow" />, e: <PipelineSimple look="email" />, h: <PipelineSimple look="glass" /> }} />, href: "/work/useno#gtm" },
  { slug: "lucas-os", line: "The AI agents that run my week.", num: "15+ agents", name: "lucas os", kind: "ai agents", span: "md:col-span-6", tone: "grey", visual: <Sw id="agents" def="e" v={{ e: <AgentsSimple look="terminal" />, i: <AgentsVisual tex="paper" />, j: <AgentsVisual tex="glass" />, k: <AgentsVisual tex="emb" />, l: <AgentsVisual tex="half" />, m: <AgentsVisual tex="weave" />, n: <AgentsVisual tex="grain" />, o: <AgentsVisual tex="pills" />, a: <AgentsVisual />, b: <AgentsCoin />, c: <AgentsSimple look="num" />, d: <AgentsSimple look="chips" />, g: <AgentsSimple look="one" />, h: <AgentsSimple look="glass" /> }} />, href: "/work/lucas-os" },
];

// The design work, smaller and four across.
const DESIGN: Card[] = [
  {
    slug: "sponty", line: "Spontaneous hangouts in three taps.", num: "mobile", name: "sponty", kind: "mobile app", span: "md:col-span-3", tone: "white",
    visual: <PhonePair front={{ src: "/sponty/map.jpg", w: 786, h: 1704 }} back={{ src: "/sponty/welcome.jpg", w: 786, h: 1704 }} />,
  },
  {
    slug: "grove", line: "Everyday receipts, turned into small steps toward less waste.", num: "mobile", name: "grove", kind: "mobile app", span: "md:col-span-3", tone: "grey",
    visual: <PhonePair front={{ src: "/grove/see.png", w: 344, h: 756 }} back={{ src: "/grove/scan.png", w: 344, h: 756 }} />,
  },
  {
    slug: "spark", line: "Earn the answer. Build the thinking.", num: "mobile", name: "spark", kind: "mobile app", span: "md:col-span-3", tone: "white",
    visual: <PhonePair front={{ src: "/spark-screen-01-home.svg", w: 402, h: 874 }} back={{ src: "/spark-screen-02-tiered.svg", w: 402, h: 874 }} />,
  },
  { slug: "alvarez", line: "Brand and storefront for an apparel label.", num: "$300 profit", name: "alvarez", kind: "brand", span: "md:col-span-3", tone: "grey", visual: <AlvarezVisual /> },
];

const STATS = [
  { n: "1,100+", l: "useno users" },
  { n: "84", l: "pages drafted at yoke" },
  { n: "$75", l: "cost-per-lead target at yoke" },
  { n: "~300,000", l: "open roles tracked" },
];

// The homepage hero: useno's B2B hiring-signal engine. Numbers from Lucas (approved wording) and the engine's fetch log;
// the list rows are the top of one real agency list (Nov 2026), agency not named.
const ENGINE_ROWS = [
  { co: "Reliable Robotics", match: 29, open: 75 },
  { co: "Mercor", match: 28, open: 108 },
  { co: "Tailscale", match: 22, open: 87 },
  { co: "Chainguard", match: 20, open: 106 },
];

// Hero visuals. Every value is from useno-b2b's Dec 1, 2026 run (data/roles.jsonl), its agency lists (outreach/v2-lists)
// or the drafted first lines (outreach/v2-notes). Agencies are never named.
const panel = (dark: boolean) => (dark ? "bg-black/30 ring-1 ring-white/10" : "bg-white/80 ring-1 ring-[#111827]/5");
const mono = "font-[family-name:var(--font-dm-mono)]";
const FIRST_LINE = "Hey {first}, saw {agency} focuses on engineering, product and AI hires. I pulled 30 companies opening those roles right now, like Reliable Robotics (29 open).";

// 1. One real company moving through the pipeline, one stage lighting up at a time.
const FLOW = [
  { k: "career page", v: "jobs.ashbyhq.com/reliable-robotics", d: "75 open roles" },
  { k: "signal", v: "34 new in 30 days", d: "23 more open 30–90 days" },
  { k: "score", v: "29 matching roles", d: "#1 on an engineering agency's list" },
  { k: "clay row", v: "Reliable Robotics · 29 · 75", d: "Sr. Mechanical Engineer, SF" },
  { k: "heyreach", v: "first line drafted", d: "“…like Reliable Robotics (29 open).”" },
];
export function EngineFlow({ dark, compact = false, steps = FLOW, note = "real run, Dec 1, 2026 · agency not named" }: { dark: boolean; compact?: boolean; steps?: typeof FLOW; note?: string }) {
  return (
    <div>
      <ol className={`m-0 p-0 list-none grid gap-2 sm:grid-cols-2 ${compact ? "" : "lg:grid-cols-5"}`}>
        {steps.map((f, i) => (
          <li key={f.k} className={`relative rounded-[18px] p-4 md:p-5 min-h-[132px] sm:last:col-span-2 ${compact ? "" : "lg:last:col-span-1"} opacity-60 animate-[stageon_10s_ease-in-out_infinite] motion-reduce:animate-none motion-reduce:opacity-100 ${panel(dark)}`} style={{ animationDelay: `${i * 2}s` }}>
            <p className={`m-0 ${mono} text-[10.5px] uppercase tracking-[0.12em] ${dark ? "text-white/60" : "engine-hl"}`}>{String(i + 1).padStart(2, "0")} · {f.k}</p>
            <p className="m-0 mt-3 text-[16px] md:text-[18px] font-semibold leading-snug tracking-[-0.01em] break-words">{f.v}</p>
            <p className={`m-0 mt-1.5 text-[13px] leading-snug ${dark ? "text-white/60" : "text-[#6B7280]"}`}>{f.d}</p>
            {!compact && i < steps.length - 1 && <span aria-hidden="true" className={`hidden lg:block absolute -right-[7px] top-1/2 -translate-y-1/2 z-10 text-[12px] ${dark ? "text-white/40" : "text-[#9CA3AF]"}`}>→</span>}
          </li>
        ))}
      </ol>
      <p className={`m-0 mt-3 ${mono} text-[11px] ${dark ? "text-white/40" : "text-[#9CA3AF]"}`}>{note}</p>
    </div>
  );
}

// 0. A direct copy of Clay's hero diagram (Build lead lists → Enrich → Write emails, joined by curved arrows),
// rebuilt with the engine's own data: Dec 1 run totals, real detections and the real drafted first line.
const CLAY_BOXES = [
  {
    n: "1. Read", t: "career pages", tag: "bg-[#2C6BED] text-white", pick: "6 job systems",
    rows: [["greenhouse", "boards.greenhouse.io/chainguard"], ["ashby", "jobs.ashbyhq.com/reliable-robotics"], ["lever", "jobs.lever.co/…"]],
    foot: "293,255 roles read this run",
  },
  {
    n: "2. Score", t: "buying signals", tag: "bg-[#22A06B] text-white", pick: "",
    rows: [["", "Hiring velocity · Reliable Robotics, 34 in 30 days"], ["", "New team · Clera, Founding Sales Rep"], ["", "Open 30–90 days · Chainguard, 41 roles"]],
    foot: "291 companies flagged across 33 lists",
  },
  {
    n: "3. Write", t: "the first line", tag: "bg-[#7A5AF8] text-white", pick: "",
    rows: [["heyreach", "Hey {first}, saw {agency} focuses on engineering…"], ["clay", "…I pulled 30 companies opening those roles"], ["heyreach", "…like Reliable Robotics (29 open)."]],
    foot: "~300 agencies reached out to",
  },
];
function ClayBox({ b, cls = "" }: { b: (typeof CLAY_BOXES)[number]; cls?: string }) {
  return (
    <div className={`w-full rounded-[14px] border-2 border-[#111827] bg-white p-3 text-[#111827] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] ${cls}`}>
      <p className="m-0 flex items-center gap-2 text-[14px] font-semibold"><span className={`rounded-[6px] px-2 py-0.5 ${b.tag}`}>{b.n}</span>{b.t}</p>
      <div className="mt-2.5 rounded-[10px] border border-[#E5E7EB]">
        {b.pick && <p className="m-0 flex items-center justify-between px-3 py-2 text-[12.5px] text-[#6B7280] border-b border-[#E5E7EB]">{b.pick}<span aria-hidden="true">⌄</span></p>}
        {b.rows.map(([logo, text], i) => (
          <p key={i} className={`m-0 flex items-center gap-2 px-3 py-2 text-[12.5px] ${i ? "border-t border-[#F0F1F3]" : ""}`}>
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/logos/${logo}.png`} alt="" width={16} height={16} className="size-4 shrink-0 rounded-[4px]" />
            ) : <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#22A06B]" />}
            <span className="truncate">{text}</span>
          </p>
        ))}
      </div>
      <p className="m-0 mt-2.5 flex items-center gap-1.5 text-[12px] font-medium"><span aria-hidden="true">✓</span>{b.foot}</p>
    </div>
  );
}
function EngineClay({ dark }: { dark: boolean }) {
  const arrow = dark ? "stroke-white/70" : "stroke-[#111827]/45";
  return (
    <div>
      {/* Wide: Clay's layout. Box 1 left, box 2 up right, box 3 down right, curved arrows between, one looping back. */}
      <div className="relative hidden lg:block h-[470px]">
        <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 1000 470" preserveAspectRatio="none" fill="none">
          <defs><marker id="clayhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" className={dark ? "fill-white/70" : "fill-[#111827]/45"} /></marker></defs>
          <path d="M330 150 C 380 60, 420 50, 470 70" className={arrow} strokeWidth="2" markerEnd="url(#clayhead)" />
          <path d="M760 250 C 800 280, 800 300, 770 320" className={arrow} strokeWidth="2" markerEnd="url(#clayhead)" />
          <path d="M520 400 C 420 440, 300 430, 250 360" className={arrow} strokeWidth="2" markerEnd="url(#clayhead)" />
        </svg>
        <ClayBox b={CLAY_BOXES[0]} cls="absolute left-0 top-[110px] max-w-[330px]" />
        <ClayBox b={CLAY_BOXES[1]} cls="absolute left-[46%] top-0 max-w-[360px]" />
        <ClayBox b={CLAY_BOXES[2]} cls="absolute right-0 top-[270px] max-w-[380px]" />
      </div>
      {/* Narrow: the same three boxes stacked, arrows pointing down */}
      <div className="lg:hidden flex flex-col items-stretch gap-2">
        {CLAY_BOXES.map((b, i) => (
          <div key={b.n} className="flex flex-col items-center gap-2">
            <ClayBox b={b} />
            {i < CLAY_BOXES.length - 1 && <span aria-hidden="true" className={`text-[18px] ${dark ? "text-white/60" : "text-[#111827]/40"}`}>↓</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// 2. Real detected signals ticking past.
const SIGNALS = [
  { co: "Clera", s: "Founding Sales Representative", t: "new sales team", d: "Nov 24" },
  { co: "Mercor", s: "45 roles in 30 days", t: "Sales Lead, Partnerships Lead", d: "Nov" },
  { co: "Perplexity", s: "Founding Account Executive, EMEA", t: "new team", d: "Nov 19" },
  { co: "Tailscale", s: "47 roles in 30 days", t: "Director, Revenue Enablement", d: "Nov" },
  { co: "Watershed", s: "Founding sales development rep", t: "new sales team", d: "Nov 25" },
  { co: "Chainguard", s: "47 roles in 30 days", t: "20 of them GTM", d: "Nov" },
  { co: "Andercore", s: "Founding GTM Associate", t: "new GTM team", d: "Nov 18" },
  { co: "Reliable Robotics", s: "34 roles in 30 days", t: "23 more open 30–90 days", d: "Nov" },
];
function EngineFeed({ dark }: { dark: boolean }) {
  const row = (x: (typeof SIGNALS)[number], key: string) => (
    <li key={key} className={`flex items-baseline gap-3 py-2.5 border-b ${dark ? "border-white/10" : "border-[#111827]/10"} text-[13.5px]`}>
      <span className={`${mono} w-[52px] shrink-0 text-[11px] ${dark ? "text-white/40" : "text-[#9CA3AF]"}`}>{x.d}</span>
      <span className="w-[120px] sm:w-[150px] shrink-0 font-semibold truncate">{x.co}</span>
      <span className="min-w-0 flex-1 truncate">{x.s}</span>
      <span className={`hidden sm:inline shrink-0 rounded-full px-2.5 py-0.5 text-[11.5px] ${dark ? "bg-[#9DB4F2]/15 text-[#C9D6FA]" : "bg-[#E8EEFC] text-[#2C4FB8]"}`}>{x.t}</span>
    </li>
  );
  return (
    <div className={`relative h-[230px] overflow-hidden rounded-[16px] px-4 ${panel(dark)}`}>
      <ul className="m-0 p-0 list-none animate-[feedup_20s_linear_infinite] motion-reduce:animate-none">
        {[...SIGNALS, ...SIGNALS].map((x, i) => row(x, `${x.co}-${i}`))}
      </ul>
      <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 ${dark ? "bg-gradient-to-t from-[#141C33]" : "bg-gradient-to-t from-[#F4F6FB]"}`} />
    </div>
  );
}

// 3. A real job post, the signal words in it, the row it becomes and the line it feeds.
function EnginePost({ dark }: { dark: boolean }) {
  const hl = dark ? "bg-[#9DB4F2]/25 text-white" : "bg-[#DCE6FB] text-[#1E3A8A]";
  const sub = dark ? "text-white/60" : "text-[#6B7280]";
  return (
    <div className="grid gap-2 md:grid-cols-[1.1fr_auto_1fr_auto_1.2fr] md:items-stretch">
      <div className={`rounded-[14px] p-4 ${panel(dark)}`}>
        <p className={`m-0 ${mono} text-[10.5px] uppercase tracking-[0.12em] ${sub}`}>job post · Nov 24</p>
        <p className="m-0 mt-2 text-[16px] font-semibold leading-snug"><mark className={`rounded px-1 ${hl}`}>Founding</mark> <mark className={`rounded px-1 ${hl}`}>Sales</mark> Representative</p>
        <p className={`m-0 mt-1 text-[13px] ${sub}`}>Clera · 213 of its 286 open roles posted in the last 30 days</p>
      </div>
      <span aria-hidden="true" className={`hidden md:grid place-items-center text-[14px] ${sub}`}>→</span>
      <div className={`rounded-[14px] p-4 ${panel(dark)}`}>
        <p className={`m-0 ${mono} text-[10.5px] uppercase tracking-[0.12em] ${sub}`}>signals</p>
        <div className="mt-2 flex flex-wrap gap-1.5 text-[12px]">
          {["new sales team", "hiring velocity: 213 in 30 days"].map((t) => <span key={t} className={`rounded-full px-2.5 py-1 ${hl}`}>{t}</span>)}
        </div>
      </div>
      <span aria-hidden="true" className={`hidden md:grid place-items-center text-[14px] ${sub}`}>→</span>
      <div className={`rounded-[14px] p-4 ${panel(dark)}`}>
        <p className={`m-0 ${mono} text-[10.5px] uppercase tracking-[0.12em] ${sub}`}>first line, from the template</p>
        <p className="m-0 mt-2 text-[13px] leading-[1.5]">{FIRST_LINE}</p>
      </div>
    </div>
  );
}

// 4. A Clay-style table whose columns resolve left to right.
const TABLE = [
  { co: "Reliable Robotics", open: 75, recent: 34, sig: "velocity: 34 in 30 days" },
  { co: "Mercor", open: 104, recent: 45, sig: "new GTM: Sales Lead" },
  { co: "Tailscale", open: 85, recent: 47, sig: "new RevOps: Revenue Enablement" },
  { co: "Chainguard", open: 106, recent: 47, sig: "20 GTM roles in 30 days" },
];
function EngineTable({ dark }: { dark: boolean }) {
  const cols = ["company", "open roles", "new, 30 days", "signal", "first line (template)"];
  const cell = (c: number) => ({ animationDelay: `${c * 0.9}s` });
  const sub = dark ? "text-white/45" : "text-[#9CA3AF]";
  return (
    <div className={`overflow-x-auto rounded-[16px] p-4 ${panel(dark)}`}>
      <table className="w-full min-w-[620px] border-collapse text-[13px] tabular-nums">
        <thead><tr className={sub}>{cols.map((c) => <th key={c} className="text-left font-normal pb-2 pr-3">{c}</th>)}</tr></thead>
        <tbody>
          {TABLE.map((r) => (
            <tr key={r.co} className={`border-t ${dark ? "border-white/10" : "border-[#111827]/10"}`}>
              {[r.co, r.open, r.recent, r.sig, `…like ${r.co} (${r.recent} new)`].map((v, c) => (
                <td key={c} className={`py-2 pr-3 opacity-0 animate-[colin_9s_ease-out_infinite] motion-reduce:animate-none motion-reduce:opacity-100 ${c === 0 ? "font-semibold" : ""} ${c === 4 ? (dark ? "text-white/70" : "text-[#4B5563]") : ""}`} style={cell(c)}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 5. Before: the static agency list.
function EngineList({ dark }: { dark: boolean }) {
  return (
    <div className={`max-w-[440px] rounded-[16px] p-4 ${panel(dark)}`}>
      <p className={`m-0 ${mono} text-[11px] ${dark ? "text-white/45" : "text-[#9CA3AF]"}`}>one agency&apos;s list · Nov 2026</p>
      <table className="mt-3 w-full border-collapse text-[13px] tabular-nums">
        <tbody>
          {ENGINE_ROWS.map((r) => (
            <tr key={r.co} className={`border-t ${dark ? "border-white/10" : "border-[#111827]/10"}`}><td className="py-1.5">{r.co}</td><td className="py-1.5 text-right font-semibold">{r.match}</td><td className="py-1.5 text-right opacity-60">{r.open}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// The engine card as picked in the sandbox (3 Dec): one big watercolour panel at the full column width, a big light
// title and the one-line description at the bottom. The title is a switcher (Lucas: "put them in a switcher").
const ENGINE_TITLES: Record<string, string> = {
  t1: "useno finds companies the week they start hiring",
  t2: "Who just started hiring, every morning",
  t3: "Recruiting agencies hear who’s hiring first",
  t4: "useno for agencies: new hiring, found first",
  t5: "Reading ~300,000 open roles a day for new hiring",
};

// The Yoke version of the panel, for /web (Lucas, 3 Dec: "make Yoke the highlight"). Titles only restate the proof rows.
const YOKE_TITLES: Record<string, string> = {
  y1: "84 comparison pages drafted for Yoke, every claim sourced",
  y2: "Yoke\u2019s comparison pages, from research to live",
  y3: "Getting Yoke found in Google and AI answers",
  // /revops: the same panel, told as lead data (Lucas, 3 Dec: "prioritize revops positioning in all the cards").
  r1: "Yoke\u2019s leads, split into paid and non-paid",
  r2: "Counting real new demand at Yoke",
  r3: "Joining Meta Ads, HubSpot and GA4 to count Yoke\u2019s leads",
};
const WATER = {
  useno: { id: "engine", name: "useno engine card", href: "/work/useno", sw: "enginetop", def: "t1", titles: ENGINE_TITLES, desc: "Tells recruiting agencies which companies just started hiring, from ~300,000 open roles a day." },
  yoke: { id: "yoke-hl", name: "Yoke highlight card", href: "/work/yoke-seo", sw: "yoketitle", def: "y1", titles: YOKE_TITLES, desc: "Competitor research, sourced claims, drafting and review in one flow at Yoke." },
};

function EngineWater({ mt = "mt-10 md:mt-12", of = "useno", over }: { mt?: string; of?: keyof typeof WATER; over?: Track["yoke"] }) {
  const w = { ...WATER[of], ...over };
  return (
    <section id={w.id} data-dl-name={w.name} aria-labelledby={`${w.id}-title`} className={mt}>
      <Link href={w.href} className="group relative isolate flex min-h-[480px] md:min-h-[620px] flex-col justify-between gap-12 overflow-hidden rounded-[24px] md:rounded-[32px] px-[22px] py-7 md:px-16 md:py-14 text-[#111827]">
        {/* Watercolour: two soft noise layers, blue and lime, on warm paper (the sandbox's "water" recipe). */}
        <svg aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice">
          <filter id="engine-wa"><feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves={4} seed={9} /><feColorMatrix values="0 0 0 0 .70 0 0 0 0 .84 0 0 0 0 .90 0 0 0 2.2 -.8" /><feGaussianBlur stdDeviation="2" /></filter>
          <filter id="engine-wb"><feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves={4} seed={3} /><feColorMatrix values="0 0 0 0 .86 0 0 0 0 .93 0 0 0 0 .66 0 0 0 2.4 -1.05" /></filter>
          <rect width="800" height="480" fill="#F6F4EE" />
          <rect width="800" height="480" filter="url(#engine-wa)" />
          <rect width="800" height="480" filter="url(#engine-wb)" opacity=".85" />
        </svg>
        <span aria-hidden="true" className="absolute z-20 right-4 top-4 md:right-5 md:top-5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/45 px-3.5 py-1.5 text-[12.5px] font-medium text-[#111827] backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_20px_-12px_rgba(27,45,88,0.45)] group-hover:bg-white/65">case study ↗</span>
        <Sw id={w.sw} def={w.def} v={Object.fromEntries(Object.entries(w.titles).map(([k, t]) => [k,
          <h2 key={k} id={`${w.id}-title`} style={{ maxWidth: "9em" }} className="m-0 mt-5 text-[36px] md:text-[clamp(40px,5.8vw,88px)] font-light leading-[0.96] tracking-[-0.05em]">{t}</h2>]))} />
        <p className="m-0 max-w-[46ch] text-[15px] md:text-[17px] leading-[1.5] text-[#4B5563]">{w.desc}</p>
      </Link>
    </section>
  );
}

function EngineHero({ dark = false, mt = "mt-10 md:mt-12", vis }: { dark?: boolean; mt?: string; vis?: React.ReactNode }) {
  const ink = dark ? "text-white" : "text-[#111827]";
  const soft = dark ? "text-white/65" : "text-[#4B5563]";
  const faint = dark ? "text-white/45" : "text-[#9CA3AF]";
  return (
    <section id="engine" data-dl-name="useno engine card" aria-labelledby="engine-title" className={mt}>
      <Link href="/work/useno" className={`group relative block overflow-hidden px-6 py-10 md:px-14 md:py-16 ${ink} ${dark ? "engine-bg-dark" : "engine-bg-light"}`}>
        <Sw id="enginetop" def="i" v={{
          // Plainer titles (Lucas, 3 Dec: "what the hell is a hiring-signal engine")
          t1: (
            <>
              <h2 id="engine-title" className="engine-title m-0 text-[28px] md:text-[40px] leading-[1.05] tracking-[-0.035em]">useno finds companies the week they start hiring</h2>
              <p className={`m-0 mt-3 max-w-[60ch] text-[15px] md:text-[17px] leading-[1.5] ${soft}`}>Tells recruiting agencies which companies just started hiring, from ~300,000 open roles a day.</p>
            </>
          ),
          t2: (
            <>
              <h2 id="engine-title" className="engine-title m-0 text-[28px] md:text-[40px] leading-[1.05] tracking-[-0.035em]">Who just started hiring, every morning</h2>
              <p className={`m-0 mt-3 max-w-[60ch] text-[15px] md:text-[17px] leading-[1.5] ${soft}`}>Tells recruiting agencies which companies just started hiring, from ~300,000 open roles a day.</p>
            </>
          ),
          t3: (
            <>
              <h2 id="engine-title" className="engine-title m-0 text-[28px] md:text-[40px] leading-[1.05] tracking-[-0.035em]">Recruiting agencies hear who’s hiring first</h2>
              <p className={`m-0 mt-3 max-w-[60ch] text-[15px] md:text-[17px] leading-[1.5] ${soft}`}>Tells recruiting agencies which companies just started hiring, from ~300,000 open roles a day.</p>
            </>
          ),
          t4: (
            <>
              <h2 id="engine-title" className="engine-title m-0 text-[28px] md:text-[40px] leading-[1.05] tracking-[-0.035em]">useno for agencies: new hiring, found first</h2>
              <p className={`m-0 mt-3 max-w-[60ch] text-[15px] md:text-[17px] leading-[1.5] ${soft}`}>Tells recruiting agencies which companies just started hiring, from ~300,000 open roles a day.</p>
            </>
          ),
          t5: (
            <>
              <h2 id="engine-title" className="engine-title m-0 text-[28px] md:text-[40px] leading-[1.05] tracking-[-0.035em]">Reading ~300,000 open roles a day for new hiring</h2>
              <p className={`m-0 mt-3 max-w-[60ch] text-[15px] md:text-[17px] leading-[1.5] ${soft}`}>Tells recruiting agencies which companies just started hiring, from ~300,000 open roles a day.</p>
            </>
          ),
          i: (
            <>
              <h2 id="engine-title" className="engine-title m-0 text-[28px] md:text-[40px] leading-[1.05] tracking-[-0.035em]">The useno hiring-signal engine</h2>
              <p className={`m-0 mt-3 max-w-[60ch] text-[15px] md:text-[17px] leading-[1.5] ${soft}`}>Tells recruiting agencies which companies just started hiring, from ~300,000 open roles a day.</p>
            </>
          ),
          a: (
            <>
              <h2 id="engine-title" className="m-0 max-w-[820px] text-[32px] md:text-[56px] leading-[1.02] font-medium tracking-[-0.04em]">Recruiting agencies reach companies <span className={dark ? "text-white/60" : "engine-hl"}>the week they start hiring.</span></h2>
              <p className={`m-0 mt-5 max-w-[60ch] text-[16px] md:text-[18px] leading-[1.5] ${soft}`}>It reads ~300,000 open roles on ~20,000 career pages and flags which companies just started hiring.</p>
            </>
          ),
          b: (
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <h2 className="m-0 text-[30px] md:text-[44px] leading-[1.04] font-medium tracking-[-0.035em]">Recruiting agencies reach companies <span className={dark ? "text-white/60" : "engine-hl"}>the week they start hiring.</span></h2>
              <p className={`m-0 text-[15px] md:text-[16px] leading-[1.55] ${soft}`}>It reads ~300,000 open roles on ~20,000 career pages and flags which companies just started hiring.</p>
            </div>
          ),
          c: (
            <div className="text-center">
              <h2 className="m-0 mx-auto max-w-[860px] text-[32px] md:text-[56px] leading-[1.02] font-medium tracking-[-0.04em]">Recruiting agencies reach companies <span className={dark ? "text-white/60" : "engine-hl"}>the week they start hiring.</span></h2>
              <p className={`m-0 mx-auto mt-5 max-w-[56ch] text-[16px] md:text-[18px] leading-[1.5] ${soft}`}>It reads ~300,000 open roles on ~20,000 career pages and flags which companies just started hiring.</p>
            </div>
          ),
          d: (
            <>
              <p className={`m-0 font-[family-name:var(--font-dm-mono)] text-[11.5px] uppercase tracking-[0.12em] ${faint}`}>useno b2b · hiring-signal engine</p>
              <h2 className="m-0 mt-4 max-w-[820px] text-[32px] md:text-[56px] leading-[1.02] font-medium tracking-[-0.04em]">Recruiting agencies reach companies <span className={dark ? "text-white/60" : "engine-hl"}>the week they start hiring.</span></h2>
            </>
          ),
          e: (
            <>
              <h2 className="m-0 max-w-[900px] text-[32px] md:text-[56px] leading-[1.02] font-medium tracking-[-0.04em] tabular-nums">293,255 roles read. <span className={dark ? "text-white/60" : "engine-hl"}>291 companies flagged.</span></h2>
              <p className={`m-0 mt-5 max-w-[60ch] text-[16px] md:text-[18px] leading-[1.5] ${soft}`}>So recruiting agencies reach companies the week they start hiring.</p>
            </>
          ),
          f: <h2 className="m-0 max-w-[820px] text-[34px] md:text-[64px] leading-[1] font-medium tracking-[-0.045em]">Recruiting agencies reach companies <span className={dark ? "text-white/60" : "engine-hl"}>the week they start hiring.</span></h2>,
          g: (
            <>
              <p className={`m-0 text-[15px] ${soft}`}>Recruiting agencies reach companies the week they start hiring.</p>
              <h2 className="m-0 mt-3 max-w-[900px] text-[30px] md:text-[50px] leading-[1.05] font-medium tracking-[-0.04em]">It reads ~300,000 open roles and flags <span className={dark ? "text-white/60" : "engine-hl"}>which companies just started hiring.</span></h2>
            </>
          ),
          h: (
            <>
              <h2 className="m-0 max-w-[1100px] text-[28px] md:text-[38px] xl:text-[44px] leading-[1.02] font-medium tracking-[-0.04em]">Recruiting agencies reach companies <span className={dark ? "text-white/60" : "engine-hl"}>the week they start hiring.</span></h2>
              <p className={`m-0 mt-5 max-w-[62ch] text-[16px] md:text-[18px] leading-[1.5] ${soft}`}>An engine I built for useno. It reads ~300,000 open roles a day.</p>
            </>
          ),
        }} />
        <div className="mt-12 md:mt-16">
          {vis ?? <Sw id="enginevis" def="y4" v={{
            x: <EngineRaw />,
            w: <EngineColumnsPro />,
            y1: <NumsCursor />,
            y2: <NumsPloy />,
            y3: <NumsRobot />,
            y4: <NumsCollins />,
            y5: <NumsMora />,
            y6: <NumsV7 />,
            y7: <NumsApollo />,
            y8: <NumsSpade />,
            y9: <NumsAir />,
            y10: <NumsSpeakeasy />,
            y11: <NumsDuna />,
            y12: <NumsKlarna />,
            y13: <NumsTwingate />,
            j: <EngineClay dark={dark} />,
            k: <EngineNodes dark={dark} />,
            l: <EngineHub dark={dark} />,
            m: <EngineSteps dark={dark} />,
            n: <EngineLog />,
            o: <EngineSearch />,
            p: <EngineSpike dark={dark} />,
            q: <EngineFunnel dark={dark} />,
            r: <EngineWired />,
            s: <EngineBento />,
            t: <EngineTabs dark={dark} />,
            u: <EngineTimeline dark={dark} />,
            v: <EngineColumns dark={dark} />,
            f: <EngineFlow dark={dark} />,
            g: <EngineFeed dark={dark} />,
            h: <EnginePost dark={dark} />,
            i: <EngineTable dark={dark} />,
            e: <EngineList dark={dark} />,
          }} />}
        </div>
        <p className={`m-0 mt-8 text-[13px] ${faint} group-hover:underline underline-offset-4`}>how it works, in the useno case study ↗</p>
      </Link>
    </section>
  );
}

const ALL_SPECS: Spec[] = [
  NAV_SPEC,
  { id: "enginevis", label: "Hero visual", target: "#engine", round: 6, def: "y4", options: [
    { key: "w", label: "★ Three textured columns, real logos" },
    { key: "y1", label: "Copy of Cursor: flat boxes, number + caption" },
    { key: "y2", label: "Copy of Ploy: number, sparkline, one real catch" },
    { key: "y3", label: "Copy of Robot.com: bento with a dark cell" },
    { key: "y4", label: "COLLINS: light numbers, signals in the middle" },
    { key: "y5", label: "Copy of Mora: one hairline strip" },
    { key: "y6", label: "Copy of V7: In numbers, small and quiet" },
    { key: "y7", label: "Copy of Apollo: title, rule, number + logo" },
    { key: "y8", label: "Copy of Spade: corner ticks, mono STAT label" },
    { key: "y9", label: "Copy of Air: huge cropped numbers on colour" },
    { key: "y10", label: "Copy of Speakeasy: big light numbers in a row" },
    { key: "y11", label: "Copy of Duna: tiny inline row" },
    { key: "y12", label: "Copy of Klarna: colour band" },
    { key: "y13", label: "Copy of Twingate: dark cards (the one to avoid)" },
    { key: "x", label: "Raw outputs: list CSV, fetch log, message (rejected: too AI)" },
    { key: "j", label: "Copy of Clay: read → score → write, joined by arrows" },
    { key: "p", label: "Copy of Ramp: Clera's spike, 197 roles this week" },
    { key: "k", label: "Copy of Retool: workflow nodes with tool tags" },
    { key: "l", label: "Copy of Customer.io: sources → hub → Clay, HeyReach" },
    { key: "m", label: "Copy of Midday: steps left, flagged table right" },
    { key: "n", label: "Copy of Firecrawl: 3 commands + the run log" },
    { key: "o", label: "Copy of Amplemarket: the signal as a search" },
    { key: "q", label: "Copy of Wild: ~300,000 → 291 → 30 → 1 as squares" },
    { key: "r", label: "Copy of Dovetail: dark, logos wired to signals" },
    { key: "s", label: "Copy of Attio: dark bento of real records" },
    { key: "t", label: "Copy of Rox: step tabs + one big message panel" },
    { key: "u", label: "Copy of Zaro: timeline, read → reach that week" },
    { key: "v", label: "Copy of V7: connect → analyze → generate" },
    { key: "f", label: "Pipeline flow: Reliable Robotics, stage by stage" },
    { key: "g", label: "Live signal feed, real detections" },
    { key: "h", label: "Job post → signals → first line" },
    { key: "i", label: "Clay-style table filling in" },
    { key: "e", label: "Before: static agency list" },
  ] },
  { id: "yoketitle", label: "Yoke highlight card: title", target: "#yoke-hl", round: 30, def: "y1", options: [
    { key: "y1", label: "84 comparison pages drafted for Yoke, every claim sourced" },
    { key: "y2", label: "Yoke's comparison pages, from research to live" },
    { key: "y3", label: "Getting Yoke found in Google and AI answers" },
  ] },
  { id: "revopstitle", label: "Yoke highlight card: title (/revops)", target: "#yoke-hl", round: 31, def: "r1", options: [
    { key: "r1", label: "Yoke's leads, split into paid and non-paid" },
    { key: "r2", label: "Counting real new demand at Yoke" },
    { key: "r3", label: "Joining Meta Ads, HubSpot and GA4 to count Yoke's leads" },
  ] },
  { id: "proofpos", label: "Proof rows: where", target: "main", round: 29, def: "a", options: [
    { key: "a", label: "Now: under the engine card" },
    { key: "b", label: "At the end, after the work cards" },
    { key: "c", label: "Two quiet lines under the headline" },
  ] },
  { id: "enginetop", label: "useno engine card: title", target: "#engine", round: 27, def: "t1", options: [
    { key: "t1", label: "useno finds companies the week they start hiring" },
    { key: "t2", label: "Who just started hiring, every morning" },
    { key: "t3", label: "Recruiting agencies hear who’s hiring first" },
    { key: "t4", label: "useno for agencies: new hiring, found first" },
    { key: "t5", label: "Reading ~300,000 open roles a day for new hiring" },

    { key: "i", label: "★ A name, not a slogan: The useno hiring-signal engine" },
    { key: "h", label: "Headline + short line (previous pick)" },
    { key: "a", label: "Big headline + one line" },
    { key: "b", label: "Headline left, line right" },
    { key: "c", label: "Centred" },
    { key: "d", label: "Mono kicker + headline, no line" },
    { key: "e", label: "Numbers as the headline: 293,255 → 291" },
    { key: "f", label: "Headline only, bigger" },
    { key: "g", label: "Line as the headline, headline small" },
  ] },
  { id: "enginefont", label: "Hero title font", target: "#engine", round: 1, def: "f1", options: [
    { key: "f1", label: "Inter, medium (same as your intro line)" },
    { key: "f2", label: "DM Sans, medium (same as the stats card)" },
    { key: "f3", label: "Instrument Sans, semibold" },
    { key: "f4", label: "Archivo, medium" },
    { key: "f5", label: "Inter, light (before)" },
    { key: "f6", label: "DM Mono, small" },
  ] },
  { id: "enginehl", label: "Hero headline highlight", target: "#engine", round: 2, def: "h3", options: [
    { key: "h3", label: "★ No accent, all dark (the intro above keeps the highlight)" },
    { key: "h1", label: "Warm grainy highlight, dark text" },
    { key: "h2", label: "Blue grainy highlight (like the homepage line)" },
    { key: "h4", label: "Darker grey" },
    { key: "h5", label: "Terracotta" },
    { key: "h6", label: "Thick underline" },
  ] },
  { id: "enginebg", label: "Hero background", target: "#engine", round: 2, def: "l5", options: [
    { key: "l5", label: "★ Light hero: Clay cream with pastel blobs (your pick)" },
    { key: "l0", label: "No card: straight on the page" },
    { key: "d1", label: "Dark hero: navy grain" },
    { key: "d2", label: "Dark hero: near-black" },
    { key: "d3", label: "Dark hero: forest, lime glow" },
    { key: "d4", label: "Dark hero: plum" },
    { key: "d5", label: "Dark hero: blue to violet mesh" },
    { key: "l1", label: "Light hero: blue grain" },
    { key: "l2", label: "Light hero: plain white, thin border" },
    { key: "l3", label: "Light hero: warm paper grain" },
    { key: "l4", label: "Light hero: lavender wash" },
    { key: "l6", label: "Light hero: mint" },
    { key: "l7", label: "Light hero: sky to lilac gradient" },
  ] },
  { id: "engine", label: "Hero tone", target: "#engine", round: 28, def: "w", options: [
    { key: "w", label: "Picked: big watercolour panel" },
    { key: "b", label: "Dark navy" },
    { key: "c", label: "Light" },
    { key: "a", label: "Before: no hero" },
  ] },
  { id: "cardring", label: "Card border", target: "#work", round: 2, def: "c", options: [
    { key: "c", label: "★ Grain-wash border on the stats card only" },
    { key: "b", label: "Grain-wash border on the cards that open pages" },
    { key: "d", label: "Plain hairline on the cards that open pages" },
    { key: "a", label: "No border" },
  ] },
  { id: "head", label: "Headline", target: "h1", round: 4, def: "d", options: [
    { key: "a", label: "Before" }, { key: "b", label: "Linear: huge line, role below" },
    { key: "c", label: "Attio: gtm systems in blue" }, { key: "d", label: "Grainy blue highlight" },
    { key: "e", label: "rauno.me: big line on a card, blue circle" }, { key: "f", label: "Maggie Appleton: serif line, roles under" },
    { key: "g", label: "jhey.dev: stacked name, mono roles" }, { key: "h", label: "Anthony Hobday: mono index with numbers" },
    { key: "i", label: "Brian Lovin: face and one plain sentence" },
  ] },
  { id: "stats", label: "Stats", target: "main dl", round: 22, def: "e", options: [
    { key: "e", label: "★ Hidden (the stats card has them)" },
    { key: "a", label: "Before" }, { key: "b", label: "Grainy blue tiles" },
    { key: "c", label: "Ramp: ruled row, blue numbers" }, { key: "d", label: "Small blue chips" },
  ] },
  { id: "surface", label: "Card surface (grain)", target: ".surf", round: 11, def: "c", options: [
    { key: "a", label: "Before: grey and cream, no grain" }, { key: "b", label: "Grainy blue + lilac + pink" },
    { key: "c", label: "Grainy sky blue" }, { key: "d", label: "Grainy ice, lightest" }, { key: "e", label: "Grainy, each card its own blue" },
    { key: "f", label: "Grain wash: peach, lavender, mint" },
  ] },
  { id: "useno", label: "useno card", target: ".surf", round: 26, def: "u4", options: [
    { key: "u1", label: "Small U tile top left, big line bottom left" }, { key: "u2", label: "U tile centred, line under it" },
    { key: "u3", label: "Line top left, useno.app in a browser bottom right" }, { key: "u4", label: "Line, then one row of tiles under it" },
    { key: "u5", label: "Line left, small 2x2 tiles right" },
    { key: "f", label: "Your banner: line + pastel tiles" }, { key: "g", label: "Tile grid, floating" },
    { key: "h", label: "Tiles light up one by one" }, { key: "i", label: "One glossy U app icon" },
    { key: "j", label: "Cal.com: photo + small useno card" }, { key: "k", label: "Big line, four tiles" },
    { key: "l", label: "Tiles in a hopping row" },
    { key: "d", label: "Ramp: card carousel" },
    { key: "a", label: "Before: tilted window" }, { key: "b", label: "Ramp: straight, bleeds off the bottom" },
    { key: "c", label: "Window + real-number chips" },
  ] },
  { id: "yoke", label: "yoke card", target: ".surf", round: 26, def: "y1", options: [
    { key: "y1", label: "Logo centred, line under it" }, { key: "y2", label: "Small Yoke mark top left, big line bottom left" },
    { key: "y3", label: "Just the line, big, no logo" }, { key: "y4", label: "Browser window: yokegtm.com with logo + line" },
    { key: "y5", label: "Line left, Yoke app icon right" }, { key: "y6", label: "Big Yoke mark cropped off the right, line bottom left" },
    { key: "y7", label: "Logo | line, side by side in one row" },
    { key: "zd", label: "★ Bouncing balls in Yoke colours + logo" },
    { key: "zb", label: "★ Yoke logo in frosted glass, Yoke colours" }, { key: "y", label: "Yoke logo on Yoke canvas" },
    { key: "z", label: "Yoke logo + 84 pages, $75 CPL target" }, { key: "za", label: "Yoke app icon, floating" },
    { key: "zc", label: "Dark: reversed logo, lime line" },
    { key: "w", label: "Frosted glass, Yoke coral/lime/blue + grain" }, { key: "x", label: "Frosted glass, Yoke colours: steps" },
    { key: "u", label: "Frosted glass: yoke + one line" }, { key: "v", label: "Frosted glass: Connect → Message → Reply" },
    { key: "n", label: "LinkedIn: a Connect button clicking itself" }, { key: "o", label: "LinkedIn: two people, connected" },
    { key: "p", label: "LinkedIn: one message, sent for you" }, { key: "q", label: "LinkedIn: Connect → Message → Reply" },
    { key: "r", label: "LinkedIn: a reply notification" }, { key: "s", label: "LinkedIn: profile card, Pending ✓" },
    { key: "t", label: "LinkedIn: six people, one replied" },
    { key: "e", label: "Ramp: hopping dots" },
    { key: "f", label: "Just 84, huge" }, { key: "g", label: "$150 → $75 cost-per-lead target" },
    { key: "h", label: "Two pills: old price struck out" }, { key: "i", label: "A small stack of pages, 84 badge" },
    { key: "j", label: "Search bar: yoke vs ▍" }, { key: "k", label: "One line going down, $150 to the $75 target" },
    { key: "l", label: "Just the word yoke, mono" }, { key: "m", label: "50 squares, one per page" },
    { key: "a", label: "Before: green and black" }, { key: "b", label: "Blue nodes" },
    { key: "c", label: "Frosted, light blue" }, { key: "d", label: "Blue, left to right" },
  ] },
  { id: "card", label: "Card structure", target: ".surf", round: 4, def: "d", options: [
    { key: "a", label: "Before: label chip inside" }, { key: "b", label: "Arc: picture only, serif name below" },
    { key: "c", label: "Swap: name + arrow at the bottom" }, { key: "d", label: "Palmer: name left, number right" },
  ] },
  { id: "half", label: "Texture: halftone behind headline", target: "main", round: 11, def: "a", options: [
    { key: "a", label: "Off" }, { key: "b", label: "Halftone fade, top right" },
  ] },
  { id: "note", label: "Texture: paper note in hero", target: "main", round: 11, def: "a", options: [
    { key: "a", label: "Off" }, { key: "b", label: "Paper note: currently…" },
  ] },
  { id: "chips", label: "Card label chips", target: ".chip", round: 11, def: "a", options: [
    { key: "a", label: "Before: white chip" }, { key: "b", label: "Gradient pills: coral, iris, moss" },
  ] },
  { id: "cardbg", label: "Work cards: background", target: "#work", round: 25, def: "now", options: [
    { key: "now", label: "Now: each card its own (grain, blue wash, beige)" },
    { key: "warm", label: "Flat light grey #F4F4F2" }, { key: "white", label: "Flat white + thin grey line" },
    { key: "paper", label: "Flat off-white #FAF9F6" }, { key: "cool", label: "Flat cool grey #F2F4F7" },
    { key: "stone", label: "Flat darker stone #ECEBE7" }, { key: "blue", label: "Flat pale blue #EEF3FB (today's blue, no grain)" },
    { key: "cream", label: "Flat cream #F7F4EC (yoke card's beige, no grain)" },
    { key: "fade", label: "White fading to light grey" }, { key: "dots", label: "Off-white with a faint dot grid" },
    { key: "none", label: "No fill: page shows through, thin line only" },
  ] },
  { id: "work", label: "Work cards: layout", target: "#work", round: 24, def: "a", options: [
    { key: "a", label: "Now: 7/5 then 6/6" }, { key: "b", label: "Cursor: useno full width, three underneath" },
    { key: "c", label: "Samara: four equal cards, 2x2" }, { key: "d", label: "Cursor + Feature Bento: useno big, number tiles beside" },
  ] },
  { id: "footer", label: "Footer", target: "footer", round: 23, def: "k", options: [
    { key: "k", label: "★ Wall to wall: pile across the window" },
    { key: "e", label: "Tidy fan of covers on a wall-to-wall name" },
    { key: "j", label: "Saved: messy pile, name in the column" },
    { key: "l", label: "Just the name, wall to wall" },
    { key: "f", label: "★ BAGGU: project strip, links, giant name" }, { key: "g", label: "★ Zellerfeld: dark, columns, face + giant name" },
    { key: "h", label: "BAGGU without the photo strip" }, { key: "i", label: "Zellerfeld, light warm grey" },
    { key: "b", label: "Big \"let's talk\" + small links" }, { key: "a", label: "Before: one line" },
    { key: "c", label: "Contact card, warm grain" }, { key: "d", label: "Index: three columns of links" },
  ] },
  { id: "statfont", label: "Stats card font", target: ".stat-num", round: 22, def: "h", options: [
    { key: "h", label: "★ DM Sans, medium" }, { key: "i", label: "Archivo, light" }, { key: "j", label: "Archivo, regular, wide" },
    { key: "a", label: "Before: Inter bold" }, { key: "b", label: "Instrument Serif" },
    { key: "c", label: "Instrument Sans (Yoke's font)" }, { key: "d", label: "Fraunces, light" },
    { key: "e", label: "DM Mono" }, { key: "f", label: "Archivo Black" },
    { key: "g", label: "Cormorant Garamond, light" },
  ] },
  { id: "pipeline", label: "by the numbers card", target: ".surf", round: 26, def: "u", options: [
    { key: "v", label: "★ Stats: all four, in a clean grid" }, { key: "u", label: "Stats: one huge number at a time" },
    { key: "p", label: "★ Code: the pipeline as 4 lines" }, { key: "q", label: "Funnel: 20,000 → ~300,000 → 750+" },
    { key: "r", label: "20,000 career pages as dots" }, { key: "s", label: "Mono index table" },
    { key: "t", label: "Just a sentence, big type" },
    { key: "i", label: "Texture: Paper" },
    { key: "j", label: "★ Texture: Frosted glass" },
    { key: "k", label: "Texture: Embossed" },
    { key: "l", label: "Texture: Halftone behind" },
    { key: "m", label: "Texture: Linen weave behind" },
    { key: "n", label: "Texture: Grain wash behind" },
    { key: "o", label: "Texture: Textured gradient pills" },
    { key: "b", label: "Ramp: one gauge, 750+ of 1,100+" }, { key: "a", label: "Before: three steps" },
    { key: "c", label: "Just ~300,000, huge" }, { key: "d", label: "20,000 → ~300,000 → 750+" },
    { key: "e", label: "The 7am email" },
    { key: "h", label: "Frosted glass, blue" },
  ] },
  { id: "agents", label: "lucas os card", target: ".surf", round: 26, def: "e", options: [
    { key: "e", label: "Terminal: 15+ running" },
    { key: "i", label: "★ Texture: Paper" },
    { key: "j", label: "Texture: Frosted glass" },
    { key: "k", label: "Texture: Embossed" },
    { key: "l", label: "Texture: Halftone behind" },
    { key: "m", label: "Texture: Linen weave behind" },
    { key: "n", label: "Texture: Grain wash behind" },
    { key: "o", label: "Texture: Textured gradient pills" },
    { key: "b", label: "Ramp: one turning coin" }, { key: "a", label: "Before: agent list" },
    { key: "c", label: "Just 15+, huge" }, { key: "d", label: "Agent names, live dots" },
    { key: "g", label: "One agent card: Scout" }, { key: "h", label: "Frosted glass, blue" },
  ] },
];
// The dock lists only the live choice (starred) and a few real alternatives per section; every variant stays in the
// code. Sections not listed here are left out of the dock.
const DOCK_KEEP: Record<string, string[]> = {
  enginevis: ["y4", "w", "y1", "y2", "y3", "y5", "y6", "y7", "y8", "y9", "y10", "y11", "y12", "y13", "j", "p", "v", "l", "s", "u", "f"],
  proofpos: ["a", "b", "c"],
  yoketitle: ["y1", "y2", "y3"],
  revopstitle: ["r1", "r2", "r3"],
  enginetop: ["t1", "t2", "t3", "t4", "t5", "i"],
  enginefont: ["f1", "f2", "f3", "f4", "f5", "f6"],
  enginehl: ["h3", "h1", "h4", "h6"],
  enginebg: ["l5", "l0", "l2", "l3", "l4", "l7", "d1"],
  engine: ["w", "c", "b"],
  nav: ["z", "t", "m", "q", "v"],
  head: ["d", "a", "i"],
  stats: ["e", "c"],
  footer: ["k", "e", "j", "l"],
  work: ["a", "b", "c", "d"],
  pipeline: ["v", "u", "q", "t", "b", "e"],
  agents: ["e", "d", "g", "c"],
  useno: ["f", "u1", "u2", "u3", "u4", "u5"],
  yoke: ["zd", "y1", "y2", "y3", "y4", "y5", "y6", "y7"],
  cardbg: ["now", "warm", "white", "paper", "cool", "stone", "blue", "cream", "fade", "dots", "none"],
};
const SPECS: Spec[] = ALL_SPECS.filter((sp) => DOCK_KEEP[sp.id]).map((sp) => ({
  ...sp,
  options: DOCK_KEEP[sp.id].map((k) => sp.options.find((o) => o.key === k)).filter((o): o is Spec["options"][number] => !!o)
    .map((o) => ({ ...o, label: (o.key === sp.def ? "★ " : "") + o.label.replace(/★\s*/g, "").replace(/\s*\((your pick|previous pick|rejected[^)]*)\)/g, "") })),
}));


// Which textured gradient pill each card's label gets (switcher "chips").
const TONES: Record<string, "coral" | "iris" | "moss"> = {
  useno: "iris", yoke: "moss", "useno-pipeline": "iris", "lucas-os": "coral", sponty: "coral", grove: "moss", spark: "iris", alvarez: "coral",
};

function CardTile({ card, height }: { card: Card; height: string }) {
  const href = card.href === undefined ? `/work/${card.slug}` : card.href;
  const link = href && <Link href={href} aria-label={`${card.name}, ${card.kind}`} className="absolute inset-0 z-10" />;
  const site = card.site && (
    <a href={card.site} target="_blank" rel="noopener" className="absolute z-20 right-4 top-4 md:right-5 md:top-5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/45 px-3.5 py-1.5 text-[12.5px] font-medium text-[#111827] backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_20px_-12px_rgba(27,45,88,0.45)] hover:bg-white/65 transition-colors">
      {card.site.replace("https://", "")} ↗
    </a>
  );
  // Each card is its own entry in the design sandbox (data-dl-part); the sandbox ignores these attributes otherwise.
  const part = { "data-dl-part": card.slug, "data-dl-name": `${card.name} card` };
  const box = `surf card-bg-${card.slug} group relative overflow-hidden rounded-[24px] md:rounded-[32px] border border-[#EFEFED] ${card.slug === "useno-pipeline" ? "card-static" : "card-link"} ${card.tone === "grey" ? "bg-[linear-gradient(180deg,#F1F1F0,#F8F8F7)]" : "bg-[#FBFAF8]"}`;
  return (
    <Sw id="card" def="d" v={{
      // Before: a label chip inside, top left.
      a: (
        <div {...part} className={`${box} ${height} ${card.span}`}>
          {card.visual}
          {link}
          <span data-tone={TONES[card.slug]} className="chip pointer-events-none absolute z-20 left-4 top-4 md:left-5 md:top-5 flex items-center gap-1.5 rounded-full bg-white/85 border border-[#EEEEEC] px-2.5 py-1 text-[12px] text-[#111827] backdrop-blur">
            {card.name}
            <span className="text-[#9CA3AF]">· {card.kind}</span>
          </span>
          {site}
        </div>
      ),
      // Arc: the card is only the picture; name in serif and one line sit underneath, outside it.
      b: (
        <div className={`group relative ${card.span}`}>
          <div {...part} className={`${box} ${height}`}>
            {card.visual}
            {site}
          </div>
          <div className="pt-4 pb-2 pr-6">
            <p className="m-0 font-[family-name:var(--font-instrument)] text-[30px] md:text-[34px] leading-none tracking-[-0.01em] text-[#111827]">{card.name}</p>
            <p className="m-0 mt-2 text-[14px] leading-snug text-[#6B7280]">{card.line}</p>
          </div>
          {link}
        </div>
      ),
      // Swap: small tag top left, name and line bottom left, a round arrow bottom right.
      c: (
        <div {...part} className={`${box} ${height} ${card.span}`}>
          {card.visual}
          {link}
          <span className="pointer-events-none absolute z-20 left-4 top-4 md:left-5 md:top-5 rounded-full bg-white/70 backdrop-blur px-2 py-0.5 text-[11px] text-[#4B5563]">{card.kind}</span>
          <div className="pointer-events-none absolute z-20 inset-x-0 bottom-0 p-4 md:p-5 flex items-end justify-between gap-4 bg-[linear-gradient(to_top,rgba(245,248,255,0.95),rgba(245,248,255,0))] pt-16">
            <div>
              <p className="m-0 text-[20px] md:text-[22px] font-medium tracking-[-0.02em] text-[#111827]">{card.name}</p>
              <p className="m-0 mt-0.5 text-[13px] text-[#6B7280]">{card.line}</p>
            </div>
            <span className="shrink-0 grid place-items-center size-9 rounded-full bg-white shadow-[0_2px_8px_rgba(17,24,39,0.12)] text-[15px] group-hover:translate-x-0.5 transition-transform">→</span>
          </div>
          {site}
        </div>
      ),
      // Palmer: a thin-bordered tile, the object in the middle, name bottom left and one number bottom right.
      d: (
        <div {...part} className={`${box} ${height} ${card.span} !rounded-[6px]`}>
          {card.visual}
          {link}
          <div className="pointer-events-none absolute z-20 inset-x-0 bottom-0 px-4 py-3.5 md:px-5 flex items-baseline justify-between text-[14px]">
            <span className="text-[#111827]">{card.name}</span>
            <span className="text-[#6B7280] tabular-nums">{card.num}</span>
          </div>
          {site}
        </div>
      ),
    }} />
  );
}

// Archive: one straight screen per project, cropped by the tile's bottom edge, on a grainy pastel.
const SHOTS: Record<string, { src: string; w: number; h: number; bg: string; phone: boolean }> = {
  sponty: { src: "/sponty/map.jpg", w: 786, h: 1704, bg: TILE.lilac, phone: true },
  grove: { src: "/grove/see.png", w: 344, h: 756, bg: TILE.peach, phone: true },
  spark: { src: "/spark-screen-01-home.svg", w: 402, h: 874, bg: TILE.blue, phone: true },
  alvarez: { src: "/alvarez/hoodie-front.png", w: 607, h: 638, bg: "#E6E4E1", phone: false },
};

// Analogue-style mark: each project's record cover from the earlier site (its colour and its own type or art), small.
const COVER_TYPE: Record<string, number> = { grove: 19, spark: 23, alvarez: 15 };

function ArchiveIcon({ slug }: { slug: string }) {
  const it = itemBySlug(slug);
  if (!it) return null;
  return (
    <div className="grid size-full place-items-center overflow-hidden rounded-[inherit] ring-1 ring-inset ring-black/[0.05]" style={{ background: it.bg, color: it.fg }}>
      {it.art === "sponty" ? (
        <span className="block size-full scale-[2.8]"><CoverArt it={it} /></span>
      ) : (
        <span className="leading-none" style={{ fontFamily: it.font, fontSize: COVER_TYPE[slug] ?? 18, fontStyle: it.italic ? "italic" : undefined }}><CoverArt it={it} /></span>
      )}
    </div>
  );
}

function ArchiveShot({ slug, small = false }: { slug: string; small?: boolean }) {
  const s = SHOTS[slug];
  return (
    <div className="relative size-full overflow-hidden" style={{ background: `var(--grain-soft), ${s.bg}`, backgroundSize: "120px, auto" }}>
      {s.phone ? (
        <div className={`absolute left-1/2 -translate-x-1/2 overflow-hidden bg-[#111827] transition-transform duration-500 group-hover:-translate-y-2 ${small ? "top-[22%] w-[64%] rounded-t-[7px] border-[2px] border-b-0 border-[#111827]" : "top-[13%] w-[56%] rounded-t-[26px] border-[5px] border-b-0 border-[#111827] shadow-[0_24px_40px_-24px_rgba(17,24,39,0.6)]"}`}>
          <Image src={s.src} alt="" width={s.w} height={s.h} unoptimized={s.src.endsWith(".svg")} className={`block w-full h-auto ${small ? "rounded-t-[5px]" : "rounded-t-[21px]"}`} />
        </div>
      ) : (
        <Image src={s.src} alt="" width={s.w} height={s.h} className="absolute inset-[12%] size-[76%] object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
      )}
    </div>
  );
}

const TAG_TONES = [TILE.lilac, TILE.peach, TILE.green];

function ArchiveWork() {
  const href = (c: Card) => `/work/${c.slug}`;
  return (
    <Sw id="archive" def="n" v={{
      v: (
        <>
          <div className="mt-8 -mx-5 md:-mx-8 px-5 md:px-8 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-5 md:scroll-pl-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {DESIGN.map((c) => (
              <Link key={c.slug} href={href(c)} className="group snap-start shrink-0 w-[78%] sm:w-[340px] md:w-[380px]">
                <div className="relative h-[400px] md:h-[460px] overflow-hidden rounded-[14px]"><ArchiveShot slug={c.slug} /></div>
                <p className="m-0 mt-3 text-[15px] text-[#111827]">{c.name} <span className="text-[#6B7280]">({c.kind})</span></p>
                <p className="m-0 mt-0.5 text-[13.5px] text-[#6B7280]">{c.line}</p>
              </Link>
            ))}
          </div>
          <div className="mt-5 flex justify-between text-[13px] text-[#9CA3AF]"><span>{DESIGN.length} projects</span><span>(scroll)</span></div>
        </>
      ),
      w: (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {DESIGN.map((c) => (
            <Link key={c.slug} href={href(c)} className="group text-center">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[14px]"><ArchiveShot slug={c.slug} /></div>
              <p className="m-0 mt-4 text-[20px] font-medium tracking-[-0.02em] text-[#111827]">{c.name}</p>
              <p className="m-0 mx-auto mt-1.5 max-w-[30ch] text-[14px] leading-[1.5] text-[#6B7280]">{c.line}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {[c.kind, c.num && c.num !== "mobile" ? c.num : "case study"].map((t, i) => (
                  <span key={t} className="rounded-full px-2.5 py-1 font-[family-name:var(--font-dm-mono)] text-[10.5px] uppercase tracking-[0.08em] text-[#111827]" style={{ background: TAG_TONES[i % TAG_TONES.length] }}>{t}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      ),
      n: (
        <ol className="m-0 mt-10 md:mt-14 p-0 list-none grid grid-cols-2 md:grid-cols-4 gap-y-10">
          {DESIGN.map((c) => (
            <li key={c.slug} className="border-l border-[#E5E7EB] max-md:odd:border-l-0 max-md:odd:pl-0 md:first:border-l-0 md:first:pl-0 px-4 md:px-6">
              <Link href={href(c)} className="group block">
                <div className="relative size-14 md:size-16 overflow-hidden rounded-[12px] shadow-[0_6px_14px_-10px_rgba(17,24,39,0.45)] transition-transform duration-300 group-hover:-translate-y-0.5"><ArchiveIcon slug={c.slug} /></div>
                <p className="m-0 mt-5 text-[16px] font-medium tracking-[-0.01em] text-[#111827] group-hover:underline underline-offset-4">{c.name}</p>
                <p className="m-0 mt-1 text-[13px] leading-[1.45] text-[#6B7280]">{c.line}</p>
              </Link>
            </li>
          ))}
        </ol>
      ),
      a: (
        <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 md:gap-4">
          {DESIGN.map((card) => <CardTile key={card.slug} card={card} height="h-[300px] md:h-[360px]" />)}
        </div>
      ),
    }} />
  );
}

const ARCHIVE_SPEC: Spec = { id: "archive", label: "Archive layout", target: "#archive-title", round: 2, def: "n", options: [
  { key: "n", label: "★ Analogue: one row, thin dividers, tiny thumbnails" },
  { key: "v", label: "Vucko: sideways strip, name (type) under" },
  { key: "w", label: "Wild: centred cards, line, coloured tags" },
  { key: "a", label: "Before: tilted phone cards" },
] };

// Footer records: uneven sizes, tilts and gaps on purpose, so the pile looks dropped, not laid out.
// The lucas os card's terminal: a few of the real named agents and their jobs.
const TERM_AGENTS = [["Scout", "yoke inbox sweep"], ["Lindy", "linkedin drafts"], ["Hector", "heyreach follow-ups"], ["Beacon", "career pages check"], ["Scanner", "gtm buying signals"]];

const FOOTER_RECORDS = [
  { src: "/covers/charli-xcx-brat.jpg", rot: "-8deg", cls: "w-20 md:w-[8vw] left-[1%] top-[34%] md:top-[30%]" },
  { src: "/covers/lana-del-rey-born-to-die.jpg", rot: "5deg", cls: "w-16 md:w-[7.2vw] left-[13%] md:left-[11%] top-[8%]" },
  { src: "/covers/ariana-grande-eternal-sunshine.jpg", rot: "-3deg", cls: "w-24 md:w-[9vw] left-[22%] md:left-[20%] top-[40%] md:top-[24%]" },
  { src: "/albums/popstar.jpg", rot: "11deg", cls: "hidden md:block md:w-[7.2vw] md:left-[32%] md:top-[4%]" },
  { src: "/covers/taylor-swift-1989.jpg", rot: "-12deg", cls: "w-16 md:w-[8.3vw] left-[44%] md:left-[42%] top-[46%] md:top-[32%]" },
  { src: "/covers/the-weeknd-after-hours.jpg", rot: "4deg", cls: "hidden md:block md:w-[8.6vw] md:left-[53%] md:top-[8%]" },
  { src: "/albums/worst-girl-in-america.jpg", rot: "-6deg", cls: "w-20 md:w-[7.2vw] left-[64%] top-[4%] md:top-[28%]" },
  { src: "/covers/sabrina-carpenter-short-n-sweet.jpg", rot: "9deg", cls: "w-16 md:w-[8.6vw] left-[78%] md:left-[74%] top-[38%] md:top-[6%]" },
  { src: "/covers/rihanna-anti.jpg", rot: "-2deg", cls: "hidden md:block md:w-[7.6vw] md:left-[86%] md:top-[30%]" },
];

// The version Lucas liked as "messy": fixed sizes, name inside the page column.
const FOOTER_RECORDS_SAVED = [
  { src: "/covers/charli-xcx-brat.jpg", rot: "-8deg", cls: "w-20 md:w-32 left-[0%] top-[34%]" },
  { src: "/covers/lana-del-rey-born-to-die.jpg", rot: "5deg", cls: "w-16 md:w-28 left-[13%] top-[8%]" },
  { src: "/covers/ariana-grande-eternal-sunshine.jpg", rot: "-3deg", cls: "w-24 md:w-36 left-[22%] top-[40%]" },
  { src: "/albums/popstar.jpg", rot: "11deg", cls: "hidden md:block w-24 left-[37%] top-[2%]" },
  { src: "/covers/taylor-swift-1989.jpg", rot: "-12deg", cls: "w-16 md:w-28 left-[44%] top-[46%]" },
  { src: "/covers/the-weeknd-after-hours.jpg", rot: "4deg", cls: "hidden md:block w-32 left-[55%] top-[22%]" },
  { src: "/albums/worst-girl-in-america.jpg", rot: "-6deg", cls: "w-20 md:w-24 left-[64%] top-[4%] md:left-[68%]" },
  { src: "/covers/sabrina-carpenter-short-n-sweet.jpg", rot: "9deg", cls: "w-16 md:w-32 left-[78%] top-[38%]" },
  { src: "/covers/rihanna-anti.jpg", rot: "-2deg", cls: "hidden md:block w-20 left-[90%] top-[10%]" },
];

const FOOT_LINK = "underline decoration-[#D1D5DB] underline-offset-4 hover:text-[#111827] hover:decoration-current transition-colors";
const NAME_FILL = { backgroundImage: "var(--grain-strong), linear-gradient(180deg, #E4E7EC, #EEF0F3)", backgroundSize: "120px, 100% 100%" };

function Cover({ src, cls, rot, texture }: { src: string; cls: string; rot: string; texture: boolean }) {
  return (
    <span className={`absolute block overflow-hidden rounded-[7px] shadow-[0_14px_26px_-16px_rgba(17,24,39,0.55)] transition-transform duration-300 hover:-translate-y-2 ${cls}`} style={{ rotate: rot }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" className="block w-full h-auto" />
      {texture && <span className="absolute inset-0 mix-blend-multiply opacity-50" style={{ backgroundImage: "var(--grain)", backgroundSize: "140px" }} />}
    </span>
  );
}

// "lucas xie" across the full window.
function WallName({ height }: { height: string }) {
  return (
    <div aria-hidden="true" className={`relative z-10 ml-[calc(50%-50vw)] w-screen overflow-hidden ${height}`}>
      <p className="m-0 text-center whitespace-nowrap text-[25.4vw] leading-[0.8] font-semibold tracking-[-0.06em] text-transparent bg-clip-text select-none pointer-events-none" style={NAME_FILL}>lucas xie</p>
    </div>
  );
}

// Footer: links, then records and the giant name, pinned to the window's bottom edge (mt-auto) so the name is cut by it.
export function RecordsFooter({ look, compact = false }: { look: "fan" | "saved" | "wall" | "name" | "quiet"; compact?: boolean }) {
  return (
    <footer className={`mt-auto ${look === "quiet" ? "pt-16 pb-8" : "pt-24 md:pt-32"}`}>
      <div className="flex flex-wrap justify-between gap-4 text-[13px] text-[#6B7280]">
        <div className="flex flex-wrap gap-5"><a href={EMAIL} className={FOOT_LINK}>email</a><a href="https://www.linkedin.com/in/lucas-xie-630238244" target="_blank" rel="noopener" className={FOOT_LINK}>linkedin ↗</a><a href="https://github.com/lucasxie6" target="_blank" rel="noopener" className={FOOT_LINK}>github ↗</a><a href="/resume.pdf" target="_blank" rel="noopener" className={FOOT_LINK}>resume ↗</a></div>
        <p className="m-0">© 2026 · <Link href="/v2" className={FOOT_LINK}>see my old site ↗</Link></p>
      </div>
      {look === "saved" && (
        <>
          <div aria-hidden="true" className="relative mt-8 h-[150px] md:h-[210px]">
            {FOOTER_RECORDS_SAVED.map((r) => <Cover key={r.src} {...r} texture={false} />)}
          </div>
          <div aria-hidden="true" className="relative z-10 -mt-[2vw] md:-mt-[2vw] xl:-mt-[24px] h-[16.5vw] md:h-[13vw] xl:h-[168px] overflow-hidden">
            <p className="m-0 text-[22vw] md:text-[17vw] xl:text-[220px] leading-[0.8] font-semibold tracking-[-0.06em] text-transparent bg-clip-text select-none pointer-events-none" style={NAME_FILL}>lucas xie</p>
          </div>
        </>
      )}
      {look === "wall" && (
        <>
          {/* compact (short pages like Other work): smaller covers and less of the name, so the footer doesn't take over */}
          <div aria-hidden="true" className={`relative mt-8 ml-[calc(50%-50vw)] w-screen ${compact ? "h-[90px] md:h-[6.5vw] md:max-h-[110px]" : "h-[130px] md:h-[10vw] md:max-h-[170px]"}`}>
            {FOOTER_RECORDS.map((r) => <Cover key={r.src} {...r} cls={`${r.cls} ${compact ? "md:!w-[5.2vw] md:max-w-[96px]" : "md:max-w-[150px]"}`} texture />)}
          </div>
          <div className={compact ? "-mt-[1.5vw]" : "-mt-[2vw] md:-mt-[3vw]"}><WallName height={compact ? "h-[13.5vw]" : "h-[14.5vw]"} /></div>
        </>
      )}
      {look === "fan" && (
        <>
          {/* A tidy fan of covers, overlapping in one row, resting on the name */}
          <div aria-hidden="true" className="relative z-20 mt-12 md:mt-16 flex justify-center">
            {FOOTER_RECORDS_SAVED.slice(0, 7).map((r, i) => (
              <span key={r.src} className="relative -ml-4 md:-ml-6 first:ml-0 block w-14 md:w-[92px] overflow-hidden rounded-[6px] shadow-[0_12px_22px_-14px_rgba(17,24,39,0.6)] transition-transform duration-300 hover:-translate-y-2" style={{ rotate: `${[-8, 5, -3, 7, -6, 4, -9][i]}deg`, translate: `0 ${[6, -4, 8, -6, 4, -8, 6][i]}px`, zIndex: i }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.src} alt="" loading="lazy" className="block w-full h-auto" />
              </span>
            ))}
          </div>
          <div className="-mt-[3vw] md:-mt-[2.5vw]"><WallName height="h-[14.5vw]" /></div>
        </>
      )}
      {look === "name" && <div className="mt-10 md:mt-14"><WallName height="h-[14.5vw]" /></div>}
    </footer>
  );
}

// One version of the homepage per job track (/gtm, /revops, /growth, /engineering): only the headline and the order
// of the engine and the cards change. "engine" in the order is the engine block; anything else is a card slug.
export type Track = { note?: string; pre: string; hl: string; post: string; order: string[]; proof?: { t: string; d: string; href?: string }[];
  /** Per-page copy for the Yoke highlight panel (title switcher default, description, link). */
  yoke?: { sw?: string; def?: string; desc?: string; href?: string };
  /** Per-page card text, by slug: the number in the corner and the one line. */
  cards?: Record<string, { num?: string; line?: string }> };
// The engine as a simple flow from career pages to a paid placement, for the GTM track pages.
const GTM_FLOW = [
  { k: "career pages", v: "~300,000 open roles", d: "from nearly 20,000 company career pages" },
  { k: "signal detection", v: "291 companies flagged", d: "hiring velocity, new teams, roles open 30–90 days" },
  { k: "clay enrichment", v: "a ranked list per agency", d: "like Reliable Robotics, 29 matching roles" },
  { k: "heyreach outbound", v: "~300 agencies reached out to", d: "each note opens with a hiring company" },
  { k: "first paid placement", v: "3 candidates sent, 1 hired", d: "a startup hiring a software engineer" },
];
const SPANS: Record<number, string[]> = { 1: ["md:col-span-12"], 2: ["md:col-span-6", "md:col-span-6"], 3: ["md:col-span-12", "md:col-span-6", "md:col-span-6"], 4: ["md:col-span-6", "md:col-span-6", "md:col-span-6", "md:col-span-6"] };

type Proof = NonNullable<Track["proof"]>;

// Proof rows (title, what it shows, link). Where they sit is the "proofpos" switcher (Lucas, 3 Dec: "put this somewhere else").
function ProofRows({ proof, mt }: { proof: Proof; mt: string }) {
  return (
    <ul data-dl-name="Proof rows" className={`m-0 p-0 list-none border-y border-[#E5E7EB] divide-y divide-[#E5E7EB] ${mt}`}>
      {proof.map((x) => {
        const row = (
          <>
            <span className="text-[15px] font-medium text-[#111827]">{x.t}</span>
            <span className="text-[14.5px] leading-[1.5] text-[#4B5563]">{x.d}</span>
            {x.href && <span aria-hidden="true" className="text-[14px] text-[#9CA3AF] group-hover:text-[#111827]">↗</span>}
          </>
        );
        const cls = "group grid gap-1 md:grid-cols-[260px_1fr_24px] md:gap-6 py-4 md:py-5";
        return (
          <li key={x.t}>
            {x.href ? <a href={x.href} {...(x.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className={cls}>{row}</a> : <div className={cls}>{row}</div>}
          </li>
        );
      })}
    </ul>
  );
}

// The same proof as two quiet lines under the headline.
function ProofLinks({ proof }: { proof: Proof }) {
  return (
    <ul data-dl-name="Proof rows" className="m-0 mt-5 p-0 list-none space-y-1.5 text-[14px] leading-[1.5] text-[#6B7280]">
      {proof.map((x) => (
        <li key={x.t}>
          <a href={x.href} {...(x.href?.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="hover:text-[#111827]">
            <span className="text-[#111827]">{x.t}</span>: {x.d}{x.href && " \u2197"}
          </a>
        </li>
      ))}
    </ul>
  );
}

function TrackBody({ track }: { track: Track }) {
  const runs: (string | string[])[] = [];
  for (const k of track.order) {
    const last = runs.at(-1);
    if (k === "engine" || k === "flow" || k === "water" || k === "yokewater" || k === "proof") runs.push(k);
    else if (Array.isArray(last)) last.push(k);
    else runs.push([k]);
  }
  let workId = false;
  return (
    <>
      {track.note && <p data-dl-name="Availability note" className="m-0 mt-14 md:mt-20 max-w-[900px] text-[13px] leading-[1.5] text-[#9CA3AF]">{track.note}</p>}
      <h1 data-dl-name="Hero" className={`${track.note ? "mt-4" : "mt-14 md:mt-20"} max-w-[1100px] text-[30px] md:text-[44px] leading-[1.12] font-medium tracking-[-0.025em]`}>
        {track.pre}<span className="grain-hl rounded-[0.22em] px-[0.14em] -mx-[0.14em] text-[#1E3A8A] [box-decoration-break:clone]">{track.hl}</span>{track.post}{" "}
        <span className="text-[#9CA3AF]">gtm at yoke, founder of useno.</span>
      </h1>
      {track.proof && <Sw id="proofpos" def="a" v={{ a: null, b: null, c: <ProofLinks proof={track.proof} /> }} />}
      {runs.map((r, i) =>
        // Every track page uses the picked watercolour engine card (Lucas, 3 Dec: "fixed in every single one").
        r === "water" || r === "engine" || r === "flow" || r === "yokewater" ? (
          <EngineWater key={r} of={r === "yokewater" ? "yoke" : "useno"} over={r === "yokewater" ? track.yoke : undefined} mt={i ? "mt-3 md:mt-4" : undefined} />
        ) : r === "proof" ? (
          <Sw key="proof" id="proofpos" def="a" v={{ a: <ProofRows proof={track.proof ?? []} mt={i ? "mt-3 md:mt-4" : "mt-10 md:mt-12"} />, b: null, c: null }} />
        ) : (
          <section key={i} data-dl-name={workId ? "More work cards" : "Work cards"} id={workId ? undefined : ((workId = true), "work")} aria-label="Work" className={`scroll-mt-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 ${i ? "mt-3 md:mt-4" : "mt-10 md:mt-12"}`}>
            {(r as string[]).map((slug, j) => {
              const card = [...CARDS, ...DESIGN].find((c) => c.slug === slug)!;
              return <CardTile key={slug} card={{ ...card, ...track.cards?.[slug], span: SPANS[r.length]?.[j] ?? "md:col-span-6" }} height="h-[340px] sm:h-[400px] md:h-[440px]" />;
            })}
          </section>
        ),
      )}
      {track.proof && <Sw id="proofpos" def="a" v={{ a: null, b: <ProofRows proof={track.proof} mt="mt-10 md:mt-12" />, c: null }} />}
    </>
  );
}

export default function Home({ page = "home", track }: { page?: "home" | "archive"; track?: Track }) {
  return (
    <div className="page-bg min-h-screen flex flex-col overflow-x-clip bg-white text-[#111827]">
      {/* w-full keeps the nav full width inside the flex column (its variants render with display: contents) */}
      {page === "home" && <RememberHome />}
      <div data-dl-name="Navigation" className="w-full"><NavVariants /></div>
      <Dock specs={page === "archive" ? [...SPECS, ARCHIVE_SPEC] : SPECS} all={[...ALL_SPECS, ARCHIVE_SPEC]} />

      <main className="relative isolate flex-1 flex flex-col w-full max-w-[1240px] mx-auto px-5 md:px-8">
        {page === "home" && track && <TrackBody track={track} />}
        {page === "home" && !track && (
          <>
        <Sw id="half" def="a" v={{ a: null, b: <div aria-hidden="true" className="tx-half hidden xl:block pointer-events-none absolute -z-10 right-6 top-4 w-[30%] h-[150px] md:h-[200px]" /> }} />
        <Sw id="note" def="a" v={{
          a: null,
          b: (
            <aside className="tx-paper hidden xl:block absolute right-8 top-16 w-[280px] rotate-[2deg] px-6 py-5">
              <p className="m-0 font-[family-name:var(--font-instrument)] text-[26px] leading-none">currently</p>
              <p className="m-0 mt-3 text-[14px] leading-relaxed">gtm at yoke, building useno, and open to roles in san francisco.</p>
            </aside>
          ),
        }} />
        <Sw id="head" def="d" v={{
          a: (
            <h1 className="mt-14 md:mt-20 max-w-[900px] text-[30px] md:text-[44px] leading-[1.12] font-medium tracking-[-0.025em]">
              i build gtm systems, and design the products they feed.{" "}
              <span className="text-[#9CA3AF]">gtm at yoke, founder of useno.</span>
            </h1>
          ),
          b: (
            <h1 className="mt-14 md:mt-24 max-w-[1100px] text-[36px] md:text-[64px] leading-[1.02] font-medium tracking-[-0.035em]">
              i build gtm systems, and design the products they feed.
              <span className="block mt-3 text-[20px] md:text-[26px] leading-snug tracking-[-0.02em] text-[#9CA3AF]">gtm at yoke, founder of useno.</span>
            </h1>
          ),
          c: (
            <h1 className="mt-14 md:mt-20 max-w-[900px] text-[30px] md:text-[44px] leading-[1.12] font-medium tracking-[-0.025em]">
              i build <span className="text-[#2C4FB8]">gtm systems</span>, and design the products they feed.{" "}
              <span className="text-[#9CA3AF]">gtm at yoke, founder of useno.</span>
            </h1>
          ),
          d: (
            <h1 className="mt-14 md:mt-20 max-w-[900px] text-[30px] md:text-[44px] leading-[1.12] font-medium tracking-[-0.025em]">
              i build <span className="grain-hl rounded-[0.22em] px-[0.14em] -mx-[0.14em] text-[#1E3A8A] [box-decoration-break:clone]">gtm systems</span>, and design the products they feed.{" "}
              <span className="text-[#9CA3AF]">gtm at yoke, founder of useno.</span>
            </h1>
          ),
          e: (
            <div className="mt-12 md:mt-16 relative overflow-hidden rounded-[24px] bg-white border border-[#E6ECF9] px-6 py-10 md:px-12 md:py-16">
              <span aria-hidden="true" className="absolute right-[-8%] top-[-30%] size-[320px] md:size-[520px] rounded-full bg-[#C9D8FA]" />
              <h1 className="relative m-0 max-w-[720px] text-[32px] md:text-[54px] leading-[1.04] font-medium tracking-[-0.035em]">
                i build gtm systems, and design the products they feed. <span className="text-[#9CA3AF]">gtm at yoke, founder of useno.</span>
              </h1>
            </div>
          ),
          f: (
            <div className="mt-14 md:mt-20 max-w-[900px]">
              <h1 className="m-0 font-[family-name:var(--font-instrument)] font-normal text-[40px] md:text-[64px] leading-[1.02] tracking-[-0.01em]">
                i build gtm systems, and design the products they feed.
              </h1>
              <p className="m-0 mt-4 text-[15px] md:text-[17px] text-[#6B7280]">gtm at yoke · founder of useno · currently in kingston</p>
            </div>
          ),
          g: (
            <div className="mt-14 md:mt-20">
              <h1 className="m-0 text-[56px] md:text-[96px] leading-[0.88] font-semibold tracking-[-0.05em]">lucas<br />xie</h1>
              <p className="m-0 mt-4 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">gtm engineer · designer · founder of useno</p>
              <p className="m-0 mt-5 max-w-[460px] text-[16px] md:text-[18px] leading-snug text-[#374151]">i build gtm systems, and design the products they feed.</p>
            </div>
          ),
          h: (
            <div className="mt-14 md:mt-20 max-w-[560px] font-[family-name:var(--font-dm-mono)] text-[13px] text-[#374151]">
              <h1 className="m-0 text-[13px] font-normal text-[#111827]">lucas xie</h1>
              <p className="m-0 mt-2">i build gtm systems, and design the products they feed. gtm at yoke, founder of useno.</p>
              <ul className="m-0 mt-6 p-0 list-none divide-y divide-[#EEF0F3] border-y border-[#EEF0F3]">
                {STATS.map((st) => (
                  <li key={st.l} className="flex justify-between py-2"><span>{st.l}</span><span className="tabular-nums text-[#111827]">{st.n}</span></li>
                ))}
              </ul>
            </div>
          ),
          i: (
            <div className="mt-14 md:mt-20 max-w-[620px]">
              <Image src="/lucas-face-bright.jpg" alt="" width={256} height={256} className="size-12 rounded-full object-cover ring-1 ring-[#E5E7EB]" />
              <h1 className="m-0 mt-5 text-[22px] md:text-[26px] leading-[1.3] font-medium tracking-[-0.015em]">
                i build gtm systems, and design the products they feed. <span className="text-[#9CA3AF]">gtm at yoke, founder of useno, based in kingston, open to san francisco.</span>
              </h1>
            </div>
          ),
        }} />

        <Sw id="stats" def="e" v={{
          e: null,
          a: (
            <dl className="mt-8 md:mt-10 grid grid-cols-2 md:flex md:flex-wrap gap-x-10 gap-y-4">
              {STATS.map((s) => (
                <div key={s.l} className="flex flex-col-reverse">
                  <dt className="text-[13px] text-[#6B7280]">{s.l}</dt>
                  <dd className="m-0 text-[26px] md:text-[30px] font-semibold tracking-[-0.03em] leading-none">{s.n}</dd>
                </div>
              ))}
            </dl>
          ),
          b: (
            <dl className="mt-8 md:mt-10 grid grid-cols-2 md:grid-cols-4 gap-2">
              {STATS.map((s) => (
                <div key={s.l} className="grain-blue rounded-[14px] px-4 py-3.5 md:px-5 md:py-4 flex flex-col-reverse gap-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7),0_1px_2px_rgba(30,58,138,0.06)]">
                  <dt className="text-[12.5px] text-[#5A6A8C]">{s.l}</dt>
                  <dd className="m-0 text-[22px] md:text-[26px] font-semibold tracking-[-0.03em] leading-none text-[#1E3A8A] tabular-nums">{s.n}</dd>
                </div>
              ))}
            </dl>
          ),
          c: (
            <dl className="mt-8 md:mt-10 grid grid-cols-2 md:grid-cols-4 gap-y-5 md:divide-x divide-[#E6ECF9] border-y border-[#E6ECF9] py-4 md:py-5">
              {STATS.map((s) => (
                <div key={s.l} className="flex flex-col-reverse gap-1 md:px-6 md:first:pl-0">
                  <dt className="text-[13px] text-[#6B7280]">{s.l}</dt>
                  <dd className="m-0 text-[26px] md:text-[30px] font-semibold tracking-[-0.03em] leading-none text-[#2C4FB8]">{s.n}</dd>
                </div>
              ))}
            </dl>
          ),
          d: (
            <dl className="mt-6 md:mt-8 flex flex-wrap gap-2">
              {STATS.map((s) => (
                <div key={s.l} className="flex items-baseline gap-1.5 rounded-full bg-[#F2F6FF] ring-1 ring-[#E3EBFB] px-3.5 py-1.5 text-[14px]">
                  <dd className="m-0 font-semibold text-[#1E3A8A]">{s.n}</dd>
                  <dt className="text-[#4B5B7C]">{s.l}</dt>
                </div>
              ))}
            </dl>
          ),
        }} />

        <Sw id="engine" def="w" v={{ a: null, b: <EngineHero dark />, c: <EngineHero />, w: <EngineWater /> }} />

        <section id="work" data-dl-name="Work cards" aria-label="GTM work" className="scroll-mt-6 mt-3 md:mt-4">
          <Sw id="work" def="a" v={{
            // Now: 7/5 then 6/6.
            a: (
              <div className={WORK_GRID}>
                {CARDS.map((card) => <CardTile key={card.slug} card={card} height="h-[340px] sm:h-[400px] md:h-[440px]" />)}
              </div>
            ),
            // Cursor: useno full width, the other three in a row underneath.
            b: (
              <div className={WORK_GRID}>
                {CARDS.map((card, i) => <CardTile key={card.slug} card={{ ...card, span: i === 0 ? "md:col-span-12" : "md:col-span-4" }} height={i === 0 ? "h-[380px] md:h-[520px]" : "h-[340px] md:h-[380px]"} />)}
              </div>
            ),
            // Samara: four equal cards, two by two, tall.
            c: (
              <div className={WORK_GRID}>
                {CARDS.map((card) => <CardTile key={card.slug} card={{ ...card, span: "md:col-span-6" }} height="h-[380px] md:h-[560px]" />)}
              </div>
            ),
            // Cursor + Feature Bento: useno big, its proof numbers as tiles beside it, the rest underneath.
            d: (
              <div className={WORK_GRID}>
                <CardTile card={{ ...CARDS[0], span: "md:col-span-8" }} height="h-[380px] md:h-[520px]" />
                <div className="md:col-span-4 grid grid-rows-3 gap-3 md:gap-4">
                  {CARDS.filter((c) => c.num && /\d/.test(c.num)).map((c) => (
                    <Link key={c.slug} href={`/work/${c.slug}`} className="surf card-link rounded-[24px] border border-[#EFEFED] bg-[#FBFAF8] px-6 py-5 flex flex-col justify-between">
                      <span className="stat-num text-[40px] md:text-[44px] leading-none tracking-[-0.02em] text-[#111827]">{c.num!.split(" ")[0]}</span>
                      <span className="text-[13px] text-[#6B7280]">{c.num!.split(" ").slice(1).join(" ")} · {c.name}</span>
                    </Link>
                  ))}
                </div>
                {CARDS.slice(1).map((card) => <CardTile key={card.slug} card={{ ...card, span: "md:col-span-4" }} height="h-[340px] md:h-[380px]" />)}
              </div>
            ),
          }} />
        </section>

          </>
        )}
        {page === "archive" && (
          <section aria-labelledby="archive-title" className="mt-16 md:mt-24">
            <h1 id="archive-title" className="sr-only">other work</h1>
            <ArchiveWork />
          </section>
        )}
        {page === "archive" ? <RecordsFooter look="wall" compact /> : <Sw id="footer" def="k" v={{
          f: <BagguFooter />,
          g: <ZellerfeldFooter />,
          h: <BagguFooter photos={false} />,
          i: <ZellerfeldFooter dark={false} />,
          // Before: one quiet line.
          a: (
            <footer className="mt-12 mb-8 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#6B7280]">
              <p className="m-0">© 2026 lucas xie</p>
              <Link href="/v2" className="hover:text-[#111827] transition-colors">looking for the old site? see v2 ↗</Link>
            </footer>
          ),
          // A big sign-off line, then a row of small links.
          b: (
            <footer className="mt-24 md:mt-32 mb-10 border-t border-[#E5E7EB] pt-10 md:pt-14">
              <a href={EMAIL} className="group/f inline-flex items-baseline gap-3 text-[40px] md:text-[64px] leading-none font-medium tracking-[-0.04em] text-[#111827]">
                let&apos;s talk<span className="text-[#9CA3AF] group-hover/f:translate-x-1 group-hover/f:-translate-y-1 transition-transform">↗</span>
              </a>
              <p className="m-0 mt-4 text-[15px] text-[#6B7280]">open to gtm engineering roles in san francisco.</p>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#6B7280]">
                <div className="flex flex-wrap gap-5">
                  <a href={EMAIL} className="hover:text-[#111827] transition-colors">email</a>
                  <a href="https://www.linkedin.com/in/lucas-xie-630238244" target="_blank" rel="noopener" className="hover:text-[#111827] transition-colors">linkedin</a>
                  <a href="https://github.com/lucasxie6" target="_blank" rel="noopener" className="hover:text-[#111827] transition-colors">github</a>
                  <a href="/resume.pdf" target="_blank" rel="noopener" className="hover:text-[#111827] transition-colors">resume</a>
                </div>
                <p className="m-0">© 2026 lucas xie · <Link href="/v2" className="hover:text-[#111827] transition-colors">old site</Link></p>
              </div>
            </footer>
          ),
          // A contact card on warm grain.
          c: (
            <footer className="mt-20 md:mt-28 mb-10">
              <div className="tx-neutral relative overflow-hidden rounded-[24px] px-6 py-10 md:px-12 md:py-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                <div>
                  <p className="m-0 text-[28px] md:text-[40px] leading-[1.1] font-medium tracking-[-0.03em] text-[#111827]">open to gtm engineering roles<br className="hidden md:block" /> in san francisco.</p>
                  <p className="m-0 mt-3 text-[15px] text-[#6B675F]">i reply to every email.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a href={EMAIL} className="rounded-full bg-[#111827] text-white px-5 py-2.5 text-[14px] font-medium">Email me</a>
                  <a href="/resume.pdf" target="_blank" rel="noopener" className="rounded-full bg-white border border-[#E2DED6] px-5 py-2.5 text-[14px] text-[#111827]">Resume</a>
                  <a href="https://www.linkedin.com/in/lucas-xie-630238244" target="_blank" rel="noopener" className="rounded-full bg-white border border-[#E2DED6] px-5 py-2.5 text-[14px] text-[#111827]">LinkedIn</a>
                </div>
              </div>
              <div className="mt-5 flex justify-between text-[13px] text-[#9CA3AF]"><p className="m-0">© 2026 lucas xie</p><Link href="/v2" className="hover:text-[#111827] transition-colors">old site ↗</Link></div>
            </footer>
          ),
          // An index: three small columns of links.
          d: (
            <footer className="mt-24 md:mt-32 mb-10 border-t border-[#E5E7EB] pt-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-[14px]">
              <div><p className="m-0 font-medium text-[#111827]">lucas xie</p><p className="m-0 mt-2 text-[#6B7280]">gtm engineer and designer.<br />kingston, open to san francisco.</p></div>
              <div className="flex flex-col gap-2 text-[#6B7280]"><p className="m-0 mb-1 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em] text-[#9CA3AF]">pages</p><Link href="/#work" className="hover:text-[#111827] transition-colors">work</Link><Link href="/about" className="hover:text-[#111827] transition-colors">about</Link><Link href="/archive" className="hover:text-[#111827] transition-colors">archive</Link><Link href="/v2" className="hover:text-[#111827] transition-colors">old site</Link></div>
              <div className="flex flex-col gap-2 text-[#6B7280]"><p className="m-0 mb-1 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em] text-[#9CA3AF]">contact</p><a href={EMAIL} className="hover:text-[#111827] transition-colors">email</a><a href="https://www.linkedin.com/in/lucas-xie-630238244" target="_blank" rel="noopener" className="hover:text-[#111827] transition-colors">linkedin</a><a href="https://github.com/lucasxie6" target="_blank" rel="noopener" className="hover:text-[#111827] transition-colors">github</a></div>
              <div className="flex flex-col gap-2 text-[#6B7280]"><p className="m-0 mb-1 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-[0.12em] text-[#9CA3AF]">more</p><a href="/resume.pdf" target="_blank" rel="noopener" className="hover:text-[#111827] transition-colors">resume (pdf)</a><p className="m-0 text-[#9CA3AF]">© 2026</p></div>
            </footer>
          ),
          // A giant name across the bottom.
          e: <RecordsFooter look="fan" />,
          j: <RecordsFooter look="saved" />,
          k: <RecordsFooter look="wall" />,
          l: <RecordsFooter look="name" />,
        }} />}
      </main>
    </div>
  );
}
