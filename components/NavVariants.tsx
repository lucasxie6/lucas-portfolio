import Image from "next/image";
import Link from "next/link";
import { HomeLink } from "@/components/HomePath";
import { EMAIL } from "@/components/records";
import { Sw } from "@/components/Switch";
import MenuNav from "@/components/MenuNav";

// Homepage nav, with the design-loop switcher options (see Switch.tsx).

const LINKS = [
  { href: "#work", label: "Work", dot: "#F26B3A" },
  { href: "/about", label: "About", dot: "#F2D43A" },
  { href: "/v2", label: "Archive", dot: "#E58FC6" },
];
const RESUME = { href: "/resume.pdf", label: "Resume", dot: "#5FB25A" };

function Face({ size = "size-9" }: { size?: string }) {
  return (
    <HomeLink aria-label="lucas xie, home" className="shrink-0 rounded-full ring-1 ring-[#E5E7EB] hover:ring-[#C9CDD4] transition-shadow">
      <Image src="/lucas-face-bright.jpg" alt="" width={256} height={256} className={`${size} rounded-full object-cover`} priority />
    </HomeLink>
  );
}

const pill = "rounded-full px-3.5 md:px-4 py-2 font-medium transition-colors";
const shell = "max-w-[1240px] mx-auto px-5 md:px-8 pt-4 text-[14px] whitespace-nowrap";

function Before() {
  return (
    <div className={`${shell} flex items-center justify-between gap-3`}>
      <nav aria-label="Primary" className="flex items-center gap-4 md:gap-7">
        <Face />
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:inline " : ""}${i === 0 ? "text-[#111827]" : "text-[#4B5563] hover:text-[#111827]"} transition-colors -my-2 py-2`}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <a href={RESUME.href} target="_blank" rel="noopener" className={`${pill} border border-[#E5E7EB] bg-white hover:bg-[#F7F7F5]`}>Resume</a>
        <a href={EMAIL} className={`${pill} bg-[#E4F57A] hover:bg-[#D9EE5C]`}>Say hi ↗</a>
      </div>
    </div>
  );
}

// mymind: one floating white pill, name on the left, links with coloured dots, arrow link at the end.
function Mymind() {
  return (
    <div className={`${shell} flex justify-center`}>
      <nav aria-label="Primary" className="flex items-center gap-5 md:gap-8 rounded-full bg-white pl-1.5 pr-5 py-1.5 shadow-[0_4px_24px_rgba(17,24,39,0.10)] ring-1 ring-black/5">
        <span className="flex items-center gap-2"><Face size="size-8" /><span className="hidden md:inline text-[#6B7280] font-medium">lucas xie</span></span>
        {[...LINKS, RESUME].map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:flex" : "flex"} items-center gap-2 text-[#111827] hover:text-[#F26B3A] transition-colors`}>
            <span className="size-1.5 rounded-full" style={{ background: l.dot }} />{l.label}
          </Link>
        ))}
        <a href={EMAIL} className="flex items-center gap-1.5 text-[#111827] hover:text-[#F26B3A] transition-colors">→ Say hi</a>
      </nav>
    </div>
  );
}

// T1 Energy: everything in one grey frosted pill, the action as a bright chip at its end.
function T1() {
  return (
    <div className={`${shell} flex items-center justify-between gap-3`}>
      <Face />
      <nav aria-label="Primary" className="flex items-center gap-1 rounded-full bg-[#E9EAEC]/80 backdrop-blur p-1">
        {[...LINKS, RESUME].map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:block " : ""}px-3 md:px-4 py-1.5 rounded-full text-[#374151] hover:text-[#111827]`}>{l.label}</Link>
        ))}
        <a href={EMAIL} className="px-3 md:px-4 py-1.5 rounded-full bg-[#E4F57A] font-medium shadow-sm">Say hi</a>
      </nav>
    </div>
  );
}

// Deel: segmented track, the current page is a raised white pill.
function Deel() {
  return (
    <div className={`${shell} flex items-center justify-between gap-3`}>
      <Face />
      <nav aria-label="Primary" className="flex items-center gap-1 rounded-full bg-[#F1F1F4] p-1">
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:block " : ""}px-3 md:px-4 py-1.5 rounded-full ${i === 0 ? "bg-white text-[#111827] font-medium shadow-[0_1px_3px_rgba(17,24,39,0.12)]" : "text-[#6B7280] hover:text-[#111827]"}`}>{l.label}</Link>
        ))}
      </nav>
      <a href={EMAIL} className={`${pill} bg-[#111827] text-white hover:bg-black`}>Say hi ↗</a>
    </div>
  );
}

// Hashnode: a sticky, frosted floating bar narrower than the page.
function Hashnode() {
  return (
    <div className="sticky top-3 z-40 px-4 pt-4 text-[14px] whitespace-nowrap">
      <nav aria-label="Primary" className="max-w-[920px] mx-auto flex items-center justify-between gap-3 rounded-full bg-white/75 backdrop-blur-md pl-1.5 pr-1.5 py-1.5 ring-1 ring-black/5 shadow-[0_6px_24px_rgba(17,24,39,0.08)]">
        <Face size="size-8" />
        <div className="flex items-center gap-4 md:gap-7">
          {[...LINKS, RESUME].map((l, i) => (
            <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:inline " : ""}text-[#4B5563] hover:text-[#111827]`}>{l.label}</Link>
          ))}
        </div>
        <a href={EMAIL} className="rounded-full px-4 py-1.5 bg-white ring-1 ring-black/10 font-medium hover:bg-[#F7F7F5]">Say hi</a>
      </nav>
    </div>
  );
}

// MOUTHWASH: a slim dark segmented control in the corner, mono caps; CV and Say hi as a matching control on the right.
function Mouthwash() {
  const seg = "h-7 flex items-center rounded-full px-3 transition-colors";
  return (
    <div className={`${shell} flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.1em]`}>
      <nav aria-label="Primary" className="flex items-center gap-0.5 rounded-full bg-[#0F1420] p-[3px] shadow-[0_6px_20px_-12px_rgba(15,20,32,0.6)]">
        <Face size="size-7" />
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:flex " : ""}${seg} ${i === 0 ? "bg-white/[0.12] text-white" : "text-white/55 hover:text-white"}`}>{l.label}</Link>
        ))}
      </nav>
      <div className="flex items-center gap-0.5 rounded-full bg-[#0F1420] p-[3px] shadow-[0_6px_20px_-12px_rgba(15,20,32,0.6)]">
        <a href={RESUME.href} target="_blank" rel="noopener" className={`${seg} text-white/55 hover:text-white`}>CV</a>
        <a href={EMAIL} className={`${seg} bg-[#E4F57A] text-[#0F1420] hover:bg-[#D9EE5C]`}>Say hi</a>
      </div>
    </div>
  );
}

// Open: near-black track, white active pill, centred.
function Open() {
  return (
    <div className={`${shell} flex items-center justify-between gap-3`}>
      <Face />
      <nav aria-label="Primary" className="flex items-center gap-1 rounded-full bg-[#111111] p-1">
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:block " : ""}px-3.5 md:px-4 py-1.5 rounded-full ${i === 0 ? "bg-white text-black font-medium" : "text-[#D1D5DB] hover:text-white"}`}>{l.label}</Link>
        ))}
      </nav>
      <a href={EMAIL} className={`${pill} bg-[#E4F57A] hover:bg-[#D9EE5C]`}>Say hi ↗</a>
    </div>
  );
}

// Garden: links tucked in a small bordered tab top left, the one action alone in the top-right corner.
function Garden() {
  return (
    <div className={`${shell} flex items-start justify-between gap-3`}>
      <nav aria-label="Primary" className="flex items-center gap-3 md:gap-5 rounded-2xl rounded-tl-[22px] border border-[#E5E7EB] bg-white pl-1.5 pr-4 py-1.5">
        <Face />
        {[...LINKS, RESUME].map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:inline " : ""}text-[#111827] hover:underline underline-offset-4`}>{l.label}</Link>
        ))}
      </nav>
      <a href={EMAIL} className="rounded-xl px-4 py-2.5 bg-[#E4F57A] font-medium hover:bg-[#D9EE5C]">Say hi</a>
    </div>
  );
}

// Zellerfeld: no bar, every control is its own loose pill in the two corners.
function Zellerfeld() {
  const loose = "rounded-full bg-[#F1F1F4] hover:bg-[#E5E7EB] px-3.5 py-2 transition-colors";
  return (
    <div className={`${shell} flex items-center justify-between gap-2`}>
      <nav aria-label="Primary" className="flex items-center gap-1.5">
        <Face />
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:block " : ""}${loose}`}>{l.label}</Link>
        ))}
      </nav>
      <div className="flex items-center gap-1.5">
        <a href={RESUME.href} target="_blank" rel="noopener" className={`${loose} hidden sm:block`}>Resume</a>
        <a href={EMAIL} className="rounded-full bg-[#E4F57A] hover:bg-[#D9EE5C] px-3.5 py-2 font-medium">Say hi</a>
      </div>
    </div>
  );
}

// Matched to the rest of the page: the grainy light blue of the cards and stat tiles, blue #2C4FB8, navy #1E3A8A.
const BLUE = "#2C4FB8", NAVY = "#1E3A8A";

// Zellerfeld's loose pills, each one a grainy blue tile; the current page and Say hi go solid.
function LooseBlue() {
  const loose = "grain-blue rounded-full px-3.5 py-2 text-[#1E3A8A] hover:brightness-[0.98] transition";
  return (
    <div className={`${shell} flex items-center justify-between gap-2`}>
      <nav aria-label="Primary" className="flex items-center gap-1.5">
        <Face />
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:block " : ""}${i === 0 ? "rounded-full px-3.5 py-2 text-white" : loose}`} style={i === 0 ? { background: BLUE } : undefined}>{l.label}</Link>
        ))}
      </nav>
      <div className="flex items-center gap-1.5">
        <a href={RESUME.href} target="_blank" rel="noopener" className={`${loose} hidden sm:block`}>Resume</a>
        <a href={EMAIL} className="rounded-full px-3.5 py-2 font-medium text-white" style={{ background: NAVY }}>Say hi ↗</a>
      </div>
    </div>
  );
}

// One grainy blue bar holding everything, like the stat tiles stretched into a nav.
function BarBlue() {
  return (
    <div className={`${shell} flex items-center justify-between gap-3`}>
      <nav aria-label="Primary" className="grain-blue flex items-center gap-1 rounded-full p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)]">
        <Face size="size-8" />
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:block " : ""}px-3 md:px-3.5 py-1.5 rounded-full ${i === 0 ? "bg-white text-[#1E3A8A] font-medium shadow-[0_1px_3px_rgba(30,58,138,0.12)]" : "text-[#4B5B7C] hover:text-[#1E3A8A]"}`}>{l.label}</Link>
        ))}
      </nav>
      <div className="grain-blue flex items-center gap-1 rounded-full p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)]">
        <a href={RESUME.href} target="_blank" rel="noopener" className="px-3 md:px-3.5 py-1.5 rounded-full text-[#4B5B7C] hover:text-[#1E3A8A]">Resume</a>
        <a href={EMAIL} className="px-3 md:px-3.5 py-1.5 rounded-full font-medium text-white" style={{ background: BLUE }}>Say hi</a>
      </div>
    </div>
  );
}

// White pills with a thin blue edge, the current page tinted blue; quieter than the cards.
function RingBlue() {
  const pillCls = "rounded-full px-3.5 py-2 bg-white ring-1 ring-[#E3EBFB] text-[#374151] hover:text-[#1E3A8A] hover:ring-[#C9D8FA] transition";
  return (
    <div className={`${shell} flex items-center justify-between gap-2`}>
      <nav aria-label="Primary" className="flex items-center gap-1.5">
        <Face />
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:block " : ""}${i === 0 ? "rounded-full px-3.5 py-2 bg-[#E6EEFF] ring-1 ring-[#C9D8FA] text-[#2C4FB8] font-medium" : pillCls}`}>{l.label}</Link>
        ))}
      </nav>
      <div className="flex items-center gap-1.5">
        <a href={RESUME.href} target="_blank" rel="noopener" className={`${pillCls} hidden sm:block`}>Resume</a>
        <a href={EMAIL} className="rounded-full px-3.5 py-2 font-medium text-white" style={{ background: BLUE }}>Say hi ↗</a>
      </div>
    </div>
  );
}

// Barely there: plain text links (the current one blue with a dot), and only Say hi as a grainy blue pill.
function QuietBlue() {
  return (
    <div className={`${shell} flex items-center justify-between gap-3`}>
      <nav aria-label="Primary" className="flex items-center gap-4 md:gap-6">
        <Face />
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:flex " : "flex "}items-center gap-1.5 -my-2 py-2 ${i === 0 ? "text-[#2C4FB8] font-medium" : "text-[#6B7280] hover:text-[#1E3A8A]"}`}>
            {i === 0 && <span className="size-1.5 rounded-full bg-[#2C4FB8]" />}{l.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <a href={RESUME.href} target="_blank" rel="noopener" className="hidden sm:inline text-[#6B7280] hover:text-[#1E3A8A]">Resume</a>
        <a href={EMAIL} className="grain-blue rounded-full px-4 py-2 font-medium text-[#1E3A8A] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)]">Say hi ↗</a>
      </div>
    </div>
  );
}

// The MOUTHWASH control you picked, recoloured navy, with a light blue Say hi.
function MouthwashNavy() {
  const seg = "h-7 flex items-center rounded-full px-3 transition-colors";
  const track = "flex items-center gap-0.5 rounded-full p-[3px] shadow-[0_6px_20px_-12px_rgba(30,58,138,0.6)]";
  return (
    <div className={`${shell} flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.1em]`}>
      <nav aria-label="Primary" className={track} style={{ background: NAVY }}>
        <Face size="size-7" />
        {LINKS.map((l, i) => (
          <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:flex " : ""}${seg} ${i === 0 ? "bg-white/[0.16] text-white" : "text-white/60 hover:text-white"}`}>{l.label}</Link>
        ))}
      </nav>
      <div className={track} style={{ background: NAVY }}>
        <a href={RESUME.href} target="_blank" rel="noopener" className={`${seg} text-white/60 hover:text-white`}>CV</a>
        <a href={EMAIL} className={`${seg} bg-[#DCE7FF] text-[#1E3A8A] hover:bg-white`}>Say hi</a>
      </div>
    </div>
  );
}

// From real sites' headers (board row "More: headers from real sites").
const LINKEDIN = "https://www.linkedin.com/in/lucas-xie-630238244";

// Cosmos: name centred in caps, small links left, one black pill right.
function CosmosNav() {
  return (
    <div className={`${shell} grid grid-cols-[1fr_auto_1fr] items-center gap-3`}>
      <nav aria-label="Primary" className="flex items-center gap-3 md:gap-5 text-[13px] text-[#6B7280]">
        <Face size="size-7" />
        {LINKS.map((l, i) => <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden md:inline " : ""}${i === 0 ? "text-[#111827]" : "hover:text-[#111827]"}`}>{l.label}</Link>)}
      </nav>
      <Link href="/" className="text-[15px] md:text-[17px] font-semibold tracking-[0.12em] text-[#111827]">LUCAS XIE</Link>
      <div className="flex items-center justify-end gap-3 md:gap-4 text-[13px]">
        <a href={RESUME.href} target="_blank" rel="noopener" className="hidden sm:inline text-[#6B7280] hover:text-[#111827]">Resume</a>
        <a href={EMAIL} className="rounded-full bg-[#111827] text-white px-4 py-2 font-medium">Say hi</a>
      </div>
    </div>
  );
}

// Ramp: plain links, then a text link, a lime pill and a black pill side by side.
function RampNav() {
  return (
    <div className={`${shell} flex items-center justify-between gap-3`}>
      <nav aria-label="Primary" className="flex items-center gap-4 md:gap-6 text-[#111827]">
        <Face size="size-8" />
        {LINKS.map((l, i) => <Link key={l.href} href={l.href} className={i === 2 ? "hidden sm:inline" : ""}>{l.label}</Link>)}
      </nav>
      <div className="flex items-center gap-2 md:gap-3">
        <a href={LINKEDIN} target="_blank" rel="noopener" className="hidden md:inline text-[#111827] mr-1">LinkedIn</a>
        <a href={RESUME.href} target="_blank" rel="noopener" className="rounded-[8px] px-3.5 py-2 bg-[#E4F57A] font-medium hover:bg-[#D9EE5C]">Resume</a>
        <a href={EMAIL} className="rounded-[8px] px-3.5 py-2 bg-[#111827] text-white font-medium">Say hi</a>
      </div>
    </div>
  );
}

// Cal.com: the whole nav in one rounded box with a faint border, inset from the edges.
function CalNav() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-6 pt-4 text-[14px] whitespace-nowrap">
      <div className="flex items-center justify-between gap-3 rounded-[16px] bg-white border border-[#E6ECF9] pl-3 pr-2 py-2 shadow-[0_1px_2px_rgba(30,58,138,0.05)]">
        <nav aria-label="Primary" className="flex items-center gap-4 md:gap-6">
          <Link href="/" className="font-semibold tracking-[-0.02em] text-[#111827]">lucas xie</Link>
          {LINKS.map((l, i) => <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:inline " : ""}text-[#4B5563] hover:text-[#111827]`}>{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={EMAIL} className="hidden sm:flex items-center gap-2 text-[#4B5563] hover:text-[#111827]"><Image src="/lucas-face-bright.jpg" alt="" width={256} height={256} className="size-6 rounded-full object-cover" />Say hi</a>
          <a href={RESUME.href} target="_blank" rel="noopener" className="rounded-[10px] px-3.5 py-1.5 bg-[#F3F4F6] text-[#111827] font-medium">Resume</a>
        </div>
      </div>
    </div>
  );
}

// Raycast: a floating bar with a thin border, links in the middle, one small button right.
function RaycastNav() {
  return (
    <div className="px-4 pt-4 text-[14px] whitespace-nowrap">
      <div className="max-w-[980px] mx-auto grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[14px] border border-[#E5E7EB] bg-white/80 backdrop-blur px-3 py-2">
        <Link href="/" className="flex items-center gap-2 font-medium text-[#111827]"><Image src="/lucas-face-bright.jpg" alt="" width={256} height={256} className="size-6 rounded-full object-cover" /><span className="hidden sm:inline">lucas xie</span></Link>
        <nav aria-label="Primary" className="flex items-center gap-4 md:gap-7 text-[13px] text-[#6B7280]">
          {[...LINKS, RESUME].map((l, i) => <Link key={l.href} href={l.href} className={`${i >= 2 ? "hidden sm:inline " : ""}hover:text-[#111827]`}>{l.label}</Link>)}
        </nav>
        <div className="flex justify-end"><a href={EMAIL} className="rounded-[8px] px-3 py-1.5 bg-[#111827] text-white text-[13px] font-medium">Say hi</a></div>
      </div>
    </div>
  );
}

// Sharif Shameem: a newspaper masthead, name centred in serif, sections spread under a rule.
function MastheadNav() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-6 pt-6 whitespace-nowrap">
      <Link href="/" className="block text-center font-[family-name:var(--font-instrument)] text-[28px] md:text-[34px] leading-none text-[#111827]">Lucas Xie</Link>
      <nav aria-label="Primary" className="mt-4 grid grid-cols-4 md:grid-cols-5 border-y border-[#E5E7EB] text-center text-[13px] md:text-[14px] text-[#374151]">
        {[...LINKS, RESUME].map((l, i) => <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden md:block " : ""}py-2.5 hover:text-[#111827] hover:bg-[#F7F8FA]`}>{l.label}</Link>)}
        <a href={EMAIL} className="py-2.5 text-[#2C4FB8] hover:bg-[#F2F6FF]">Say hi</a>
      </nav>
    </div>
  );
}

// Maggie Appleton: a mark on the left, only three small links on the right.
function MaggieNav() {
  return (
    <div className={`${shell} flex items-center justify-between gap-3`}>
      <Face size="size-10" />
      <nav aria-label="Primary" className="flex items-center gap-5 md:gap-7 text-[14px] text-[#374151]">
        <Link href="/about" className="hover:text-[#111827]">About</Link>
        <Link href="/archive" className="hover:text-[#111827]">Other work</Link>
        <a href={EMAIL} className="rounded-full bg-[#111827] px-4 py-2 font-medium text-white hover:bg-black transition-colors">Say hi</a>
      </nav>
    </div>
  );
}

// Anthony Hobday: no bar at all, a name and one mono line with the links inline.
function HobdayNav() {
  const u = "underline underline-offset-[3px] decoration-[#C9CDD4] hover:decoration-[#111827]";
  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-6 pt-6 font-[family-name:var(--font-dm-mono)] text-[12.5px] text-[#374151]">
      <nav aria-label="Primary">
        <Link href="/" className="text-[#111827]">Lucas Xie</Link>
        <p className="m-0 mt-1.5">gtm engineer and designer. <a href={RESUME.href} target="_blank" rel="noopener" className={u}>Resume</a>, <a href={EMAIL} className={u}>Email</a>, <a href={LINKEDIN} target="_blank" rel="noopener" className={u}>LinkedIn</a>, <Link href="/v2" className={u}>Archive</Link></p>
      </nav>
    </div>
  );
}

// Karri Saarinen: one tiny centred row, face and name, then a few small links.
function KarriNav() {
  return (
    <nav aria-label="Primary" className="max-w-[1240px] mx-auto px-4 pt-5 flex items-center justify-center gap-4 md:gap-6 text-[13px] text-[#6B7280] whitespace-nowrap">
      <Link href="/" className="flex items-center gap-2 text-[#111827]"><Image src="/lucas-face-bright.jpg" alt="" width={256} height={256} className="size-6 rounded-full object-cover" />Lucas Xie</Link>
      <Link href="/about" className="hover:text-[#111827]">About</Link>
      <a href={RESUME.href} target="_blank" rel="noopener" className="hover:text-[#111827]">Resume</a>
      <a href={EMAIL} className="hover:text-[#111827]">Say hi</a>
    </nav>
  );
}

// rauno.me: the nav as a small object, a pill of tick marks with the links sitting between them.
function TicksNav() {
  const ticks = (n: number) => <span aria-hidden="true" className="flex items-center gap-[3px]">{Array.from({ length: n }, (_, i) => <span key={i} className="block w-px h-2.5 bg-[#C4C9D2]" />)}</span>;
  return (
    <div className="pt-4 flex justify-center text-[12px] whitespace-nowrap">
      <nav aria-label="Primary" className="flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-white pl-1 pr-3.5 py-1">
        <Face size="size-6" />
        {ticks(4)}
        {[...LINKS, RESUME].map((l, i) => (
          <span key={l.href} className={`${i === 2 ? "hidden sm:flex" : "flex"} items-center gap-2.5`}>
            <Link href={l.href} className={i === 0 ? "text-[#111827] font-medium" : "text-[#6B7280] hover:text-[#111827]"}>{l.label}</Link>
            {ticks(4)}
          </span>
        ))}
        <a href={EMAIL} className="text-[#2C4FB8] font-medium">Say hi</a>
      </nav>
    </div>
  );
}

// PostHog: a little desktop menu bar across the top.
function MenuBarNav() {
  return (
    <div className="border-b border-[#E5E7EB] bg-[#F4F5F7] text-[12.5px] whitespace-nowrap">
      <div className="max-w-[1240px] mx-auto px-3 md:px-4 h-8 flex items-center justify-between gap-3">
        <nav aria-label="Primary" className="flex items-center gap-4 md:gap-5 text-[#111827]">
          <Face size="size-5" />
          <Link href="/" className="font-semibold">Lucas Xie</Link>
          {[...LINKS, RESUME].map((l, i) => <Link key={l.href} href={l.href} className={`${i >= 2 ? "hidden sm:inline " : ""}hover:text-[#2C4FB8]`}>{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3 text-[#4B5563]">
          <span className="hidden md:inline">Kingston, ON</span>
          <a href={EMAIL} className="rounded-[5px] bg-white border border-[#E5E7EB] px-2 py-0.5 text-[#111827]">Say hi</a>
        </div>
      </div>
    </div>
  );
}

// Embossed buttons (.tx-emb): soft raised pills on a light grey strip, pressed in when clicked.
function EmbossNav() {
  const emb = "tx-emb rounded-full px-4 py-2 text-[#374151]";
  return (
    <div className="bg-[#EEEEEC]">
      <div className={`${shell} pb-4 flex items-center justify-between gap-2`}>
        <nav aria-label="Primary" className="flex items-center gap-2 md:gap-3">
          <Face />
          {LINKS.map((l, i) => <Link key={l.href} href={l.href} className={`${i === 2 ? "hidden sm:block " : ""}${emb} ${i === 0 ? "!text-[#111827] font-medium" : ""}`}>{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={RESUME.href} target="_blank" rel="noopener" className={`${emb} hidden sm:block`}>Resume</a>
          <a href={EMAIL} className={`${emb} !text-[#2C4FB8] font-medium`}>Say hi ↗</a>
        </div>
      </div>
    </div>
  );
}

const VARIANTS = [
  { key: "z", label: "Picked: photo, Say hi, Menu dropdown", C: MenuNav },
  { key: "a", label: "Before", C: Before },
  { key: "b", label: "mymind: floating pill, coloured dots", C: Mymind },
  { key: "c", label: "T1 Energy: one grey pill, chip at the end", C: T1 },
  { key: "d", label: "Deel: segmented, white active pill", C: Deel },
  { key: "e", label: "Hashnode: sticky frosted bar", C: Hashnode },
  { key: "f", label: "MOUTHWASH: tiny dark control, mono", C: Mouthwash },
  { key: "g", label: "Open: black track, white active", C: Open },
  { key: "h", label: "Garden: corner tab + lone button", C: Garden },
  { key: "i", label: "Zellerfeld: loose pills, no bar", C: Zellerfeld },
  { key: "j", label: "Matched: loose grainy blue pills", C: LooseBlue },
  { key: "k", label: "Matched: one grainy blue bar", C: BarBlue },
  { key: "l", label: "Matched: white pills, blue edge", C: RingBlue },
  { key: "m", label: "Matched: quiet links, grainy Say hi", C: QuietBlue },
  { key: "n", label: "Matched: MOUTHWASH in navy", C: MouthwashNavy },
  { key: "o", label: "Cosmos: name centred in caps", C: CosmosNav },
  { key: "p", label: "Ramp: lime + black buttons", C: RampNav },
  { key: "q", label: "Cal.com: nav in a rounded box", C: CalNav },
  { key: "r", label: "Raycast: floating bordered bar", C: RaycastNav },
  { key: "s", label: "Sharif: serif masthead", C: MastheadNav },
  { key: "t", label: "Maggie Appleton: three tiny links", C: MaggieNav },
  { key: "u", label: "Anthony Hobday: no bar, mono line", C: HobdayNav },
  { key: "v", label: "Karri Saarinen: tiny centred row", C: KarriNav },
  { key: "w", label: "rauno.me: pill of tick marks", C: TicksNav },
  { key: "x", label: "PostHog: desktop menu bar", C: MenuBarNav },
  { key: "y", label: "Texture: embossed buttons", C: EmbossNav },
];

export const NAV_SPEC = {
  id: "nav", label: "Nav", target: "header", round: 28, def: "z",
  options: VARIANTS.map(({ key, label }) => ({ key, label })),
};

export default function NavVariants() {
  return <header className="contents"><Sw id="nav" def="z" v={Object.fromEntries(VARIANTS.map(({ key, C }) => [key, <C key={key} />]))} /></header>;
}

// The chosen homepage nav (Maggie Appleton style), for the other pages: case studies and About.
export function SiteNav() {
  return <header><MaggieNav /></header>;
}
