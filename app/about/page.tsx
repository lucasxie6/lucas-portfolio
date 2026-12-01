import type { Metadata } from "next";
import About from "@/components/About";
import { SiteNav } from "@/components/NavVariants";
import { RecordsFooter } from "@/components/Home";

export const metadata: Metadata = {
  title: "About — Lucas Xie",
  description: "About Lucas Xie.",
};

export default function AboutPage() {
  return (
    <div className="force-light min-h-screen overflow-x-clip bg-white text-[#111827] font-[family-name:var(--font-dm-sans)]">
      <SiteNav />
      <main className="pt-16 md:pt-24 pb-4">
        <About />
      </main>
      <div className="w-full max-w-[1240px] mx-auto px-5 md:px-8">
        <RecordsFooter look="wall" />
      </div>
    </div>
  );
}
