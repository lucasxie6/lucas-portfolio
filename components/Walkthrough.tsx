"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export type WalkSlide = { src: string; title: string; caption: string; where: string };

const INK = "#111827";
const MUTED = "#6B7280";

// One big browser-framed screen with steps: click the screen, the arrows, a step, or use the arrow keys.
export default function Walkthrough({ slides, tint, note }: { slides: WalkSlide[]; tint: string; note?: string }) {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + slides.length) % slides.length);
  const s = slides[i];
  // Warm the screens on either side so a click never shows the old screen under the new caption.
  useEffect(() => {
    for (const d of [1, -1]) new window.Image().src = slides[(i + d + slides.length) % slides.length].src;
  }, [i, slides]);
  const arrow = "absolute top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-white/95 text-[18px] shadow-[0_6px_20px_-8px_rgba(17,24,39,0.45)] hover:scale-105 transition-transform";

  return (
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Walkthrough of the pages"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
      }}
      className="mt-8 outline-none focus-visible:ring-2 rounded-[18px]"
      style={{ ["--tw-ring-color" as string]: tint }}
    >
      <div className="relative overflow-hidden rounded-[16px] border bg-white shadow-[0_30px_60px_-34px_rgba(17,24,39,0.45)] xl:left-1/2 xl:w-[min(1000px,calc(100vw-500px))] xl:-translate-x-1/2" style={{ borderColor: "#E5E7EB" }}>
        <div className="flex items-center gap-3 border-b px-4 py-2.5" style={{ borderColor: "#EEF0F3", background: "#F7F7F5" }}>
          <span aria-hidden="true" className="flex gap-1.5">
            {["#E5E7EB", "#E5E7EB", "#E5E7EB"].map((c, k) => <span key={k} className="size-2.5 rounded-full" style={{ background: c }} />)}
          </span>
          <span className="flex-1 truncate rounded-md bg-white px-3 py-1 text-center font-[family-name:var(--font-dm-mono)] text-[11.5px]" style={{ color: MUTED }}>
            {s.where}
          </span>
          <span className="font-[family-name:var(--font-dm-mono)] text-[11.5px] tabular-nums" style={{ color: MUTED }}>
            {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
        <div className="relative">
          <button type="button" onClick={() => go(i + 1)} aria-label={`Next: ${slides[(i + 1) % slides.length].title}`} className="block w-full cursor-pointer">
            <Image src={s.src} alt={`${s.title}. ${s.caption}`} width={1314} height={865} className="block h-auto w-full" unoptimized priority={i === 0} />
          </button>
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous screen" className={`${arrow} left-3`} style={{ color: INK }}>‹</button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next screen" className={`${arrow} right-3`} style={{ color: INK }}>›</button>
        </div>
      </div>

      <div className="mt-5 min-h-[64px]" aria-live="polite">
        <p className="m-0 text-[17px] md:text-[19px] font-medium tracking-[-0.02em]" style={{ color: INK }}>{s.title}</p>
        <p className="m-0 mt-1.5 max-w-[640px] text-[14.5px] leading-[1.6]" style={{ color: MUTED }}>{s.caption}</p>
      </div>

      <ol className="m-0 mt-5 p-0 list-none flex flex-wrap gap-2">
        {slides.map((sl, k) => (
          <li key={sl.src}>
            <button
              type="button"
              onClick={() => setI(k)}
              aria-current={k === i ? "step" : undefined}
              className="rounded-full border px-3 py-1.5 text-[12.5px] transition-colors"
              style={k === i ? { background: tint, borderColor: tint, color: "#fff" } : { borderColor: "#E5E7EB", color: MUTED }}
            >
              <span className="font-[family-name:var(--font-dm-mono)] text-[10.5px] opacity-70 mr-1.5">{String(k + 1).padStart(2, "0")}</span>
              {sl.title}
            </button>
          </li>
        ))}
      </ol>
      {note && <p className="m-0 mt-4 text-[12.5px]" style={{ color: MUTED }}>{note}</p>}
    </div>
  );
}
