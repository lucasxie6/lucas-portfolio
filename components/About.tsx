import Image from "next/image";
import { HomeLink } from "@/components/HomePath";
import PhotoGallery, { type Photo } from "@/components/PhotoGallery";
import CoverStrip from "@/components/CoverStrip";
import { PlayableCover, TrackRow, type Track } from "@/components/NowPlaying";

// Photos live in /public/photos, shown in this order. Set `size` to "big" (full row), "wide" (half) or "small" (a
// quarter) to choose which ones stand out; rows always fill out, so any mix works. Big photos use their `ratio`, capped at 3:2.
const photos: Photo[] = [
  { src: "/photos/photo-05.jpg", alt: "Lucas and a friend at a restaurant", size: "big", ratio: 1170 / 878 },
  { src: "/photos/photo-04.jpg", alt: "Lucas with friends under fireworks", size: "wide" },
  { src: "/photos/photo-01.jpg", alt: "Lucas with friends on a red armchair", size: "wide" },
  { src: "/photos/photo-03.jpg", alt: "Lucas and a friend in a dorm room", size: "small" },
  { src: "/photos/photo-09.jpg", alt: "Lucas with friends by a window", size: "small" },
  { src: "/photos/photo-10.jpg", alt: "Mirror selfie", size: "small" },
  { src: "/photos/photo-11.jpg", alt: "Lucas and a friend on a couch", size: "small" },
  { src: "/photos/photo-13.jpg", alt: "Lucas with a group of friends", size: "big", ratio: 1076 / 580 },
];


// Listening stats on the card at the top.
const wrapped = {
  artists: ["slayyyter", "olivia rodrigo", "taylor swift", "adéla"],
  songs: ["brand new chanel$", "beat up chanel$", "drop dead", "superscar"],
  genre: "pop",
  year: "2026",
};

// 30-second previews from Apple Music, played only on a click. Each links back to the song on Apple Music.
const PREVIEW = "https://audio-ssl.itunes.apple.com/itunes-assets/";
const preview = (title: string, artist: string, cover: string, file: string, href: string): Track => ({
  title,
  artist,
  cover,
  preview: PREVIEW + file,
  href: `https://music.apple.com/us/album/${href}`,
});

// Recent favourite albums. A track with a `preview` can be played.
const favourite = {
  album: "wor$t girl in america",
  artist: "slayyyter",
  cover: "/albums/worst-girl-in-america.jpg",
  tracks: [
    {
      // A single, and on the deluxe edition rather than the original album
      title: "brand new chanel$",
      preview: preview(
        "brand new chanel$",
        "slayyyter",
        "/albums/worst-girl-in-america.jpg",
        "AudioPreview221/v4/66/b6/e1/66b6e1ee-2cea-ba98-ca53-2ae13b134326/mzaf_3396294438659672321.plus.aac.p.m4a",
        "brand-new-chanel%24/6793636947?i=6793636948",
      ),
    },
    {
      title: "beat up chanel$",
      preview: preview(
        "beat up chanel$",
        "slayyyter",
        "/albums/worst-girl-in-america.jpg",
        "AudioPreview211/v4/4e/60/aa/4e60aab6-ffb7-b319-1b12-1be05eb56832/mzaf_6344798636293333887.plus.aac.p.m4a",
        "beat-up-chanel%24/1867530577?i=1867531314",
      ),
    },
    {
      title: "cannibalism!",
      preview: preview(
        "cannibalism!",
        "slayyyter",
        "/albums/worst-girl-in-america.jpg",
        "AudioPreview211/v4/be/dc/42/bedc42aa-03e2-b6bd-7c61-822741a980b0/mzaf_11662850259420659096.plus.aac.p.m4a",
        "cannibalism/1867530577?i=1867531315",
      ),
    },
  ] as { title: string; preview?: Track }[],
};
const alsoOnRotation = [
  {
    album: "popstar",
    artist: "tinashe",
    cover: "/albums/popstar.jpg",
    track: preview(
      "popstar",
      "tinashe",
      "/albums/popstar.jpg",
      "AudioPreview221/v4/04/9b/12/049b12f8-836f-8c34-9c5c-f2aa51819d5f/mzaf_7672359453511026379.plus.aac.p.m4a",
      "popstar/6789739137?i=6789739161",
    ),
  },
  {
    album: "you seem so sad for a girl",
    artist: "olivia rodrigo",
    cover: "/albums/you-seem-so-sad-for-a-girl.jpg",
    track: preview(
      "drop dead",
      "olivia rodrigo",
      "/albums/you-seem-so-sad-for-a-girl.jpg",
      "AudioPreview211/v4/89/57/ad/8957adf6-1862-4e4e-bcb5-810d6cf79cc4/mzaf_7752581374620577831.plus.aac.p.m4a",
      "drop-dead/1889992111?i=1889992113",
    ),
  },
];


export default function About() {
  return (
    <section className="relative overflow-x-clip pt-6 pb-2">
      <div className="max-w-[800px] mx-auto px-6">
        {/* Wrapped-style card: the cover on the left, listening stats on the right */}
        <h1 className="sr-only">hi, i&apos;m lucas.</h1>
        <div className="rounded-[22px] p-5 md:p-6 flex flex-col md:flex-row gap-6 md:gap-7 text-[#111827] shadow-[0_24px_48px_-32px_rgba(150,70,20,0.6)]" style={{ background: "var(--grain-soft), radial-gradient(90% 120% at 100% 0%, #F2A46C 0%, transparent 55%), radial-gradient(70% 90% at 0% 100%, #D9742F 0%, transparent 60%), #E0803F", backgroundSize: "140px, auto, auto, auto" }}>
          {/* Cover with the record sliding out from behind it */}
          <div className="relative w-[70%] md:w-[250px] shrink-0 aspect-square md:mr-[92px]">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-[46%] w-[93.5%] aspect-square -translate-y-1/2 rounded-full"
              style={{
                background: [
                  "radial-gradient(circle, #E0803F 0 3%, transparent 3.5%)",
                  "radial-gradient(circle, #3E5AA8 0 30%, transparent 30.5%)",
                  "conic-gradient(from 60deg, transparent 0 18%, rgba(255,255,255,0.14) 22%, transparent 27% 100%)",
                  "repeating-radial-gradient(circle, #111827 0 2px, #2A2728 2px 3px)",
                ].join(", "),
                boxShadow: "inset 0 0 0 2px #121011",
              }}
            />
            <div className="relative size-full overflow-hidden bg-[#E6E8EC] shadow-[0_18px_34px_-20px_rgba(17,24,39,0.55)]">
              <Image src="/lucas-cover.svg" alt="Lucas Xie, styled as an album cover" fill unoptimized className="object-cover" priority />
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-8 content-between pt-1">
            <StatList label="top artists" items={wrapped.artists.slice(0, 3)} />
            <StatList label="top songs" items={wrapped.songs.slice(0, 3)} />
            <BigStat label="top genre" value={wrapped.genre} />
          </div>
        </div>

        <div className="mt-12 space-y-5 text-[19px] md:text-[20px] leading-[1.65] text-[#2B303A]">
          <p>
            i build gtm systems, and design the products they feed. right now i&apos;m on the gtm team at yoke, building
            the content pipelines, agents and tracking behind its pipeline, and running useno, an internship discovery
            platform with 1,100+ users.
          </p>
          <p>
            i like when something useful still has a bit of personality.{" "}
            <a href="/resume.pdf" target="_blank" rel="noopener" className="underline underline-offset-4 decoration-[#C9CDD4] hover:decoration-[#111827]">
              here&apos;s my resume
            </a>
            .
          </p>
          <p>
            i&apos;m a huge pop fan, especially the unpolished, unglamorous side of it. it shapes a lot of how i design.
            i like things that feel a bit raw and personal, not too perfect.
          </p>
        </div>

        {/* On screens without side margins, the covers run in one row here instead */}
        <CoverStrip className="mt-14" />

        {/* Favourite albums */}
        <section aria-labelledby="albums-heading" className="mt-20">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h2 id="albums-heading" className="text-[17px] font-bold text-[#111827]">
              recent favourites
            </h2>
            <HomeLink className="text-[13px] text-[#5F6672] hover:text-[#111827] transition-colors">
              see the whole shelf →
            </HomeLink>
          </div>

          <div className="rounded-[22px] p-5 md:p-6 flex flex-col md:flex-row md:items-end gap-6 md:gap-8 text-white" style={{ background: "var(--grain-soft), radial-gradient(80% 120% at 100% 0%, #3A4878 0%, transparent 60%), linear-gradient(135deg, #2A3558, #1F2945)", backgroundSize: "120px, auto, auto" }}>
            <div className="flex items-end gap-5 md:gap-6 flex-1 min-w-0">
              <div className="relative w-[120px] md:w-[160px] shrink-0 aspect-square overflow-hidden bg-[#36426B] shadow-[0_16px_30px_-16px_rgba(0,0,0,0.6)]">
                <Image
                  src={favourite.cover}
                  alt={`${favourite.album} by ${favourite.artist}`}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
              <div className="min-w-0 pb-1">
                <p className="font-[family-name:var(--font-archivo)] text-[30px] md:text-[34px] leading-none tracking-[-0.03em]">
                  {favourite.album}
                </p>
                <p className="mt-2 text-[14px] text-white/85">{favourite.artist}</p>
              </div>
            </div>

            <div className="md:w-[300px] shrink-0">
              <p className="font-[family-name:var(--font-dm-mono)] text-[12px] text-white/55 pb-2">my favourites on it · tap to play</p>
              <ol className="border-t border-white/10">
                {favourite.tracks.map((track, i) => (
                  <TrackRow key={track.title} n={i + 1} title={track.title} track={track.preview} />
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-x-10 gap-y-4">
            <p className="sm:w-[64px] text-[12px] leading-tight text-[#5F6672]">also on rotation</p>
            {alsoOnRotation.map((item) => (
              <PlayableCover key={item.artist} album={item.album} artist={item.artist} cover={item.cover} track={item.track} />
            ))}
          </div>
        </section>
      </div>

      {/* Photos — packed rows; sizes are set in the list above */}
      <section aria-label="Photos" className="max-w-[800px] mx-auto px-6 mt-20">
        <p className="text-[11px] text-stone-400 tracking-widest font-light select-none mb-5">photos</p>
        <PhotoGallery photos={photos} />
      </section>


    </section>
  );
}


function StatList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-[12px] text-[#111827]/75">{label}</p>
      <ol className="mt-2.5 space-y-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-baseline gap-2 sm:gap-3">
            <span className="w-2 text-[11px] text-[#111827]/55">{i + 1}</span>
            <span className="text-[13px] min-[380px]:text-[14px] sm:text-[15px] font-semibold leading-tight whitespace-nowrap">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function BigStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[12px] text-[#111827]/75">{label}</p>
      <p className="mt-1 font-[family-name:var(--font-archivo)] text-[28px] md:text-[34px] leading-none tracking-[-0.03em]">{value}</p>
    </div>
  );
}
