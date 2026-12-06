// A big, clickable preview of the Yoke pages that opens /yoke-pages (password page) in a new tab.
export default function PagesLink({ tint, count }: { tint: string; count: number }) {
  return (
    <a
      href="/yoke-pages"
      target="_blank"
      rel="noopener"
      className="group relative mt-8 block overflow-hidden rounded-[16px] border bg-white shadow-[0_30px_60px_-34px_rgba(17,24,39,0.45)] xl:left-1/2 xl:w-[min(1000px,calc(100vw-500px))] xl:-translate-x-1/2"
      style={{ borderColor: "#E5E7EB" }}
    >
      <div className="flex items-center gap-3 border-b px-4 py-2.5" style={{ borderColor: "#EEF0F3", background: "#F7F7F5" }}>
        <span aria-hidden="true" className="flex gap-1.5">{[0, 1, 2].map((k) => <span key={k} className="size-2.5 rounded-full bg-[#E5E7EB]" />)}</span>
        <span className="flex-1 truncate rounded-md bg-white px-3 py-1 text-center font-[family-name:var(--font-dm-mono)] text-[11.5px] text-[#6B7280]">yokegtm.com/compare · {count} pages</span>
      </div>
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/yoke-seo/blur/vs-apollo.jpg" alt="" aria-hidden="true" className="block aspect-[1314/700] w-full object-cover object-top opacity-70 transition-transform duration-500 group-hover:scale-[1.02]" />
        <div className="absolute inset-0 grid place-items-center p-5">
          <div className="text-center">
            <p className="m-0 text-[22px] md:text-[28px] font-semibold tracking-[-0.03em] text-[#111827]">Open the real pages</p>
            <p className="m-0 mt-2 text-[14px] text-[#4B5563]">Apollo, Clay, HeyReach and Expandi vs Yoke, plus the tool behind them.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-medium text-white transition-transform group-hover:translate-x-0.5" style={{ background: tint }}>
              See the pages →
            </span>
            <p className="m-0 mt-3 text-[12px] text-[#6B7280]">Opens in a new tab. Password from my application.</p>
          </div>
        </div>
      </div>
    </a>
  );
}
