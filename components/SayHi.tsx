"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL, INBOX } from "@/components/records";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-[12px] bg-[#F4F5F7] px-4 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] border border-transparent outline-none transition-colors focus:bg-white focus:border-[#C9CED6]";

// Three records I love, scattered on the art side of the popup.
const ALBUMS = [
  { src: "/albums/popstar.jpg", rot: "-9deg", pos: "w-16 md:w-32 left-[52%] top-[10%] md:left-[41%] md:top-[12%]" },
  { src: "/albums/worst-girl-in-america.jpg", rot: "7deg", pos: "w-16 md:w-36 left-[70%] top-[34%] md:left-[21%] md:top-[50%]" },
  { src: "/albums/you-seem-so-sad-for-a-girl.jpg", rot: "-4deg", pos: "hidden md:block w-28 left-[51%] top-[62%]" },
];

// Every message is delivered to INBOX by FormSubmit (https://formsubmit.co). The very first message triggers a one-time
// "activate form" email to that inbox; nothing arrives until that link is clicked.
const ENDPOINT = `https://formsubmit.co/ajax/${INBOX}`;

// The "say hi" popup. Any link to my email opens it instead of the mail app; the link still works without JavaScript.
export default function SayHi() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(INBOX);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked: the address is still on screen to select by hand.
    }
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.(`a[href^="${EMAIL}"]`);
      if (!link) return;
      e.preventDefault();
      setStatus("idle");
      dialogRef.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialogRef.current?.close();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email, // FormSubmit uses this as the reply-to address
          message: data.message,
          _subject: `say hi from ${data.name}`,
          _template: "box",
          _captcha: "false",
          _honey: data._honey,
        }),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || String(result?.success) !== "true") throw new Error(result?.message ?? String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="say-hi-title"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[calc(100%-32px)] max-w-[820px] overflow-hidden rounded-[20px] bg-white p-0 text-[#111827] shadow-[0_30px_80px_-30px_rgba(17,24,39,0.6)] backdrop:bg-[#111827]/35 backdrop:backdrop-blur-md open:animate-[sayHiIn_0.25s_ease-out]"
    >
      <div className="grid md:grid-cols-[1fr_1.15fr]">
        {/* Art side (after Butter): my favourite records on grain, the form stays plain */}
        <div aria-hidden="true" className="relative h-32 md:h-auto md:min-h-[460px] overflow-hidden" style={{ background: "radial-gradient(80% 70% at 30% 30%, #E4E9F7 0%, transparent 70%), radial-gradient(70% 60% at 80% 90%, #F1E4EE 0%, transparent 70%), #EEF0F4" }}>
          <span className="absolute inset-0 opacity-50" style={{ backgroundImage: "var(--grain)", backgroundSize: "160px" }} />
          <span className="absolute left-[16%] top-[18%] md:left-[13%] md:top-[22%] size-24 md:size-48 rounded-full shadow-[0_22px_40px_-18px_rgba(0,0,0,0.65)]" style={{ background: "conic-gradient(from 30deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,0.16) 40deg, rgba(255,255,255,0) 90deg, rgba(255,255,255,0) 180deg, rgba(255,255,255,0.12) 220deg, rgba(255,255,255,0) 270deg), repeating-radial-gradient(circle, #181818 0 0.6px, #0E0E0E 0.6px 1.6px)" }}>
            <span className="absolute inset-[3%] rounded-full ring-1 ring-white/5" />
            <span className="absolute inset-[34%] overflow-hidden rounded-full ring-2 ring-black/40" style={{ background: "#E5483B" }}>
              <span className="absolute left-1/2 top-1/2 size-[12%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EEF0F4]" />
            </span>
          </span>
          {ALBUMS.map((a, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={a.src} src={a.src} alt="" className={`absolute rounded-[10px] shadow-[0_18px_34px_-16px_rgba(17,24,39,0.55)] ${a.pos}`} style={{ rotate: a.rot }} />
          ))}
        </div>

        <div className="relative p-6 md:p-9">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 md:right-5 md:top-5 grid place-items-center size-8 rounded-full bg-[#F2F3F5] hover:bg-[#E6E8EC] transition-colors cursor-pointer"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M2 2l6 6M8 2l-6 6" />
            </svg>
          </button>
          <h2 id="say-hi-title" className="m-0 text-[30px] md:text-[36px] font-medium leading-none tracking-[-0.03em]">
            say hi
          </h2>
          <p className="m-0 mt-2.5 pr-8 text-[15px] leading-[1.5] text-[#4B5563]">a role, a question, or just hi. it comes straight to me.</p>

          {status === "sent" ? (
            <div className="mt-8">
              <p className="m-0 text-[16px] font-semibold">got it, thanks.</p>
              <p className="m-0 mt-1 text-[14px] text-[#5F6672]">i&apos;ll write back soon.</p>
              <button
                type="button"
                onClick={close}
                className="mt-6 w-full h-12 rounded-[12px] bg-[#1F1F1F] text-white text-[15px] font-medium hover:bg-[#333] transition-colors cursor-pointer"
              >
                close
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="block">
                  <span className="sr-only">name</span>
                  <input name="name" required maxLength={100} autoComplete="name" placeholder="Name*" className={`${field} h-12`} />
                </label>
                <label className="block">
                  <span className="sr-only">email</span>
                  <input
                    name="email"
                    type="email"
                    inputMode="email"
                    autoCapitalize="off"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder="Email*"
                    className={`${field} h-12`}
                  />
                </label>
              </div>
              <label className="block mt-2.5">
                <span className="sr-only">message</span>
                <textarea name="message" required maxLength={5000} rows={5} placeholder="What's on your mind?*" className={`${field} py-3.5 resize-none`} />
              </label>
              {/* Honeypot: hidden from people, filled in by bots */}
              <input name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              {status === "error" && (
                <p className="mt-3 text-[13px] text-[#B4412F]">
                  that didn&apos;t send. try again, or email me at{" "}
                  <a href={`${EMAIL}?subject=hi`} className="underline">
                    {INBOX}
                  </a>
                  .
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-3 w-full h-12 rounded-[12px] bg-[#1F1F1F] text-white text-[15px] font-medium hover:bg-[#333] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {status === "sending" ? "sending…" : "send message"}
              </button>

              <p className="m-0 mt-4 text-[13px] text-[#8B919C]">
                or copy my email:{" "}
                <button
                  type="button"
                  onClick={copyEmail}
                  title="Copy email address"
                  className="inline-flex items-center gap-1.5 font-medium text-[#111827] hover:text-[#5F6672] transition-colors cursor-pointer"
                >
                  <span aria-live="polite">{copied ? "copied ✓" : INBOX}</span>
                  {!copied && (
                    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="5" y="5" width="9" height="9" rx="2" />
                      <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
                    </svg>
                  )}
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
