import type { Metadata } from "next";
import OnRotation from "@/components/OnRotation";

// v2 of the portfolio (the music-player homepage), kept live as an archive.
export const metadata: Metadata = {
  title: "v2 archive — Lucas Xie",
  description: "The previous version of Lucas Xie's portfolio homepage, kept as an archive.",
};

export default function V2() {
  return <OnRotation />;
}
