"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EMAIL } from "@/components/records";

// Picked in the sandbox (3 Dec): round photo on the left; a flat Say hi and a Menu button on the right.
// Menu opens a small plain dropdown (Lucas: "way less noisy, like a typical menu").
const LINKS = [
  { href: "#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/v2", label: "Archive" },
  { href: "/resume.pdf", label: "Resume", external: true },
  { href: "/archive", label: "Other work" },
];

const btn = "inline-flex items-center gap-2.5 min-h-10 px-4 rounded-[10px] font-[family-name:var(--font-dm-mono)] text-[15px] font-medium text-[#111827] transition-colors";

export default function MenuNav() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [open]);

  return (
    <div data-dl-name="Navigation" className="max-w-[1240px] mx-auto px-5 md:px-8 pt-4 flex items-center justify-between gap-3 whitespace-nowrap">
      <Link href="/" aria-label="lucas xie, home" className="shrink-0 size-10 overflow-hidden rounded-full shadow-[0_0_0_1px_rgba(17,24,39,0.08)]">
        {/* The photo has a lot of wall around the face: scale it up inside the circle so hair to chin fills it. */}
        <Image src="/lucas-face-bright.jpg" alt="" width={256} height={256} priority style={{ width: "122%", height: "122%", maxWidth: "none", margin: "-10% 0 0 -11%" }} />
      </Link>
      <div ref={box} className="relative flex items-center gap-3">
        <a href={EMAIL} className={`${btn} px-[18px] border-[1.5px] border-[#111827] bg-[#DEDFE1] hover:bg-[#D2D3D7]`}>Say hi</a>
        <button type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)} className={`${btn} border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] cursor-pointer`}>
          <span aria-hidden="true" className="relative block w-3.5 h-2.5">
            <span className={`absolute left-0 right-0 h-[1.5px] bg-current transition-transform ${open ? "top-1 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 right-0 h-[1.5px] bg-current transition-transform ${open ? "top-1 -rotate-45" : "top-2"}`} />
          </span>
          Menu
        </button>
        {open && (
          <nav id="site-menu" aria-label="Primary" className="absolute right-0 top-[calc(100%+8px)] z-50 flex min-w-[220px] flex-col rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-[0_12px_32px_-12px_rgba(17,24,39,0.18)]">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                className="rounded-lg px-3 py-[9px] font-[family-name:var(--font-dm-mono)] text-[15px] leading-5 text-[#111827] hover:bg-[#F3F4F6]">
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
