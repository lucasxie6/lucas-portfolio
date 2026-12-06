"use client";

import { useState } from "react";
import Walkthrough, { type WalkSlide } from "@/components/Walkthrough";

const INK = "#111827";
const MUTED = "#6B7280";
const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const binOf = (src: string) => `/yoke-seo/locked/${src.split("/").pop()!.replace(/\.jpg$/, ".bin")}`;

// The tour of Yoke's unreleased pages, behind a password. The screens ship only as AES-GCM files (scripts/lock-tour.mjs);
// the password derives the key here in the browser, so nothing readable is on the site or in the public repo.
export default function LockedWalkthrough({ slides, tint, note, full }: { slides: WalkSlide[]; tint: string; note?: string; full?: boolean }) {
  const [open, setOpen] = useState<WalkSlide[] | null>(null);
  const [pw, setPw] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "wrong">("idle");

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const meta = await (await fetch("/yoke-seo/locked/meta.json")).json();
      const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw.trim()), "PBKDF2", false, ["deriveKey"]);
      const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: bytes(meta.salt), iterations: meta.iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      const decrypt = (u: Uint8Array<ArrayBuffer>) => crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, key, u.slice(12));
      await decrypt(bytes(meta.check)); // throws on a wrong password
      const urls = await Promise.all(
        slides.map(async (s) => URL.createObjectURL(new Blob([await decrypt(new Uint8Array(await (await fetch(binOf(s.src))).arrayBuffer()))], { type: "image/jpeg" }))),
      );
      setOpen(slides.map((s, i) => ({ ...s, src: urls[i] })));
    } catch {
      setState("wrong");
    }
  }

  if (open) return <Walkthrough slides={open} tint={tint} note={note} full={full} />;

  return (
    <div className="mt-8">
      <div className={`relative overflow-hidden rounded-[16px] border bg-white ${full ? "" : "xl:left-1/2 xl:w-[min(1000px,calc(100vw-500px))] xl:-translate-x-1/2"}`} style={{ borderColor: "#E5E7EB" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/yoke-seo/blur/vs-apollo.jpg" alt="" aria-hidden="true" className="block aspect-[1314/865] w-full object-cover opacity-60" />
        <form onSubmit={unlock} className="absolute inset-0 grid place-items-center p-5">
          <div className="w-full max-w-[400px] rounded-[14px] border bg-white p-6 shadow-[0_24px_50px_-28px_rgba(17,24,39,0.5)]" style={{ borderColor: "#E5E7EB" }}>
            <p className="m-0 font-[family-name:var(--font-dm-mono)] text-[11.5px]" style={{ color: tint }}>Private preview</p>
            <p className="m-0 mt-2 text-[19px] font-semibold tracking-[-0.02em]" style={{ color: INK }}>Locked until Yoke launches</p>
            <p className="m-0 mt-2 text-[14px] leading-[1.55]" style={{ color: MUTED }}>
              These pages go live with Yoke&apos;s site redesign, so they&apos;re not public yet. Enter the password I sent you.
            </p>
            <label htmlFor="tour-pw" className="sr-only">Password</label>
            <div className="mt-4 flex gap-2">
              <input
                id="tour-pw"
                type="password"
                autoComplete="off"
                value={pw}
                onChange={(e) => { setPw(e.target.value); if (state === "wrong") setState("idle"); }}
                placeholder="Password"
                aria-invalid={state === "wrong"}
                aria-describedby="tour-pw-msg"
                className="min-w-0 flex-1 rounded-[10px] border px-3 py-2.5 text-[16px] outline-none focus:ring-2"
                style={{ borderColor: state === "wrong" ? "#DC2626" : "#E5E7EB", ["--tw-ring-color" as string]: tint }}
              />
              <button type="submit" disabled={!pw || state === "busy"} className="rounded-[10px] px-4 text-[14px] font-medium text-white disabled:opacity-50" style={{ background: tint }}>
                {state === "busy" ? "Opening…" : "Unlock"}
              </button>
            </div>
            <p id="tour-pw-msg" aria-live="polite" className="m-0 mt-2 min-h-[18px] text-[13px]" style={{ color: "#DC2626" }}>
              {state === "wrong" ? "That password didn't work." : ""}
            </p>
          </div>
        </form>
      </div>
      <ol className="m-0 mt-5 p-0 list-none flex flex-wrap gap-2" aria-label="What's inside">
        {slides.map((s, k) => (
          <li key={s.src} className="rounded-full border px-3 py-1.5 text-[12.5px]" style={{ borderColor: "#E5E7EB", color: MUTED }}>
            <span className="font-[family-name:var(--font-dm-mono)] text-[10.5px] opacity-70 mr-1.5">{String(k + 1).padStart(2, "0")}</span>
            {s.title}
          </li>
        ))}
      </ol>
    </div>
  );
}
