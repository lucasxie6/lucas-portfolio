// More homepage hero visuals for useno's hiring-signal engine, each a direct copy of one reference on the moodboard
// ("More: how it works / the engine explained"), rebuilt with real data only:
// - run totals: useno-b2b/data/fetch.log; roles, signals and weekly counts: data/roles.jsonl (Dec 1, 2026 run)
// - flagged companies and lists: outreach/v2-lists (291 companies, 33 lists); ~300 agencies reached out to: from Lucas
// - the first line: outreach/v2-notes (agency not named)
/* eslint-disable @next/next/no-img-element */

const RUNS = [328230, 292349, 269412, 264623, 296286, 293255];
const SYSTEMS = ["greenhouse", "lever", "ashby", "smartrecruiters"];
const FLAGGED = [
  { co: "Clera", n: 213, why: "Founding Sales Representative" },
  { co: "Chainguard", n: 47, why: "20 GTM roles in 30 days" },
  { co: "Tailscale", n: 47, why: "Director, Revenue Enablement" },
  { co: "Mercor", n: 45, why: "Sales Lead, Partnerships Lead" },
  { co: "Reliable Robotics", n: 34, why: "23 more open 30–90 days" },
];
// Clera, new roles per week for the 12 weeks to Dec 1, 2026
const CLERA_WEEKS = [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 14, 197];
const LINE = "Hey {first}, saw {agency} focuses on engineering, product and AI hires. I pulled 30 companies opening those roles right now, like Reliable Robotics (29 open).";

const card = "rounded-[14px] bg-white text-[#111827] border border-[#E5E7EB] shadow-[0_18px_40px_-26px_rgba(0,0,0,0.55)]";
const mono = "font-[family-name:var(--font-dm-mono)]";
const Logo = ({ n, s = 18 }: { n: string; s?: number }) => <img src={`/logos/${n}.png`} alt="" width={s} height={s} className="shrink-0 rounded-[4px]" style={{ width: s, height: s }} />;
const fmt = (n: number) => n.toLocaleString("en-US");

// Retool: a workflow of nodes, each tagged with the tool that does the step, branching into two outcomes.
export function EngineNodes({ dark }: { dark: boolean }) {
  const node = (title: string, tag: string, logo: string | null, tone: string) => (
    <div className={`${card} p-3 w-full`}>
      <p className="m-0 text-[13px] font-medium leading-snug">{title}</p>
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className={`${mono} rounded-[5px] px-1.5 py-0.5 text-[10.5px]`} style={{ background: tone }}>{tag}</span>
        {logo && <Logo n={logo} />}
      </div>
    </div>
  );
  const wire = dark ? "bg-white/40" : "bg-[#111827]/25";
  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_24px_1fr_24px_1fr_24px_1.2fr] items-center">
      {node("Every day, read career pages", "6 job systems", "greenhouse", "#E8F5EC")}
      <span aria-hidden="true" className={`hidden lg:block h-0.5 ${wire}`} />
      {node(`Pull open roles · ${fmt(RUNS[5])} this run`, "roles.jsonl", "ashby", "#EEF2FF")}
      <span aria-hidden="true" className={`hidden lg:block h-0.5 ${wire}`} />
      {node("Score: velocity, new teams, open 30–90 days", "signals", null, "#FEF3C7")}
      <span aria-hidden="true" className={`hidden lg:block h-0.5 ${wire}`} />
      <div className="grid gap-2">
        {node("Agency niche matches → list in Clay", "~300 agencies", "clay", "#F3E8FF")}
        {node("New student roles → 7am alert", "750+ students", null, "#E0F2FE")}
      </div>
    </div>
  );
}

// Customer.io: sources on the left, one hub in the middle, destinations on the right, joined by curves.
export function EngineHub({ dark }: { dark: boolean }) {
  const stroke = dark ? "rgba(255,255,255,0.35)" : "rgba(17,24,39,0.25)";
  const outs = [["clay", "Clay lists"], ["heyreach", "HeyReach outreach"], ["", "Student alerts"]];
  return (
    <div className="relative grid sm:grid-cols-[1fr_auto_1fr] items-center justify-items-center sm:justify-items-stretch gap-4 md:gap-10">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full hidden sm:block" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none">
        {[12, 37, 63, 88].map((y) => <path key={`l${y}`} d={`M28 ${y} C 40 ${y}, 42 50, 50 50`} stroke={stroke} strokeWidth="0.4" vectorEffect="non-scaling-stroke" />)}
        {[18, 50, 82].map((y) => <path key={`r${y}`} d={`M50 50 C 58 50, 60 ${y}, 72 ${y}`} stroke={stroke} strokeWidth="0.4" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="relative grid grid-cols-2 sm:grid-cols-1 gap-2 w-full">
        {SYSTEMS.map((s) => <div key={s} className={`${card} flex items-center gap-2 px-3 py-2 text-[12.5px] capitalize`}><Logo n={s} />{s === "smartrecruiters" ? "SmartRecruiters" : s}</div>)}
      </div>
      <div className="relative grid place-items-center size-28 md:size-36 rounded-full bg-[#111827] text-white ring-4 ring-[#9DB4F2]/40 text-center">
        <span><span className="block text-[18px] md:text-[22px] font-semibold tabular-nums">{fmt(RUNS[5])}</span><span className="block text-[11px] text-white/60">roles this run</span></span>
      </div>
      <div className="relative grid gap-2 w-full">
        {outs.map(([l, t]) => <div key={t} className={`${card} flex items-center gap-2 px-3 py-2.5 text-[12.5px]`}>{l ? <Logo n={l} /> : <span className="size-[18px] rounded-[4px] bg-[#E0F2FE]" />}{t}</div>)}
      </div>
    </div>
  );
}

// Midday: steps listed on the left, the live table on the right.
export function EngineSteps({ dark }: { dark: boolean }) {
  const steps = ["Read every career page", "Spot who just started hiring", "Rank them per agency", "Send the first line"];
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] items-center">
      <ol className="m-0 p-0 list-none grid gap-3">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 text-[16px] ${i === 1 ? "" : dark ? "opacity-40" : "opacity-40"}`}>
            <span className={`size-2 ${i === 1 ? "bg-current" : "border border-current"}`} />{s}
          </li>
        ))}
      </ol>
      <div className={`${card} p-4`}>
        <p className="m-0 text-[13px] font-medium">Flagged this run</p>
        <table className="mt-2 w-full border-collapse text-[12.5px] tabular-nums">
          <thead><tr className="text-[#9CA3AF] bg-[#F7F5F0]"><th className="text-left font-normal px-2 py-1.5">company</th><th className="text-right font-normal px-2 py-1.5">new, 30 days</th><th className="hidden sm:table-cell text-left font-normal px-2 py-1.5">signal</th></tr></thead>
          <tbody>{FLAGGED.map((f) => <tr key={f.co} className="border-t border-[#F0F1F3]"><td className="px-2 py-1.5 font-medium">{f.co}</td><td className="px-2 py-1.5 text-right">{f.n}</td><td className="hidden sm:table-cell px-2 py-1.5 text-[#6B7280] truncate">{f.why}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

// Firecrawl: three small command steps, then the session log ending in a real total.
export function EngineLog() {
  const cmds = [["01", "Read the boards", "python3 fetch_roles.py"], ["02", "Add funding", "python3 fetch_funding.py"], ["03", "Cut agency lists", "python3 build_agency_lists.py"]];
  return (
    <div className="grid gap-3">
      <div className="grid gap-2 md:grid-cols-3">
        {cmds.map(([n, t, c]) => (
          <div key={n} className={`${card} p-3`}>
            <p className="m-0 text-[12.5px] font-medium"><span className="mr-1.5 rounded bg-[#FFEDE5] px-1 text-[#E8590C]">{n}</span>{t}</p>
            <p className={`m-0 mt-2 ${mono} text-[11.5px] text-[#E8590C]`}>{c}</p>
          </div>
        ))}
      </div>
      <div className={`${card} p-4 ${mono} text-[12px] leading-[1.8]`}>
        <p className="m-0 text-[#9CA3AF]">engine session · Dec 1, 2026</p>
        <p className="m-0">✓ boards read: 6,119 of 6,732</p>
        <p className="m-0">✓ open roles: {fmt(RUNS[5])}</p>
        <p className="m-0">● scoring: hiring velocity, new teams, open 30–90 days</p>
        <p className="m-0">✓ Clera: 197 roles in the last 7 days → flagged</p>
        <p className="m-0 text-[#E8590C]">✓ Total: 291 companies flagged across 33 agency lists</p>
      </div>
    </div>
  );
}

// Amplemarket: the signal written as a search, with matching companies as suggestion cards.
export function EngineSearch() {
  return (
    <div className={`${card} p-4 md:p-6`}>
      <p className="m-0 text-center text-[18px] md:text-[22px] font-medium">Which companies just started hiring?</p>
      <div className="mt-4 flex items-center gap-2 rounded-[10px] border border-[#E5E7EB] px-3 py-2.5 text-[13.5px]">
        <span aria-hidden="true">⌕</span>Companies that posted 30+ roles in the last 30 days<span className="ml-0.5 inline-block w-px h-4 bg-[#111827] animate-pulse" />
      </div>
      <p className="m-0 mt-4 text-[12px] text-[#9CA3AF]">From the Dec 1, 2026 run</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {FLAGGED.slice(0, 4).map((f, i) => (
          <div key={f.co} className="flex gap-3 rounded-[10px] border border-[#F0F1F3] p-3">
            <span className="size-4 shrink-0 rounded-[4px]" style={{ background: ["#FBD5E5", "#D5E6FB", "#DDF5D9", "#FBEBC9"][i] }} />
            <span><span className="block text-[13px] font-medium">{f.co}: {f.n} new roles</span><span className="block text-[12px] text-[#6B7280]">{f.why}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Ramp: a timeline with the moment flagged.
export function EngineSpike({ dark }: { dark: boolean }) {
  const max = Math.max(...CLERA_WEEKS);
  return (
    <div className={`${card} relative p-5`}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="m-0 text-[14px] font-medium">Clera · new roles per week</p>
        <p className={`m-0 ${mono} text-[11px] text-[#9CA3AF]`}>12 weeks to Dec 1, 2026</p>
      </div>
      <div className="relative mt-4 flex items-end gap-1.5 h-[180px] border-b border-[#E5E7EB]">
        {CLERA_WEEKS.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
            <span className={`w-full rounded-t-[4px] ${i === 11 ? "bg-[#2C6BED]" : "bg-[#DCE6FB]"}`} style={{ height: `${Math.max(2, (v / max) * 100)}%` }} />
          </div>
        ))}
        <span className="absolute right-0 top-2 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium shadow-[0_8px_24px_-10px_rgba(0,0,0,0.35)] ring-1 ring-[#E5E7EB]">
          <span className="size-2 rounded-full bg-[#2C6BED] animate-pulse" />Started hiring fast: 197 roles this week
        </span>
      </div>
      <p className={`m-0 mt-2 text-[12px] ${dark ? "text-[#6B7280]" : "text-[#6B7280]"}`}>Flagged the same week. One of its roles: Founding Sales Representative.</p>
    </div>
  );
}

// Wild: the volume narrowing from scattered to one, as squares.
const rnd = (j: number, i: number) => (Math.abs(Math.sin(j * 12.9898 + i * 78.233)) * 43758.5453) % 1;
export function EngineFunnel({ dark }: { dark: boolean }) {
  const steps = [["~300,000", "open roles read"], ["291", "companies flagged"], ["30", "on one agency's list"], ["1", "first line, Reliable Robotics"]];
  const sq = (k: number, i: number) => {
    const density = [1, 0.45, 0.18, 0.04][i];
    return Array.from({ length: 48 }, (_, j) => <span key={`${k}-${j}`} className="size-2.5 md:size-3 rounded-[2px]" style={{ background: rnd(j, i) < density ? (i === 3 ? "#F5C542" : dark ? "#9DB4F2" : "#2C4FB8") : "transparent", opacity: 0.45 + rnd(j + 7, i) * 0.5 }} />);
  };
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {steps.map(([n, l], i) => (
        <div key={l}>
          <div className="grid grid-cols-8 gap-1">{sq(i, i)}</div>
          <p className="m-0 mt-4 text-[22px] font-semibold tabular-nums">{n}</p>
          <p className={`m-0 mt-1 text-[12.5px] ${dark ? "text-white/60" : "text-[#6B7280]"}`}><span className={`${mono} mr-1.5`}>0{i + 1}</span>{l}</p>
        </div>
      ))}
    </div>
  );
}

// Dovetail: dark, source logos wired by dotted lines into a table of results.
export function EngineWired() {
  return (
    <div className="relative rounded-[16px] bg-[#0B0D12] p-4 md:p-6 text-white ring-1 ring-white/10">
      <div className="grid gap-4 md:grid-cols-[auto_1fr] items-center">
        <div className="flex md:flex-col gap-3">
          {SYSTEMS.map((s) => (
            <span key={s} className="flex items-center gap-2">
              <span className="grid place-items-center size-9 rounded-[8px] bg-white/10 ring-1 ring-white/15"><Logo n={s} /></span>
              <span className="hidden md:block w-10 border-t border-dashed border-white/30" />
            </span>
          ))}
        </div>
        <div className="rounded-[12px] bg-[#14171F] ring-1 ring-white/10 p-3">
          <p className="m-0 text-[12.5px] text-white/60">Hiring signals · {fmt(RUNS[5])} roles read</p>
          {FLAGGED.map((f, i) => (
            <div key={f.co} className="mt-2 flex items-center gap-3 text-[12.5px]">
              <span className="size-3 rounded-[3px] border border-white/40" />
              <span className="w-32 truncate">{f.co}</span>
              <span className="flex-1 h-1 rounded-full" style={{ background: ["#3B82F6", "#F97316", "#22C55E", "#A855F7", "#EAB308"][i], maxWidth: `${(f.n / 213) * 100}%` }} />
              <span className="tabular-nums text-white/70">{f.n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Attio: a dark bento of small real records.
export function EngineBento() {
  const tile = "rounded-[14px] bg-[#1B1D22] ring-1 ring-white/10 p-4 text-white";
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className={tile}>
        <p className="m-0 flex items-center gap-2 text-[13px]">Signal <span className="ml-auto rounded-full bg-[#22C55E]/20 px-2 text-[11px] text-[#86EFAC]">new</span></p>
        <p className="m-0 mt-3 text-[13px] text-white/80">Clera opened 197 roles this week, including a Founding Sales Representative.</p>
      </div>
      <div className={`${tile} md:row-span-2`}>
        <p className="m-0 text-[13px]">Roles read per run</p>
        <div className="mt-4 flex items-end gap-2 h-[150px]">
          {RUNS.map((r, i) => <span key={i} className="flex-1 rounded-t-[4px] bg-[#5B8DEF]" style={{ height: `${(r / 330000) * 100}%` }} />)}
        </div>
        <p className="m-0 mt-2 text-[11.5px] text-white/50">264,623 to 328,230 over the last 6 runs</p>
      </div>
      <div className={tile}>
        <p className="m-0 text-[13px]">Lists</p>
        {[["Agencies reached", "~300"], ["Companies flagged", "291"], ["On LinkedIn", "75+"]].map(([k, v]) => <p key={k} className="m-0 mt-2 flex justify-between text-[12.5px] text-white/80"><span>{k}</span><span className="tabular-nums">{v}</span></p>)}
      </div>
      <div className={`${tile} md:col-span-1`}>
        <p className="m-0 text-[13px]">Records</p>
        {FLAGGED.slice(0, 3).map((f) => <p key={f.co} className="m-0 mt-2 flex justify-between text-[12.5px] text-white/80"><span>{f.co}</span><span className="rounded bg-white/10 px-1.5 text-[11px]">{f.n} new</span></p>)}
      </div>
      <div className={tile}>
        <p className="m-0 flex items-center gap-2 text-[13px]"><Logo n="heyreach" />First line</p>
        <p className="m-0 mt-3 text-[12.5px] text-white/70">“…like Reliable Robotics (29 open).”</p>
      </div>
    </div>
  );
}

// Rox: numbered steps as tabs, one large calm panel showing the active step.
export function EngineTabs({ dark }: { dark: boolean }) {
  const tabs = ["Read the boards", "Spot the signal", "Rank per agency", "Write the first line"];
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tabs.map((t, i) => <p key={t} className={`m-0 text-[14px] leading-snug ${i === 3 ? "" : "opacity-40"}`}><span className={`${mono} block text-[11px]`}>{i + 1}</span>{t}</p>)}
      </div>
      <div className={`mt-5 rounded-[16px] p-6 md:p-10 ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-white/60 ring-1 ring-[#111827]/5"}`}>
        <div className={`${card} max-w-[520px] mx-auto overflow-hidden`}>
          <div className="p-5 flex items-center gap-3 text-[18px] md:text-[22px]"><Logo n="heyreach" s={22} />Message to an agency</div>
          <p className="m-0 px-5 pb-5 text-[14px] leading-[1.6] text-[#374151]">{LINE}</p>
          <div className="bg-[#F3F4F6] p-3"><span className="block rounded-[10px] bg-white py-3 text-center text-[15px] font-medium ring-1 ring-[#E5E7EB]">▷ Send to ~300 agencies</span></div>
        </div>
      </div>
    </div>
  );
}

// Zaro: a quiet timeline, dots on one line, ending on the week they start hiring.
export function EngineTimeline({ dark }: { dark: boolean }) {
  const pts = [["Daily", "Read", "6,119 boards, 293,255 roles"], ["Same day", "Flag", "Clera: 197 new roles this week"], ["Same day", "Rank", "Onto the right agency's list"], ["That week", "Reach", "First line sent through HeyReach"]];
  const sub = dark ? "text-white/60" : "text-[#6B7280]";
  return (
    <div className={`rounded-[16px] p-5 md:p-7 ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-[#EDEBE6]"}`}>
      <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6">
        <span aria-hidden="true" className={`hidden md:block absolute left-0 right-0 top-[5px] h-px ${dark ? "bg-white/20" : "bg-[#111827]/15"}`} />
        {pts.map(([when, t, d], i) => (
          <div key={t} className="relative">
            <span className={`block size-2.5 rounded-full ${i === 3 ? "bg-[#F59E0B]" : dark ? "bg-white" : "bg-[#111827]"}`} />
            <p className={`m-0 mt-4 ${mono} text-[10.5px] uppercase tracking-[0.12em] ${sub}`}>{when}</p>
            <p className="m-0 mt-1 text-[16px] font-medium">{t}</p>
            <p className={`m-0 mt-1 text-[13px] ${sub}`}>{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// V7: three columns, connect (a wall of sources) → analyze (signals as chips) → generate (finished lists).
export function EngineColumns({ dark }: { dark: boolean }) {
  const col = `rounded-[14px] p-4 ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-white/70 ring-1 ring-[#111827]/5"}`;
  const sub = dark ? "text-white/60" : "text-[#6B7280]";
  return (
    <div className="grid gap-2 md:grid-cols-3">
      <div className={col}>
        <p className={`m-0 ${mono} text-[11px] ${sub}`}>1 · Connect</p>
        <p className="m-0 mt-2 text-[16px] font-medium">6 job systems, every day</p>
        <div className="mt-4 flex flex-wrap gap-2">{[...SYSTEMS, "supabase"].map((s) => <span key={s} className="grid place-items-center size-9 rounded-full bg-white ring-1 ring-[#E5E7EB]"><Logo n={s} /></span>)}</div>
      </div>
      <div className={col}>
        <p className={`m-0 ${mono} text-[11px] ${sub}`}>2 · Analyze</p>
        <p className="m-0 mt-2 text-[16px] font-medium">Signals, not keywords</p>
        <div className="mt-4 grid gap-2 text-[12px]">
          {["+197 roles this week · Clera", "Founding Account Executive · Perplexity", "41 open 30–90 days · Chainguard"].map((t, i) => <span key={t} className={`${card} w-fit px-2.5 py-1`}><span className={`${mono} mr-1.5 text-[10px] text-[#9CA3AF]`}>0{i + 1}</span>{t}</span>)}
        </div>
      </div>
      <div className={col}>
        <p className={`m-0 ${mono} text-[11px] ${sub}`}>3 · Generate</p>
        <p className="m-0 mt-2 text-[16px] font-medium">Lists agencies can use</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {["AI, ML, software · SF", "Data and AI · NYC", "Seed to Series B eng · SF", "Tech exec search · NYC"].map((t) => (
            <div key={t} className={`${card} p-2`}>
              <p className="m-0 text-[10.5px] font-medium">{t}</p>
              {[0, 1, 2].map((k) => <span key={k} className="mt-1 block h-1 rounded bg-[#E5E7EB]" style={{ width: `${90 - k * 20}%` }} />)}
            </div>
          ))}
        </div>
        <p className={`m-0 mt-2 text-[11.5px] ${sub}`}>~300 agencies reached out to</p>
      </div>
    </div>
  );
}

// V7's three columns, refined: one white panel split by hairlines, neutral colours, and every column ending in a real
// number. Lists column: real niches and sizes from outreach/v2-notes (agencies not named).
// Real company logos (site icons in public/logos/co); companies without one get their initial.
const CO_LOGO: Record<string, string> = { Perplexity: "perplexity", Mercor: "mercor", Chainguard: "chainguard", Tailscale: "tailscale", Cribl: "cribl" };
function Co({ name, s = 22 }: { name: string; s?: number }) {
  return CO_LOGO[name] ? (
    <img src={`/logos/co/${CO_LOGO[name]}.png`} alt="" width={s} height={s} className="shrink-0 rounded-[6px] bg-white ring-1 ring-black/5" style={{ width: s, height: s }} />
  ) : (
    <span className="grid shrink-0 place-items-center rounded-[6px] bg-[#111827] text-[11px] font-semibold text-white" style={{ width: s, height: s }}>{name[0]}</span>
  );
}
const PANEL_TONES = ["#EEE7DC", "#F3DFD1", "#E3EBDD"];
export function EngineColumnsPro() {
  const panel = "relative isolate overflow-hidden rounded-[22px] p-6 md:p-7 flex flex-col text-[#111827]";
  const grain = <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-40 mix-blend-multiply" style={{ backgroundImage: "var(--grain)", backgroundSize: "160px" }} />;
  const title = (t: string) => <p className="m-0 text-[20px] font-semibold tracking-[-0.02em] leading-tight">{t}</p>;
  const stat = (n: string, l: string) => (
    <div className="mt-auto pt-8">
      <p className="m-0 text-[34px] md:text-[40px] leading-none font-semibold tracking-[-0.05em] tabular-nums">{n}</p>
      <p className="m-0 mt-2 text-[13px] text-[#5F5A52]">{l}</p>
    </div>
  );
  const rows = (items: [string, string][]) => (
    <div className="mt-5 rounded-[14px] bg-white/85 ring-1 ring-black/[0.04] divide-y divide-[#EFEDE8]">
      {items.map(([co, sub]) => (
        <div key={co} className="flex items-center gap-3 px-3.5 py-2.5">
          <Co name={co} />
          <span className="min-w-0"><span className="block text-[13.5px] font-semibold leading-tight">{co}</span><span className="block truncate text-[12.5px] text-[#6B7280]">{sub}</span></span>
        </div>
      ))}
    </div>
  );
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className={panel} style={{ background: PANEL_TONES[0] }}>
        {grain}
        {title("Every career page, every day")}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {[...SYSTEMS, "supabase"].map((x) => <span key={x} className="grid size-10 place-items-center rounded-[11px] bg-white/85 ring-1 ring-black/[0.04]"><Logo n={x} s={18} /></span>)}
        </div>
        {stat(fmt(RUNS[5]), "open roles read in the Dec 1 run")}
      </div>
      <div className={panel} style={{ background: PANEL_TONES[1] }}>
        {grain}
        {title("Who just started hiring")}
        {rows([["Clera", "+197 roles this week"], ["Perplexity", "first “Founding” sales hire"], ["Chainguard", "41 roles open 30–90 days"]])}
        {stat("291", "companies flagged")}
      </div>
      <div className={panel} style={{ background: PANEL_TONES[2] }}>
        {grain}
        {title("A ranked list per agency")}
        {rows([["Reliable Robotics", "#1 for engineering, product and AI"], ["DataDome", "#1 for first sales and GTM"], ["Cribl", "#1 for senior engineering and ML"]])}
        {stat("~300", "agencies reached out to")}
      </div>
    </div>
  );
}

// The engine's raw outputs, laid out unevenly like real screenshots: one agency's list exactly as the CSV has it
// (outreach/v2-lists, the top 7 of 30 rows, agency not named), the real fetch log, and the real drafted message.
const SHEET = [
  ["Reliable Robotics", "29", "Sr. Mechanical Engineer", "SF", "2026-11-07", "75"],
  ["Mercor", "28", "Product Manager", "SF", "2026-11-11", "108"],
  ["Tailscale", "22", "Billing Engineer", "REMOTE", "2026-11-04", "87"],
  ["Chainguard", "20", "Commercial Sales Engineer- West", "REMOTE", "2026-11-19", "106"],
  ["SambaNova Systems", "19", "AI Performance Engineer Intern", "REMOTE", "2026-11-25", "90"],
  ["Cursor", "16", "Field Engineer, Life Sciences", "REMOTE", "2026-11-09", "87"],
  ["Writer", "16", "Staff security engineer, application security", "NY", "2026-11-03", "45"],
];
export function EngineRaw() {
  const cell = "border-r border-b border-[#E3E3E3] px-2 py-1.5 whitespace-nowrap";
  return (
    <div className="relative pb-10 md:pb-6 md:pr-[250px] lg:pr-[270px]">
      <div className="overflow-hidden rounded-[10px] bg-white text-[#111827] ring-1 ring-black/10 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2 border-b border-[#E3E3E3] bg-[#F8F8F8] px-3 py-2 text-[12px]">
          <span className="size-3 rounded-[3px] bg-[#0F9D58]" />
          <span className="font-medium">agency list · engineering, product and AI</span>
          <span className="text-[#9CA3AF]">· 30 rows · Nov 2026</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-[12px] tabular-nums">
            <thead>
              <tr className="bg-[#F8F8F8] text-[#6B7280]">
                <th className={`${cell} w-8 font-normal text-center`} />
                {["Company", "Matching roles (last 30 days)", "Example role", "Location", "Posted", "Total open roles"].map((h) => <th key={h} className={`${cell} text-left font-medium`}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {SHEET.map((r, i) => (
                <tr key={r[0]}>
                  <td className={`${cell} bg-[#F8F8F8] text-center text-[#9CA3AF]`}>{i + 2}</td>
                  {r.map((v, j) => <td key={j} className={`${cell} ${j === 1 || j === 5 ? "text-right" : ""} ${j === 2 ? "max-w-[200px] truncate" : ""}`}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="relative mt-3 md:absolute md:mt-0 md:right-0 md:top-[-18px] w-full md:w-[290px] lg:w-[300px] rotate-[1.5deg] rounded-[10px] bg-[#0B0D12] px-4 py-3 font-[family-name:var(--font-dm-mono)] text-[11.5px] leading-[1.75] text-[#D1D5DB] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.7)]">
        <p className="m-0 text-[#6B7280]">$ cat data/fetch.log</p>
        {[["6673", "6294", "328230"], ["6673", "6088", "292349"], ["6732", "6041", "296286"], ["6732", "6119", "293255"]].map(([c, ok, r]) => (
          <p key={r} className="m-0 whitespace-nowrap">companies {c} ok {ok} roles <span className="text-white">{r}</span></p>
        ))}
      </div>
      <div className="relative mt-3 md:absolute md:mt-0 md:right-6 md:bottom-[-34px] w-full md:w-[290px] lg:w-[300px] -rotate-[1deg] rounded-[14px] bg-white p-3.5 text-[#111827] ring-1 ring-black/10 shadow-[0_24px_50px_-26px_rgba(0,0,0,0.55)]">
        <p className="m-0 flex items-center gap-2 text-[12px] text-[#6B7280]"><Logo n="heyreach" s={16} />HeyReach · to the agency&apos;s founder</p>
        <p className="m-0 mt-2 text-[13px] leading-[1.55]">Hey {"{first}"}, saw {"{agency}"} focuses on engineering, product and AI hires. I pulled 30 companies opening those roles right now, like Reliable Robotics (29 open). Happy to send it if it&apos;s useful.</p>
      </div>
    </div>
  );
}

// The engine's three numbers, one layout per "cleaner numbers" reference on the moodboard. Same real data in each.
const NUMS = [
  { n: "293,255", l: "open roles read in the Dec 1 run", t: "Read", proof: "6 job systems, every day" },
  { n: "291", l: "companies flagged", t: "Flag", proof: "Clera: +197 roles this week → flagged" },
  { n: "~300", l: "agencies reached out to", t: "Reach", proof: "Notes led with a company, like Reliable Robotics, 29 open" },
];

// Cursor: flat warm-grey boxes, number top-left, caption bottom-left, nothing else.
export function NumsCursor() {
  return (
    <div className="grid gap-2 md:grid-cols-3 text-[#111827]">
      {NUMS.map((x) => (
        <div key={x.n} className="flex min-h-[170px] md:min-h-[220px] flex-col justify-between rounded-[6px] bg-[#EFEDE8] p-5">
          <p className="m-0 text-[36px] md:text-[44px] leading-none font-normal tracking-[-0.03em] tabular-nums">{x.n}</p>
          <p className="m-0 text-[13px] text-[#5F5A52]">{x.l}.</p>
        </div>
      ))}
    </div>
  );
}

// Ploy: white cards with a stage tag, one big number, a tiny line chart and one real "what it caught" line.
const SPARKS = [RUNS.map((r) => r / 330000), CLERA_WEEKS.map((v) => v / 197), [0.2, 0.35, 0.3, 0.55, 0.7, 1]];
export function NumsPloy() {
  return (
    <div className="grid gap-3 md:grid-cols-3 text-[#111827]">
      {NUMS.map((x, i) => {
        const pts = SPARKS[i].map((v, j, a) => `${(j / (a.length - 1)) * 100},${40 - v * 36}`).join(" ");
        return (
          <div key={x.n} className="rounded-[16px] bg-white p-5 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.45)] ring-1 ring-black/5">
            <span className="rounded-full bg-[#F3E8FF] px-2 py-0.5 text-[11px] font-medium text-[#6B21A8]">{x.t}</span>
            <div className="mt-3 flex items-end justify-between gap-3">
              <p className="m-0 text-[40px] md:text-[48px] leading-none font-bold tracking-[-0.05em] tabular-nums">{x.n}</p>
              <svg viewBox="0 0 100 42" className="h-10 w-24 shrink-0" preserveAspectRatio="none" aria-hidden="true"><polyline points={pts} fill="none" stroke="#C084FC" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
            </div>
            <p className="m-0 mt-1 text-[13px] text-[#6B7280]">{x.l}</p>
            <p className="m-0 mt-4 rounded-[10px] bg-[#F7F6F3] px-3 py-2.5 text-[12.5px] text-[#374151]">{x.proof}</p>
          </div>
        );
      })}
    </div>
  );
}

// Robot.com: a bento with one large title cell, three number cells and one dark cell with a dot graphic.
export function NumsRobot() {
  const cell = "rounded-[14px] bg-[#F8F5EF] p-5 flex flex-col justify-between min-h-[150px]";
  return (
    <div className="grid gap-2 md:grid-cols-4 md:grid-rows-2 text-[#111827]">
      <div className={`${cell} md:col-span-2 md:row-span-2`}><p className="m-0 text-[24px] md:text-[30px] leading-tight font-medium tracking-[-0.02em]">Already running<br />every day</p><p className="m-0 text-[13px] text-[#6B7280]">Dec 1, 2026 run</p></div>
      {NUMS.map((x) => (
        <div key={x.n} className={cell}><p className="m-0 text-[34px] md:text-[40px] leading-none font-medium tracking-[-0.04em] tabular-nums">{x.n}</p><p className="m-0 text-[12.5px] text-[#6B7280]">{x.l}</p></div>
      ))}
      <div className="rounded-[14px] bg-[#1B1B1B] grid place-items-center min-h-[150px]">
        <div className="grid grid-cols-8 gap-1.5">{Array.from({ length: 40 }, (_, j) => <span key={j} className="size-1.5 rounded-full bg-white" style={{ opacity: (j * 37) % 7 === 0 ? 1 : 0.35 }} />)}</div>
      </div>
    </div>
  );
}

// COLLINS: white cards, a huge light number at the top, a small title and one line of proof at the bottom.
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
const SIGNALS3 = [
  { sig: "Hiring velocity", co: "Clera", what: "+197 roles this week" },
  { sig: "A new team forming", co: "Perplexity", what: "first “Founding” sales hire" },
  { sig: "Roles open 30–90 days", co: "Chainguard", what: "41 roles still open" },
];
export function NumsCollins() {
  const card = "flex min-h-[200px] md:min-h-[250px] flex-col justify-between bg-white p-5 md:p-6";
  return (
    <div className="grid gap-2 md:grid-cols-[1fr_1.7fr_1fr] text-[#111827]">
      <div className={card}>
        <p className="m-0 text-[48px] md:text-[56px] leading-none font-light tracking-[-0.04em] tabular-nums">293,255</p>
        <div><p className="m-0 text-[13.5px] font-medium">Open roles read</p><p className="m-0 mt-1.5 text-[12.5px] leading-[1.5] text-[#6B7280]">From 6 job systems, in the Dec 1 run.</p></div>
      </div>
      <div className={card}>
        <div className="flex items-baseline justify-between gap-4">
          <p className="m-0 text-[48px] md:text-[56px] leading-none font-light tracking-[-0.04em] tabular-nums">291</p>
          <p className="m-0 text-right text-[13.5px] font-medium">companies flagged<br /><span className="font-normal text-[#6B7280]">by 3 signals</span></p>
        </div>
        <div className="mt-6">
          {SIGNALS3.map((x) => (
            <p key={x.sig} className="m-0 flex items-baseline justify-between gap-4 border-t border-[#EFEDE8] py-2.5 text-[13.5px]">
              <span>{x.sig}</span><span className="text-[#6B7280]">{x.co}</span>
            </p>
          ))}
        </div>
      </div>
      <div className={card}>
        <p className="m-0 text-[48px] md:text-[56px] leading-none font-light tracking-[-0.04em] tabular-nums">~300</p>
        <div><p className="m-0 text-[13.5px] font-medium">Agencies reached out to</p><p className="m-0 mt-1.5 text-[12.5px] leading-[1.5] text-[#6B7280]">Notes led with a company, like Reliable Robotics, 29 open.</p></div>
      </div>
    </div>
  );
}

// Mora: one strip split by hairlines, a tiny icon, the number and a grey caption.
export function NumsMora() {
  const icons = ["M4 6h16M4 12h16M4 18h10", "M12 3v18M5 10l7-7 7 7", "M4 12h12M12 6l6 6-6 6"];
  return (
    <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E1DA] border-y border-[#E5E1DA] text-[#111827]">
      {NUMS.map((x, i) => (
        <div key={x.n} className="px-5 py-6">
          <svg viewBox="0 0 24 24" className="size-4 text-[#6B7280]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d={icons[i]} /></svg>
          <p className="m-0 mt-5 text-[26px] md:text-[30px] leading-none font-medium tracking-[-0.03em] tabular-nums">{x.n}</p>
          <p className="m-0 mt-2 text-[13px] text-[#6B7280]">{x.l}</p>
        </div>
      ))}
    </div>
  );
}

// V7: a thin rule, a small "In numbers" label on the left, three small labelled numbers.
export function NumsV7() {
  return (
    <div className="border-t border-[#E5E1DA] pt-6 grid gap-6 md:grid-cols-[140px_1fr_1fr_1fr] text-[#111827]">
      <p className="m-0 flex items-center gap-2 text-[12px] text-[#6B7280]"><span className="size-1.5 rounded-full bg-[#111827]" />In numbers</p>
      {NUMS.map((x) => (
        <div key={x.n}><p className="m-0 text-[12px] text-[#9CA3AF]">{cap(x.l)}</p><p className="m-0 mt-2 text-[28px] md:text-[32px] leading-none tabular-nums">{x.n}</p></div>
      ))}
    </div>
  );
}

// Apollo: white cards with an icon, a title, a rule, then the number and a small logo as the proof.
export function NumsApollo() {
  const titles = ["Read every career page", "Spot who just started hiring", "Send each agency its list"];
  const proofLogo = ["greenhouse", "", "heyreach"];
  return (
    <div className="grid gap-3 md:grid-cols-3 text-[#111827]">
      {NUMS.map((x, i) => (
        <div key={x.n} className="rounded-[14px] bg-white p-5 ring-1 ring-black/5">
          <span className="grid size-8 place-items-center rounded-full bg-[#FCE7F3] text-[#BE185D] text-[13px]">{["◎", "✦", "➝"][i]}</span>
          <p className="m-0 mt-4 text-[18px] leading-snug">{titles[i]}</p>
          <div className="mt-5 border-t border-[#EDEBE6] pt-4 flex items-end justify-between gap-3">
            <div><p className="m-0 text-[24px] leading-none tabular-nums">{x.n}</p><p className="m-0 mt-1.5 text-[12px] text-[#6B7280]">{x.l}</p></div>
            {proofLogo[i] ? <Logo n={proofLogo[i]} s={20} /> : <Co name="Clera" s={20} />}
          </div>
        </div>
      ))}
    </div>
  );
}

// Spade: square cards with corner ticks, a mono "STAT" label and caption up top, the number alone at the bottom.
export function NumsSpade() {
  const tick = "absolute size-2 border-[#111827]";
  return (
    <div className="grid gap-2 md:grid-cols-3 text-[#111827]">
      {NUMS.map((x) => (
        <div key={x.n} className="relative flex min-h-[180px] md:min-h-[210px] flex-col justify-between bg-white/70 p-5">
          <span className={`${tick} left-0 top-0 border-l-2 border-t-2`} /><span className={`${tick} right-0 top-0 border-r-2 border-t-2`} /><span className={`${tick} left-0 bottom-0 border-l-2 border-b-2`} /><span className={`${tick} right-0 bottom-0 border-r-2 border-b-2`} />
          <p className={`m-0 ${mono} text-[10.5px] uppercase tracking-[0.1em] text-[#6B7280] leading-[1.6]`}><span className="text-[#65A30D]">▸</span> STAT<br />{x.l}</p>
          <p className="m-0 text-[40px] md:text-[48px] leading-none font-light tracking-[-0.04em] tabular-nums">{x.n}</p>
        </div>
      ))}
    </div>
  );
}

// Air: huge condensed numbers on solid blocks, cropped, with a caption tag on the edge.
export function NumsAir() {
  const tones = ["#FF4F1F", "#1F5BFF", "#111827"];
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {NUMS.map((x, i) => (
        <div key={x.n} className={`relative ${i === 1 ? "md:mt-10" : ""}`}>
          <div className="overflow-hidden px-3 pt-2" style={{ background: tones[i] }}>
            <p className="m-0 -mb-[0.18em] text-[64px] md:text-[80px] leading-none font-black tracking-[-0.06em] text-white tabular-nums">{x.n}</p>
          </div>
          <span className="inline-block bg-[#E8E2D8] px-2 py-1 text-[14px] text-[#111827]">{x.l}</span>
        </div>
      ))}
    </div>
  );
}

// Speakeasy: big light numbers in one row, tiny colour ticks between them, captions under.
export function NumsSpeakeasy() {
  const ticks = ["#F97316", "#A855F7"];
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-6 md:gap-10 text-[#111827]">
      {NUMS.map((x, i) => (
        <div key={x.n} className="flex items-center gap-10">
          <div className="text-center"><p className="m-0 text-[48px] md:text-[64px] leading-none font-extralight tracking-[-0.04em] tabular-nums">{x.n}</p><p className="m-0 mt-2 text-[12px] text-[#6B7280]">{x.l}</p></div>
          {i < 2 && <span aria-hidden="true" className="hidden md:block h-10 w-[3px] rounded-full" style={{ background: `linear-gradient(${ticks[i]}, transparent)` }} />}
        </div>
      ))}
    </div>
  );
}

// Duna: one quiet inline row with thin dividers.
export function NumsDuna() {
  return (
    <div className="flex flex-wrap gap-y-4 text-[#111827]">
      {NUMS.map((x, i) => (
        <div key={x.n} className={`pr-8 mr-8 ${i < 2 ? "md:border-r border-[#E5E1DA]" : ""}`}>
          <p className="m-0 text-[26px] leading-none tracking-[-0.02em] tabular-nums">{x.n}</p>
          <p className="m-0 mt-2 text-[12.5px] text-[#9CA3AF]">{cap(x.l)}</p>
        </div>
      ))}
    </div>
  );
}

// Klarna: a solid colour band with a bold title and the numbers in one line.
export function NumsKlarna() {
  return (
    <div className="rounded-[4px] bg-[#C9B1D6] px-6 py-8 md:px-10 md:py-10 text-[#1A0F24]">
      <p className="m-0 text-[24px] md:text-[30px] font-black tracking-[-0.03em]">The numbers, from one run</p>
      <div className="mt-6 grid grid-cols-3 gap-4 md:max-w-[640px]">
        {NUMS.map((x) => <div key={x.n}><p className="m-0 text-[24px] md:text-[30px] font-black leading-none tracking-[-0.03em] tabular-nums">{x.n}</p><p className="m-0 mt-1.5 text-[12px]">{x.l}</p></div>)}
      </div>
    </div>
  );
}

// Twingate: dark cards with thin light numbers and a small pill.
export function NumsTwingate() {
  return (
    <div className="rounded-[18px] bg-[#161618] p-4 md:p-8 grid gap-3 md:grid-cols-3">
      {NUMS.map((x) => (
        <div key={x.n} className="rounded-[10px] border border-white/10 p-5 text-white">
          <p className="m-0 text-[40px] md:text-[48px] leading-none font-extralight tracking-[-0.04em] tabular-nums">{x.n}</p>
          <p className="m-0 mt-3 text-[13px] text-white/70">{x.l}</p>
          <span className="mt-5 inline-block rounded-[6px] bg-white/10 px-2.5 py-1 text-[12px] text-white/80">{x.t} ›</span>
        </div>
      ))}
    </div>
  );
}
