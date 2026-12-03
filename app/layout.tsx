import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import SayHi from "@/components/SayHi";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted copies of the Google fonts (latin subset), so the build never fetches Google Fonts:
// Vercel builds started failing on next/font/google downloads on 3 Dec.

const themeInitScript = `(function () {
  try {
    var stored = JSON.parse(localStorage.getItem("site-settings") || "{}");
    var theme = stored.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var reducedMotion = stored.reducedMotion ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
    var root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    if (reducedMotion) root.classList.add("reduce-motion");
    if (stored.textSize) root.setAttribute("data-text-size", stored.textSize);
  } catch (e) {}
})();`;

const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "./fonts/inter-0.woff2", weight: "100 900", style: "normal" }
  ],
});

const cormorant = localFont({
  variable: "--font-playfair",
  display: "swap",
  src: [
    { path: "./fonts/cormorant_garamond-0.woff2", weight: "300 700", style: "normal" }
  ],
});

const fraunces = localFont({
  variable: "--font-fraunces",
  display: "swap",
  src: [
    { path: "./fonts/fraunces-1.woff2", weight: "100 400", style: "normal" },
    { path: "./fonts/fraunces-0.woff2", weight: "100 400", style: "italic" }
  ],
});

const nunito = localFont({
  variable: "--font-nunito",
  display: "swap",
  src: [
    { path: "./fonts/nunito-0.woff2", weight: "200 1000", style: "normal" }
  ],
});

const archivoBlack = localFont({
  variable: "--font-archivo",
  display: "swap",
  src: [
    { path: "./fonts/archivo_black-0.woff2", weight: "400", style: "normal" }
  ],
});

const bungee = localFont({
  variable: "--font-bungee",
  display: "swap",
  src: [
    { path: "./fonts/bungee-0.woff2", weight: "400", style: "normal" }
  ],
});

const dmMono = localFont({
  variable: "--font-dm-mono",
  display: "swap",
  src: [
    { path: "./fonts/dm_mono-0.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm_mono-1.woff2", weight: "500", style: "normal" }
  ],
});

const dmSans = localFont({
  variable: "--font-dm-sans",
  display: "swap",
  src: [
    { path: "./fonts/dm_sans-0.woff2", weight: "100 1000", style: "normal" }
  ],
});

const archivoVar = localFont({
  variable: "--font-archivo-var",
  display: "swap",
  src: [
    { path: "./fonts/archivo-0.woff2", weight: "100 900", style: "normal" }
  ],
});

const fredoka = localFont({
  variable: "--font-fredoka",
  display: "swap",
  src: [
    { path: "./fonts/fredoka-0.woff2", weight: "300 700", style: "normal" }
  ],
});

const courierPrime = localFont({
  variable: "--font-courier",
  display: "swap",
  src: [
    { path: "./fonts/courier_prime-0.woff2", weight: "400", style: "normal" },
    { path: "./fonts/courier_prime-1.woff2", weight: "700", style: "normal" }
  ],
});

// Yoke's brand font, for the Yoke card on the homepage.
const instrumentSans = localFont({
  variable: "--font-instrument-sans",
  display: "swap",
  src: [
    { path: "./fonts/instrument_sans-0.woff2", weight: "400 700", style: "normal" }
  ],
});

const instrumentSerif = localFont({
  variable: "--font-instrument",
  display: "swap",
  src: [
    { path: "./fonts/instrument_serif-1.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument_serif-0.woff2", weight: "400", style: "italic" }
  ],
});

// Handwriting, for the chat bubble on the sponty map.
const dancingScript = localFont({
  variable: "--font-script",
  display: "swap",
  src: [
    { path: "./fonts/dancing_script-0.woff2", weight: "600", style: "normal" }
  ],
});

const baloo = localFont({
  variable: "--font-baloo",
  display: "swap",
  src: [
    { path: "./fonts/baloo_2-0.woff2", weight: "600 700", style: "normal" }
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lucasxie.me"),
  title: "Lucas Xie",
  description: "Lucas Xie builds GTM systems and designs the products they feed. Work from yoke, useno, sponty, spark, grove and alvarez.",
  openGraph: {
    title: "Lucas Xie",
    description: "i build gtm systems, and design the products they feed.",
    url: "/",
    siteName: "Lucas Xie",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} ${fraunces.variable} ${nunito.variable} ${archivoBlack.variable} ${bungee.variable} ${dmMono.variable} ${dmSans.variable} ${instrumentSerif.variable} ${instrumentSans.variable} ${courierPrime.variable} ${archivoVar.variable} ${fredoka.variable} ${dancingScript.variable} ${baloo.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Page-wide ambient gradient — bleeds through all sections */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div
            className="absolute top-0 right-0 w-[120vw] h-[120vh]"
            style={{
              background:
                "radial-gradient(ellipse at 90% 5%, rgba(200,175,145,0.25) 0%, rgba(220,150,130,0.10) 12%, rgba(150,190,200,0.04) 22%, transparent 32%)",
            }}
          />
          <div
            className="absolute top-1/3 left-0 w-[80vw] h-[80vh]"
            style={{
              background:
                "radial-gradient(ellipse at 5% 50%, rgba(220,195,155,0.14) 0%, rgba(215,190,150,0.05) 45%, transparent 65%)",
            }}
          />
        </div>
        {children}
        <SayHi />
        <Analytics />
      </body>
    </html>
  );
}
