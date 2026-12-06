"use client";

import { useEffect, useRef, useState } from "react";

export type WalkSlide = { src: string; title: string; caption: string; where: string; tab?: string };

const INK = "#111827";
const MUTED = "#6B7280";

// A browser window over the real pages: a tab per page, and the whole page scrolls inside the window like the live
// site. Arrow keys switch tabs.
export default function Walkthrough({ slides, tint, note, full }: { slides: WalkSlide[]; tint: string; note?: string; full?: boolean }) {
  const [i, setI] = useState(0);
  const view = useRef<HTMLDivElement>(null);
  const go = (n: number) => setI((n + slides.length) % slides.length);
  const s = slides[i];
  useEffect(() => { view.current?.scrollTo({ top: 0 }); }, [i]);

  return (
    <div
      role="region"
      aria-label="The pages, in a browser window"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
      }}
      className="mt-8"
    >
      <div className={`relative overflow-hidden rounded-[16px] border bg-white shadow-[0_30px_60px_-34px_rgba(17,24,39,0.45)] ${full ? "" : "xl:left-1/2 xl:w-[min(1000px,calc(100vw-500px))] xl:-translate-x-1/2"}`} style={{ borderColor: "#E5E7EB" }}>
        <div role="tablist" aria-label="Pages" className="flex items-end gap-1 overflow-x-auto px-3 pt-2.5" style={{ background: "#EEEFEB" }}>
          <span aria-hidden="true" className="mr-2 flex shrink-0 gap-1.5 self-center pb-2">
            {[0, 1, 2].map((k) => <span key={k} className="size-2.5 rounded-full bg-[#D6D8D2]" />)}
          </span>
          {slides.map((sl, k) => (
            <button
              key={sl.src}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className="shrink-0 rounded-t-[10px] px-3.5 py-2 text-[12.5px] transition-colors"
              style={k === i ? { background: "#F7F7F5", color: INK, fontWeight: 500 } : { color: MUTED }}
            >
              {sl.tab ?? sl.title}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 border-b px-4 py-2" style={{ borderColor: "#EEF0F3", background: "#F7F7F5" }}>
          <span className="flex-1 truncate rounded-md bg-white px-3 py-1 text-center font-[family-name:var(--font-dm-mono)] text-[11.5px]" style={{ color: MUTED }}>{s.where}</span>
        </div>
        <div ref={view} tabIndex={0} aria-label={`${s.title}, scroll to read the page`} className={`${full ? "h-[max(520px,calc(100vh-150px))]" : "h-[min(640px,72vh)]"} overflow-y-auto overscroll-contain outline-none focus-visible:ring-2 focus-visible:ring-inset`} style={{ ["--tw-ring-color" as string]: tint }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.src} alt={`${s.title}. ${s.caption}`} className="block h-auto w-full" />
        </div>
      </div>

      <div className="mt-5 min-h-[64px]" aria-live="polite">
        <p className="m-0 text-[17px] md:text-[19px] font-medium tracking-[-0.02em]" style={{ color: INK }}>{s.title}</p>
        <p className="m-0 mt-1.5 max-w-[640px] text-[14.5px] leading-[1.6]" style={{ color: MUTED }}>{s.caption}</p>
      </div>
      {note && <p className="m-0 mt-4 text-[12.5px]" style={{ color: MUTED }}>{note}</p>}
    </div>
  );
}
