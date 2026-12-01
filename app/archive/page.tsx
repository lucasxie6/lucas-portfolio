import type { Metadata } from "next";
import Home from "@/components/Home";

export const metadata: Metadata = {
  title: "Archive — Lucas Xie",
  description: "Design work by Lucas Xie: apps and a brand, designed end to end.",
};

export default function Archive() {
  return <Home page="archive" />;
}
